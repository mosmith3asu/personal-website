interface Item { group: string; title: string; hint: string; href: string }

/** Score how well `query` matches `text`: substring beats in-order fuzzy match; 0 means no match. */
function score(text: string, query: string): number {
  const t = text.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return 1;
  const idx = t.indexOf(q);
  if (idx >= 0) return 100 - idx;
  let ti = 0;
  for (const ch of q) {
    ti = t.indexOf(ch, ti);
    if (ti < 0) return 0;
    ti++;
  }
  return 10;
}

export function initPalette() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-palette]');
  if (!dialog) return;
  const input = dialog.querySelector<HTMLInputElement>('[data-palette-input]')!;
  const list = dialog.querySelector<HTMLUListElement>('[data-palette-results]')!;
  const empty = dialog.querySelector<HTMLElement>('[data-palette-empty]')!;
  const items: Item[] = JSON.parse(dialog.querySelector('[data-palette-index]')!.textContent || '[]');
  let links: HTMLAnchorElement[] = [];
  let active = 0;

  const select = (i: number) => {
    if (!links.length) return;
    active = (i + links.length) % links.length;
    links.forEach((a, j) => a.setAttribute('aria-selected', String(j === active)));
    links[active].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', links[active].id);
  };

  const render = () => {
    const q = input.value;
    const matches = items
      .map((it) => ({ it, s: Math.max(score(it.title, q), score(it.hint, q) * 0.5, score(it.group, q) * 0.3) }))
      .filter((m) => m.s > 0)
      .sort((a, b) => (q ? b.s - a.s : 0));
    list.replaceChildren();
    links = [];
    let group = '';
    const groups = q ? null : new Set<string>();
    for (const { it } of matches) {
      if (!q && it.group !== group) {
        group = it.group;
        groups?.add(group);
        const li = document.createElement('li');
        li.className = 'palette__group';
        li.setAttribute('role', 'presentation');
        li.textContent = group;
        list.append(li);
      }
      const li = document.createElement('li');
      li.setAttribute('role', 'presentation');
      const a = document.createElement('a');
      a.href = it.href;
      a.id = `pal-${links.length}`;
      a.setAttribute('role', 'option');
      const title = document.createElement('span');
      title.textContent = it.title;
      const hint = document.createElement('span');
      hint.className = 'hint';
      hint.textContent = q ? it.group : it.hint;
      a.append(title, hint);
      a.addEventListener('mousemove', () => select(links.indexOf(a)));
      li.append(a);
      list.append(li);
      links.push(a);
    }
    empty.hidden = links.length > 0;
    select(0);
  };

  const open = () => {
    if (dialog.open) return;
    input.value = '';
    render();
    dialog.showModal();
    input.focus();
  };

  document.querySelectorAll('[data-palette-open]').forEach((b) => b.addEventListener('click', open));
  document.addEventListener('keydown', (e) => {
    const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable]');
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      dialog.open ? dialog.close() : open();
    } else if (e.key === '/' && !typing && !dialog.open) {
      e.preventDefault();
      open();
    }
  });
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); select(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(active - 1); }
    else if (e.key === 'Enter' && links[active]) { e.preventDefault(); dialog.close(); links[active].click(); }
  });
  // Close when clicking the backdrop.
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  // Use the right modifier key name on Mac.
  if (/Mac|iPhone|iPad/.test(navigator.platform)) {
    document.querySelectorAll('.search-btn__hint kbd:first-child').forEach((k) => (k.textContent = '⌘'));
  }
}
