// Только страницы GeoGate. События не влияют на переход по ссылке.
(() => {
  if (location.hostname !== 'excoder.github.io' || !location.pathname.startsWith('/GeoGate/') ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return
  const params = new URLSearchParams(location.search)
  if (params.get('stats') === 'off') return
  const lang = document.documentElement.lang
  const tag = (params.get('utm_source') || '').toLowerCase()
  let source = 'direct'
  if (/^[a-z][a-z0-9-]{0,29}$/.test(tag)) source = tag
  else if (document.referrer) {
    try {
      const host = new URL(document.referrer).hostname
      const domain = host.split('.').slice(-2).join('.')
      if (host === location.hostname) source = 'internal'
      else if (/^[a-z0-9-]{1,35}\.[a-z]{2,20}$/.test(domain)) source = domain
      else source = 'other'
    } catch { source = 'other' }
  }
  const send = kind => {
    fetch('https://geogate-free-stats.fromer11.workers.dev/event', {
      method:'POST', body:JSON.stringify({lang,source,kind}),
      credentials:'omit', referrerPolicy:'no-referrer', keepalive:true
    }).catch(() => {})
  }
  const click = event => {
    const href = event.target.closest('a')?.href || ''
    if (!href.startsWith('https://github.com/ExCoder/GeoGate/releases/download/')) return
    if (href.endsWith('.exe')) send('win')
    else if (href.endsWith('-macOS-arm64.zip')) send('mac')
    else if (href.endsWith('.deb')) send('linux')
  }
  document.addEventListener('click', click)
  document.addEventListener('auxclick', e => { if (e.button === 1) click(e) })
  send('view')
})()
