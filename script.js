// cursor glow follow
const glow = document.getElementById('glow');
window.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// signal dot travels with scroll
const dot = document.getElementById('signal-dot');
function updateSignal() {
  const scrolled = window.scrollY;
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = max > 0 ? scrolled / max : 0;
  dot.style.top = (pct * (window.innerHeight - 200) + 100) + 'px';
}
window.addEventListener('scroll', updateSignal);
updateSignal();

// card spotlight follow
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// fake contact form
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('formStatus').textContent = 'پیامت ثبت شد — به‌زودی پاسخ می‌دم!';
  this.reset();
});
