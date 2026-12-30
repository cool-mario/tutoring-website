// Use the src from Google's inline iframe and the separate public booking link.
// Leave both blank for email-only booking. See README.md.
const bookingEmbedUrl = '';
const bookingPageUrl = '';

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

if (bookingEmbedUrl && bookingPageUrl) {
  const calendar = document.querySelector('#calendar');
  calendar.querySelector('iframe').src = bookingEmbedUrl;
  document.querySelector('#booking-link').href = bookingPageUrl;
  document.querySelector('#email-booking').hidden = true;
  calendar.hidden = false;
}
