const theme = document.getElementById('dark-mode-toggle');
let isDark = localStorage.getItem('dark') === 'true';

document.body.classList.toggle('dark-mode', isDark);

if (theme) {
  theme.textContent = isDark ? 'Light Mode' : 'Dark Mode';

  theme.addEventListener('click', () => {
    isDark = document.body.classList.toggle('dark-mode');
    theme.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('dark', String(isDark));
  });
}