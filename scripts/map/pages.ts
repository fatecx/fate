import { byId, byStep, cast, chapters, checksFor, company, covers, entries, fmt, type Entry } from './model'
import { art, button, count, data, esc, face, icon, life, links, outcome, overline, pad, pct, seeds, title, witness } from './view'
import { fmtMoney, calendarFor } from '../../src/app/simhud'
import type { Effect } from '../../src/engine/effects'
import type { Pred } from '../../src/engine/predicates'
import type { SceneDef } from '../../src/content/schema'
import type { Group } from '../sim/playAudit'

// Shared with the map drawer in generate.ts.
declare function routePosition(seed: number, group: Group, key: string): number

const paragraph = (s?: string) => s ? `<p>${esc(s)}</p>` : ''
const rule = (p?: Pred) => p ? `<code>${esc(fmt.fmtPred(p))}</code>` : ''
const fold = (name: string, text: string, open=false) => text ? `<details class="fold" ${open?'open':''}>
  <summary>${name}${icon('down',16)}</summary><div class="inside">${text}</div></details>` : ''
const trial = (key: string, label='Try scene', style='dark') =>
  `<button class="btn ${style}" data-try="${key}">${icon('play',15)}${label}</button>`
const stepLink = (group: Group, key: string) => {
  const seed = data.audit.witnesses[group][key]
  const at = routePosition(seed, group, key)
  return at >= 0 ? button(`runs/${seed}/${at}`,'View path','route','quiet') : ''
}
function effects(fx: readonly Effect[]) {
  const flags = fx.filter(f => f.e==='flag' || f.e==='clearFlag')
  const changes = fx.filter(f => !['flag','clearFlag','end','enqueue','fuse'].includes(f.e))
  return (changes.length ? `<ul class="impact">${changes.map(f=>`<li>${esc(fmt.fmtEffect(f))}</li>`).join('')}</ul>` : '') +
    (flags.length ? `<div class="conditions">${flags.map(f=>`<code>${esc(fmt.fmtEffect(f))}</code>`).join('')}</div>` : '')
}
function answers(n: Entry, scene: SceneDef) {
  return scene.choices.map((c,i) => {
    const key = scene.id+'/'+i
    const seed = data.audit.witnesses.choices[key]
    const direct = c.goto ? [c.goto] : []
    for (const f of c.effects) {
      if (f.e === 'end') direct.push('end:'+f.ending)
      if (f.e === 'enqueue') direct.push(f.scene)
    }
    const targets = direct.map(id => byId.get(n.chapter.id + ':' + id)!)
    const reads = checksFor(n,c.effects).filter(m => !targets.includes(m))
    const cost = c.effects.some(f=>f.e==='treasury' && f.d<0)
    return `<details class="answer" ${i===0?'open':''}>
      <summary><span class="seq">${pad(i+1)}</span>${esc(c.label)}${icon('down',17)}</summary>
      <div class="inside">
        ${c.requires||cost ? `<div class="conditions">${overline('Available when')}${rule(c.requires)}${cost?'<code>Company cash ≥ $0</code>':''}</div>`:''}
        ${paragraph(c.result)}${effects(c.effects)}
        ${targets.length ? overline('Direct link') + links(targets) : '<small>The engine resolves the next scene from the queue and current conditions.</small>'}
        ${fold('Checked in ' + count(reads.length,'other scene'), links(reads))}
        <div class="inline-actions">${seed ? trial(n.id+'~'+i, 'Try this choice','line')+stepLink('choices',key) : '<small>Route unavailable</small>'}</div>
      </div></details>`
  }).join('')
}
function negotiation(n: Entry, s: SceneDef) {
  if (!s.confrontation) return ''
  const mods = s.axis?.startMods?.map((m,i) => `<p>${m.delta > 0?'+':''}${m.delta} · ${esc(m.reason)}</p>
    ${rule(m.when)}${stepLink('modifiers',s.id+'/'+i)}`).join('')
  const intro = `<p>Opening pressure ${s.axis?.start ?? 0}. Each move stays between −2 and +2.</p>${mods || ''}`
  return fold('Starting position', intro) + s.confrontation.map((b,i) =>
    fold('Round ' + (i+1) + ' · ' + esc(b.speaker ? fmt.name(b.speaker) : b.speakerLabel ?? 'The room'),
      `<p>${esc(b.prose)}</p><small>Pressure ${b.pull ?? -1}</small>` +
      b.displayOrder.map(j => {
        const p = b.prompts[j]
        const key = [s.id,i,j].join('/')
        return `<div class="exchange"><b>${esc(p.label)}</b>
          ${p.requires ? overline('Requires') + rule(p.requires) : ''}
          ${p.replySpeaker ? overline(fmt.name(p.replySpeaker)) : ''}${paragraph(p.reply)}<small>Swing ${(p.swing ?? 1)>0?'+':''}${p.swing ?? 1}</small>
          ${effects(p.effects ?? [])}<div class="inline-actions">${trial(n.id+'~'+i+'/'+j,'Try reply','line')}${stepLink('prompts',key)}</div></div>`
      }).join(''))).join('')
}
function framing(n: Entry) {
  const s=n.scene, c=n.chapter, e=n.ending
  const panels = (s?.screens ?? e?.screens ?? []).map((b,i) => fold('Film · ' + pad(i+1),
    (b.art ? `<div class="strip">${art(b.art)}</div>` : '') + paragraph(b.prose) +
    (b.vary ?? []).map((v,j) => rule(v.when) + paragraph(v.prose) + (v.art ? art(v.art) : '') +
      (s ? stepLink('variants',[s.id,i,j].join('/')) : '')).join(''))).join('')
  if (!s) return panels + fold('After the company', paragraph(e?.interlude?.prose) +
    (e?.interlude?.art ? `<div class="strip">${art(e.interlude.art)}</div>` : ''))
  const trigger = s.id === c.entry ? 'This is the first scene of the chapter.'
    : s.id === c.burnout ? 'Stress reaches 100 for the first time.'
    : s.id === c.insolvency ? 'The first week that closes with no money left.'
    : s.when ? (s.priority ? 'Priority draw.' : 'Weighted draw.') + ' Direct links can bring this scene forward.'
    : 'A previous choice leads directly here.'
  const prior = entries.filter(entry => entry.chapter === c && entry.scene?.choices.some(a =>
    a.goto === s.id || a.effects.some(f => f.e === 'enqueue' && f.scene === s.id)))
  const prologue = s.id === c.entry ? fold('Opening film', paragraph(c.dateline) +
    (c.prologue ?? []).map(p => (p.art ? `<div class="strip">${art(p.art)}</div>` : '') +
      (p.title ? overline(p.title) : '') + paragraph(p.prose)).join('')) : ''
  return prologue + fold('How it opens', paragraph(trigger) + rule(s.when) +
    (s.fuseEpochs ? paragraph('Deadline after ' + count(s.fuseEpochs,'week') + ' of game time.') : '') +
    (s.skipToWeek ? paragraph('Moves the company to week ' + s.skipToWeek + ' if earlier.') : '') +
    (prior.length ? overline('Directly linked from')+links(prior) : '')) +
    fold('Alternate lines', (s.vary ?? []).map((v,i)=> s.confrontation && !v.leadIn ? '' : rule(v.when) + paragraph(v.leadIn) + paragraph(v.prose) +
      (v.art?art(v.art):'') + stepLink('variants',s.id+'/'+i)).join('')) + panels
}
export function describe(n: Entry, mark: string, back: string) {
  const s = n.scene, e = n.ending, c = n.chapter
  const seed = witness(n)
  const at = routePosition(seed, s?'scenes':'endings', s?.id ?? c.id+'/'+e!.id)
  const frame = s?.art ?? s?.screens?.[0]?.art ?? e?.art
  // The historical report stores choice indexes. Choices were subsequently
  // rewritten and expanded, so only compare visits at a stable scene ID.
  const visits = s && data.sim ? data.sim.sceneStats[c.id+'/'+s.id]?.visits ?? 0 : undefined
  const other = entries.filter(target=> target.chapter===c && !!target.scene===!!s)
  const neighbor = (offset: number) => {
    const item=other[n.index+offset]
    return item ? button('scene/'+item.id,offset<0?'Previous':'Next',offset<0?'back':'arrow','quiet') : ''
  }
  return `<div class="crumbs">${button(back,'Back','back','quiet')}<div class="actions">${mark}
    ${button('script/'+n.id,'Script','script','quiet')}${button('map/'+n.id,'Map','map','quiet')}
    ${at>=0?trial(n.id,s?'Try scene':'View ending'):''}</div></div>
    <div class="inspect">
      <article class="story-text">
        ${frame ? `<div class="strip">${art(frame,true)}</div>` :
          s?.speaker ? `<button class="byline" data-go="cast/${s.speaker}" aria-label="${esc(fmt.name(s.speaker))}">${art(s.speaker,true)}</button>` : ''}
        ${overline([title(c.title),n.group,pad(n.index+1)].join('   /   '))}
        <h1>${title(n.title)}</h1>
        ${s?.speaker ? frame ? face(s.speaker) : `<button class="face" data-go="cast/${s.speaker}">${esc(fmt.name(s.speaker))} ${icon('arrow',14)}</button>` : ''}
        ${s?.leadIn?`<p class="lead-in">${esc(s.leadIn)}</p>`:''}
        ${s?.confrontation ? '' : paragraph(s?.prose ?? e?.prose)}${framing(n)}
        ${n.people.length?fold('People involved', `<div class="faces">${n.people.map(face).join('')}</div>`):''}
        ${visits !== undefined ? fold('Original simulation', paragraph(number(visits)+' visits to this scene in the original million biographies. The choices and rules have since changed.') +
          button('runs/archive/'+c.id,'Original results','route','quiet')) : ''}
        <div class="file-label">${esc(n.id)}</div>
      </article>
      <section class="decisions">
        ${s?.confrontation?`<h2>Negotiation</h2>${negotiation(n,s)}
          ${overline('After both replies')}${paragraph(s.prose)}
          ${fold('Alternate outcomes', (s.vary ?? []).map((v,i) => v.prose
            ? rule(v.when) + paragraph(v.prose) + stepLink('variants',s.id+'/'+i) : '').join(''))}`:''}
        ${s ? `<h2>${s.id==='s_vote_count'?'Vote outcomes':s.choices.length===1?'Transition':s.confrontation?'Final choices':'Choices'}</h2>${answers(n,s)}` : ''}
        ${e ? `<h2>Chapter outcome</h2><dl class="receipt"><dt>Outcome</dt><dd>${outcome(e)}</dd>
        <dt>Founder score bonus</dt><dd>${e.scoreBonus}</dd><dt>Years afterward</dt><dd>${e.skipYears??1}</dd></dl>
        ${overline('Choices leading here')}${links(entries.filter(i=>i.chapter===c && i.scene?.choices.some(o=>o.effects.some(f=>f.e==='end'&&f.ending===e.id))))}
        ${e.id==='bankrupt'?paragraph('Voluntary closure and repeated cash or stress crises can also close the company.'):''}`:''}
        ${at>=0?`<div class="trace">${button('runs/'+seed+'/'+at,'Follow this playthrough','route','quiet')}<small>Seed ${seed}</small></div>`:''}
      </section>
    </div><div class="pager"><div>${neighbor(-1)}</div><small>Script order</small><div>${neighbor(1)}</div></div>`
}

export function brief() {
  return `<div class="article">${button('story','Story','back','quiet')}
    <div class="heading">${overline('Game brief · 2031–2056')}</div>
    <h1>One founder. Three companies.</h1>
    <p class="intro">A founder starts an aerial delivery company above a laundromat in 2031. Twenty-five years later, what will they remember about the life they built?</p>
    <div class="strip wide">${art('prologue_street', true)}</div>
    <h2>What the player should feel</h2>
    <p>Each company should feel like the work of a lifetime. The player can believe in a company while doubting their own chances. Let that conviction show up in small decisions and in what the founder is willing to sacrifice.</p>
    <p>Even a founder who closes all three companies should have a life worth remembering. People remember deals and departures. A failed company stays in the record, and the founder lives with its consequences.</p>
    <h2>Across the years</h2>
    <p>Decisions move the story forward. Interludes carry the founder between ventures. The final retrospective looks back from the 25th anniversary. The time spent running each company depends on the path taken.</p>
    ${chapters.map((ch,i)=>`<button class="brief-chapter" data-go="story/${ch.id}">
      ${art(covers[ch.id])}<span>${overline('Chapter '+pad(i+1))}<b>${title(ch.title)}</b>${esc(ch.blurb ?? ch.tagline)}</span>${icon('arrow')}</button>`).join('')}
    <h2>The playable story</h2>
    <p>${count(entries.filter(i=>i.scene).length,'scene')}, ${count(cast.length,'character')} and ${count(entries.filter(i=>i.ending).length,'chapter ending')}. One biography carries relationships and reputation across all three ventures.</p>
    <div class="inline-actions">${trial(chapters[0].id+':'+chapters[0].entry,'Try the opening')}${button('rules','Mechanics','book','line')}</div>
    </div>`
}

export function rules() {
  const topics = [
    ['The clock', 'The week advances when the queue is empty. Reading takes no game time. At each weekly close, revenue arrives, operating expenses leave and stress rises. Some films advance the calendar without charging extra payroll.', 'h_entry'],
    ['Runway and insolvency', 'Runway is cash divided by weekly net spending. While cash is negative, spending choices close. The first week ending at zero cash or below opens a rescue. A second closes the company.', 'h_insolvency'],
    ['Stress and recovery', 'Stress starts at 15 for each company. Every operating week adds one point and arrears add another two. At 100, the founder faces burnout. Returning to 100 after resolving that crisis closes the chapter.', 't_burnout'],
    ['Reputation and funding', 'Reputation follows the founder between companies, from −10 to +10. Each point changes starting capital by 3%. The first 60 points of founder score contribute another 0.8% each. The final amount rounds to the nearest $5,000.', 's_entry'],
    ['Equity and control', 'New shares dilute existing stakes proportionally. June can back you for the deciding vote or ask for monthly reviews. It takes at least 55% to overrule her objection. An independent director can veto a personal job deal with Marcus.', 'h_board'],
    ['Negotiations', 'Each opponent pulls the bar before your reply. Your answer moves it again, between −2 and +2. The final position and your earlier commitments determine the terms on the table. A signed agreement can protect a right even after a loss.', 'h_june_term'],
    ['Board votes', 'Two allies among June, Omid, Priya and ALEPH can defeat the removal motion. Priya must actually hold the seat. A strong negotiation with Hale can reopen the file for a last appeal to ALEPH.', 't_coup_vote'],
    ['The treaty', 'Skyline needs Ambassador Okonkwo and two allies among Marcus, ALEPH, Chen and the smaller nations. Publishing the tear or granting a negotiated fare veto wins the smaller nations. They count once.', 's_vote_count'],
    ['Closing the record', 'Each exit adds its score bonus and two points per full company year. Decisions can also change the score. The ledger uses a fraction for tie-breaking based on chapters, reputation, weeks and closing cash. The next company starts with a fresh cap table.', 's_first_ride'],
  ]
  return `<div class="heading"><h1>Mechanics</h1>${button('brief','Game brief','book')}</div>
    <div class="reading"><div>
      <h2>Opening balances</h2>
      <p class="explain">Base amounts before reputation and founder score. Each company starts with the founder holding 100%.</p>
      ${chapters.map(c=>`<button class="opening" data-go="scene/${c.id}:${c.entry}">
        <span class="thumb">${art(covers[c.id])}</span><span>${title(c.title)}<small>${c.opening.burn.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})} weekly burn</small></span><b>${fmtMoney(c.opening.treasury)}</b>${icon('next',14)}</button>`).join('')}
      <h2>Achievements</h2>
      ${chapters.map(c=>fold(title(c.title) + ' · ' + c.achievements?.length, c.achievements?.map(a=>`<div class="badge-rule"><b>${esc(a.title)}</b>${paragraph(a.desc)}${rule(a.when)}${stepLink('achievements',c.id+'/'+a.id)}</div>`).join('') || '')).join('')}
    </div><div><h2>How the game works</h2>
      ${topics.map(([name,summary,key],i)=>{
        const item = byStep.get(key)
        return fold(name, paragraph(summary) + (item ? links([item]) : ''), i===0)
      }).join('')}
    </div></div>`
}

const number = (n: number) => n.toLocaleString('en-US')
export function point(seed: number, at: number) {
  const steps = life(seed)
  const { state, item, label } = steps[at]
  return `<div class="point-info"><span class="thumb">${art(item.art ?? covers[item.chapter.id], true)}</span>
    <div>${overline(calendarFor(state.epoch).monthYear+'  ·  '+title(item.chapter.title)+'  ·  '+(at+1)+' / '+steps.length)}
      <h3>${title(item.title)}</h3><p>${esc(label || 'Chapter ending')}</p>
      <small>Stress ${state.company.stress} · Cash ${fmtMoney(state.company.treasury)} · Reputation ${state.world.reputation}</small></div></div>
    <div class="inline-actions">${button('scene/'+item.id, 'Inspect','book','quiet')}${trial('@'+seed+'~'+at,item.ending?'View ending':'Try here','line')}</div>`
}
function chart(seed: number, at: number) {
  const steps = life(seed)
  const x = (i: number) => (1000*i/(steps.length-1)).toFixed(2)
  const lines = chapters.map((c,i) => {
    const start = steps.findIndex(p => p.item.chapter===c)
    const end = steps.findIndex(p => p.item.chapter===c && !!p.item.ending)
    const pts = steps.slice(start,end+1).map(({state},n) => x(start+n)+','+(104-state.company.stress)).join(' ')
    return `<polygon fill="#de662520" points="${x(start)},104 ${pts} ${x(end)},104"/>
      <polyline points="${pts}" fill="none" stroke="var(--orange)" stroke-width="2" vector-effect="non-scaling-stroke"/>
      ${i ? `<path d="M${x(start)} 3v101" stroke="#a6aaa9" stroke-dasharray="3 3"/>` : ''}`
  }).join('')
  return `<div class="track"><div class="graph-cap"><b>Stress across the biography</b><small>Move along the decisions to inspect a moment.</small></div>
    <div class="graph" style="--point:${x(at)}"><span>100</span><span>0</span>
      <svg aria-hidden="true" viewBox="0 0 1000 108" preserveAspectRatio="none">
        <path d="M0 4h1000M0 54h1000M0 104h1000" stroke="var(--line)"/>${lines}
      </svg>
      <i></i><input type="range" id="scrub" aria-label="Position in the playthrough" min="0" max="${steps.length-1}" value="${at}" data-seed="${seed}">
    </div><div class="point" id="position">${point(seed,at)}</div>
    <details class="journal"><summary>All decisions along this path ${icon('down',16)}</summary>
      <div class="trail">${steps.map(({item,label,key},i) => {
        const [scene, round, reply] = key.split('/')
        const caption = item.ending ? title(scene)+' · Ending' : title(item.title)+(reply ? ' · Round '+(+round+1) : '')
        return `<button data-moment="${i}" ${i===at?'aria-current="step"':''}>
          <span class="seq">${pad(i+1)}</span><span><small>${caption}</small>${label ? esc(label) : title(item.title)}</span>
        </button>`
      }).join('')}</div>
    </details>
  </div>`
}
export function simulations([, which, pos]: string[]) {
  const old = which==='archive'
  const run = data.audit
  const total = data.archive.lives
  const tabs = `<div class="heading"><h1>Simulations</h1>${button('sim','Detailed report','script')}</div>
    <div class="indexhead"><div class="switches">
      <button data-go="runs" aria-pressed="${!old}">Current game</button><button data-go="runs/archive" aria-pressed="${old}">Original million</button>
    </div></div>`
  if (old) {
    const ch = company(pos)
    const totals = ch.endings.map(e => ({e, visits:data.archive.endings[ch.id+'|'+e.id] ?? 0})).sort((a,b)=>b.visits-a.visits)
    return tabs + `<div class="archive"><div class="summary-text">${overline('Historical simulation · earlier rules')}
      <h2>${number(total)} biographies</h2>
      <p>Eight automated strategies played all three companies before the current negotiations and balance changes. These results describe that version of Fate.</p>
      <dl class="receipt"><dt>Two triumphs</dt><dd>${data.archive.twoTriumphs}</dd><dt>Three triumphs</dt><dd>${data.archive.allThreeTriumphs}</dd></dl>
      <div class="strip">${art('cut_s_empty_chair')}</div>
      </div>
      <section><div class="run-title"><h2>Chapter endings</h2>
        <label class="select"><select data-prefix="runs/archive/" aria-label="Chapter endings">${chapters.map(c=>`<option value="${c.id}" ${c===ch?'selected':''}>${title(c.title)}</option>`).join('')}</select>${icon('down',14)}</label>
      </div>${totals.map(({e,visits})=>`<button class="bar" data-go="scene/${ch.id}:end:${e.id}">
        <span>${title(e.title)}</span><small>${number(visits)} · ${esc(pct(visits,total))}</small>
        <i><b style="width:${100*visits/total}%"></b></i></button>`).join('')}
      <p class="explain">Choose a bar to read the current ending.</p></section></div>`
  }
  const seed = seeds.includes(Number(which)) ? Number(which) : seeds.includes(3) ? 3 : seeds[0]
  const steps = life(seed)
  const at = steps[Number(pos)] ? Number(pos) : 0
  const labels: Record<string,string> = { scenes:'Scenes',choices:'Choices',prompts:'Negotiation replies',endings:'Endings',variants:'Story variants',modifiers:'Opening modifiers',achievements:'Achievements' }
  return tabs + `<div class="coverage">
    <div class="summary-text">${overline('Branch coverage')}<h2>${number(run.last-run.first+1)} biographies</h2>
    <p>${number(run.transitions)} actions across sampled and targeted paths. This checks which branches can be reached. It cannot estimate how often players will take them.</p>
    <dl class="receipt">${Object.entries(run.summary).map(([key,status])=>`<dt>${labels[key] || esc(key)}</dt><dd>${status.reached} / ${status.total}</dd>`).join('')}</dl>
    </div><section>
      <div class="run-title"><h2>Explore a playthrough</h2>
      <label class="select"><select data-prefix="runs/" aria-label="Choose replay seed">${seeds.map(i=>`<option value="${i}" ${i===seed?'selected':''}>Seed ${i}</option>`).join('')}</select>${icon('down',14)}</label></div>
      <p class="explain">These ${seeds.length} recorded lives cover the individual branches. This path ends with the following outcomes.</p>
      <div class="outcomes">${steps.map(({item},i)=>item.ending?`<button data-go="runs/${seed}/${i}"><span>${title(item.chapter.title)}</span><b>${title(item.title)}</b></button>`:'').join('')}</div>
      ${chart(seed,at)}
    </section></div>`
}
