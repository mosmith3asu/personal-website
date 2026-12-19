/** Buttons with [data-copy] copy their value to the clipboard and confirm inline. */
export function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('span');
      const original = label?.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy || '');
        if (label) label.textContent = 'Copied!';
      } catch {
        if (label) label.textContent = 'Copy failed';
      }
      setTimeout(() => { if (label && original) label.textContent = original; }, 1600);
    });
  });
}
