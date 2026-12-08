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
