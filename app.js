const language = document.querySelector('#language')
const theme = document.querySelector('#theme')
const copy = document.querySelector('#copy')
const label = copy.querySelector('span')
const link = document.querySelector('.linkedin').href
const translations = [...document.querySelectorAll('[data-en]')]
let english = false
let timer

for (const element of translations) element.dataset.es = element.textContent

function restoreLabel() {
  label.textContent = label.dataset[document.documentElement.lang]
}

language.onclick = () => {
  english = !english
  const lang = english ? 'en' : 'es'
  document.documentElement.lang = lang
  language.ariaLabel = english ? 'Español' : 'English'
  theme.ariaLabel = english ? 'Switch theme' : 'Cambiar tema'
  for (const element of translations) element.textContent = element.dataset[lang]
}

copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(link)
    clearTimeout(timer)
    label.textContent = english ? 'Link copied!' : '¡Enlace copiado!'
    timer = setTimeout(restoreLabel, 2200)
  } catch {
    window.prompt(english ? 'Copy link' : 'Copiar enlace', link)
  }
}

theme.onclick = () => {
  theme.ariaPressed = String(document.body.classList.toggle('dark'))
}

const anchors = [...document.querySelectorAll('nav a')]
function highlightSection() {
  const active = anchors.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .35).pop()
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  for (const a of anchors) {
    if (a === (bottom ? anchors.at(-1) : active)) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
}
addEventListener('scroll', highlightSection, {passive:true})
addEventListener('resize', highlightSection)
highlightSection()
