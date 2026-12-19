/**
 * Hero background: a drifting graph of agents. Nodes link to nearby nodes and
 * lean toward the cursor, a quiet nod to multi-agent systems. Pauses when
 * off-screen or when the tab is hidden, and is skipped for reduced motion.
 */
export function initNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0, raf = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };
  type Node = { x: number; y: number; vx: number; vy: number; r: number; lead: boolean };
  let nodes: Node[] = [];
  let colors = { accent: '#ff8800', line: '#888' };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colors = { accent: cs.getPropertyValue('--accent').trim() || '#ff8800', line: cs.getPropertyValue('--text-muted').trim() || '#888' };
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, Math.max(24, (w * h) / 16000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: 1.4 + Math.random() * 1.8, lead: i % 9 === 0,
    }));
  };

  const LINK = 130;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      if (!reduce) {
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d2 = dx * dx + dy * dy;
        if (d2 < 180 * 180) { n.vx += dx * 0.00002; n.vy += dy * 0.00002; }
        n.vx *= 0.995; n.vy *= 0.995;
        n.vx += (Math.random() - 0.5) * 0.01; n.vy += (Math.random() - 0.5) * 0.01;
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          const near = Math.hypot(mouse.x - (a.x + b.x) / 2, mouse.y - (a.y + b.y) / 2) < 150;
          ctx.strokeStyle = near ? colors.accent : colors.line;
          ctx.globalAlpha = (1 - d / LINK) * (near ? 0.7 : 0.18);
          ctx.lineWidth = near ? 1.2 : 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    for (const n of nodes) {
      ctx.fillStyle = n.lead ? colors.accent : colors.line;
      ctx.globalAlpha = n.lead ? 0.9 : 0.45;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.lead ? n.r + 1.2 : n.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const loop = () => {
    draw();
    if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };

  readColors(); resize(); start();
  new ResizeObserver(() => { resize(); if (reduce) draw(); }).observe(canvas);
  window.addEventListener('themechange', () => { readColors(); if (reduce) draw(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
}
