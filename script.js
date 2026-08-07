const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('#main-nav');

if (navToggle && mainNav) {
  const resetNavScroll = () => {
    mainNav.scrollLeft = 0;
  };

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    mainNav.classList.toggle('active');
    resetNavScroll();
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  window.addEventListener('resize', resetNavScroll);
  resetNavScroll();
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    if (button) {
      button.textContent = 'Message Sent';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = 'Submit';
        button.disabled = false;
        contactForm.reset();
      }, 2000);
    }
  });
}

const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');
let currentSlideIndex = 0;
let heroSliderInterval;

function showHeroSlide(index) {
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === index);
  });
  heroDots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });
}

function startHeroSlider() {
  if (!heroSlides.length || !heroDots.length) return;
  heroSliderInterval = setInterval(() => {
    currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
    showHeroSlide(currentSlideIndex);
  }, 6000);
}

function setHeroSlide(index) {
  currentSlideIndex = index;
  showHeroSlide(index);
  clearInterval(heroSliderInterval);
  startHeroSlider();
}

heroDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const index = Number(dot.dataset.slide);
    if (!Number.isNaN(index)) {
      setHeroSlide(index);
    }
  });
});

startHeroSlider();
