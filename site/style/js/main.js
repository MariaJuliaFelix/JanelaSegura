const trilho = document.getElementById('trilho')
const body = document.body

// Tema escuro (lembra a escolha entre as páginas)
function aplicarTema(escuro) {
  body.classList.toggle('dark', escuro)
  if (trilho) trilho.classList.toggle('dark', escuro)
}
aplicarTema(localStorage.getItem('janelaSeguraDark') === 'true')

if (trilho) {
  const alternar = () => {
    const escuro = !body.classList.contains('dark')
    aplicarTema(escuro)
    localStorage.setItem('janelaSeguraDark', escuro)
  }
  trilho.addEventListener('click', alternar)
  trilho.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar() }
  })
}

// Sombra no header ao rolar
const header = document.getElementById('meuHeader')
if (header) {
  const atualizarSombra = () => header.classList.toggle('sombra', window.scrollY > 0)
  window.addEventListener('scroll', atualizarSombra, { passive: true })
  atualizarSombra()
}

// Menu do celular
const menuToggle = document.getElementById('menu-toggle')
const navMenu = document.getElementById('nav-menu')
if (menuToggle && navMenu) {
  const fecharMenu = () => {
    navMenu.classList.remove('aberto')
    menuToggle.classList.remove('aberto')
    menuToggle.setAttribute('aria-expanded', 'false')
    body.classList.remove('menu-aberto')
  }
  menuToggle.addEventListener('click', () => {
    const aberto = navMenu.classList.toggle('aberto')
    menuToggle.classList.toggle('aberto', aberto)
    menuToggle.setAttribute('aria-expanded', String(aberto))
    body.classList.toggle('menu-aberto', aberto)
  })
  navMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu))
  window.addEventListener('resize', () => { if (window.innerWidth > 860) fecharMenu() })
}

// Barra de progresso da rolagem
const progresso = document.getElementById('progresso-scroll')
if (progresso) {
  const atualizarProgresso = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progresso.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
  }
  window.addEventListener('scroll', atualizarProgresso, { passive: true })
  window.addEventListener('resize', atualizarProgresso)
  atualizarProgresso()
}

// Chuva no fundo do início (combina com o sensor de chuva do projeto)
const chuva = document.getElementById('chuva')
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (chuva && !semMovimento) {
  const quantidade = window.innerWidth < 600 ? 28 : 60
  for (let i = 0; i < quantidade; i++) {
    const gota = document.createElement('span')
    gota.style.left = `${Math.random() * 100}%`
    gota.style.animationDuration = `${0.8 + Math.random() * 0.9}s`
    gota.style.animationDelay = `${-Math.random() * 2}s`
    gota.style.opacity = `${0.25 + Math.random() * 0.45}`
    gota.style.height = `${40 + Math.random() * 50}px`
    chuva.appendChild(gota)
  }
}
