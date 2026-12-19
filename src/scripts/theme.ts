export function initTheme() {
  const root = document.documentElement;
  const set = (t: 'light' | 'dark') => {
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch { /* private mode */ }
    window.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  };
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => set(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  });
  // Follow the OS setting until the visitor picks a theme themselves.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('theme'); } catch { /* ignore */ }
    if (!saved) root.dataset.theme = e.matches ? 'dark' : 'light';
  });
}
