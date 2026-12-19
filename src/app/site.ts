// Keep the playable web app, wallet discovery and checkout out of the preview build.
if (import.meta.env.MODE === 'coming-soon') {
  if (location.pathname.replace(/\/+$/, '') === '/play') history.replaceState(null, '', '/')
  void import('./landing').then(({ renderLanding }) => renderLanding(document.getElementById('app')!))
} else {
  void import('./main')
}
