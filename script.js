/* AB InnoVera — opening scenes and website interactions */
const SCENES = [
  { name: 'Scene 1 · Logo Awakening', src: 'assets/scenes/scene-1-logo-awakening.mp4' },
  { name: 'Scene 2 · Phoenix Transformation', src: 'assets/scenes/scene-2-phoenix-transformation.mp4' },
  { name: 'Scene 3 · Emblem Formation', src: 'assets/scenes/scene-3-emblem-formation.mp4' },
  { name: 'Scene 4 · Entering Digital World', src: 'assets/scenes/scene-4-entering-digital-world.mp4' }
];

// Add the WhatsApp number in international format without +, spaces or dashes.
// Example: const WHATSAPP_NUMBER = '923001234567';
const WHATSAPP_NUMBER = '';

const intro = document.getElementById('intro');
const video = document.getElementById('introVideo');
const caption = document.getElementById('introCaption');
const progress = document.getElementById('introProgress');
const site = document.getElementById('site');
let sceneIndex = 0;
let introFinished = false;

function showSite() {
  if (introFinished) return;
  introFinished = true;
  intro.classList.add('intro-exit');
  window.setTimeout(() => {
    intro.hidden = true;
    site.hidden = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, 850);
}

function playScene(index) {
  if (introFinished) return;
  if (index >= SCENES.length) {
    showSite();
    return;
  }
  sceneIndex = index;
  const scene = SCENES[index];
  caption.textContent = scene.name;
  progress.style.width = `${(index / SCENES.length) * 100}%`;
  video.pause();
  video.src = scene.src;
  video.load();
  const startPlayback = () => video.play().catch(() => showSite());
  video.onended = () => playScene(index + 1);
  video.onerror = () => playScene(index + 1);
  if (video.readyState >= 2) startPlayback();
  else video.oncanplay = startPlayback;
}

function startIntro() {
  intro.hidden = false;
  site.hidden = true;
  introFinished = false;
  sceneIndex = 0;
  progress.style.width = '0%';
  playScene(0);
}

document.getElementById('skipIntro').addEventListener('click', showSite);
document.getElementById('replayIntro').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  startIntro();
});

// Navigation for small screens.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = open ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// WhatsApp link remains safely disabled until the owner adds a real number.
if (WHATSAPP_NUMBER) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}`;
  ['headerWhatsapp', 'contactWhatsapp'].forEach(id => {
    const link = document.getElementById(id);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
  });
} else {
  const contactLink = document.getElementById('contactWhatsapp');
  contactLink.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Start the cinematic sequence after the document has loaded.
window.addEventListener('load', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) showSite();
  else startIntro();
});
