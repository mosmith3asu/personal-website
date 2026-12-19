/** Show live GitHub star counts on [data-gh-stars="owner/repo"]. Cached per session; fails silently. */
export async function initStars() {
  for (const el of document.querySelectorAll<HTMLElement>('[data-gh-stars]')) {
    const repo = el.dataset.ghStars!;
    const key = `stars:${repo}`;
    try {
      let n = sessionStorage.getItem(key);
      if (n === null) {
        const res = await fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) continue;
        n = String((await res.json()).stargazers_count ?? '');
        sessionStorage.setItem(key, n);
      }
      if (n !== '') { el.textContent = `★ ${n}`; el.hidden = false; }
    } catch { /* offline or rate-limited */ }
  }
}
