// Mobile menu
const nav = document.getElementById('nav');
document.getElementById('menu').onclick = () => nav.classList.toggle('open');
nav.onclick = () => nav.classList.remove('open');

if (document.querySelector('.carousel')) {
// Carousel
const track = document.querySelector('.track');
const dots = document.querySelector('.dots');
const total = track.children.length;
let index = 0, timer;

for (let i = 0; i < total; i++) {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Slide ' + (i + 1));
  d.onclick = () => show(i);
  dots.appendChild(d);
}

function show(i) {
  index = (i + total) % total;
  track.style.transform = `translateX(-${index * 100}%)`;
  [...dots.children].forEach((d, n) => d.classList.toggle('on', n === index));
  clearInterval(timer);
  timer = setInterval(() => show(index + 1), 4000);
}
document.querySelector('.prev').onclick = () => show(index - 1);
document.querySelector('.next').onclick = () => show(index + 1);
show(0);
}

// Twinkling stars
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.4 + 0.3,
    p: Math.random() * 6
  }));
}
function draw(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t / 1200 + s.p));
    ctx.fillStyle = '#c9b8ff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);

if (document.getElementById('form')) {
// Contact form (demo only)
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  e.target.reset();
  document.getElementById('status').textContent = 'Demo form: message not sent yet. Connect a form service to receive it.';
};
}
