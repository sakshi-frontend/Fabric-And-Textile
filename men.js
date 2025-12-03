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

// Uncomment below if you want sliding effect for subtitle
// setInterval(slideText, 50);
// Slight parallax movement on scroll for hero content
const hero = document.querySelector('.hero-banner');
window.addEventListener('scroll', () => {
  let offset = window.pageYOffset;
  hero.style.backgroundPositionY = offset * 0.5 + "px"; // subtle parallax effect
});

/* ---------- Helper: create floating particles ---------- */
(function createParticles(){
  const container = document.querySelector('.float-particles');
  const colors = ['rgba(90,62,43,0.45)','rgba(194,91,47,0.24)','rgba(136,46,80,0.16)'];
  for(let i=0;i<8;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const left = Math.random()*100;
    const top  = 10 + Math.random()*80;
    p.style.left = left + '%';
    p.style.top  = top + '%';
    p.style.background = `radial-gradient(circle at 30% 30%, ${colors[i%colors.length]}, transparent 60%)`;
    p.style.animationDuration = (8 + Math.random()*10) + 's';
    p.style.opacity = 0.28 + Math.random()*0.4;
    p.style.transform = `scale(${0.6 + Math.random()*1.2})`;
    container.appendChild(p);
  }
})();


/* ---------- Carousel: infinite loop via cloning ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.lux-track');
  const originalCards = Array.from(track.children);
  const originalCount = originalCards.length;

  // Clone head + tail for infinite effect
  const prependClones = originalCards.map(node => node.cloneNode(true));
  const appendClones = originalCards.map(node => node.cloneNode(true));

  // append clones at end
  appendClones.forEach(n => track.appendChild(n));
  // prepend clones at start (in reverse order to keep original order)
  prependClones.reverse().forEach(n => track.insertBefore(n, track.firstChild));

  // Now full set:
  const allCards = Array.from(track.children);
  let cardWidth = allCards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 28);
  let currentIndex = originalCount; // start at first original (after prepended clones)
  let isTransitioning = false;
  const transTime = 700; // ms (match CSS)
  const autoplayDelay = 4500; // ms

  // create dots for original slides
  const dotsWrap = document.querySelector('.lux-dots');
  for(let i=0;i<originalCount;i++){
    const d = document.createElement('div');
    d.className='lux-dot';
    d.dataset.idx = i;
    dotsWrap.appendChild(d);
  }
  const dots = Array.from(document.querySelectorAll('.lux-dot'));

  // position initial
  function setTrackPosition(index, instant=false){
    if(instant) track.style.transition = 'none';
    else track.style.transition = `transform ${transTime}ms cubic-bezier(.22,.9,.35,1)`;
    track.style.transform = `translateX(${-index * cardWidth}px)`;
    if(instant) requestAnimationFrame(()=> track.style.transition = `transform ${transTime}ms cubic-bezier(.22,.9,.35,1)`);
  }

  // set center / active classes & dots
  function refreshCenter(){
    allCards.forEach(c=> c.classList.remove('center'));
    // center element roughly: find the one visually centered
    const centerIdx = Math.round(currentIndex);
    if(allCards[centerIdx]) allCards[centerIdx].classList.add('center');

    // dot index: map back to original slides
    let dotIndex = (currentIndex - originalCount) % originalCount;
    if(dotIndex < 0) dotIndex += originalCount;
    dots.forEach(d=>d.classList.remove('active'));
    if(dots[dotIndex]) dots[dotIndex].classList.add('active');
  }

  // recalc cardWidth on resize
  function recalc(){ 
    cardWidth = allCards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 28);
    setTrackPosition(currentIndex, true);
  }
  window.addEventListener('resize', () => { recalc(); });

  // initial placement
  recalc();

  // move to index with wrap handling
  function goToIndex(idx){
    if(isTransitioning) return;
    isTransitioning = true;
    currentIndex = idx;
    setTrackPosition(currentIndex, false);
    refreshCenter();

    // after transition, handle jump when in cloned area
    setTimeout(()=> {
      isTransitioning = false;
      // if we've moved into appended clones (beyond originals)
      if(currentIndex >= originalCount + originalCount){
        // jump back to the same relative original index
        currentIndex = originalCount + (currentIndex - (originalCount + originalCount));
        setTrackPosition(currentIndex, true);
      }
      // if we've moved into prepended clones (before originals)
      if(currentIndex < originalCount){
        currentIndex = originalCount + (currentIndex % originalCount);
        setTrackPosition(currentIndex, true);
      }
      refreshCenter();
    }, transTime + 20);
  }

  // next / prev convenience
  function next(){
    goToIndex(currentIndex + 1);
  }
  function prev(){
    goToIndex(currentIndex - 1);
  }

  // initial visual
  setTrackPosition(currentIndex, true);
  refreshCenter();

  // nav buttons
  document.querySelector('.next').addEventListener('click', ()=> { pauseAutoplay(); next(); });
  document.querySelector('.prev').addEventListener('click', ()=> { pauseAutoplay(); prev(); });

  // dots click (maps to originals)
  dots.forEach((d, i) => {
    d.addEventListener('click', () => {
      pauseAutoplay();
      // jump to cloned area matching original index i
      const targetIndex = originalCount + i;
      goToIndex(targetIndex);
    });
  });

  /* ---------- autoplay with pause on hover ---------- */
  let autoTimer = null;
  function startAutoplay(){
    stopAutoplay();
    autoTimer = setInterval(() => { next(); }, autoplayDelay);
  }
  function stopAutoplay(){ if(autoTimer){ clearInterval(autoTimer); autoTimer = null; } }
  function pauseAutoplay(){ stopAutoplay(); clearTimeout(resumeTimeout); resumeTimeout = setTimeout(startAutoplay, 6000); }
  let resumeTimeout = null;

  // pause when mouse inside wrapper
  const wrapper = document.querySelector('.lux-slider-wrapper');
  wrapper.addEventListener('mouseenter', () => { stopAutoplay(); });
  wrapper.addEventListener('mouseleave', () => { startAutoplay(); });

  /* ---------- touch / drag support ---------- */
  let startX = 0, deltaX = 0, isDragging = false;
  track.addEventListener('touchstart', e => {
    stopAutoplay();
    startX = e.touches[0].clientX;
    isDragging = true;
    track.style.transition = 'none';
  }, {passive:true});
  track.addEventListener('touchmove', e => {
    if(!isDragging) return;
    deltaX = e.touches[0].clientX - startX;
    track.style.transform = `translateX(${-currentIndex * cardWidth + (-deltaX)}px)`;
  }, {passive:true});
  track.addEventListener('touchend', e => {
    isDragging = false;
    track.style.transition = `transform ${transTime}ms cubic-bezier(.22,.9,.35,1)`;
    if(Math.abs(deltaX) > 60){
      if(deltaX < 0) { // swipe left -> next
        next();
      } else { prev(); }
    } else {
      // snap back
      setTrackPosition(currentIndex, false);
    }
    deltaX = 0;
    startAutoplay();
  });

  // desktop drag (mouse)
  let mDown = false, mStart=0, mDelta=0;
  track.addEventListener('mousedown', e => {
    mDown = true; mStart = e.clientX;
    stopAutoplay();
    track.style.transition = 'none';
  });
  window.addEventListener('mousemove', e => {
    if(!mDown) return;
    mDelta = e.clientX - mStart;
    track.style.transform = `translateX(${-currentIndex * cardWidth + (-mDelta)}px)`;
  });
  window.addEventListener('mouseup', e => {
    if(!mDown) return;
    mDown = false;
    track.style.transition = `transform ${transTime}ms cubic-bezier(.22,.9,.35,1)`;
    if(Math.abs(mDelta) > 80){
      if(mDelta < 0) next(); else prev();
    } else {
      setTrackPosition(currentIndex, false);
    }
    mDelta = 0;
    startAutoplay();
  });

  /* ---------- marquee text inside cards (CSS fallback + GSAP for smooth looping) ---------- */
  // Use GSAP to animate marquee for each .marquee element
  const marquees = document.querySelectorAll('.marquee');
  marquees.forEach(m => {
    const textWidth = m.scrollWidth;
    gsap.to(m, {
      x: -(textWidth/2),
      repeat: -1,
      duration: 8 + Math.random()*4,
      ease: 'linear'
    });
  });

  /* ---------- GSAP entrance + hover parallax on cards ---------- */
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.lux-card', {
    y: 40, opacity:0, stagger: 0.14, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.lux-slider-section', start: 'top 85%' }
  });

  // mouse parallax tilt using gsap
  document.querySelectorAll('.lux-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height; // 0..1
      const rx = (py - 0.5) * 8; // rotateX
      const ry = (px - 0.5) * -14; // rotateY
      gsap.to(card, { rotationX: rx, rotationY: ry, scale: 1.03, duration: 0.4, ease: 'power2.out' });
      // subtle image parallax
      const img = card.querySelector('img');
      gsap.to(img, { x: (px - 0.5) * -20, y: (py - 0.5) * -10, scale: 1.12, duration: 0.6, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.6, ease: 'power3.out' });
      const img = card.querySelector('img');
      gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' });
    });
  });

  /* ---------- start autoplay ---------- */
  startAutoplay();
});
// Accordion toggle
document.querySelectorAll('.acc-item').forEach(acc=>{
  const head = acc.querySelector('.acc-head');
  const body = acc.querySelector('.acc-body');
  head.addEventListener('click', ()=>{
    body.style.maxHeight = (body.style.maxHeight && body.style.maxHeight!=='0px') ? '0px' : body.scrollHeight+'px';
  });
});

// category click -> scroll
document.querySelectorAll('.cat').forEach(c=>{
  c.addEventListener('click', ()=>{
    const sec = document.getElementById(c.dataset.section);
    sec.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Animate sections on scroll
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.2});
sections.forEach(s=>observer.observe(s));

// Add to Cart button click
document.querySelectorAll('.add-to-cart').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const productName = btn.dataset.product;
    window.location.href = `cart.html?product=${encodeURIComponent(productName)}`;
  });
});
