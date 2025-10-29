// ======= SCROLL ANIMATIONS =======
// Quando o usuário rola, os elementos com a classe .animate-fade aparecem suavemente
const elements = document.querySelectorAll('.animate-fade');

function fadeInOnScroll() {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', fadeInOnScroll);

// ======= SCROLL SUAVE PARA LINKS =======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ======= PARALLAX DINÂMICO =======
// Faz o fundo do banner se mover suavemente conforme o scroll
window.addEventListener('scroll', function() {
  const banner = document.querySelector('.banner');
  const scrollPosition = window.scrollY;
  
  // Quanto maior o número (0.5), mais lento o movimento
  banner.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
});
