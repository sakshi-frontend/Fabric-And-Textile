const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});
const subtitle = document.querySelector('.hero-subtitle');
let offset = 0;

function slideText() {
  offset = (offset - 0.5) % 100;
  subtitle.style.transform = `translateX(${offset}px)`;
}


// ----- EMAIL SENDING SIMULATION -----
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  setTimeout(()=>{
    document.getElementById("successPopup").classList.add("show");
    setTimeout(()=> document.getElementById("successPopup").classList.remove("show"), 2500);
  }, 800);
});