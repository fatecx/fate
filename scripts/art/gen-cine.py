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
import sys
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
# 4. cut_year_two: blinking server rack LEDs strictly inside the front rack bays
# ---------------------------------------------------------------------------
def cine_year_two(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(2032)
        # Strictly inside the front face of the server rack bays: x=51.1%..54.5%, y=28.5%..62.5%
        leds = []
        for row in range(15):
            y = 0.290 + row * 0.022
            for col in range(3):
                x = 0.513 + col * 0.0145 + rng.uniform(-0.002, 0.002)
                freq = int(rng.choice([1, 2, 3, 4]))
                ph = rng.uniform(0, 2 * math.pi)
                is_amber = rng.random() < 0.45
                leds.append((x, y, freq, ph, is_amber))
        return {'leds': leds}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Blinking server rack status LEDs strictly inside the front bays
    for (lx, ly, freq, ph, is_amber) in ctx['leds']:
        v = 0.5 + 0.5 * math.sin(ang * freq + ph)
        if v > 0.60:
            strength = ((v - 0.60) / 0.40) * 0.88
            col = (245, 130, 38) if is_amber else (78, 225, 165)
            add_glow(arr, w * lx, h * ly, 4.2, col, strength)

    # Faint warm monitor screen glow on the 3 foreground monitors
    mon = 0.5 + 0.5 * math.sin(ang * 2.0 + 0.6)
    for (mx, my) in [(0.23, 0.63), (0.63, 0.56), (0.82, 0.56)]:
        add_glow(arr, w * mx, h * my, 46, (235, 240, 248), 0.05 * mon)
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


def add_water_ripple(arr: np.ndarray, base: np.ndarray, x0f: float, y0f: float, x1f: float, y1f: float, t: float, amp: float = 2.6, waves: float = 5.0, circle_mask=None):
    """Gentle periodic horizontal water-ripple displacement strictly inside a water box (or optional circle mask)."""
    h, w, _ = arr.shape
    x0, x1 = max(2, int(w * x0f)), min(w - 2, int(w * x1f))
    y0, y1 = max(2, int(h * y0f)), min(h - 2, int(h * y1f))
    if x1 <= x0 + 6 or y1 <= y0 + 4:
        return
    ang = 2.0 * math.pi * t
    bh = y1 - y0
    bw = x1 - x0
    src = base[y0:y1, x0:x1]
    # Vertical feather at top/bottom edges so shoreline never tears
    vf = np.minimum(np.arange(bh), np.arange(bh)[::-1])
    v_alpha = np.clip(vf / max(1.0, min(14.0, bh * 0.22)), 0.0, 1.0)
    hf = np.minimum(np.arange(bw), np.arange(bw)[::-1])
    h_alpha = np.clip(hf / max(1.0, min(14.0, bw * 0.15)), 0.0, 1.0)
    for r in range(bh):
        frac = r / max(1, bh - 1)
        # Depth-scaled ripple: gentler near horizon, richer in foreground
        shift = math.sin(ang * 2.0 + frac * waves * 2.0 * math.pi) * amp * (0.35 + 0.65 * frac)
        ish = int(math.floor(shift))
        fsh = shift - ish
        row_a = np.roll(src[r], ish, axis=0)
        row_b = np.roll(src[r], ish + 1, axis=0)
        blended = row_a * (1.0 - fsh) + row_b * fsh
        a = v_alpha[r] * h_alpha
        if circle_mask is not None:
            cx, cy, cr = circle_mask
            xx = np.arange(x0, x1)
            dist = np.sqrt((xx - cx) ** 2 + (y0 + r - cy) ** 2)
            a = a * np.clip((cr - dist) / 10.0, 0.0, 1.0)
        a3 = a[:, None]
        arr[y0 + r, x0:x1] = arr[y0 + r, x0:x1] * (1.0 - a3) + blended * a3


def add_rain_streaks(arr: np.ndarray, drops, t: float, w: int, h: int, color=(232, 230, 222), alpha: float = 0.22):
    """Delicate seamless diagonal rain streaks."""
    for (bx, by, speed, length, dx) in drops:
        prog = (by + t * speed) % 1.0
        # Fade gently near top/bottom so wrap is invisible
        fade = math.sin(prog * math.pi)
        if fade < 0.08:
            continue
        x_start = int(((bx + prog * dx) % 1.0) * w)
        y_start = int(prog * h * 0.78)
        steps = max(4, int(length))
        for s in range(steps):
            px = x_start + int(s * dx * 2.2)
            py = y_start + s
            if 0 <= px < w and 0 <= py < h:
                fa = alpha * fade * (1.0 - abs(s / steps - 0.5) * 1.4)
                if fa > 0.01:
                    for c in range(3):
                        arr[py, px, c] = arr[py, px, c] * (1.0 - fa) + color[c] * fa


# ---------------------------------------------------------------------------
# 7. prologue_corridor: sky-rail shuttle beacon, delivery chute pulse, gentle city rain
# ---------------------------------------------------------------------------
def cine_prologue_corridor(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(101)
        drops = [(rng.uniform(0.02, 0.98), rng.uniform(0.0, 1.0), int(rng.choice([1, 2])), rng.uniform(10, 20), -0.022) for _ in range(55)]
        return {'drops': drops}

    arr = base.copy()
    ang = 2 * math.pi * t
    add_rain_streaks(arr, ctx['drops'], t, w, h, color=(238, 236, 228), alpha=0.20)
    # Blinking orange nav beacon on shuttle front nose (0.625, 0.205)
    b = 0.3 + 0.7 * (0.5 + 0.5 * math.sin(ang * 3.0))
    add_glow(arr, w * 0.625, h * 0.205, 11, (255, 130, 38), 0.75 * b)
    add_glow(arr, w * 0.625, h * 0.205, 4, (255, 240, 200), 0.70 * b)
    # Luminous parcel-drop pulse gliding down the orange vertical tube (x=0.576, y=0.28..0.76)
    py = 0.28 + t * 0.48
    fade = math.sin(t * math.pi)
    add_glow(arr, w * 0.576, h * py, 12, (255, 138, 42), 0.55 * fade)
    # Subtle pulse on the hanging orange parcel box at bottom of tube (0.575, 0.770)
    p = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.575, h * 0.770, 20, (245, 118, 34), 0.26 * p)
    return arr


# ---------------------------------------------------------------------------
# 8. prologue_dispatch: pulsing orange traffic arteries (Flats stays dark) + desk monitors
# ---------------------------------------------------------------------------
def cine_prologue_dispatch(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Detect actual bright orange artery pixels on the wall display (x=0.16..0.85, y=0.07..0.48),
        # explicitly excluding the dark gray unserved Flats trapezoid (x=0.20..0.45, y=0.30..0.49)
        rng = np.random.default_rng(102)
        nodes = [
            (0.49, 0.14), (0.55, 0.11), (0.61, 0.16), (0.68, 0.18), (0.74, 0.22),
            (0.51, 0.23), (0.58, 0.26), (0.64, 0.29), (0.72, 0.31), (0.79, 0.30),
            (0.53, 0.34), (0.62, 0.38), (0.70, 0.41), (0.77, 0.43), (0.57, 0.44),
            (0.32, 0.19), (0.39, 0.21), (0.45, 0.24),
        ]
        ph = [rng.uniform(0, 6.28) for _ in nodes]
        freq = [int(rng.choice([1, 2, 3])) for _ in nodes]
        return {'nodes': list(zip(nodes, ph, freq))}

    arr = base.copy()
    ang = 2 * math.pi * t
    for ((nx, ny), ph, freq) in ctx['nodes']:
        v = (0.5 + 0.5 * math.sin(ang * freq + ph)) ** 2
        if v > 0.30:
            add_glow(arr, w * nx, h * ny, 11 + 5 * v, (255, 132, 36), 0.52 * v)
            add_glow(arr, w * nx, h * ny, 3.5, (255, 232, 185), 0.55 * v)
    # Soft dispatcher desk monitor glows along y=0.55
    for idx, mx in enumerate([0.14, 0.25, 0.36, 0.65, 0.77, 0.88]):
        m = 0.45 + 0.55 * (0.5 + 0.5 * math.sin(ang + idx * 1.1))
        add_glow(arr, w * mx, h * 0.55, 34, (220, 232, 244), 0.08 * m)
    return arr


# ---------------------------------------------------------------------------
# 9. prologue_street: blinking courier motorbike taillight + overhead drone corridor beacons
# ---------------------------------------------------------------------------
def cine_prologue_street(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        drones = [
            (0.330, 0.112), (0.422, 0.164), (0.492, 0.205),
            (0.546, 0.232), (0.592, 0.260), (0.650, 0.295), (0.708, 0.326),
        ]
        puffs = [(i / 5.0) for i in range(5)]
        return {'drones': drones, 'puffs': puffs}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Motorbike taillight pulse at (0.176, 0.652)
    tail = 0.45 + 0.55 * (0.5 + 0.5 * math.sin(ang * 3.0))
    add_glow(arr, w * 0.176, h * 0.652, 18, (245, 72, 28), 0.70 * tail)
    add_glow(arr, w * 0.176, h * 0.652, 6, (255, 210, 150), 0.65 * tail)
    # Soft exhaust puff drifting left from motorbike muffler (0.10, 0.77)
    for ph in ctx['puffs']:
        prog = (t + ph) % 1.0
        fade = math.sin(prog * math.pi)
        add_soft_puff(arr, w * (0.10 - prog * 0.06), h * (0.77 - prog * 0.03), 16 + prog * 18, 12 + prog * 12, (232, 230, 224), 0.14 * fade)
    # Sequential blinking orange beacons down the diagonal overhead drone column
    for idx, (dx, dy) in enumerate(ctx['drones']):
        w_pulse = max(0.0, math.sin(ang * 2.0 - idx * 0.85)) ** 2
        rad = max(4.5, 9.0 - idx * 0.65)
        add_glow(arr, w * dx, h * dy, rad, (255, 122, 32), 0.30 + 0.65 * w_pulse)
    return arr


# ---------------------------------------------------------------------------
# 10. prologue_below: canyon of overhead delivery drones + courier taillight
# ---------------------------------------------------------------------------
def cine_prologue_below(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        drones = [
            (0.440, 0.125), (0.490, 0.285), (0.515, 0.415),
            (0.535, 0.515), (0.550, 0.600), (0.562, 0.675), (0.572, 0.745),
        ]
        return {'drones': drones}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Sequential wave pulsing down the overhead drone line
    for idx, (dx, dy) in enumerate(ctx['drones']):
        w_pulse = max(0.0, math.sin(ang * 2.0 - idx * 0.75)) ** 2
        rad = max(4.5, 11.5 - idx * 1.0)
        add_glow(arr, w * dx, h * dy, rad, (255, 126, 34), 0.25 + 0.70 * w_pulse)
        if w_pulse > 0.5:
            add_glow(arr, w * dx, h * dy, rad * 0.35, (255, 236, 195), 0.65 * w_pulse)
    # Warm glowing motorbike taillight bottom-left (0.055, 0.805)
    tail = 0.5 + 0.5 * math.sin(ang * 3.0)
    add_glow(arr, w * 0.055, h * 0.805, 22, (250, 96, 32), 0.65 * (0.45 + 0.55 * tail))
    add_glow(arr, w * 0.055, h * 0.805, 7, (255, 225, 168), 0.72 * (0.45 + 0.55 * tail))
    return arr


# ---------------------------------------------------------------------------
# 11. prologue_t_cape: launch-pad aviation beacons + wet coastal puddle ripples + low sun
# ---------------------------------------------------------------------------
def cine_prologue_t_cape(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        beacons = [(0.402, 0.258, 0.0), (0.402, 0.382, 1.5), (0.330, 0.445, 2.8), (0.740, 0.205, 0.8)]
        return {'beacons': beacons}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Wet coastal water shimmer strictly in the puddle & flats bands
    add_water_ripple(arr, base, 0.56, 0.70, 0.88, 0.83, t, amp=2.4, waves=4.0)
    add_water_ripple(arr, base, 0.04, 0.69, 0.52, 0.81, t, amp=1.8, waves=4.0)
    # Blinking red/orange aviation beacons on launch towers & hangar mast
    for (bx, by, ph) in ctx['beacons']:
        v = (0.5 + 0.5 * math.sin(ang * 2.0 + ph)) ** 2
        if v > 0.25:
            add_glow(arr, w * bx, h * by, 10, (245, 78, 30), 0.82 * v)
            add_glow(arr, w * bx, h * by, 3.5, (255, 232, 190), 0.75 * v)
    # Soft breathing warmth on the low orange sun (0.228, 0.445)
    sun = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.228, h * 0.445, 58, (250, 130, 44), 0.14 * sun)
    return arr


# ---------------------------------------------------------------------------
# 12. prologue_t_problem: glowing Earth halo, lander beacon, habitat dome lights, lunar stars
# ---------------------------------------------------------------------------
def cine_prologue_t_problem(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(202)
        stars = []
        # Sample twinkling stars strictly inside pure dark sky pixels (y=0.03..0.24)
        for _ in range(40):
            sx, sy = rng.uniform(0.03, 0.97), rng.uniform(0.03, 0.24)
            if abs(sx - 0.178) < 0.05 and abs(sy - 0.135) < 0.06:
                continue
            if base[int(sy * h), int(sx * w)].mean() < 55:
                stars.append((sx, sy, rng.uniform(0, 6.28), int(rng.choice([1, 2]))))
        return {'stars': stars}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Subtle starlight twinkle in black lunar sky
    for (sx, sy, ph, freq) in ctx['stars']:
        tw = (0.5 + 0.5 * math.sin(ang * freq + ph)) ** 2
        if tw > 0.45:
            add_glow(arr, w * sx, h * sy, 2.8, (235, 240, 255), 0.55 * tw)
    # Soft blue-white atmospheric halo around Earth (0.178, 0.135)
    eh = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.178, h * 0.135, 36, (150, 198, 250), 0.22 * (0.4 + 0.6 * eh))
    # Blinking orange beacon atop the lunar lander spire (0.552, 0.240)
    b = (0.5 + 0.5 * math.sin(ang * 3.0)) ** 2
    add_glow(arr, w * 0.552, h * 0.240, 11, (255, 128, 34), 0.85 * b)
    add_glow(arr, w * 0.552, h * 0.240, 3.8, (255, 240, 200), 0.80 * b)
    # Warm pulsing lights along the lunar dome airlocks & rover headlamp
    for idx, (lx, ly) in enumerate([(0.648, 0.682), (0.715, 0.692), (0.785, 0.692), (0.840, 0.672)]):
        g = 0.5 + 0.5 * math.sin(ang + idx * 0.9)
        add_glow(arr, w * lx, h * ly, 12, (255, 165, 68), 0.26 * (0.4 + 0.6 * g))
    add_glow(arr, w * 0.392, h * 0.812, 14, (255, 224, 155), 0.32 * (0.5 + 0.5 * math.sin(ang * 2.0)))
    return arr


# ---------------------------------------------------------------------------
# 13. prologue_s_dream: climber pulse ascending the space elevator tether + orbital ring beacons
# ---------------------------------------------------------------------------
def cine_prologue_s_dream(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        ring_beacons = [(0.585, 0.160, 0.0), (0.742, 0.036, 1.5), (0.742, 0.285, 3.1), (0.915, 0.175, 4.6)]
        return {'ring_beacons': ring_beacons}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Subtle equatorial horizon sea shimmer
    add_water_ripple(arr, base, 0.02, 0.86, 0.98, 0.95, t, amp=2.0, waves=5.0)
    # Two luminous climber pulses steadily ascending the exact tether at x=0.498 (y=0.80 -> 0.14)
    for offset in (0.0, 0.5):
        prog = (t + offset) % 1.0
        fade = math.sin(prog * math.pi)
        cy = 0.80 - prog * 0.66
        add_glow(arr, w * 0.498, h * cy, 14, (255, 130, 36), 0.72 * fade)
        add_glow(arr, w * 0.498, h * cy, 4.5, (255, 240, 200), 0.80 * fade)
    # Orbital ring station beacons
    for (bx, by, ph) in ctx['ring_beacons']:
        v = (0.5 + 0.5 * math.sin(ang * 2.0 + ph)) ** 2
        add_glow(arr, w * bx, h * by, 10, (255, 132, 38), 0.72 * v)
    # Low sun warm breath (0.140, 0.780)
    add_glow(arr, w * 0.140, h * 0.780, 68, (250, 128, 42), 0.14 * (0.5 + 0.5 * math.sin(ang)))
    return arr


# ---------------------------------------------------------------------------
# 14. cut_chute_launch: cold rival pod status LEDs pulsing down the wet boulevard + drizzle
# ---------------------------------------------------------------------------
def cine_chute_launch(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(104)
        drops = [(rng.uniform(0.05, 0.95), rng.uniform(0.0, 1.0), int(rng.choice([1, 2])), rng.uniform(9, 16), -0.015) for _ in range(42)]
        pods = [(0.635, 0.325), (0.505, 0.422), (0.422, 0.472), (0.382, 0.512), (0.352, 0.535)]
        return {'drops': drops, 'pods': pods}

    arr = base.copy()
    ang = 2 * math.pi * t
    add_rain_streaks(arr, ctx['drops'], t, w, h, color=(234, 236, 240), alpha=0.16)
    # Cold white-cyan corporate status pulse down the line of mounted Chute pods
    for idx, (px, py) in enumerate(ctx['pods']):
        v = (0.5 + 0.5 * math.sin(ang * 2.0 - idx * 0.9)) ** 2
        rad = max(5.0, 12.0 - idx * 1.4)
        add_glow(arr, w * px, h * py, rad, (175, 228, 255), 0.55 * v)
        add_glow(arr, w * px, h * py, rad * 0.35, (250, 252, 255), 0.65 * v)
    # Subtle wet streetlamp glow
    for (lx, ly) in [(0.455, 0.215), (0.385, 0.345)]:
        add_glow(arr, w * lx, h * ly, 26, (250, 236, 200), 0.12 * (0.6 + 0.4 * math.sin(ang)))
    return arr


# ---------------------------------------------------------------------------
# 15. cut_richmond_451: urgent red/orange fault strobes under malfunctioning shuttle
# ---------------------------------------------------------------------------
def cine_richmond_451(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        return {}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Urgent double-beat red/orange emergency strobe under the malfunctioning chassis
    s1 = max(0.0, math.sin(ang * 4.0)) ** 3
    s2 = max(0.0, math.sin(ang * 4.0 + 0.85)) ** 3
    strobe = max(s1, s2 * 0.85)
    add_glow(arr, w * 0.460, h * 0.155, 34, (245, 56, 28), 0.68 * strobe)
    add_glow(arr, w * 0.460, h * 0.155, 10, (255, 215, 165), 0.78 * strobe)
    # Alternating warning LEDs on port/starboard rotor nacelles
    left_b = max(0.0, math.sin(ang * 4.0)) ** 2
    right_b = max(0.0, math.sin(ang * 4.0 + math.pi)) ** 2
    add_glow(arr, w * 0.335, h * 0.125, 16, (255, 92, 32), 0.65 * left_b)
    add_glow(arr, w * 0.615, h * 0.145, 16, (255, 92, 32), 0.65 * right_b)
    # Subtle warm highlight pulse on the falling orange-banded parcel (0.515, 0.305)
    add_glow(arr, w * 0.515, h * 0.305, 30, (248, 128, 42), 0.16 * strobe)
    return arr


# ---------------------------------------------------------------------------
# 16. cut_meridian_ipo: falling risograph orange confetti + glowing broadcast wall & skyline
# ---------------------------------------------------------------------------
def cine_meridian_ipo(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(106)
        confetti = [
            (rng.uniform(0.04, 0.96), rng.uniform(0.0, 1.0), int(rng.choice([1, 2])),
             rng.uniform(4.5, 9.5), rng.uniform(3.0, 6.0), rng.uniform(0, 6.28), rng.random() < 0.75)
            for _ in range(34)
        ]
        skyline = [(rng.uniform(0.18, 0.86), rng.uniform(0.62, 0.78), rng.uniform(0, 6.28), int(rng.choice([1, 2]))) for _ in range(22)]
        return {'confetti': confetti, 'skyline': skyline}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Soft studio monitor glow across the giant broadcast wall
    g = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.50, h * 0.25, 180, (255, 244, 224), 0.06 * g)
    # Twinkling city skyline lights below the screens
    for (sx, sy, ph, freq) in ctx['skyline']:
        v = (0.5 + 0.5 * math.sin(ang * freq + ph)) ** 2
        if v > 0.5:
            add_glow(arr, w * sx, h * sy, 3.6, (255, 210, 130), 0.45 * v)
    # Seamless falling risograph burnt-orange & cream paper confetti fluttering downward
    for (bx, by, speed, cw, ch, ph, is_orange) in ctx['confetti']:
        prog = (by + t * speed) % 1.0
        fade = math.sin(prog * math.pi)
        if fade < 0.08:
            continue
        cx = int(((bx + math.sin(ang * 2.0 + ph) * 0.018) % 1.0) * w)
        cy = int(prog * h)
        # Fluttering tilt compresses height sinusoidally
        rh = max(1, int(round(ch * (0.35 + 0.65 * abs(math.sin(ang * 3.0 + ph))))))
        rw = max(2, int(round(cw)))
        col = (224, 102, 34) if is_orange else (245, 236, 214)
        y0, y1 = max(0, cy - rh), min(h, cy + rh)
        x0, x1 = max(0, cx - rw), min(w, cx + rw)
        if y1 > y0 and x1 > x0:
            a = 0.72 * fade
            for c in range(3):
                arr[y0:y1, x0:x1, c] = arr[y0:y1, x0:x1, c] * (1.0 - a) + col[c] * a
    return arr


# ---------------------------------------------------------------------------
# 17. cut_first_walk: live lunar screen luminescence + telepresence chest/controller LEDs
# ---------------------------------------------------------------------------
def cine_first_walk(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        return {}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Gentle live-feed screen luminosity breath on the lunar display (0.73, 0.48)
    scr = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.73, h * 0.48, 165, (235, 242, 250), 0.07 * scr)
    # Blinking orange telemetry beacon on the lunar robot's backpack (0.818, 0.432)
    b1 = 0.35 + 0.65 * (0.5 + 0.5 * math.sin(ang * 3.0))
    add_glow(arr, w * 0.818, h * 0.432, 13, (255, 132, 36), 0.68 * b1)
    add_glow(arr, w * 0.818, h * 0.432, 4.2, (255, 238, 195), 0.70 * b1)
    # Synced amber controller indicator on the woman's telepresence rig (0.510, 0.562)
    b2 = 0.35 + 0.65 * (0.5 + 0.5 * math.sin(ang * 3.0 - 0.5))
    add_glow(arr, w * 0.510, h * 0.562, 10, (255, 142, 44), 0.58 * b2)
    # Warm sun breath outside left window (0.145, 0.255)
    add_glow(arr, w * 0.145, h * 0.255, 56, (250, 128, 42), 0.13 * scr)
    return arr


# ---------------------------------------------------------------------------
# 18. cut_ring_alive: pulsing lunar relay network dots across the Moon + robotic hand screen
# ---------------------------------------------------------------------------
def cine_ring_alive(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Exact drawn orange relay dots on the giant Moon display
        nodes = [
            (0.620, 0.290), (0.760, 0.292), (0.812, 0.450),
            (0.765, 0.585), (0.672, 0.472), (0.585, 0.422), (0.550, 0.530),
        ]
        return {'nodes': nodes}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Sequential signal wake-up pulsing across the lunar relay network nodes
    for idx, (nx, ny) in enumerate(ctx['nodes']):
        v = (0.5 + 0.5 * math.sin(ang * 2.0 - idx * 0.9)) ** 2
        add_glow(arr, w * nx, h * ny, 16 + 8 * v, (255, 128, 34), 0.35 + 0.60 * v)
        add_glow(arr, w * nx, h * ny, 4.8, (255, 236, 192), 0.75 * v)
    # Warm pulsing backlight on the orange robotic-hand monitor bottom-right (0.88, 0.77)
    hm = 0.5 + 0.5 * math.sin(ang * 2.0 + 0.6)
    add_glow(arr, w * 0.88, h * 0.77, 92, (255, 138, 42), 0.16 * hm)
    # Distant launch rocket warning beacon left (0.125, 0.285)
    rb = (0.5 + 0.5 * math.sin(ang * 3.0)) ** 2
    add_glow(arr, w * 0.125, h * 0.285, 10, (255, 122, 34), 0.70 * rb)
    return arr


# ---------------------------------------------------------------------------
# 19. cut_s_hulls: blinking orange sea-boundary buoys + naval mast lights + dark ocean ripple
# ---------------------------------------------------------------------------
def cine_cut_s_hulls(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        buoys = [
            (0.145, 0.718), (0.242, 0.718), (0.340, 0.718), (0.440, 0.715),
            (0.542, 0.715), (0.642, 0.715), (0.742, 0.715), (0.832, 0.715), (0.912, 0.718),
        ]
        masts = [(0.192, 0.592), (0.334, 0.586), (0.452, 0.584), (0.608, 0.584), (0.892, 0.586)]
        return {'buoys': buoys, 'masts': masts}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Gentle dark-sea ripple across open water (avoiding left derrick x<0.16 and rail y>0.80)
    add_water_ripple(arr, base, 0.16, 0.63, 0.99, 0.79, t, amp=2.2, waves=5.0)
    # Rhythmic wave of amber warning buoys across the blockade line
    for idx, (bx, by) in enumerate(ctx['buoys']):
        v = (0.5 + 0.5 * math.sin(ang * 2.0 - idx * 0.55)) ** 2
        add_glow(arr, w * bx, h * by, 14, (255, 128, 34), 0.35 + 0.62 * v)
        add_glow(arr, w * bx, h * by, 4.2, (255, 240, 200), 0.75 * v)
    # Cold masthead blinkers on the gray hulls along the horizon
    for idx, (mx, my) in enumerate(ctx['masts']):
        v = (0.5 + 0.5 * math.sin(ang * 3.0 + idx * 1.4)) ** 2
        if v > 0.45:
            add_glow(arr, w * mx, h * my, 6.5, (255, 86, 56), 0.70 * v)
    # Subtle climber light gliding up the distant elevator cable at x=0.802
    cy = 0.58 - t * 0.52
    add_glow(arr, w * 0.802, h * cy, 8, (255, 148, 56), 0.55 * math.sin(t * math.pi))
    return arr


# ---------------------------------------------------------------------------
# 20. cut_s_buoys: six blinking orange boundary buoys + open channel ocean swell + warship mast
# ---------------------------------------------------------------------------
def cine_cut_s_buoys(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        buoys = [
            (0.415, 0.468), (0.480, 0.468), (0.616, 0.478),
            (0.680, 0.478), (0.753, 0.478), (0.816, 0.478),
        ]
        return {'buoys': buoys}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Gentle ocean swell ripples strictly across the open center water channel
    add_water_ripple(arr, base, 0.34, 0.53, 0.79, 0.90, t, amp=2.8, waves=6.0)
    # Alternating amber warning beacons atop all 6 drawn buoys
    for idx, (bx, by) in enumerate(ctx['buoys']):
        v = (0.5 + 0.5 * math.sin(ang * 2.0 + (idx % 2) * math.pi)) ** 2
        add_glow(arr, w * bx, h * by, 14, (255, 130, 34), 0.30 + 0.68 * v)
        add_glow(arr, w * bx, h * by, 4.5, (255, 240, 200), 0.78 * v)
    # Warship bridge masthead radar blinker (0.785, 0.215)
    wb = (0.5 + 0.5 * math.sin(ang * 3.0)) ** 2
    if wb > 0.4:
        add_glow(arr, w * 0.785, h * 0.215, 8, (255, 88, 52), 0.75 * wb)
    return arr


# ---------------------------------------------------------------------------
# 21. cut_s_flag: real wind-rippling Aurelia flag pinned at the flagpole + distant sea shimmer
# ---------------------------------------------------------------------------
def cine_cut_s_flag(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # Flag bounding box: flagpole at x=0.312, fly edge at x=0.588, y=0.04..0.50
        x0, x1 = int(w * 0.312), int(w * 0.592)
        y0, y1 = int(h * 0.042), int(h * 0.505)
        patch = base[y0:y1, x0:x1]
        # Mask flag cloth pixels: either rich burnt-orange OR white/dark triangle inside the orange field
        r, g, b = patch[:, :, 0], patch[:, :, 1], patch[:, :, 2]
        is_orange = (r - b > 45) & (r > 130)
        # Fill interior of flag silhouette per column (between top-most and bottom-most orange pixel)
        fh, fw = y1 - y0, x1 - x0
        mask = np.zeros((fh, fw), dtype=np.float32)
        for col in range(fw):
            ys = np.where(is_orange[:, col])[0]
            if len(ys) >= 2:
                mask[ys[0]:ys[-1] + 1, col] = 1.0
        # Soften mask edge slightly via PIL blur
        m_im = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=2.0))
        mask = np.array(m_im, dtype=np.float32) / 255.0
        return {'box': (x0, y0, x1, y1), 'mask': mask, 'patch': patch.copy()}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Distant sea shimmer along y=0.57..0.64
    add_water_ripple(arr, base, 0.02, 0.57, 0.98, 0.64, t, amp=1.6, waves=4.0)
    # Smooth wind-ripple traveling left-to-right across the cloth (pinned at x=0 on flagpole!)
    x0, y0, x1, y1 = ctx['box']
    patch = ctx['patch']
    mask = ctx['mask']
    fh, fw, _ = patch.shape
    yy, xx = np.mgrid[0:fh, 0:fw]
    u = xx / max(1.0, fw - 1.0)  # 0 at flagpole -> 1 at fly edge
    wave = np.sin(u * 2.2 * math.pi - ang * 2.0)
    dy = wave * (u ** 1.25) * 6.5
    # Subtle cloth shading highlight/shadow along wave crests
    shade = 1.0 + np.cos(u * 2.2 * math.pi - ang * 2.0) * (u ** 1.1) * 0.08
    src_y = np.clip(yy + dy, 0, fh - 1.001)
    y_lo = np.floor(src_y).astype(np.int32)
    y_hi = np.minimum(y_lo + 1, fh - 1)
    fy = (src_y - y_lo)[:, :, None]
    warped = patch[y_lo, xx] * (1.0 - fy) + patch[y_hi, xx] * fy
    warped = np.clip(warped * shade[:, :, None], 0, 255)
    # Also warp the alpha mask slightly with the cloth edge
    m_warped = mask[y_lo, xx] * (1.0 - fy[:, :, 0]) + mask[y_hi, xx] * fy[:, :, 0]
    m3 = (m_warped * np.clip(u * 8.0, 0.0, 1.0))[:, :, None]
    arr[y0:y1, x0:x1] = arr[y0:y1, x0:x1] * (1.0 - m3) + warped * m3
    # Distant space elevator base beacon at (0.726, 0.560)
    add_glow(arr, w * 0.726, h * 0.560, 8, (255, 132, 38), 0.50 * (0.4 + 0.6 * math.sin(ang * 2.0)))
    return arr


# ---------------------------------------------------------------------------
# 22. cut_s_empty_chair: ALEPH server monolith LEDs + mirrored reflections on dark table
# ---------------------------------------------------------------------------
def cine_cut_s_empty_chair(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        rng = np.random.default_rng(2046)
        leds = []
        # Strictly inside the dark central monolith: x=0.474..0.534, y=0.375..0.655
        for row in range(13):
            y = 0.378 + row * 0.022
            for col in range(3):
                x = 0.478 + col * 0.024 + rng.uniform(-0.002, 0.002)
                freq = int(rng.choice([1, 2, 3]))
                ph = rng.uniform(0, 6.28)
                is_amber = rng.random() < 0.65
                leds.append((x, y, freq, ph, is_amber))
        return {'leds': leds}

    arr = base.copy()
    ang = 2 * math.pi * t
    for (lx, ly, freq, ph, is_amber) in ctx['leds']:
        v = 0.5 + 0.5 * math.sin(ang * freq + ph)
        if v > 0.55:
            strength = ((v - 0.55) / 0.45) * 0.85
            col = (245, 128, 36) if is_amber else (120, 215, 240)
            add_glow(arr, w * lx, h * ly, 4.8, col, strength)
            # Mirrored soft reflection on the polished dark conference table below y=0.70!
            ry = 0.705 + (0.695 - ly) * 0.82
            if ry < 0.96:
                add_glow(arr, w * lx, h * ry, 7.5, col, strength * 0.34)
    return arr


# ---------------------------------------------------------------------------
# 23. cut_s_unmask: hypnotic synchronized pulse sweeping across ALEPH's 21 eye-ring screens
# ---------------------------------------------------------------------------
def cine_cut_s_unmask(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        # 3 rows x 7 columns of circular eye-rings across the curved amphitheater wall
        cols_x = [0.068, 0.212, 0.354, 0.498, 0.642, 0.785, 0.928]
        rows_y = [
            [0.095, 0.115, 0.130, 0.138, 0.130, 0.115, 0.095],
            [0.242, 0.268, 0.285, 0.292, 0.285, 0.268, 0.242],
            [0.395, 0.415, 0.428, 0.435, 0.428, 0.415, 0.395],
        ]
        eyes = []
        for r_idx in range(3):
            for c_idx in range(7):
                eyes.append((cols_x[c_idx], rows_y[r_idx][c_idx], c_idx, r_idx))
        return {'eyes': eyes}

    arr = base.copy()
    ang = 2 * math.pi * t
    for (ex, ey, ci, ri) in ctx['eyes']:
        # Calm, eerie outward thinking wave from center screen (col 3) outward
        dist = abs(ci - 3) * 0.65 + ri * 0.35
        v = (0.5 + 0.5 * math.sin(ang * 2.0 - dist)) ** 2
        add_glow(arr, w * ex, h * ey, 44, (255, 118, 30), 0.28 * v)
    return arr


# ---------------------------------------------------------------------------
# 24. world_first_drop: pneumatic chute light pulse + warm porch parcel glow + shuttle beacon
# ---------------------------------------------------------------------------
def cine_world_first_drop(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        return {}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Smooth luminous pulse descending the translucent orange pneumatic tube (x=0.620, y=0.42..0.80)
    py = 0.42 + t * 0.38
    fade = math.sin(t * math.pi)
    add_glow(arr, w * 0.620, h * py, 20, (255, 148, 52), 0.52 * fade)
    add_glow(arr, w * 0.620, h * py, 7, (255, 240, 200), 0.55 * fade)
    # Warm glow breathing on the orange parcel arriving at the porch (0.620, 0.80)
    p = 0.5 + 0.5 * math.sin(ang * 2.0)
    add_glow(arr, w * 0.620, h * 0.802, 28, (250, 125, 36), 0.25 * p)
    # Shuttle front-right beacon (0.822, 0.250)
    b = (0.5 + 0.5 * math.sin(ang * 3.0)) ** 2
    add_glow(arr, w * 0.822, h * 0.250, 11, (255, 136, 40), 0.70 * b)
    return arr


# ---------------------------------------------------------------------------
# 25. world_s_blockade: cabin lamp breath + blockade ship blinkers & sea ripple inside porthole
# ---------------------------------------------------------------------------
def cine_world_s_blockade(phase, base, w, h, t=0.0, ctx=None):
    if phase == 'init':
        ships = [(0.585, 0.355), (0.648, 0.352), (0.715, 0.352), (0.785, 0.352), (0.865, 0.355)]
        return {'ships': ships}

    arr = base.copy()
    ang = 2 * math.pi * t
    # Ocean ripple strictly inside the circular porthole water (center 0.71, 0.37, radius 0.225*w)
    add_water_ripple(arr, base, 0.50, 0.41, 0.93, 0.58, t, amp=2.2, waves=5.0,
                     circle_mask=(w * 0.71, h * 0.37, w * 0.22))
    # Tiny blinking lights on the 5 blockade ships through the porthole
    for idx, (sx, sy) in enumerate(ctx['ships']):
        v = (0.5 + 0.5 * math.sin(ang * 2.0 + idx * 1.1)) ** 2
        if v > 0.35:
            add_glow(arr, w * sx, h * sy, 7.5, (255, 125, 36), 0.72 * v)
    # Warm gentle breathing glow on the hanging orange cabin lamp (0.40, 0.16)
    lamp = 0.5 + 0.5 * math.sin(ang)
    add_glow(arr, w * 0.40, h * 0.17, 54, (255, 196, 118), 0.14 * lamp)
    return arr


JOBS = [
    ('world_four_minutes', cine_four_minutes),
    ('world_garage', cine_world_garage),
    ('prologue_garage', cine_prologue_garage),
    ('cut_year_two', cine_year_two),
    ('cut_first_light', cine_first_light),
    ('cut_s_year_two_night', cine_skyline_night),
    ('prologue_corridor', cine_prologue_corridor),
    ('prologue_dispatch', cine_prologue_dispatch),
    ('prologue_street', cine_prologue_street),
    ('prologue_below', cine_prologue_below),
    ('prologue_t_cape', cine_prologue_t_cape),
    ('prologue_t_problem', cine_prologue_t_problem),
    ('prologue_s_dream', cine_prologue_s_dream),
    ('cut_chute_launch', cine_chute_launch),
    ('cut_richmond_451', cine_richmond_451),
    ('cut_meridian_ipo', cine_meridian_ipo),
    ('cut_first_walk', cine_first_walk),
    ('cut_ring_alive', cine_ring_alive),
    ('cut_s_hulls', cine_cut_s_hulls),
    ('cut_s_buoys', cine_cut_s_buoys),
    ('cut_s_flag', cine_cut_s_flag),
    ('cut_s_empty_chair', cine_cut_s_empty_chair),
    ('cut_s_unmask', cine_cut_s_unmask),
    ('world_first_drop', cine_world_first_drop),
    ('world_s_blockade', cine_world_s_blockade),
]

if __name__ == '__main__':
    only = set(sys.argv[1:])
    todo = [(n, fn) for (n, fn) in JOBS if not only or n in only]
    print(f'Generating {len(todo)} seamless {FRAMES}-frame ({FRAMES/FPS:.1f}s) cinemagraph loops...')
    for name, fn in todo:
        build_video(name, fn)
    print('Done.')
