// On first opt-in Acconsento can leave the queued grant unprocessed
// after the Meta library loads. Let fbq flush its own queue.
document.addEventListener('load', function onMetaLoad(event) {
  const script = event.target
  if (!(script instanceof HTMLScriptElement) ||
      !/^https:\/\/connect\.facebook\.net\/[^/]+\/fbevents\.js(?:\?|$)/.test(script.src)) return

  const pixel = window.fbq
  if (typeof pixel?.callMethod !== 'function' || !Array.isArray(pixel.queue)) return
  const choices = pixel.queue.filter(command => command[0] === 'consent')
  if (choices.at(-1)?.[1] !== 'grant') return

  try {
    const preferences = JSON.parse(localStorage.getItem('acconsento-preferences'))
    if (preferences?.marketing === true) pixel('consent', 'grant')
  } catch {
    // Missing or inaccessible consent must never enable tracking.
  }
}, true)
