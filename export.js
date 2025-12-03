const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});
// Fade-in animation when element appears
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

document.querySelectorAll('.fade-in').forEach((el) =>
  observer.observe(el)
);
 // Animate cards when they scroll into view
const cards = document.querySelectorAll('.factory-card');

const observers = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => observers.observe(card));
// Animate process cards on scroll
const processCards = document.querySelectorAll('.process-card');

const observerProcess = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

processCards.forEach(card => observerProcess.observe(card));
// Animate swatch cards on scroll
const swatchCards = document.querySelectorAll('.swatch-card');

const observerSwatches = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

swatchCards.forEach(card => observerSwatches.observe(card));
// Animate team cards on scroll
const teamCards = document.querySelectorAll('.team-card');

const observerTeam = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

teamCards.forEach(card => observerTeam.observe(card));
// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    const toggle = question.querySelector('.faq-toggle');

    if(answer.style.display === "block"){
      answer.style.display = "none";
      answer.style.opacity = 0;
      toggle.textContent = "+";
    } else {
      // Close other answers
      faqQuestions.forEach(q => {
        q.nextElementSibling.style.display = "none";
        q.nextElementSibling.style.opacity = 0;
        q.querySelector('.faq-toggle').textContent = "+";
      });

      answer.style.display = "block";
      setTimeout(() => answer.style.opacity = 1, 10);
      toggle.textContent = "-";
    }
  });
});
// Animate blog cards on scroll
const blogCards = document.querySelectorAll('.blog-card');

const observerBlog = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

blogCards.forEach(card => observerBlog.observe(card));
// Floating buttons slide in from bottom on page load
window.addEventListener('load', () => {
  const buttons = document.querySelectorAll('.floating-contact .contact-btn');
  buttons.forEach((btn, index) => {
    btn.style.transform = 'translateY(50px)';
    btn.style.opacity = '0';
    setTimeout(() => {
      btn.style.transition = 'all 0.5s ease-out';
      btn.style.transform = 'translateY(0)';
      btn.style.opacity = '1';
    }, index * 150); // staggered animation
  });
});
const carousel = document.getElementById('testimonialCarousel');

// Auto-scroll settings
let scrollPosition = 0;
const speed = 1; // pixels per frame
const interval = 20; // ms per frame

function autoScroll() {
  scrollPosition += speed;

  if(scrollPosition >= carousel.scrollWidth - carousel.clientWidth) {
    scrollPosition = 0; // reset to start
  }

  carousel.scrollLeft = scrollPosition;
}

// Start auto scroll
let scrollInterval = setInterval(autoScroll, interval);

// Pause on hover
carousel.addEventListener('mouseenter', () => clearInterval(scrollInterval));
carousel.addEventListener('mouseleave', () => {
  scrollInterval = setInterval(autoScroll, interval);
});
