const theme = document.getElementById('dark-mode-toggle');
let isDark = false;

try {
  isDark = localStorage.getItem('dark') === 'true';
} catch (error) {
  console.error('Unable to read the saved theme preference.', error);
}

document.body.classList.toggle('dark-mode', isDark);

if (theme) {
  theme.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  theme.setAttribute('aria-pressed', String(isDark));
  theme.addEventListener('click', () => {
    isDark = document.body.classList.toggle('dark-mode');
    theme.setAttribute('aria-pressed', String(isDark));
    theme.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    try {
      localStorage.setItem('dark', String(isDark));
    } catch (error) {
      console.error('Unable to save the theme preference.', error);
    }
  });
}