// Petit constructeur d'arbre RML (XML de Rive) : éléments, identifiants, images clés, chemins SVG.

export type Attrs = Record<string, string | number | boolean | undefined>;
export type El = { tag: string; attrs: Attrs; children: El[] };

export const h = (tag: string, attrs: Attrs = {}, ...children: (El | El[] | false | undefined)[]): El => ({
  tag,
  attrs,
  children: children.flat().filter((c): c is El => !!c),
});

/** Identifiants uniques pour tout le document (un seul espace de noms, tous fichiers confondus). */
let next = 100;
export const id = () => `0:${next++}`;

const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10000) / 10000));

export function serialize(el: El, indent = ''): string {
  const attrs = Object.entries(el.attrs)
    .filter(([, v]) => v !== undefined)
    .map(
      ([k, v]) =>
        ` ${k}="${typeof v === 'number' ? num(v) : String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}"`,
    )
    .join('');
  if (el.children.length === 0) return `${indent}<${el.tag}${attrs}/>`;
  const inner = el.children.map((c) => serialize(c, indent + '    ')).join('\n');
  return `${indent}<${el.tag}${attrs}>\n${inner}\n${indent}</${el.tag}>`;
}

export const doc = (...roots: (El | El[])[]) =>
  `<!-- Généré par apps/web/rive/scenes.ts : modifier le générateur, pas ce fichier. -->\n${serialize(h('Rive', { version: 1, kind: 'fragment' }, ...roots))}\n`;

// ——— Couleurs (ARGB), reprises des jetons CSS ———
export const C = {
  rosa: 'FFD6246E',
  rosaDark: 'FFA3164C',
  naranja: 'FFE0631A',
  amarillo: 'FFF2B705',
  verde: 'FF1F7A4D',
  turquesa: 'FF0FA3A3',
  crema: 'FFFFF4DC',
  cafe: 'FF2B1A12',
  night: 'FF1B1033',
  violeta: 'FF8E44AD',
  shadow: '59000000',
};
export const alpha = (color: string, a: number) =>
  Math.round(a * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase() + color.slice(2);

// ——— Peinture ———
export const fill = (color: string, ...extra: El[]) =>
  h('Fill', { name: 'Fill' }, h('SolidColor', { colorValue: color, name: 'Color' }), ...extra);
export const fillId = (color: string, colorId: string, ...bind: El[]) =>
  h('Fill', { name: 'Fill' }, h('SolidColor', { colorValue: color, name: 'Color', id: colorId }, ...bind));
export const stroke = (color: string, thickness: number, extra: Attrs = {}, ...children: El[]) =>
  h(
    'Stroke',
    { thickness, cap: 'round', join: 'round', name: 'Stroke', ...extra },
    h('SolidColor', { colorValue: color, name: 'Color', id: extra.colorId as string | undefined }),
    ...children,
  );

export const shape = (attrs: Attrs, ...children: (El | El[])[]) => h('Shape', { name: 'Shape', ...attrs }, ...children);
export const group = (attrs: Attrs, ...children: (El | El[])[]) => h('Node', { name: 'Group', ...attrs }, ...children);

// ——— Liaisons de données ———
export const bind = (path: string[], propertyKey: number, extra: Attrs = {}) =>
  h('DataBindContext', { sourcePathIds: path.join('-'), propertyKey, ...extra });

// ——— Images clés ———
export type Ease = 'hold' | 'linear' | readonly [number, number, number, number];
export const EASE = {
  out: [0.22, 1, 0.36, 1],
  in: [0.55, 0, 1, 0.45],
  inOut: [0.45, 0, 0.55, 1],
  back: [0.34, 1.56, 0.64, 1],
  soft: [0.25, 0.1, 0.25, 1],
} as const;
export type Key = [frame: number, value: number | string, ease?: Ease];

function keyframe(type: 'KeyFrameDouble' | 'KeyFrameColor', [frame, value, ease = 'linear']: Key): El {
  const attrs: Attrs = { frame, value, interpolationType: typeof ease === 'string' ? ease : 'cubic' };
  if (typeof ease === 'string') return h(type, attrs);
  const [x1, y1, x2, y2] = ease;
  return h(type, attrs, h('CubicEaseInterpolator', { x1, y1, x2, y2 }));
}

/** Une piste : propriété d'un objet, images clés. Les couleurs se reconnaissent à leur valeur texte. */
export const track = (objectId: string, property: string, keys: Key[]) => ({ objectId, property, keys });
export type Track = ReturnType<typeof track>;

export function animation(name: string, animId: string, duration: number, tracks: Track[], loop = false): El {
  const byObject = new Map<string, Track[]>();
  for (const t of tracks) byObject.set(t.objectId, [...(byObject.get(t.objectId) ?? []), t]);
  return h(
    'LinearAnimation',
    { loopValue: loop ? 'loop' : undefined, duration, name, id: animId },
    [...byObject].map(([objectId, ts]) =>
      h(
        'KeyedObject',
        { objectId },
        ts.map((t) =>
          h(
            'KeyedProperty',
            { property: t.property },
            // Deux clés sur la même image : la dernière l'emporte.
            t.keys
              .filter((k, i) => t.keys.findIndex((o, j) => j > i && o[0] === k[0]) === -1)
              .map((k) => keyframe(typeof k[1] === 'string' ? 'KeyFrameColor' : 'KeyFrameDouble', k)),
          ),
        ),
      ),
    ),
  );
}

// ——— Conditions de transition sur le modèle de vue ———
export const whenTrigger = (path: string[]) =>
  h(
    'TransitionViewModelCondition',
    { opValue: 'equal' },
    h('TransitionPropertyViewModelComparator', {}, h('BindablePropertyTrigger', {}, bind(path, 686))),
    h('TransitionValueTriggerComparator', {}),
  );
export const whenBool = (path: string[], value: boolean) =>
  h(
    'TransitionViewModelCondition',
    { opValue: 'equal' },
    h('TransitionPropertyViewModelComparator', {}, h('BindablePropertyBoolean', {}, bind(path, 634))),
    h('TransitionValueBooleanComparator', { value }),
  );
/** Transition qui attend la fin de l'animation en cours. */
export const afterEnd = (stateToId: string, ...children: El[]) =>
  h('StateTransition', { stateToId, enableExitTime: true, exitTimeIsPercetange: true, exitTime: 100 }, ...children);

// ——— Chemins SVG → sommets Rive ———
type Pt = { x: number; y: number };
type Seg = { to: Pt; c1?: Pt; c2?: Pt };

/** Lit un chemin SVG (M, L, H, V, C, S, Z, absolus ou relatifs) en contours de segments. */
export function parseSvgPath(d: string): Seg[][] {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const contours: Seg[][] = [];
  let cur: Seg[] = [];
  let p: Pt = { x: 0, y: 0 };
  let start: Pt = p;
  let lastC2: Pt | null = null;
  let cmd = '';
  let i = 0;
  const n = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i]!)) cmd = tokens[i++]!;
    const rel = cmd === cmd.toLowerCase();
    const o = rel ? p : { x: 0, y: 0 };
    switch (cmd.toLowerCase()) {
      case 'm': {
        if (cur.length) contours.push(cur);
        p = { x: o.x + n(), y: o.y + n() };
        start = p;
        cur = [{ to: p }];
        cmd = rel ? 'l' : 'L';
        lastC2 = null;
        break;
      }
      case 'l':
        p = { x: o.x + n(), y: o.y + n() };
        cur.push({ to: p });
        lastC2 = null;
        break;
      case 'h':
        p = { x: (rel ? p.x : 0) + n(), y: p.y };
        cur.push({ to: p });
        lastC2 = null;
        break;
      case 'v':
        p = { x: p.x, y: (rel ? p.y : 0) + n() };
        cur.push({ to: p });
        lastC2 = null;
        break;
      case 'c': {
        const c1 = { x: o.x + n(), y: o.y + n() };
        const c2 = { x: o.x + n(), y: o.y + n() };
        p = { x: o.x + n(), y: o.y + n() };
        cur.push({ to: p, c1, c2 });
        lastC2 = c2;
        break;
      }
      case 's': {
        const prev = cur.at(-1)!.to;
        const c1 = lastC2 ? { x: 2 * prev.x - lastC2.x, y: 2 * prev.y - lastC2.y } : prev;
        const c2 = { x: o.x + n(), y: o.y + n() };
        p = { x: o.x + n(), y: o.y + n() };
        cur.push({ to: p, c1, c2 });
        lastC2 = c2;
        break;
      }
      case 'z':
        p = start;
        lastC2 = null;
        break;
      default:
        throw new Error(`commande SVG non gérée : ${cmd}`);
    }
  }
  if (cur.length) contours.push(cur);
  return contours;
}

/** Un contour fermé en `PointsPath` : sommets droits ou à poignées indépendantes. */
export function svgPath(d: string, dx = 0, dy = 0, closed = true): El[] {
  return parseSvgPath(d).map((segs) => {
    // Le dernier segment revient au point de départ : on le fusionne avec le premier.
    const first = segs[0]!.to;
    const last = segs.at(-1)!;
    const loops = closed && Math.hypot(last.to.x - first.x, last.to.y - first.y) < 0.01 && segs.length > 1;
    const pts = loops ? segs.slice(1) : segs;
    const count = pts.length;
    const vertices = pts.map((seg, k) => {
      const v = seg.to;
      // Poignée d'entrée : c2 du segment qui arrive ; de sortie : c1 du segment qui part.
      const inH = seg.c2;
      const outSeg = loops ? pts[(k + 1) % count] : pts[k + 1];
      const outH = outSeg?.c1;
      const x = v.x + dx;
      const y = v.y + dy;
      if (!inH && !outH) return h('StraightVertex', { x, y });
      const polar = (hp: Pt | undefined) =>
        hp ? { r: Math.atan2(hp.y - v.y, hp.x - v.x), d: Math.hypot(hp.x - v.x, hp.y - v.y) } : { r: 0, d: 0 };
      const a = polar(inH);
      const b = polar(outH);
      return h('CubicDetachedVertex', { x, y, inRotation: a.r, inDistance: a.d, outRotation: b.r, outDistance: b.d });
    });
    return h('PointsPath', { isClosed: closed, isClockwise: true, name: 'Path' }, vertices);
  });
}

/** Générateur pseudo-aléatoire déterministe (les fichiers générés ne changent pas d'une fois à l'autre). */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}
