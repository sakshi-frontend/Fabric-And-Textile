// MENU TOGGLE
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

/* ---------------------------
   AUTO IMAGE SLIDER FOR ALL CARDS
-----------------------------*/
document.querySelectorAll(".stock-card").forEach(card => {
  let slides = card.querySelectorAll(".slide-img");
  let idx = 0;
  setInterval(() => {
    slides.forEach(img => img.classList.remove("active"));
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add("active");
  }, 2500);
});

/* ---------------------------
   DYNAMIC STOCK METER & LEFT
-----------------------------*/
document.querySelectorAll(".stock-card").forEach(card => {
  let total = parseInt(card.getAttribute("data-total"));
  let sold = parseInt(card.getAttribute("data-sold"));
  let metersLeft = total - Math.round(total * sold / 100);
  card.querySelector(".meters-left").textContent = metersLeft;
  card.querySelector(".progress-fill").style.width = sold + "%";
  card.querySelector(".stock-title").textContent = card.getAttribute("data-title");
});

/* ---------------------------
   POPUP MODAL
-----------------------------*/
function openPopup(button) {
  let card = button.closest(".stock-card");
  let title = card.getAttribute("data-title");
  let total = card.getAttribute("data-total");
  let sold = card.getAttribute("data-sold");

  document.getElementById("popup-title").textContent = title;
  document.getElementById("popup-stock").textContent = total;
  document.getElementById("popup-sold").textContent = sold;

  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Animate Quality Cards on Scroll
const qualityCards = document.querySelectorAll('.quality-card');

const observerQuality = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

qualityCards.forEach(card => observerQuality.observe(card));
/* ---------- AUTO SLIDER ---------- */
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function autoSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("active");
}
setInterval(autoSlide, 3000);

/* ---------- LIGHTBOX ---------- */
function openLightbox() {
  const activeImage = document.querySelector(".slide.active").src;
  document.getElementById("lightbox-img").src = activeImage;
  document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
// ========== SLIDER ==========
let slide = document.querySelectorAll(".f-slide");
let index = 0;

setInterval(()=>{
  slide[index].classList.remove("active");
  index = (index + 1) % slide.length;
  slide[index].classList.add("active");
}, 3000);

// ========== LIGHTBOX ==========
const slider = document.getElementById("fabricSlider");
const lightbox = document.getElementById("fabricLightbox");
const lightboxImg = document.getElementById("fabricLightboxImg");

slider.addEventListener("click", ()=>{
  let active = document.querySelector(".f-slide.active");
  lightboxImg.src = active.src;
  lightbox.style.display = "flex";
  document.body.style.overflow="hidden";
});

function closeLightbox(e){
  if(e.target === lightbox){
    lightbox.style.display="none";
    document.body.style.overflow="";
  }
}
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;

    // close other items
    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // toggle current
    item.classList.toggle("active");
  });
});