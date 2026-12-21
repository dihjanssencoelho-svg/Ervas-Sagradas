/* theme.js — persiste e aplica o tema claro/escuro */
(function () {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function getTheme() {
    const visualVersion = 'atlas-botanico-v1';
    if (localStorage.getItem('herbVisualVersion') !== visualVersion) {
      localStorage.setItem('herbAppTheme', 'dark');
      localStorage.setItem('herbVisualVersion', visualVersion);
    }
    return localStorage.getItem('herbAppTheme') || 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('herbAppTheme', theme);
    btn.textContent = theme === 'dark' ? '🌗' : '☀️';
  }

  applyTheme(getTheme());

  btn.addEventListener('click', function () {
    const current = document.documentElement.dataset.theme || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
})();
