/** Cumulative Prospect Theory explainer (see components/CptDemo.astro). */

const GAIN = 10;
const LOSS = -20;
type Params = { p: number; lambda: number; gamma: number; alpha: number };

const PRESETS: Record<string, Omit<Params, 'p'>> = {
  rational: { lambda: 1, gamma: 1, alpha: 1 },
  averse: { lambda: 2.25, gamma: 0.61, alpha: 0.88 }, // Tversky & Kahneman (1992) estimates
  seeking: { lambda: 0.8, gamma: 0.9, alpha: 0.88 },
};

/** Tversky-Kahneman probability weighting. */
const weight = (p: number, g: number) => p ** g / (p ** g + (1 - p) ** g) ** (1 / g);
/** Value function: concave for gains, steeper (loss-averse) for losses. */
const value = (x: number, a: number, l: number) => (x >= 0 ? x ** a : -l * (-x) ** a);

const NS = 'http://www.w3.org/2000/svg';
function el(tag: string, attrs: Record<string, string | number>, text?: string) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text) e.textContent = text;
  return e;
}

// Plot frame inside a 220x180 viewBox.
const X0 = 28, X1 = 212, Y0 = 158, Y1 = 8;

function drawWeight(svg: SVGSVGElement, s: Params) {
  const sx = (p: number) => X0 + p * (X1 - X0);
  const sy = (w: number) => Y0 - w * (Y0 - Y1);
  const pts = Array.from({ length: 101 }, (_, i) => i / 100).map((p) => `${sx(p).toFixed(1)},${sy(weight(p, s.gamma)).toFixed(1)}`);
  const wp = weight(s.p, s.gamma);
  svg.replaceChildren(
    el('line', { class: 'axis', x1: X0, y1: Y0, x2: X1, y2: Y0 }),
    el('line', { class: 'axis', x1: X0, y1: Y0, x2: X0, y2: Y1 }),
    el('line', { class: 'ref', x1: sx(0), y1: sy(0), x2: sx(1), y2: sy(1) }),
    el('polyline', { class: 'curve', points: pts.join(' ') }),
    el('line', { class: 'guide', x1: sx(s.p), y1: Y0, x2: sx(s.p), y2: sy(wp) }),
    el('line', { class: 'guide', x1: X0, y1: sy(wp), x2: sx(s.p), y2: sy(wp) }),
    el('circle', { class: 'dot', cx: sx(s.p), cy: sy(wp), r: 4.5 }),
    el('text', { x: X1, y: Y0 + 14, 'text-anchor': 'end' }, 'true p →'),
    el('text', { x: X0 - 4, y: Y1 + 4, 'text-anchor': 'end' }, '1'),
    el('text', { x: X0 - 4, y: Y0, 'text-anchor': 'end' }, '0'),
    el('text', { x: sx(s.p) + 6, y: sy(wp) - 6 }, `slip feels like ${(wp * 100).toFixed(0)}%`),
  );
}

function drawValue(svg: SVGSVGElement, s: Params) {
  const xmin = -25, xmax = 15;
  const vmin = value(xmin, s.alpha, 3), vmax = value(xmax, 1, 1);
  const sx = (x: number) => X0 + ((x - xmin) / (xmax - xmin)) * (X1 - X0);
  const sy = (v: number) => Y0 - ((v - vmin) / (vmax - vmin)) * (Y0 - Y1);
  const pts = Array.from({ length: 121 }, (_, i) => xmin + (i / 120) * (xmax - xmin)).map(
    (x) => `${sx(x).toFixed(1)},${Math.max(Y1 - 20, sy(value(x, s.alpha, s.lambda))).toFixed(1)}`,
  );
  const gainV = value(GAIN, s.alpha, s.lambda), lossV = value(LOSS, s.alpha, s.lambda);
  svg.replaceChildren(
    el('line', { class: 'axis', x1: X0, y1: sy(0), x2: X1, y2: sy(0) }),
    el('line', { class: 'axis', x1: sx(0), y1: Y0, x2: sx(0), y2: Y1 }),
    el('line', { class: 'ref', x1: sx(xmin), y1: sy(xmin), x2: sx(xmax), y2: sy(xmax) }),
    el('polyline', { class: 'curve', points: pts.join(' ') }),
    el('circle', { class: 'dot', cx: sx(GAIN), cy: sy(gainV), r: 4.5 }),
    el('circle', { class: 'dot', cx: sx(LOSS), cy: sy(lossV), r: 4.5 }),
    el('text', { x: sx(GAIN) + 4, y: sy(gainV) - 9, 'text-anchor': 'end' }, `+10 → ${gainV.toFixed(1)}`),
    el('text', { x: sx(LOSS) + 8, y: sy(lossV) + 3 }, `−20 → ${lossV.toFixed(1)}`),
    el('text', { x: X1, y: sy(0) + 14, 'text-anchor': 'end' }, 'outcome →'),
  );
}

export function initCpt(root: HTMLElement) {
  const inputs = root.querySelectorAll<HTMLInputElement>('[data-param]');
  const presets = root.querySelectorAll<HTMLButtonElement>('[data-preset]');
  const plotW = root.querySelector<SVGSVGElement>('[data-plot="w"]')!;
  const plotV = root.querySelector<SVGSVGElement>('[data-plot="v"]')!;
  const state: Params = { p: 0.2, ...PRESETS.averse };

  const out = (k: string, v: string) => { const o = root.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
  const set = (k: string, v: string) => { const e = root.querySelector(`[data-${k}]`); if (e) e.textContent = v; };

  const update = () => {
    for (const i of inputs) state[i.dataset.param as keyof Params] = Number(i.value);
    out('p', `${Math.round(state.p * 100)}%`);
    out('lambda', state.lambda.toFixed(2));
    out('gamma', state.gamma.toFixed(2));

    const ev = (1 - state.p) * GAIN + state.p * LOSS;
    const cpt = weight(1 - state.p, state.gamma) * value(GAIN, state.alpha, state.lambda) +
      weight(state.p, state.gamma) * value(LOSS, state.alpha, state.lambda);
    const choice = (x: number) => (x > 0 ? 'Shortcut' : 'Safe path');
    set('verdict="ev"', choice(ev));
    set('verdict="cpt"', choice(cpt));
    set('score="ev"', `EV = ${ev >= 0 ? '+' : ''}${ev.toFixed(2)}`);
    set('score="cpt"', `V = ${cpt >= 0 ? '+' : ''}${cpt.toFixed(2)}`);
    set('note', choice(ev) === choice(cpt)
      ? 'Both models agree here. Push the slip chance or loss aversion and watch where they part ways.'
      : `The models disagree. A robot that assumes a rational partner expects the ${choice(ev).toLowerCase()}, but this person takes the ${choice(cpt).toLowerCase()}. Planning around the wrong prediction is how coordination and trust break down.`);

    drawWeight(plotW, state);
    drawValue(plotV, state);
  };

  inputs.forEach((i) => i.addEventListener('input', () => {
    presets.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    update();
  }));
  presets.forEach((b) => b.addEventListener('click', () => {
    const pre = PRESETS[b.dataset.preset!];
    Object.assign(state, pre);
    for (const i of inputs) if (i.dataset.param !== 'p') i.value = String(pre[i.dataset.param as keyof typeof pre]);
    presets.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    update();
  }));
  update();
}
