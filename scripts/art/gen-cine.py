#!/usr/bin/env python3
"""
Generate seamless 4.0-second (96 frames @ 24fps) locked-camera risograph
cinemagraph loops into public/cine/{id}.webm directly from public/art/{id}.webp.

Every motion is mathematically periodic over t in [0, 1) so loops never jump,
and every animated element is anchored to exact drawn objects in each print.
"""
import math
import os
import subprocess
import tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = '/Users/Robomart/.paradev/projects/fate'
ART_DIR = os.path.join(ROOT, 'public', 'art')
OUT_DIR = os.path.join(ROOT, 'public', 'cine')
os.makedirs(OUT_DIR, exist_ok=True)

FPS = 24
FRAMES = 96  # 4.0s exact seamless loop


def add_glow(arr: np.ndarray, cx: float, cy: float, radius: float, color, strength: float):
    """Additive/screen warm glow circle on float32 RGB array (0..255)."""
    if strength <= 0.005:
        return
    h, w, _ = arr.shape
    r_int = int(math.ceil(radius * 2.2))
    x0, x1 = max(0, int(cx) - r_int), min(w, int(cx) + r_int + 1)
    y0, y1 = max(0, int(cy) - r_int), min(h, int(cy) + r_int + 1)
    if x1 <= x0 or y1 <= y0:
        return
    yy, xx = np.mgrid[y0:y1, x0:x1]
    d2 = ((xx - cx) ** 2 + (yy - cy) ** 2) / (radius ** 2)
    mask = np.exp(-d2 * 1.8) * strength
    for c in range(3):
        # Screen-like warm blend so bright highlights glow without muddy clipping
        cur = arr[y0:y1, x0:x1, c]
        arr[y0:y1, x0:x1, c] = cur + (color[c] - cur * 0.25) * mask


def add_soft_puff(arr: np.ndarray, cx: float, cy: float, rx: float, ry: float, color, alpha: float):
    if alpha <= 0.004:
        return
    h, w, _ = arr.shape
    ix, iy = int(math.ceil(rx * 2.2)), int(math.ceil(ry * 2.2))
    x0, x1 = max(0, int(cx) - ix), min(w, int(cx) + ix + 1)
    y0, y1 = max(0, int(cy) - iy), min(h, int(cy) + iy + 1)
    if x1 <= x0 or y1 <= y0:
        return
    yy, xx = np.mgrid[y0:y1, x0:x1]
    d2 = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
    mask = np.exp(-d2 * 1.9) * alpha
    for c in range(3):
        arr[y0:y1, x0:x1, c] = arr[y0:y1, x0:x1, c] * (1.0 - mask) + color[c] * mask


def encode_mp4(frames_dir: str, out_path: str, w: int, h: int):
    # Scale slightly if > 1280px wide so web/desktop video stays crisp yet ultra-light (~250-500KB)
    scale_arg = 'scale=1280:-2' if w > 1280 else 'scale=960:-2' if w > 960 else 'scale=iw:ih'
    cmd = [
        'ffmpeg', '-y', '-loglevel', 'error',
        '-framerate', str(FPS),
        '-i', os.path.join(frames_dir, 'f_%04d.png'),
        '-vf', scale_arg,
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level', '4.0',
        '-crf', '24',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        '-an',
        out_path,
    ]
    subprocess.run(cmd, check=True)


def build_video(name: str, render_fn):
    src = os.path.join(ART_DIR, f'{name}.webp')
    im = Image.open(src).convert('RGB')
    w, h = im.size
    base = np.array(im, dtype=np.float32)
    out_path = os.path.join(OUT_DIR, f'{name}.mp4')
    with tempfile.TemporaryDirectory() as td:
        ctx = render_fn('init', base, w, h)
        for i in range(FRAMES):
            t = i / FRAMES  # [0, 1) exact periodic
            frame = render_fn('frame', base, w, h, t=t, ctx=ctx)
            out_im = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
            out_im.save(os.path.join(td, f'f_{i:04d}.png'))
        encode_mp4(td, out_path, w, h)
    kb = os.path.getsize(out_path) / 1024
    print(f'  ✓ {name}.mp4 ({w}x{h} -> {kb:.0f} KB)')


# ---------------------------------------------------------------------------
# 1. world_four_minutes: gliding risograph sky drone + subtle swaying med-kit + phone glows
# ---------------------------------------------------------------------------
def cine_four_minutes(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Extract the exact drawn drone at x=16.5%..25.5%, y=27.5%..33.5%
        x0, x1 = int(w * 0.162), int(w * 0.258)
        y0, y1 = int(h * 0.272), int(h * 0.338)
        patch = base[y0:y1, x0:x1].copy()
        # Clean sky color sampled directly around the drone
        sky_top = base[y0 - 6:y0 - 1, x0:x1].mean(axis=(0, 1))
        sky_bot = base[y1 + 1:y1 + 6, x0:x1].mean(axis=(0, 1))
        sky_ref = (sky_top + sky_bot) * 0.5
        # Soft mask of dark drone ink pixels vs bright cream sky
        gray = patch.mean(axis=2)
        sky_l = sky_ref.mean()
        alpha = np.clip((sky_l - 18.0 - gray) / 65.0, 0.0, 1.0)
        # Cleanly inpaint the sky where the static drone sat (vertical gradient + subtle paper grain)
        clean = base.copy()
        rng = np.random.default_rng(42)
        for yy in range(y0, y1):
            frac = (yy - y0) / max(1, (y1 - y0 - 1))
            row_col = sky_top * (1 - frac) + sky_bot * frac
            noise = rng.normal(0, 2.2, size=(x1 - x0, 3))
            clean[yy, x0:x1] = np.clip(row_col + noise, 0, 255)
        # Also prepare hanging medical kit region for subtle gentle pendulum sway
        mx0, mx1 = int(w * 0.452), int(w * 0.582)
        my0, my1 = int(h * 0.455), int(h * 0.655)
        return {
            'clean': clean,
            'drone': patch,
            'd_alpha': alpha,
            'dx0': x0, 'dy0': y0, 'dw': x1 - x0, 'dh': y1 - y0,
            'med_box': (mx0, my0, mx1, my1),
        }

    arr = ctx['clean'].copy()
    # Gentle smooth drone hover & horizontal patrol across upper-left sky
    ang = 2 * math.pi * t
    ox = int(round(math.sin(ang) * w * 0.036))
    oy = int(round(math.sin(ang * 2.0) * h * 0.008))
    nx0 = max(2, min(w - ctx['dw'] - 2, ctx['dx0'] + ox))
    ny0 = max(2, min(h - ctx['dh'] - 2, ctx['dy0'] + oy))
    a = ctx['d_alpha'][:, :, None]
    arr[ny0:ny0 + ctx['dh'], nx0:nx0 + ctx['dw']] = (
        arr[ny0:ny0 + ctx['dh'], nx0:nx0 + ctx['dw']] * (1 - a) + ctx['drone'] * a
    )
    # Blinking burnt-orange navigation LED on the moving drone
    blink = 0.35 + 0.65 * (0.5 + 0.5 * math.sin(ang * 4.0))
    add_glow(arr, nx0 + ctx['dw'] * 0.52, ny0 + ctx['dh'] * 0.56, 7.5, (245, 115, 32), 0.72 * blink)

    # Subtle gentle pendulum sway on the suspended medical kit (horizontally shearing by row from cable top)
    mx0, my0, mx1, my1 = ctx['med_box']
    sway = math.sin(ang) * 2.6
    med_src = ctx['clean'][my0:my1, mx0:mx1]
    mh = my1 - my0
    for r in range(mh):
        frac = r / max(1, mh - 1)
        shift = sway * frac
        ish = int(math.floor(shift))
        fsh = shift - ish
        row_a = np.roll(med_src[r], ish, axis=0)
        row_b = np.roll(med_src[r], ish + 1, axis=0)
        blended = row_a * (1 - fsh) + row_b * fsh
        # Feather left/right 6px edges so seam stays completely invisible
        arr[my0 + r, mx0 + 6:mx1 - 6] = blended[6:-6]

    # Subtle warm pulse on the red cross & recording phone screens
    rec = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.517, h * 0.59, 26, (235, 105, 38), 0.14 * rec)
    for (px, py) in [(0.20, 0.56), (0.41, 0.80), (0.76, 0.72), (0.93, 0.48)]:
        add_glow(arr, w * px, h * py, 16, (255, 240, 210), 0.10 * (0.4 + 0.6 * rec))
    return arr


# ---------------------------------------------------------------------------
# 2. world_garage: rising laundromat floor steam + workbench soldering smoke + distant sky drones
# ---------------------------------------------------------------------------
def cine_world_garage(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(7)
        laundry_puffs = [
            (0.51 + i * 0.032, (i * 0.17) % 1.0, 26 + (i % 3) * 10, 0.15 + (i % 2) * 0.04)
            for i in range(7)
        ]
        bench_puffs = [
            (0.18 + (i % 3) * 0.024, (i * 0.22) % 1.0, 18 + (i % 3) * 8, 0.17)
            for i in range(6)
        ]
        return {'laundry': laundry_puffs, 'bench': bench_puffs, 'rng': rng}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Rising laundromat steam from the exact floor washing-machine grate (x=50..72%, y=75%->46%)
    for (bx, ph, rad, amp) in ctx['laundry']:
        prog = (t + ph) % 1.0
        fade = math.sin(prog * math.pi)
        cx = (bx + math.sin(ang + ph * 6.28) * 0.018) * w
        cy = (0.76 - prog * 0.26) * h
        add_soft_puff(arr, cx, cy, rad * (0.8 + prog * 0.7), rad * (0.75 + prog * 0.6), (236, 232, 220), amp * fade)

    # Curling soldering smoke rising from the workbench (x=16..24%, y=62%->35%)
    for (bx, ph, rad, amp) in ctx['bench']:
        prog = (t + ph) % 1.0
        fade = math.sin(prog * math.pi)
        cx = (bx + math.sin(ang * 2 + ph * 6.28) * 0.014) * w
        cy = (0.61 - prog * 0.26) * h
        add_soft_puff(arr, cx, cy, rad * (0.7 + prog * 0.65), rad * (0.75 + prog * 0.5), (242, 236, 222), amp * fade)

    # Warm workbench lamp breathing + glowing laundromat light below
    lamp = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.125, h * 0.53, 46, (250, 185, 110), 0.14 * lamp)
    add_glow(arr, w * 0.61, h * 0.80, 90, (252, 238, 200), 0.09 * (0.4 + 0.6 * math.sin(ang + 1.2)))

    # Blinking orange lights on the distant drones & skyline outside the window (x=68..92%, y=23..48%)
    for idx, (dx, dy) in enumerate([(0.70, 0.25), (0.88, 0.27), (0.89, 0.34), (0.88, 0.49)]):
        b = 0.25 + 0.75 * (0.5 + 0.5 * math.sin(ang * 3.0 + idx * 1.6))
        add_glow(arr, w * dx, h * dy, 9, (245, 118, 34), 0.55 * b)
    return arr


# ---------------------------------------------------------------------------
# 3. prologue_garage: curling soldering smoke plume + glowing soldering spark + desk lamp
# ---------------------------------------------------------------------------
def cine_prologue_garage(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        puffs = [
            (0.325 + math.sin(i * 1.1) * 0.018, (i / 8.0), 28 + (i % 3) * 12)
            for i in range(8)
        ]
        return {'puffs': puffs}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Rising translucent steam curling up the exact drawn soldering smoke column (x=31..38%, y=64%->8%)
    for (bx, ph, rad) in ctx['puffs']:
        prog = (t + ph) % 1.0
        fade = math.sin(prog * math.pi)
        cx = (bx + prog * 0.03 + math.sin(ang * 2 + prog * 5.0) * 0.012) * w
        cy = (0.64 - prog * 0.56) * h
        add_soft_puff(arr, cx, cy, rad * (0.7 + prog * 0.8), rad * (0.85 + prog * 0.6), (244, 238, 224), 0.16 * fade)

    # Warm flickering soldering iron spark at the founder's hands (x=29.5%, y=69.5%)
    spark = 0.35 + 0.65 * (0.5 + 0.5 * math.sin(ang * 5.0)) * (0.6 + 0.4 * math.sin(ang * 11.0))
    add_glow(arr, w * 0.295, h * 0.695, 24, (255, 138, 42), 0.48 * spark)
    add_glow(arr, w * 0.295, h * 0.695, 7, (255, 238, 180), 0.62 * spark)

    # Soft breathing desk lamp glow (x=13%, y=38%)
    lamp = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.13, h * 0.39, 75, (255, 224, 170), 0.11 * lamp)
    return arr


# ---------------------------------------------------------------------------
# 4. cut_year_two: blinking server rack LEDs + travelling amber corridor-map routing pulses
# ---------------------------------------------------------------------------
def cine_year_two(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(2032)
        # Server rack bay in center: x=51.4%..57.8%, y=29%..64%
        leds = []
        for row in range(16):
            y = 0.30 + row * 0.021
            for col in range(3):
                x = 0.520 + col * 0.019 + rng.uniform(-0.003, 0.003)
                freq = int(rng.choice([1, 2, 3, 4]))
                ph = rng.uniform(0, 2 * math.pi)
                is_amber = rng.random() < 0.45
                leds.append((x, y, freq, ph, is_amber))
        # Orange corridor map nodes on right wall (x=69..95%, y=11..46%)
        map_nodes = [
            (0.74, 0.17), (0.81, 0.14), (0.89, 0.12), (0.93, 0.22),
            (0.84, 0.28), (0.76, 0.31), (0.71, 0.38), (0.82, 0.39), (0.91, 0.38),
        ]
        return {'leds': leds, 'nodes': map_nodes}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Blinking server rack status LEDs
    for (lx, ly, freq, ph, is_amber) in ctx['leds']:
        v = 0.5 + 0.5 * math.sin(ang * freq + ph)
        if v > 0.62:
            strength = ((v - 0.62) / 0.38) * 0.85
            col = (245, 130, 38) if is_amber else (78, 225, 165)
            add_glow(arr, w * lx, h * ly, 4.5, col, strength)

    # Travelling active-route amber pulses across the corridor map on the right wall
    for idx, (nx, ny) in enumerate(ctx['nodes']):
        wave = 0.5 + 0.5 * math.sin(ang * 2.0 - idx * 0.72)
        if wave > 0.55:
            s = ((wave - 0.55) / 0.45) * 0.42
            add_glow(arr, w * nx, h * ny, 14, (242, 118, 28), s)

    # Faint warm monitor screen glow on the 3 foreground monitors
    mon = 0.5 + 0.5 * math.sin(ang * 2.0 + 0.6)
    for (mx, my) in [(0.23, 0.63), (0.63, 0.56), (0.82, 0.56)]:
        add_glow(arr, w * mx, h * my, 48, (235, 240, 248), 0.055 * mon)
    return arr


# ---------------------------------------------------------------------------
# 5. cut_first_light: waking lunar relay satellites + rocket exhaust flame & water shimmer
# ---------------------------------------------------------------------------
def cine_first_light(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Exact 8 orange relay nodes encircling the Moon on the hangar wall display
        cx, cy = 0.742, 0.506
        rx, ry = 0.145, 0.295
        sats = []
        for k in range(8):
            a = -math.pi / 2 + k * (2 * math.pi / 8)
            sats.append((cx + math.cos(a) * rx, cy + math.sin(a) * ry, a))
        puffs = [(0.232 - i * 0.004, i / 7.0, 22 + (i % 3) * 10) for i in range(7)]
        return {'sats': sats, 'cx': cx, 'cy': cy, 'rx': rx, 'ry': ry, 'puffs': puffs}

    arr = base.copy()
    ang = 2 * math.pi * t

    # Luminous signal pulse travelling around the 8 lunar relay satellites (exact ring!)
    for k, (sx, sy, sa) in enumerate(ctx['sats']):
        # Sequential wake-up wave sweeping around the orbit
        diff = math.cos(ang - k * (2 * math.pi / 8))
        pulse = max(0.0, diff) ** 2
        base_glow = 0.25 + 0.75 * pulse
        add_glow(arr, w * sx, h * sy, 18 + 10 * pulse, (255, 132, 34), 0.68 * base_glow)
        add_glow(arr, w * sx, h * sy, 5, (255, 240, 195), 0.75 * pulse)

    # Travelling bright signal bead gliding along the orbital ring itself
    bx = ctx['cx'] + math.cos(-math.pi / 2 + ang) * ctx['rx']
    by = ctx['cy'] + math.sin(-math.pi / 2 + ang) * ctx['ry']
    add_glow(arr, w * bx, h * by, 14, (255, 175, 78), 0.65)

    # Rocket flame flicker on the left launch (x=24.3%, y=14%) + rising plume shimmer
    flame = 0.55 + 0.45 * math.sin(ang * 6.0) * math.cos(ang * 3.0)
    add_glow(arr, w * 0.243, h * 0.145, 22, (255, 155, 48), 0.75 * flame)
    add_glow(arr, w * 0.243, h * 0.145, 8, (255, 245, 210), 0.85 * flame)
    for (px, ph, rad) in ctx['puffs']:
        prog = (t + ph) % 1.0
        fade = math.sin(prog * math.pi)
        cx = (px - prog * 0.02 + math.sin(ang * 2 + ph * 6) * 0.008) * w
        cy = (0.20 + prog * 0.48) * h
        add_soft_puff(arr, cx, cy, rad * (0.6 + prog * 0.9), rad * (0.7 + prog * 0.6), (242, 232, 212), 0.14 * fade)

    # Subtle moonlight shimmer on wet hangar apron (bottom)
    sh = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.22, h * 0.86, 85, (245, 195, 135), 0.08 * sh)
    return arr


# ---------------------------------------------------------------------------
# 6. cut_s_year_two_night: warning lights climbing up the space elevator cable + twinkling stars
# ---------------------------------------------------------------------------
def cine_skyline_night(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Exact dotted cable line from (58.3%, 83%) climbing up to (67.2%, 11%)
        pts = []
        n_lights = 26
        for k in range(n_lights):
            u = k / (n_lights - 1)
            # Slight perspective curve matching the drawn line
            x = 0.583 + u * (0.672 - 0.583) + math.sin(u * math.pi) * 0.004
            y = 0.835 - u * (0.835 - 0.115)
            pts.append((x, y, u))
        rng = np.random.default_rng(2044)
        stars = [(rng.uniform(0.08, 0.92), rng.uniform(0.04, 0.52), rng.uniform(0, 6.28), int(rng.choice([1, 2, 3]))) for _ in range(28)]
        return {'pts': pts, 'stars': stars}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Sequential climbing pulse wave of aircraft warning lights ascending the cable into the clouds!
    for (lx, ly, u) in ctx['pts']:
        # Two smooth travelling waves climbing upward from u=0 -> u=1
        w1 = 0.5 + 0.5 * math.sin(2 * math.pi * (t * 2.0 - u * 1.4))
        peak = w1 ** 3
        rad = (9.5 - u * 4.5) * (0.85 + 0.45 * peak)
        add_glow(arr, w * lx, h * ly, rad, (255, 132, 36), 0.35 + 0.62 * peak)
        if peak > 0.55:
            add_glow(arr, w * lx, h * ly, max(2.2, rad * 0.32), (255, 240, 198), 0.7 * peak)

    # Subtle twinkling stars in the equatorial night sky
    for (sx, sy, ph, freq) in ctx['stars']:
        tw = (0.5 + 0.5 * math.sin(ang * freq + ph)) ** 2
        if tw > 0.45:
            add_glow(arr, w * sx, h * sy, 3.2, (242, 244, 250), 0.42 * tw)

    # Warm platform floodlight breathing at the derrick base
    fl = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.72, h * 0.81, 65, (255, 175, 92), 0.10 * fl)
    return arr


JOBS = [
    ('world_four_minutes', cine_four_minutes),
    ('world_garage', cine_world_garage),
    ('prologue_garage', cine_prologue_garage),
    ('cut_year_two', cine_year_two),
    ('cut_first_light', cine_first_light),
    ('cut_s_year_two_night', cine_skyline_night),
]

if __name__ == '__main__':
    print(f'Generating {len(JOBS)} seamless {FRAMES}-frame ({FRAMES/FPS:.1f}s) cinemagraph loops...')
    for name, fn in JOBS:
        build_video(name, fn)
    print('Done.')
