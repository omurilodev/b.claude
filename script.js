// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0, active = false;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (!active) {
    active = true;
    cursor.style.opacity = '1';
    ring.style.opacity = '0.6';
  }
});

document.addEventListener('mouseleave', () => {
  active = false;
  cursor.style.opacity = '0';
  ring.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  active = true;
  cursor.style.opacity = '1';
  ring.style.opacity = '0.6';
});

cursor.style.opacity = '0';
ring.style.opacity = '0';

function animateCursor() {
  if (active) {
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  }
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

reveals.forEach(el => observer.observe(el));


