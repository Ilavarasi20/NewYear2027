// Sky animation: twinkling stars, falling stars, fireworks and confetti
const canvas = document.getElementById('sky'), ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);
const COLORS = ['#f5cd6b', '#b9a4f5', '#ffffff', '#ff9ecb'];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const random = (a, b) => a + Math.random() * (b - a);
const pick = () => COLORS[Math.floor(random(0, COLORS.length))];
let width, height, particles = [], stars = [];

function resize() {
width = canvas.width = innerWidth; height = canvas.height = innerHeight;
stars = Array.from({ length: 90 }, () => ({ x: random(0, width), y: random(0, height), r: random(.4, 1.8), phase: random(0, 6) }));
}
addEventListener('resize', resize); resize();

function firework(x = random(width * .1, width * .9), y = random(height * .08, height * .45)) {
const color = pick();
for (let i = 0; i < 55; i++) {
    const angle = random(0, Math.PI * 2), speed = random(.5, 4);
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, fade: .014, gravity: .035, color, size: 2 });
}
}
function confetti() {
  for (let i = 0; i < 120; i++) particles.push({ x: random(0, width), y: random(-height * .5, 0), vx: random(-.6, .6), vy: random(1.5, 3.5), life: 1, fade: .003, gravity: 0, color: pick(), size: 6 });
}
function fallingStar() {
  particles.push({ x: random(0, width), y: random(0, height * .3), vx: 7, vy: 3.5, life: 1, fade: .02, gravity: 0, color: '#fff', size: 2, tail: true });
}
function draw(time) {
ctx.clearRect(0, 0, width, height);
stars.forEach(s => {
    ctx.globalAlpha = .35 + .35 * Math.sin(time / 600 + s.phase);
    ctx.fillStyle = '#fff'; ctx.fillRect(s.x, s.y, s.r, s.r);
});
particles = particles.filter(p => p.life > 0);
particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.life -= p.fade;
    ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = ctx.strokeStyle = p.color;
    if (p.tail) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 10, p.y - p.vy * 10); ctx.stroke(); }
    else ctx.fillRect(p.x, p.y, p.size, p.size * (p.size > 3 ? .6 : 1));
});
ctx.globalAlpha = 1;
if (!calm) requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
if (!calm) { setInterval(firework, 2200); setInterval(fallingStar, 3100); }

// The Python-inspired wish, typed one character at a time
const WISH = 'year = 2027\n\nwhile year == 2027:\n    learn()\n    grow()\n    achieve()\n    stay_positive()\n    succeed()\nprint("Career Growth📈")';
let typing;
function typeWish() {
clearInterval(typing);
let i = calm ? WISH.length - 1 : 0;
typing = setInterval(() => {
    $('code').textContent = WISH.slice(0, ++i);
    if (i >= WISH.length) clearInterval(typing);
}, 45);
}

// Open and replay the greeting (removing and showing it restarts the animations)
function reveal() {
$('welcome').hidden = true; $('card').hidden = true;
void $('card').offsetWidth;
$('card').hidden = false; $('status').textContent = ''; $('code').textContent = '';
scrollTo({ top: 0 });
if (!calm) { confetti(); [0, 300, 600].forEach(ms => setTimeout(firework, ms)); }
typeWish();
}
$('open').onclick = $('replay').onclick = reveal;

// Copy the greeting, with a fallback for browsers that block the Clipboard API
$('copy').onclick = async () => {
const text = [...$('message').children].map(e => e.innerText).join('\n\n');
try { await navigator.clipboard.writeText(text); }
catch {
    const box = document.createElement('textarea');
    box.value = text; document.body.append(box); box.select();
    const ok = document.execCommand('copy'); box.remove();
    if (!ok) { $('status').textContent = 'Copy was blocked. Select the message and copy it.'; return; }
}
$('status').textContent = 'Message copied';
};
