const toggle = document.querySelector('#theme-toggle');

function updateToggle() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
  toggle.querySelector('.sun').toggleAttribute('hidden', !dark);
  toggle.querySelector('.moon').toggleAttribute('hidden', dark);
}

toggle.addEventListener('click', () => {
  chosenTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  updateToggle();
  try {
    localStorage.setItem('aidan-tutoring-theme', chosenTheme);
  } catch { /* Keep the in-memory choice when storage is unavailable. */ }
});
systemTheme.addEventListener('change', () => {
  applyTheme();
  updateToggle();
});
updateToggle();
toggle.hidden = false;

const header = document.querySelector('header');
const nav = header.querySelector('nav');
const sections = document.querySelector('main').children;
let currentLink;

function readingSection() {
  // Follow the upper third of the viewport, including after an anchor jump.
  const line = Math.min(280, Math.max(100, window.innerHeight / 3));
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    const rect = section.getBoundingClientRect();
    if (rect.height && (rect.top <= line || atEnd)) {
      return section.id === 'qualifications' ? 'about' : section.id;
    }
  }
}

function positionHighlight() {
  if (!currentLink) return;
  nav.style.setProperty('--pill-x', currentLink.offsetLeft + 'px');
  nav.style.setProperty('--pill-width', currentLink.offsetWidth + 'px');
}

function updateHeader() {
  const compact = window.scrollY > 24;
  const id = compact && readingSection();
  const next = id ? nav.querySelector(`a[href="#${id}"]`) : null;
  header.classList.toggle('compact', compact);
  if (next === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  currentLink = next;
  currentLink?.setAttribute('aria-current', 'location');
  positionHighlight();
}
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
window.addEventListener('pageshow', updateHeader);
// Remeasure when the mobile bar contracts, fonts load, or the editor changes text.
const layoutObserver = new ResizeObserver(() => {
  updateHeader();
  positionHighlight();
});
for (const element of [nav, ...nav.children, ...sections]) layoutObserver.observe(element);
updateHeader();
