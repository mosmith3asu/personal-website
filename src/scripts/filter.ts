/**
 * Filter chips: <div data-filter-group data-target="#list"> with buttons [data-filter="value"].
 * Items in the target carry data-filters="a|b|c". Animates the reflow with the
 * View Transitions API where available. The active filter is kept in the URL (?filter=).
 */
export function initFilters() {
  document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
    const target = document.querySelector<HTMLElement>(group.dataset.target!);
    if (!target) return;
    const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-filter]')];
    const items = [...target.querySelectorAll<HTMLElement>('[data-filter-item]')];
    const count = group.dataset.count ? document.querySelector<HTMLElement>(group.dataset.count) : null;

    const apply = (value: string) => {
      const run = () => {
        let shown = 0;
        for (const item of items) {
          const match = value === 'all' || (item.dataset.filters ?? '').split('|').includes(value);
          item.hidden = !match;
          if (match) { shown++; item.classList.add('is-visible'); }
        }
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
        if (count) count.textContent = `${shown} ${shown === 1 ? 'item' : 'items'}`;
      };
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
      if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(run);
      else run();
      const u = new URL(location.href);
      value === 'all' ? u.searchParams.delete('filter') : u.searchParams.set('filter', value);
      history.replaceState(null, '', u);
    };

    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter!)));
    const initial = new URL(location.href).searchParams.get('filter');
    if (initial && buttons.some((b) => b.dataset.filter === initial)) apply(initial);
  });
}
