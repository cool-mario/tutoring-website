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

function startAnalytics() {
  const source = document.querySelector('#umami-tracker')?.content.querySelector('script');
  if (!source || location.protocol !== 'https:' || window.top !== window.self ||
      !source.dataset.domains.split(',').includes(location.hostname) ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  // Keep campaign attribution without sending arbitrary query strings or anchors.
  const url = new URL(location.pathname, location.origin);
  const params = new URLSearchParams(location.search);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
    if (params.has(key)) url.searchParams.set(key, params.get(key));
  }
  const referrer = document.referrer ? new URL(document.referrer).origin : '';
  const tracker = document.importNode(source, true);
  tracker.referrerPolicy = 'no-referrer';

  // Record one pageview. Jumping between sections stays on the same page.
  const pending = [];
  function track(name) {
    if (!window.umami) {
      if (pending.length < 10) pending.push(name);
      return;
    }
    window.umami.track(defaults => ({ ...defaults, url: url.href, referrer, name }));
  }
  tracker.onload = () => {
    if (!window.umami) return;
    track();
    pending.splice(0).forEach(track);
  };
  document.head.append(tracker);

  // Never block normal navigation or send the destination URL or email address.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-event]');
    if (link) track(link.dataset.event);
  });

  // Ignore quick passes through pricing on the way to the calendar.
  const prices = document.querySelector('#rates .rates');
  if (!prices || !('IntersectionObserver' in window)) return;
  let timer;
  const observer = new IntersectionObserver(entries => {
    clearTimeout(timer);
    if (entries.at(-1).intersectionRatio < 0.5) return;
    timer = setTimeout(() => {
      observer.disconnect();
      track('viewed sessions & rates');
    }, 1000);
  }, { threshold: 0.5 });
  observer.observe(prices);
}
startAnalytics();
