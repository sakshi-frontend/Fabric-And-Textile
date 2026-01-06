const track = document.querySelector('.banner-track');
let index = 0;
const items = document.querySelectorAll('.banner-item');
const total = items.length;

function slideBanner() {
  index = (index + 1) % total;
  track.style.transform = `translateX(-${index * 100}%)`;
}

// Make slides slower: 5 seconds per slide
let interval = setInterval(slideBanner, 5000);

// Pause on hover
document.querySelector('.top-banner-slider').addEventListener('mouseenter', () => clearInterval(interval));
document.querySelector('.top-banner-slider').addEventListener('mouseleave', () => interval = setInterval(slideBanner, 5000));

const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });


// =========================
// MAIN HERO CAROUSEL FIXED
// =========================

(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.querySelector('.nav-prev');
  const nextBtn = document.querySelector('.nav-next');
  const dotsContainer = document.querySelector('.dots');
  let currentIndex = 0;
  let autoSlideInterval = null;
  const AUTO_DELAY = 1000;

  // CREATE DOTS
  slides.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.className = 'dot';
    if (idx === 0) btn.classList.add('active');
    btn.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    btn.addEventListener('click', () => showSlide(idx, true));
    dotsContainer.appendChild(btn);
  });

  const dots = () => Array.from(dotsContainer.querySelectorAll('.dot'));

  // IMAGE LOADED ANIMATION
  function initLazyLoadAnimation() {
    slides.forEach(slide => {
      const img = slide.querySelector('img');
      if (!img) return;

      if (img.complete && img.naturalWidth !== 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'));
      }
    });
  }

  // SHOW SLIDE
  function showSlide(index, fromUser = false) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots().forEach((d, i) => d.classList.toggle('active', i === index));

    currentIndex = index;

    if (fromUser) resetAutoSlide();
  }

  // NEXT + PREV
  function nextSlide() { showSlide(currentIndex + 1, true); }
  function prevSlide() { showSlide(currentIndex - 1, true); }

  // AUTO SLIDER
  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, AUTO_DELAY);
  }

  function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
  }

  function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  // EVENTS
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  const carousel = document.getElementById('mainCarousel');
  carousel.addEventListener('mouseenter', stopAutoSlide);
  carousel.addEventListener('mouseleave', startAutoSlide);

  window.addEventListener('load', () => {
    initLazyLoadAnimation();
    startAutoSlide();
  });

})();



// =====================================
// TESTIMONIAL SLIDER (working)
// =====================================

(function () {
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  const dotsContainer = document.querySelector('.testimonial-dots');
  let currentIndex = 0;
  const AUTO_DELAY = 6000;
  let autoSlideInterval;

  // DOTS
  slides.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.classList.toggle('active', idx === 0);
    dot.addEventListener('click', () => showSlide(idx, true));
    dotsContainer.appendChild(dot);
  });

  const dots = () => Array.from(dotsContainer.querySelectorAll('button'));

  function showSlide(index, fromUser=false) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots().forEach((d, i) => d.classList.toggle('active', i === index));

    currentIndex = index;
    if (fromUser) resetAutoSlide();
  }

  function nextSlide() { showSlide(currentIndex + 1, true); }
  function prevSlide() { showSlide(currentIndex - 1, true); }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, AUTO_DELAY);
  }

  function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
  }

  function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  document
    .querySelector('.testimonials-section')
    .addEventListener('mouseenter', stopAutoSlide);

  document
    .querySelector('.testimonials-section')
    .addEventListener('mouseleave', startAutoSlide);

  window.addEventListener('load', startAutoSlide);

})();


// ==============
// AOS INIT
// ==============
AOS.init({
  duration: 800,
  once: true
});


