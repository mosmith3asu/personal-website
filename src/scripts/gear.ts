/** Turn every brand-mark gear in step with page scroll. */
export function initGear() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  let ticking = false;
  const update = () => {
    root.style.setProperty('--gear-rotation', `${(window.scrollY * 0.18) % 360}deg`);
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
