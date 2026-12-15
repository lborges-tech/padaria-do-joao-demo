const track = document.querySelector('#flavor-track');
const previousButton = document.querySelector('#carousel-prev');
const nextButton = document.querySelector('#carousel-next');
const progressBar = document.querySelector('#carousel-progress');
const carouselCount = document.querySelector('#carousel-count');
const cards = [...document.querySelectorAll('.flavor-card')];

function updateCarousel() {
  if (!track || !cards.length) return;
  const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 0);
  const progress = maxScroll === 0 ? 100 : (track.scrollLeft / maxScroll) * 100;
  const firstCard = cards.find((card) => card.offsetLeft + card.offsetWidth * 0.55 > track.scrollLeft) ?? cards.at(-1);
  const current = Math.max(cards.indexOf(firstCard) + 1, 1);

  progressBar.style.width = `${Math.max(20, progress)}%`;
  carouselCount.innerHTML = `${String(current).padStart(2, '0')} <i>/ ${String(cards.length).padStart(2, '0')}</i>`;
  previousButton.disabled = track.scrollLeft <= 2;
  nextButton.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
}

function moveCarousel(direction) {
  if (!track) return;
  const firstCard = cards[0];
  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
  const amount = firstCard ? firstCard.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
  track.scrollBy({ left: amount * direction, behavior: 'smooth' });
}

previousButton?.addEventListener('click', () => moveCarousel(-1));
nextButton?.addEventListener('click', () => moveCarousel(1));
track?.addEventListener('scroll', updateCarousel, { passive: true });
window.addEventListener('resize', updateCarousel);
updateCarousel();

const menuToggle = document.querySelector('.menu-toggle');
const siteNavigation = document.querySelector('#site-navigation');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  siteNavigation?.classList.toggle('is-open', !isOpen);
});

siteNavigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
    siteNavigation.classList.remove('is-open');
  });
});

window.addEventListener('keydown', (event) => {
  if (!track || !track.contains(document.activeElement)) return;
  if (event.key === 'ArrowRight') moveCarousel(1);
  if (event.key === 'ArrowLeft') moveCarousel(-1);
});
