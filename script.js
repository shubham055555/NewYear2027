// New Year 2027 — countdown, music controls and canvas fireworks.
const $ = (id) => document.getElementById(id);

// Countdown uses the visitor's local timezone.
const target = new Date(2027, 0, 1, 0, 0, 0);
function updateCountdown() {
  const remaining = target.getTime() - Date.now();
  if (remaining <= 0) {
    $('days').textContent = '000';
    $('hours').textContent = '00';
    $('minutes').textContent = '00';
    $('seconds').textContent = '00';
    $('countdownNote').textContent = "It's 2027! Let the celebrations begin. ✨";
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  $('days').textContent = String(days).padStart(3, '0');
  $('hours').textContent = String(hours).padStart(2, '0');
  $('minutes').textContent = String(minutes).padStart(2, '0');
  $('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Background music: browsers require a user click before audio can play.
// Put a royalty-free file named music.mp3 beside index.html.
const music = $('backgroundMusic');
const musicToggle = $('musicToggle');
musicToggle.addEventListener('click', async () => {
  try {
    if (music.paused) {
      await music.play();
      $('musicLabel').textContent = 'Pause music';
      musicToggle.setAttribute('aria-label', 'Pause background music');
    } else {
      music.pause();
      $('musicLabel').textContent = 'Play music';
      musicToggle.setAttribute('aria-label', 'Play background music');
    }
  } catch (error) {
    $('musicLabel').textContent = 'Add music.mp3';
    console.warn('Add a royalty-free music.mp3 file to the project folder.', error);
  }
});

// Lightweight canvas fireworks.
const canvas = $('fireworks');
const ctx = canvas.getContext('2d');
let width, height, particles = [], rockets = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

const colors = ['#f6d38c', '#e6a94e', '#fff0c8', '#bd8240', '#f5eee1'];
function burst(x, y) {
  const count = 55 + Math.floor(Math.random() * 35);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 4.2;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 35, maxLife: 90,
      size: 1 + Math.random() * 2, color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}
function launchRocket() {
  rockets.push({ x: width * (.15 + Math.random() * .7), y: height + 5,
    targetY: height * (.15 + Math.random() * .42), speed: 4 + Math.random() * 2.2 });
}
function animate() {
  ctx.clearRect(0, 0, width, height);
  if (Math.random() < 0.025) launchRocket();
  rockets = rockets.filter(r => {
    r.y -= r.speed;
    ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#f2c77e'; ctx.fill();
    if (r.y <= r.targetY) { burst(r.x, r.y); return false; }
    return true;
  });
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.025; p.vx *= 0.992; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();

// Celebration button launches a few extra bursts.
$('celebrateBtn').addEventListener('click', () => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => burst(width * (.15 + Math.random() * .7), height * (.18 + Math.random() * .4)), i * 180);
  }
  $('finalNote').textContent = '✨ Cheers to friendship, happiness and an amazing 2027! ✨';
});