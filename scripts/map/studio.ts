import { acts, byId, cast, chapters, company, covers, entries, normalize, person, type Entry } from './model'
import { $, art, button, count, esc, icon, illustration, local, outcome, pad, title, type Icon } from './view'
import { describe, brief, point, rules, simulations } from './pages'
import { play } from './preview'

// The existing map, editor, report and libraries share this document.
declare function showTool(page: string): void
declare function stopMusic(): void

const root = $('workbench')
const bar = $('studioBar')
const search = $<HTMLDialogElement>('find')
const preview = $<HTMLDialogElement>('preview')
const host = window.parent !== window && location.href.startsWith('about:srcdoc') ? window.parent : window
const tools = new Map<string, string>([['map', 'Story map'], ['script', 'Script'], ['art', 'Artwork'], ['music', 'Music'], ['sim', 'Simulation report']])
const saved = new Set((local.get('marks') || '').split(' ').filter(id => byId.has(id)))
let recent = (local.get('recent') || '').split(' ').filter(id => byId.has(id))
let lastStory = 'story'
let current = ''
const offsets = new Map<string, number>()
const opened = new Map<string, boolean[]>()
function path() {
  const hash = host.location.hash.slice(1)
  return /^[a-z0-9_:/-]+$/i.test(hash) ? hash : 'story'
}
const nav = [['story', 'Story'], ['cast', 'Cast'], ['rules', 'Mechanics'], ['runs', 'Simulations']]
const library = [['script', 'Script'], ['art', 'Artwork'], ['music', 'Music'], ['map', 'Story map'], ['brief', 'Game brief']]
const menu = (routes: string[][]) => routes.map(([key, label]) =>
  `<button data-go="${key}">${icon(key === 'brief' ? 'book' : key as Icon)}${label}</button>`).join('')

function navigation(page: string) {
  const selected = page === 'scene' || page === 'map' ? 'story' : page === 'sim' ? 'runs' : page
  bar.innerHTML = `<div class="rail">
    <button class="brand" data-go="story" aria-label="Fate Studio home"><i class="sigil"></i><b>FATE, INC.</b><span>Studio</span></button>
    <nav aria-label="Fate Studio">
      ${nav.map(([id, label]) => `<button data-go="${id === 'story' ? lastStory : id}" ${selected === id ? 'aria-current="page"' : ''}>${label}</button>`).join('')}
      <div class="library"><button id="libToggle" aria-expanded="false" aria-controls="shelf" ${['art','music','script','brief'].includes(page) ? 'aria-current="page"' : ''}>Library ${icon('down',14)}</button>
      <div id="shelf" hidden>${menu(library)}</div></div>
    </nav>
    <div class="rail-end"><button class="finder" aria-label="Search Studio" data-find>${icon('search',17)}<span>Search</span><kbd>${navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</kbd></button>
      <button class="square booklist" aria-label="Saved scenes" title="Saved scenes" data-go="saved" ${page === 'saved' ? 'aria-current="page"' : ''}>${icon('mark',19)}</button>
    </div></div>`
}
function toggleLibrary(open: boolean) {
  $('shelf').hidden = !open
  $('libToggle').setAttribute('aria-expanded', String(open))
}
function bookmark(n: Entry) {
  const label = saved.has(n.id) ? 'Remove bookmark' : 'Bookmark scene'
  return `<button class="square pin" data-pin="${n.id}" aria-pressed="${saved.has(n.id)}" title="${label}" aria-label="${label} · ${title(n.title)}">${icon('mark',17)}</button>`
}
function row(n: Entry, context = '') {
  const s = n.scene
  const kind = s?.confrontation ? 'Negotiation' : s?.kind === 'cutscene' ? 'Film' : s?.kind === 'bridge' ? 'Bridge'
    : n.ending ? 'Ending' : s?.id === 's_vote_count' ? 'Vote result' : s?.stakes === 'reckoning' ? 'Reckoning'
    : s?.choices.length === 1 ? 'Transition' : 'Decision'
  const description = n.ending ? outcome(n.ending) : s!.choices.length > 1
    ? count(s!.choices.length, s?.id === 's_vote_count' ? 'outcome' : 'choice') : 'Continue'
  const whom = person(s?.speaker ?? s?.confrontation?.[0]?.speaker)
  return `<div class="entry">
    <button class="row" data-go="scene/${n.id}">
      <span class="seq">${pad(n.index+1)}</span>
      <span class="thumb">${illustration(n)}</span>
      <span class="entry-name"><b>${title(n.title)}</b>
        <small>${context || n.group}${whom ? ' · ' + esc(whom.name) : ''}</small></span>
      <span class="entry-kind ${s?.confrontation ? 'copper' : ''}">${kind}</span>
      <span class="entry-count">${description}</span>${icon('next', 15)}
    </button>${bookmark(n)}</div>`
}
function heading(name: string, actions = '', label = '') {
  return `<div class="heading"><div>${label ? `<div class="overline">${label}</div>` : ''}<h1>${name}</h1></div><div class="actions">${actions}</div></div>`
}
function story([, id, filter, section]: string[]) {
  const ch = company(id)
  const mode = filter === 'negotiations' || filter === 'endings' ? filter : 'scenes'
  const group = mode === 'scenes' && acts[Number(section)-1] ? section : ''
  const active = chapters.indexOf(ch)
  const cards = chapters.map((c, i) => {
    const choices = c.scenes.reduce((sum, s) => sum + s.choices.length, 0)
    const route = 'story/' + c.id + '/' + mode + (group ? '/' + group : '')
    return `<button class="chapter" data-go="${route}" aria-pressed="${ch === c}" aria-controls="index">
      ${art(covers[c.id],true)}<span class="chapter-ink"></span>
      <span class="chapter-name"><small>Chapter ${pad(i+1)}</small><strong>${title(c.title)}</strong>
        <span>${count(c.scenes.length,'scene')}<i></i>${count(choices, 'choice')}<i></i>${count(c.endings.length, 'ending')}</span>
      </span>
      <span class="chapter-select">${icon('down',19)}</span>
    </button>`
  }).join('')
  const items = entries.filter(n => n.chapter === ch)
  const tabs: [string, string, Entry[]][] = [
    ['scenes', 'Scenes', items.filter(n => n.scene)],
    ['negotiations', 'Negotiations', items.filter(n => n.scene?.confrontation)],
    ['endings', 'Endings', items.filter(n => n.ending)],
  ]
  const tab = tabs.find(t => t[0] === mode) ?? tabs[0]
  const scenes = tab[2].filter(n => mode !== 'scenes' || !group || n.group === acts[+group-1])
  return heading('The founder’s journey', button('brief','Game brief','book','quiet') + button('map/' + ch.id,'Story map','map','dark')) +
    `<div class="chapters">${cards}</div>
    <div class="timeline" style="--chapter:${active}" aria-label="25 years from 2031 to 2056">
      <span>2031</span><b></b>${chapters.map((c, i) => `<i style="--i:${i}" class="${ch===c?'active':''}"></i>`).join('')}<span>2056</span>
    </div>
    <section id="index" aria-label="${title(ch.title)}">
      <div class="indexhead"><h2>${title(ch.title)}</h2>
      <div class="switches">${tabs.map(([key,name,all]) => `<button data-go="story/${ch.id}/${key}" aria-pressed="${tab[0]===key}">${name} <span>${all.length}</span></button>`).join('')}</div>
      ${mode === 'scenes' ? `<label class="select">${icon('filter',16)}<select id="act" data-prefix="story/${ch.id}/scenes/" aria-label="Filter by act"><option value="">All acts</option>
      ${acts.map((name,i) => `<option value="${i+1}" ${group === String(i+1) ? 'selected' : ''}>${name}</option>`).join('')}</select>${icon('down',14)}</label>` : ''}
      </div>
      <div class="rows">${scenes.map(n=>row(n)).join('')}</div>
    </section>`
}

function collection(items: Entry[]) {
  return `<div class="rows">${items.map(n => row(n, title(n.chapter.title) + ' · ' + n.group)).join('')}</div>`
}
function castView(id?: string) {
  const character = person(id)
  const related = (who: string) => entries.filter(n => n.people.includes(who))
  if (character) {
    const items = related(character.id)
    return button('cast', 'Cast', 'back', 'quiet') +
      `<div class="profile"><div class="headshot">${art(character.id, true)}</div><div>
      <div class="overline">${esc(character.role)}</div><h1>${esc(character.name)}</h1>
      <p>${esc(character.blurb)}</p><p class="private"><b>Private motivation</b>${esc(character.hiddenTrait)}</p></div></div>
      <h2 class="sectionhead">Linked scenes <span>${items.length}</span></h2>${collection(items)}`
  }
  const group = chapters.find(c => c.id === id)
  const cards = cast.map(c => ({ c, items: related(c.id) })).filter(({items}) => !group || items.some(i => i.chapter===group))
  return heading('Cast', `<label class="select"><select aria-label="Show cast from" data-prefix="cast/"><option value="">All chapters</option>
    ${chapters.map(c => `<option value="${c.id}" ${group===c?'selected':''}>${title(c.title)}</option>`).join('')}</select>${icon('down',16)}</label>`, count(cards.length,'character')) +
    `<div class="people">${cards.map(({c,items}) => `<button data-go="cast/${c.id}"><span>${art(c.id)}</span><b>${esc(c.name)}</b><small>${esc(c.role)}</small>
      <em>${count(items.length,'linked scene')}</em></button>`).join('')}</div>`
}

function bookmarks() {
  const items = [...saved].reverse().map(id => byId.get(id)!)
  return heading('Saved scenes',button(lastStory, 'Browse story', 'book'), 'On this device') +
    (items.length ? collection(items) : `<div class="empty">${icon('mark',30)}<h2>Save a scene to review later</h2>
      <p>Use the bookmark beside any scene or ending. Saved items stay in this browser.</p></div>`)
}


function find(text = '') {
  const term = normalize(text)
  const list = $('hits')
  const matches: Array<{ target: string; label: string; caption: string; image: string; priority: number }> = []
  const score = (name: string, id: string, extra: string) => {
    const s = normalize(name)
    if (term === id || term === s || term === id.split(':').pop()) return 1
    if (s.startsWith(term)) return 2
    return s.includes(term) || id.includes(term) ? 3 : extra.includes(term) ? 4 : 0
  }
  for (const p of cast) {
    const priority = term ? score(p.name, p.id, normalize(p.role + ' ' + p.blurb)) : 0
    if (priority) matches.push({ priority, target: 'cast/'+p.id, label: esc(p.name), caption: esc(p.role), image: art(p.id) })
  }
  const defaults = recent.length ? recent : chapters.map(c => c.id + ':' + c.entry)
  for (const n of entries) {
    const priority = term ? score(n.title,n.id,n.search) : defaults.indexOf(n.id)+1
    if (priority) matches.push({ priority, target: 'scene/'+n.id, label: title(n.title),
      caption: title(n.chapter.title) + ' · ' + n.group + ' · ' + (n.scene?.id || n.ending!.id), image: illustration(n) })
  }
  list.innerHTML = `<div class="overline">${term ? count(matches.length,'result') : recent.length ? 'Recently opened' : 'Chapter openings'}</div>` +
    matches.sort((a,b) => a.priority-b.priority).map(({target,label,caption,image}) =>
      `<button class="hit" data-go="${target}"><span class="thumb">${image}</span><span>${label}<small>${caption}</small></span>${icon('arrow',16)}</button>`).join('') +
    (matches.length ? '' : '<p class="nothing">Try a scene title, a line of dialogue or a character’s name.</p>')
  list.scrollTop = 0
  highlight(0)
}
let selected = 0
function highlight(i: number) {
  const results = $('hits').querySelectorAll<HTMLElement>('.hit')
  if (!results.length) return
  selected = (i+results.length)%results.length
  results.forEach((e,j) => e.classList.toggle('selected', selected === j))
  if (selected === 0) $('hits').scrollTop = 0
  else results[selected].scrollIntoView({block:'nearest'})
}
function openSearch() {
  search.innerHTML = `<div class="findtop">${icon('search',21)}<input autofocus type="search" autocomplete="off" aria-label="Find a scene or character" placeholder="Find a scene, line or character">
    <button class="square" data-close aria-label="Close search">${icon('close')}</button></div><div id="hits"></div>`
  const input = search.querySelector('input')!
  input.oninput = () => find(input.value)
  input.onkeydown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      highlight(selected + (e.key === 'ArrowDown' ? 1 : -1))
    }
    if (e.key === 'Enter') $('hits').querySelector<HTMLButtonElement>('.selected')?.click()
  }
  find()
  search.showModal()
  input.focus()
}

function visit(route: string) {
  if (search.open) search.close()
  if (preview.open) preview.close()
  if (route === path()) { render(false); return }
  host.location.hash = route
}

function tool(page: string, id: string) {
  $('toolBack').innerHTML = icon('back',17) + ' Back'
  $('toolBack').onclick = () => visit(byId.has(id) ? 'scene/' + id : page === 'sim' ? 'runs' : lastStory)
  $('toolTitle').textContent = tools.get(page)!
  const input = $<HTMLInputElement>('q')
  input.value = ''
  input.dispatchEvent(new Event('input'))
  $('stage').scrollTo(0,0)
  if (page === 'map') {
    const ch = company(id?.split(':')[0])
    document.querySelector<HTMLButtonElement>(`#tabs [data-ch="${id ? ch.id : 'all'}"]`)?.click()
    const entry = byId.get(id)
    const target = entry?.id ?? ch.id + ':' + ch.entry
    const node = document.querySelector<HTMLElement>(`.node[data-id="${CSS.escape(target)}"]`)
    if (entry) node?.click()
    else node?.scrollIntoView({ block: 'center', inline: 'center' })
  }
  if (page === 'script' && byId.has(id)) {
    const n = byId.get(id)!
    const anchor = n.scene?.id ?? n.chapter.id + '-' + n.ending!.id
    $('s-' + anchor)?.scrollIntoView({block:'start'})
  }
}
function render(restore = true) {
  if (search.open) search.close()
  if (preview.open) preview.close()
  const nextPath = path()
  const parts = nextPath.split('/')
  const [page, id] = parts
  if (current && !root.hidden) {
    offsets.set(current, root.scrollTop)
    if (current.startsWith('scene/')) opened.set(current, Array.from(root.querySelectorAll('details'), d => d.open))
  }
  const sameIndex = current.startsWith('story') && page === 'story'
  const from = current
  current = nextPath
  if (page === 'story') lastStory = nextPath
  const inTools = tools.has(page)
  const selected = byId.get(id)
  const selectedPage = page === 'scene' && !selected ? 'story' : page
  root.hidden = inTools
  showTool(inTools ? page : '')
  navigation(selectedPage)
  document.body.dataset.view = page
  if (inTools) {
    tool(page, id)
    return
  }
  let html: string
  if (page === 'cast') html = castView(id)
  else if (page === 'saved') html = bookmarks()
  else if (page === 'scene' && selected) {
    recent = [selected.id, ...recent.filter(k => k !== selected.id)].slice(0, 8)
    local.set('recent', recent.join(' '))
    const source = from.split('/')[0]
    const back = ['cast','saved','runs','rules','brief'].includes(source) ? from :
      company(lastStory.split('/')[1]) === selected.chapter ? lastStory : 'story/' + selected.chapter.id
    html = describe(selected, bookmark(selected), back)
  }
  else if (page === 'brief') html = brief()
  else if (page === 'rules') html = rules()
  else if (page === 'runs') html = simulations(parts)
  else html = story(page === 'story' ? parts : [])
  root.innerHTML = `<div class="sheet ${sameIndex?'switch':'enter'}">${html}</div>`
  const savedFolds = opened.get(current)
  if (savedFolds) root.querySelectorAll('details').forEach((d,i) => { d.open = savedFolds[i] })
  const previous = sameIndex && id ? from : current
  root.scrollTop = restore ? offsets.get(previous) ?? 0 : 0
  if (from) root.focus({ preventScroll:true })
  const journal = root.querySelector<HTMLDetailsElement>('.journal')
  if (journal) journal.ontoggle = () => { if (journal.isConnected && journal.open) syncPosition() }
  if (page === 'runs' && id !== 'archive') syncPosition()
}

function syncPosition() {
  const range = $<HTMLInputElement>('scrub')
  const trail = root.querySelector<HTMLElement>('.trail')!
  const target = trail.children[Number(range.value)] as HTMLElement
  trail.querySelector('[aria-current]')?.removeAttribute('aria-current')
  target.setAttribute('aria-current','step')
  range.setAttribute('aria-valuetext',target.innerText.trim())
  if (trail.clientHeight) trail.scrollTop = target.offsetTop - (trail.clientHeight - target.offsetHeight)/2
}

document.addEventListener('click', e => {
  const target = e.target as Element
  if (target.closest('#libToggle')) { toggleLibrary($('shelf').hidden); return }
  toggleLibrary(false)
  if (target.closest('[data-close]')) { target.closest('dialog')?.close(); return }
  if (target.closest('[data-find]')) { openSearch(); return }
  const moment = target.closest<HTMLElement>('[data-moment]')
  if (moment) {
    const range = $<HTMLInputElement>('scrub')
    range.value = moment.dataset.moment!
    range.dispatchEvent(new Event('input',{bubbles:true}))
    return
  }
  const button = target.closest<HTMLElement>('[data-go],[data-pin],[data-try]')
  if (!button) return
  const { go, pin, try: tryKey } = button.dataset
  if (go) visit(go)
  if (pin) {
    saved.has(pin) ? saved.delete(pin) : saved.add(pin)
    local.set('marks', [...saved].join(' '))
    if (current === 'saved') render()
    else {
      button.outerHTML = bookmark(byId.get(pin)!)
      root.querySelector<HTMLElement>(`[data-pin="${pin}"]`)?.focus({preventScroll:true})
    }
  }
  if (tryKey) { stopMusic(); play(preview, tryKey) }
})
root.addEventListener('input', e => {
  const range = e.target as HTMLInputElement
  if (range.id !== 'scrub') return
  const seed = Number(range.dataset.seed)
  range.parentElement!.style.setProperty('--point', String(1000 * Number(range.value) / Number(range.max)))
  $('position').innerHTML = point(seed, Number(range.value))
  syncPosition()
  current = 'runs/' + seed + '/' + range.value
  host.history.replaceState(null, '', '#' + current)
})
document.addEventListener('change', e => {
  const t = e.target as HTMLSelectElement
  if (t.dataset.prefix) visit((t.dataset.prefix + t.value).replace(/\/$/,''))
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('shelf').hidden) {
    toggleLibrary(false)
    $('libToggle').focus()
  }
  if (preview.open || search.open || $('lightbox').classList.contains('open')) return
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' ||
      e.key === '/' && !(e.target as HTMLElement).closest('input,select,textarea,[contenteditable]')) {
    e.preventDefault()
    toggleLibrary(false)
    openSearch()
  }
})
for (const dialog of [preview,search]) dialog.addEventListener('click', e => {
  if (e.target !== dialog) return
  const b = dialog.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close()
})
host.addEventListener('hashchange', () => render())
render()
