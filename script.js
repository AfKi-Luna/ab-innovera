/* AB InnoVera — opening scenes and website interactions */
const SCENES = [
  { name: 'Scene 1 · Logo Awakening', src: 'assets/scenes/scene-1-logo-awakening.mp4' },
  { name: 'Scene 2 · Phoenix Transformation', src: 'assets/scenes/scene-2-phoenix-transformation.mp4' },
  { name: 'Scene 3 · Emblem Formation', src: 'assets/scenes/scene-3-emblem-formation.mp4' },
  { name: 'Scene 4 · Entering Digital World', src: 'assets/scenes/scene-4-entering-digital-world.mp4' }
];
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
  if (index >= SCENES.length) return showSite();
  sceneIndex = index;
  const scene = SCENES[index];
  caption.textContent = scene.name;
  progress.style.width = `${(index / SCENES.length) * 100}%`;
  video.pause(); video.src = scene.src; video.load();
  const startPlayback = () => video.play().catch(() => showSite());
  video.onended = () => playScene(index + 1);
  video.onerror = () => playScene(index + 1);
  if (video.readyState >= 2) startPlayback(); else video.oncanplay = startPlayback;
}
function startIntro() {
  intro.hidden = false; site.hidden = true; introFinished = false; sceneIndex = 0;
  progress.style.width = '0%'; playScene(0);
}
document.getElementById('skipIntro').addEventListener('click', showSite);
document.getElementById('replayIntro').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' }); startIntro();
});
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = open ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));
if (WHATSAPP_NUMBER) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}`;
  ['headerWhatsapp', 'contactWhatsapp'].forEach(id => {
    const link = document.getElementById(id); link.href = href; link.target = '_blank';
    link.rel = 'noopener noreferrer'; link.removeAttribute('aria-disabled');
  });
} else {
  const contactLink = document.getElementById('contactWhatsapp');
  contactLink.addEventListener('click', event => {
    event.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
}
document.getElementById('year').textContent = new Date().getFullYear();

/* Interactive Learning Calendar — English Communication Skills, January 2027 */
(() => {
  const monthGrid = document.getElementById('calendarMonthGrid');
  if (!monthGrid) return;
  const miniGrid = document.getElementById('calendarMiniGrid');
  const weekGrid = document.getElementById('calendarWeekGrid');
  const weekHeading = document.getElementById('calendarWeekHeading');
  const monthLabel = document.getElementById('calendarMonthLabel');
  const miniMonth = document.getElementById('calendarMiniMonth');
  const details = document.getElementById('calendarEventDetails');
  const courseFilter = document.getElementById('calendarCourse');
  const prev = document.getElementById('calendarPrev');
  const next = document.getElementById('calendarNext');
  const viewButtons = [...document.querySelectorAll('[data-calendar-view]')];
  const events = [];
  // Course cadence: lecture day followed by a practice day, beginning 3 January 2027.
  for (let lecture = 1; lecture <= 15; lecture++) {
    const lectureDay = 3 + (lecture - 1) * 2;
    events.push({ date: `2027-01-${String(lectureDay).padStart(2, '0')}`, type: 'lecture', title: `Lecture ${String(lecture).padStart(2, '0')}`, description: `English Communication Skills — Lecture ${lecture}. Review the lesson notes and key learning points.` });
    if (lecture < 15) {
      const practiceDay = lectureDay + 1;
      events.push({ date: `2027-01-${String(practiceDay).padStart(2, '0')}`, type: 'practice', title: 'Practice Day', description: `Practice day after Lecture ${String(lecture).padStart(2, '0')}. Complete the lecture quiz and the assigned practice activities.` });
    }
  }
  let shownMonth = new Date(2027, 0, 1);
  let view = 'month';
  let selectedDate = '2027-01-03';
  const dateKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const label = d => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const visibleEvents = () => events.filter(e => courseFilter.value === 'all' || courseFilter.value === 'english');
  function showDetails(event) {
    selectedDate = event.date;
    details.innerHTML = `<div><span class="eyebrow">${event.type.toUpperCase()} · ${new Date(event.date + 'T12:00:00').toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'})}</span><h4>${event.title}</h4><p>${event.description}</p></div>`;
    renderMini();
  }
  function eventButton(event) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `calendar-event ${event.type}`;
    button.textContent = event.title; button.addEventListener('click', () => showDetails(event));
    return button;
  }
  function renderMini() {
    miniMonth.textContent = label(shownMonth); miniGrid.innerHTML = '';
    ['M','T','W','T','F','S','S'].forEach(day => { const s=document.createElement('span'); s.textContent=day; s.className='mini-day-name'; miniGrid.append(s); });
    const first = new Date(shownMonth.getFullYear(), shownMonth.getMonth(), 1);
    const offset = (first.getDay()+6)%7;
    const days = new Date(shownMonth.getFullYear(), shownMonth.getMonth()+1, 0).getDate();
    for(let i=0;i<offset;i++) miniGrid.append(document.createElement('span'));
    for(let day=1;day<=days;day++) { const s=document.createElement('span'); s.textContent=day; if(dateKey(new Date(shownMonth.getFullYear(),shownMonth.getMonth(),day))===selectedDate) s.classList.add('selected'); miniGrid.append(s); }
  }
  function renderMonth() {
    monthGrid.innerHTML=''; const year=shownMonth.getFullYear(), month=shownMonth.getMonth();
    const first=new Date(year,month,1), offset=(first.getDay()+6)%7, days=new Date(year,month+1,0).getDate();
    for(let i=0;i<offset;i++){ const blank=document.createElement('div'); blank.className='calendar-day calendar-day-empty'; monthGrid.append(blank); }
    for(let day=1;day<=days;day++) {
      const date=new Date(year,month,day), key=dateKey(date), cell=document.createElement('div'); cell.className='calendar-day';
      const number=document.createElement('span'); number.className='calendar-day-number'; number.textContent=day; cell.append(number);
      visibleEvents().filter(e=>e.date===key).forEach(e=>cell.append(eventButton(e)));
      monthGrid.append(cell);
    }
    monthLabel.textContent=label(shownMonth); renderMini();
  }
  function renderWeek() {
    weekGrid.innerHTML=''; const anchor=new Date(`${selectedDate}T12:00:00`); const monday=new Date(anchor); monday.setDate(anchor.getDate()-((anchor.getDay()+6)%7));
    for(let i=0;i<7;i++){ const date=new Date(monday); date.setDate(monday.getDate()+i); const key=dateKey(date); const cell=document.createElement('div'); cell.className='calendar-day'; const number=document.createElement('span'); number.className='calendar-day-number'; number.textContent=date.toLocaleDateString('en-US',{weekday:'short',day:'numeric'}); cell.append(number); visibleEvents().filter(e=>e.date===key).forEach(e=>cell.append(eventButton(e))); weekGrid.append(cell); }
    monthLabel.textContent=`Week of ${monday.toLocaleDateString('en-US',{month:'short',day:'numeric'})}`; renderMini();
  }
  function render() {
    const isMonth=view==='month'; monthGrid.hidden=!isMonth; weekGrid.hidden=isMonth; weekHeading.hidden=!isMonth;
    viewButtons.forEach(b=>b.classList.toggle('active',b.dataset.calendarView===view));
    if(isMonth) renderMonth(); else renderWeek();
  }
  prev.addEventListener('click',()=>{ if(view==='month') shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1); else { const d=new Date(`${selectedDate}T12:00:00`); d.setDate(d.getDate()-7); selectedDate=dateKey(d); shownMonth=new Date(d.getFullYear(),d.getMonth(),1); } render(); });
  next.addEventListener('click',()=>{ if(view==='month') shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1); else { const d=new Date(`${selectedDate}T12:00:00`); d.setDate(d.getDate()+7); selectedDate=dateKey(d); shownMonth=new Date(d.getFullYear(),d.getMonth(),1); } render(); });
  viewButtons.forEach(b=>b.addEventListener('click',()=>{view=b.dataset.calendarView;render();}));
  courseFilter.addEventListener('change',render);
  render();
  showDetails(events[0]);
})();
window.addEventListener('load', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) showSite();
  else startIntro();
});
