/** Isolated scene rehearsal. No player shell, login, save or network clients. */
import { CONTENT } from '../../src/content/world'
import { resolveScene } from '../../src/engine/live'
import { negotiationBeforeAnswer, negotiationStep, spendBlocked, visibleChoices, visiblePrompts } from '../../src/engine/reduce'
import { lockCopy } from '../../src/app/locks'
import { calendarFor } from '../../src/app/simhud'
import { type GameState, runwayWeeks } from '../../src/engine/types'
import { advance, byId, byStep, chapters, covers, entryAt, fmt } from './model'
import { art, button, data, esc, icon, life, overline, pad, title, witness } from './view'

const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const stake = (st: GameState) => Number((st.company.capTable.find(h=>h.who==='founder')?.pct ?? 0).toFixed(2))
function metrics(st: GameState, prior?: GameState) {
  const c = st.company
  const weeks = runwayWeeks(c)
  const values = [
    ['Cash', dollars.format(c.treasury), prior?.company.treasury !== c.treasury],
    ['Runway', c.treasury < 0 ? 'Arrears' : Number.isFinite(weeks) ? Math.max(0, Math.ceil(weeks))+' wk' : '∞', prior && weeks!==runwayWeeks(prior.company)],
    ['Stress', c.stress, prior?.company.stress !== c.stress],
    ['Reputation', st.world.reputation, prior?.world.reputation !== st.world.reputation],
    ['Your stake', stake(st)+'%', prior && stake(prior) !== stake(st)],
  ]
  return `<div class="metrics">${values.map(([name,value,changed])=>`<div ${prior&&changed?'class="changed"':''}><small>${name}</small><b>${value}</b></div>`).join('')}</div>`
}
function start(key: string) {
  const [id, choice] = key.split('~')
  if (id.startsWith('@')) {
    const seed = Number(id.slice(1))
    const step = life(seed)[Number(choice)]
    return { seed, st: step.state, highlight: String(step.index) }
  }
  const item = byId.get(id)!
  const target = choice === undefined ? '' : item.scene!.id+'/'+choice
  const seed = !target ? witness(item) : data.audit.witnesses[choice.includes('/')?'prompts':'choices'][target]
  const step = life(seed).find(p => target ? p.key === target : p.item === item)
  if (!step) throw new Error('The recorded path no longer reaches this scene.')
  return {seed, st:step.state, highlight:choice?.split('/').pop()}
}
type Frame = { state: GameState; index: number }
function renderScene(state: GameState, highlight?: string) {
  const item = entryAt(state)
  const c = item.chapter
  if (state.phase === 'complete') {
    return `<div class="still">${art(item.art,true)}</div>
      <section>${overline('Biography complete')}<h2>Founder score · ${state.ledger.founderScore}</h2>
      ${state.ledger.completed.map(e=>{
        const chapter = byStep.get(e.company+'/'+e.endingId)!
        return `<p>${title(chapter.chapter.title)}<br>${title(chapter.title)}</p>`
      }).join('')}
      ${button('runs','Explore another life','route','line')}</section>`
  }
  if (item.ending) {
    const end = item.ending
    return `<div class="still">${art(end.art ?? covers[c.id],true)}</div>
      <section>${overline('Chapter ending')}<h2>${title(end.title)}</h2>
      ${(end.screens ?? []).map(p=>`<p>${esc(p.prose)}</p>`).join('')}
      <p>${esc(end.prose)}</p>
      ${end.interlude ? overline('After the company')+`<p>${esc(end.interlude.prose)}</p>` : ''}
      <button class="btn dark" data-choice="-1">${state.chapter===chapters.length-1?'Close the record':'Next company'} ${icon('arrow')}</button></section>`
  }
  const s = resolveScene(item.scene!,state)
  const round = negotiationStep(state,s)
  const beat = s.confrontation?.[round]
  const who = beat ? beat.speaker : s.speaker
  const choices = beat?.prompts ?? s.choices
  const legal = beat ? visiblePrompts(CONTENT, state) : visibleChoices(CONTENT, state)
  const order = beat?.displayOrder ?? choices.map((_,i)=>i)
  const pressure = negotiationBeforeAnswer(state,s)
  const lines = beat ? [round === 0 && s.leadIn, beat.prose]
    : s.confrontation ? [s.prose] : s.screens?.map(p=>p.prose) ?? [s.leadIn, s.prose]
  let number = 0
  return `<div class="still">${art(beat?.art ?? s.art ?? s.screens?.[0]?.art ?? who ?? covers[c.id],true)}</div>
    <section>
    ${overline([who ? fmt.name(who) : beat?.speakerLabel, beat ? 'Round '+(round+1) : s.place].filter(Boolean).join(' · ') || item.group)}
    <h2>${title(s.title)}</h2>
    ${lines.map(line=>line?`<p>${esc(line)}</p>`:'').join('')}
    ${s.confrontation ? `<div class="pressure"><span>Pressure</span>${[-2,-1,0,1,2].map(v=>`<i class="${pressure===v?'here':''}"></i>`).join('')}<b>${pressure>0?'+':''}${pressure}</b></div>`:''}
    <div class="alternatives">${order.map(i => {
      const option = choices[i]
      const enabled = legal.includes(i)
      // The vote is settled before the tally. The reader only shows the result.
      if (!enabled && s.id === 's_vote_count') return ''
      let why = ''
      if (!enabled && !beat && spendBlocked(state, s.choices[i])) why = 'This company is in arrears.'
      else if (!enabled && option.requires) {
        const copy = lockCopy(option.requires, state, fmt.name)
        why = copy.closed.length ? 'Closed · ' + copy.closed.join(' · ') : 'Needs ' + copy.needs.join(' · ')
      }
      return `<button data-choice="${i}" ${enabled?'':'disabled'} class="${String(i)===highlight?'highlight':''}">
       ${enabled?`<span class="seq">${pad(s.confrontation ? ++number : i+1)}</span>`:icon('lock',15)}
       <span>${esc(option.label)}${why ? `<small>${esc(why)}</small>` : ''}</span>${enabled?icon('arrow',16):''}</button>`
    }).join('')}</div></section>`
}
export function play(dialog: HTMLDialogElement, key: string) {
  const stack: Frame[] = []
  const source = start(key)
  let state = source.st
  let response = false
  function paint() {
    const prior = stack.at(-1)
    const item = entryAt(state)
    let body: string
    if (prior && response) {
      const previous = entryAt(prior.state)
      const s = resolveScene(previous.scene!,prior.state)
      const beat = s.confrontation?.[negotiationStep(prior.state,s)]
      const prompt = beat?.prompts[prior.index]
      const choice = s.choices[prior.index]
      const text = prompt ? prompt.reply : choice.result
      const speaker = prompt ? prompt.replySpeaker ?? beat?.speaker : s.speaker
      const name = speaker ? fmt.name(speaker) : beat?.speakerLabel
      body = `<div class="still">${art(prompt?.replySpeaker ?? beat?.art ?? s.art ?? speaker ?? previous.art,true)}</div>
        <section>${overline(prompt ? 'Reply' + (name ? ' · '+name : '') : 'Outcome')}<h2>${esc((prompt ?? choice).label)}</h2>
          ${text?`<p>${esc(text)}</p>`:''}
          <button class="btn dark" data-continue>Continue ${icon('arrow')}</button>
        </section>`
    } else body = renderScene(state, stack.length ? undefined : source.highlight)
    dialog.innerHTML = `<div class="play-head"><span>Scene preview</span><small>In memory · Seed ${source.seed}</small>
      <button class="square" data-close aria-label="Close preview">${icon('close')}</button></div>
      <div class="play-date">${overline(title(item.chapter.title)+'  /  '+calendarFor(state.epoch).monthYear)}</div>
      ${metrics(state,prior?.state)}<div class="play-body" aria-live="polite">${body}</div>
      <div class="play-end">
         <button class="btn quiet" data-undo ${prior?'':'disabled'}>${icon('back',16)} Undo</button>
         <button class="btn quiet" data-reset ${prior?'':'disabled'}>${icon('turn',16)} Reset</button>
         ${button('scene/'+(response && prior?entryAt(prior.state):item).id,'Inspect','book','quiet')}
      </div>`
    dialog.scrollTop=0
    // Read from the scene title first. A keyboard user can then tab to any legal reply.
    const heading = dialog.querySelector('h2')!
    heading.tabIndex = -1
    heading.autofocus = true
    if (dialog.open) heading.focus({preventScroll:true})
  }
  dialog.onclick = e => {
    const b = (e.target as Element).closest('button')
    if (!b || b.disabled) return
    if (b.hasAttribute('data-continue')) response = false
    else if (b.hasAttribute('data-reset')) {
      state = source.st
      stack.length = 0
      response = false
    } else if (b.hasAttribute('data-undo')) {
      state = stack.pop()!.state
      response = false
    } else if (b.dataset.choice !== undefined) {
      const index = Number(b.dataset.choice)
      const scene = entryAt(state).scene
      const next = advance(state,index)
      stack.push({state,index})
      response = !!scene && (!!scene.confrontation?.[negotiationStep(state,scene)] || !!scene.choices[index].result)
      state = next
    } else return
    paint()
  }
  dialog.onclose = () => {
    if (dialog.open) return
    dialog.onclick = null
    dialog.replaceChildren()
  }
  paint()
  dialog.showModal()
}
