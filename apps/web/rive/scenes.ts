// Génère les scènes Rive d'El Presidente (apps/web/rive/presidente/*.rml).
// bun apps/web/rive/scenes.ts, puis `rive apps/web/rive/presidente --verify`.
//
// Chaque plan de travail a son modèle de vue : l'application ne fait que régler ses valeurs
// et déclencher ses triggers ; le mouvement est dans le fichier.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  afterEnd,
  alpha,
  animation,
  bind,
  C,
  doc,
  EASE,
  type El,
  fill,
  fillId,
  group,
  h,
  id,
  rng,
  shape,
  stroke,
  svgPath,
  track,
  type Track,
  whenBool,
  whenTrigger,
} from './rml';

const OUT = join(import.meta.dir, 'presidente');
const FONT_RYE = id();
const FONT_SLAB = id();

// ——— Modèles de vue ———
type PropType = 'Number' | 'String' | 'Boolean' | 'Color' | 'Trigger';
function viewModel(name: string, props: [name: string, type: PropType, value?: string | number | boolean][]) {
  const vmId = id();
  const instId = id();
  const ids: Record<string, string> = {};
  const decl = props.map(([n, t]) => {
    ids[n] = id();
    return h(`ViewModelProperty${t}`, { name: n, id: ids[n] });
  });
  const values = props.map(([n, t, v]) =>
    h(`ViewModelInstance${t}`, { propertyValue: t === 'Trigger' ? undefined : v, viewModelPropertyId: ids[n] }),
  );
  const el = h(
    'ViewModel',
    { defaultInstanceId: instId, name, id: vmId },
    decl,
    h('ViewModelInstance', { exports: true, name: 'Default', id: instId }, values),
  );
  return { el, vmId, instId, path: (n: string) => [vmId, ids[n]!] };
}

function artboard(o: {
  name: string;
  width: number;
  height: number;
  x: number;
  vm: ReturnType<typeof viewModel>;
  sm: El;
  smId: string;
  content: (El | El[])[];
  anims: El[];
}) {
  const styleId = id();
  return h(
    'Artboard',
    {
      defaultStateMachineId: o.smId,
      viewModelId: o.vm.vmId,
      viewModelInstanceId: o.vm.instId,
      width: o.width,
      height: o.height,
      x: o.x,
      y: 0,
      styleId,
      name: o.name,
      id: id(),
    },
    h('LayoutComponentStyle', { name: 'Artboard Style', id: styleId }),
    o.content.flat(),
    o.sm,
    o.anims,
  );
}

const state = (animationId: string, x: number, y: number, sid: string, ...transitions: El[]) =>
  h('AnimationState', { animationId, x, y, reset: true, id: sid }, ...transitions);
const layer = (name: string, entryTo: string, ...states: El[]) =>
  h(
    'StateMachineLayer',
    { name, id: id() },
    h('AnyState', { x: -160, y: 160 }),
    h('ExitState', { x: 900, y: 0 }),
    h('EntryState', { x: 0, y: 0 }, h('StateTransition', { stateToId: entryTo })),
    ...states,
  );
const layerWithAny = (name: string, entryTo: string, any: El[], ...states: El[]) =>
  h(
    'StateMachineLayer',
    { name, id: id() },
    h('AnyState', { x: -160, y: 160 }, ...any),
    h('ExitState', { x: 900, y: 0 }),
    h('EntryState', { x: 0, y: 0 }, h('StateTransition', { stateToId: entryTo })),
    ...states,
  );

// ——— Texte ———
function text(o: {
  x: number;
  y: number;
  width: number;
  height: number;
  font: string;
  size: number;
  color: string;
  value: string;
  bindTo?: string[];
  converterId?: string;
  shadow?: string;
  name: string;
  wrap?: boolean;
}): El[] {
  const make = (dx: number, dy: number, color: string, suffix: string) => {
    const styleId = id();
    return h(
      'Text',
      {
        x: o.x + dx,
        y: o.y + dy,
        width: o.width,
        height: o.height,
        sizingValue: 'fixed',
        alignValue: 'center',
        verticalAlignValue: 'middle',
        overflowValue: 'fitFontSize',
        wrapValue: o.wrap ? 'wrap' : 'noWrap',
        originX: 0.5,
        originY: 0.5,
        name: o.name + suffix,
      },
      h('TextStylePaint', { fontSize: o.size, fontAssetId: o.font, name: 'Style', id: styleId }, fill(color)),
      h(
        'TextValueRun',
        { styleId, text: o.value, name: 'Run' },
        o.bindTo && bind(o.bindTo, 268, { converterId: o.converterId }),
      ),
    );
  };
  // Premier déclaré = dessiné au-dessus : le texte, puis son ombre portée.
  return [make(0, 0, o.color, ''), o.shadow ? make(3, 3, o.shadow, ' Shadow') : []].flat();
}

// ——— Sombrero et moustache (repris du logo SVG, viewBox 120×100) ———
function sombrero(scale: number, ids: { hat: string; moustache: string; brim?: string }) {
  const ox = -60;
  const oy = -52;
  // Ordre SVG : bord, liseré, calotte, bande, zigzag, moustache. Rive dessine le premier au-dessus.
  return group(
    { scaleX: scale, scaleY: scale, name: 'Sombrero', id: id() },
    shape(
      { x: 0, y: 66 + oy, name: 'Moustache', id: ids.moustache },
      svgPath(
        'M60 74c-8-6-21-6-28 3-4 6-13 5-13-1 1 9 13 15 23 9 7-3 13-4 18-2 5-2 11-1 18 2 10 6 22 0 23-9 0 6-9 7-13 1-7-9-20-9-28-3z',
        ox,
        -74,
      ),
      fill(C.cafe),
      stroke(alpha(C.crema, 0.45), 1.2),
    ),
    group(
      { name: 'Hat', id: ids.hat },
      shape(
        { name: 'Zigzag' },
        svgPath('M41 45l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3', ox, oy, false),
        stroke(C.rosa, 2),
      ),
      shape(
        { x: 60 + ox, y: 44.5 + oy, name: 'Band' },
        h('Rectangle', { width: 46, height: 9, name: 'Path' }),
        fill(C.amarillo),
        stroke(C.cafe, 2),
      ),
      shape(
        { name: 'Crown' },
        svgPath('M36 52c0-28 9-44 24-44s24 16 24 44z', ox, oy),
        fill(C.verde),
        stroke(C.cafe, 3),
      ),
      shape(
        { x: 0, y: 0, name: 'Brim Trim' },
        h('Ellipse', { width: 92, height: 14, name: 'Path' }),
        h(
          'Stroke',
          { thickness: 2.5, name: 'Stroke' },
          h('SolidColor', { colorValue: C.amarillo, name: 'Color' }),
          h(
            'DashPath',
            { name: 'Dashes' },
            h('Dash', { length: 5, name: 'On' }),
            h('Dash', { length: 4, name: 'Off' }),
          ),
        ),
      ),
      shape(
        { x: 0, y: 0, name: 'Brim', id: ids.brim },
        h('Ellipse', { width: 112, height: 24, name: 'Path' }),
        fill(C.verde),
        stroke(C.cafe, 3),
      ),
    ),
  );
}

// ——— Confettis : des morceaux de papel picado qui partent du centre puis retombent ———
const CONFETTI_COLORS = [C.rosa, C.amarillo, C.turquesa, C.naranja, C.verde, C.violeta, C.crema];
function confetti(count: number, seed: number, spread: number, start = 0) {
  const r = rng(seed);
  const pieces: El[] = [];
  const tracks: Track[] = [];
  for (let k = 0; k < count; k++) {
    const sid = id();
    const a = (k / count) * Math.PI * 2 + r() * 0.6;
    const d = spread * (0.55 + r() * 0.45);
    const x = Math.cos(a) * d;
    const y = Math.sin(a) * d * 0.7 - 20;
    const w = 7 + r() * 7;
    pieces.push(
      shape(
        { x: 0, y: 0, opacity: 0, name: `Piece ${k}`, id: sid },
        h('Rectangle', { width: w, height: w * (0.5 + r() * 0.6), cornerRadiusTL: 1.5, name: 'Path' }),
        fill(CONFETTI_COLORS[k % CONFETTI_COLORS.length]!),
      ),
    );
    const f = (n: number) => start + n;
    const spin = (r() - 0.5) * 14;
    tracks.push(
      track(sid, 'x', [
        [f(0), 0, EASE.out],
        [f(22), x, EASE.soft],
        [f(80), x * 1.15],
      ]),
      track(sid, 'y', [
        [f(0), 0, EASE.out],
        [f(22), y, EASE.in],
        [f(80), y + spread * 0.75],
      ]),
      track(sid, 'rotation', [
        [f(0), 0],
        [f(80), spin],
      ]),
      track(sid, 'scaleX', [
        [f(0), 0.3, EASE.out],
        [f(14), 1],
        [f(50), 1, EASE.inOut],
        [f(60), -1, EASE.inOut],
        [f(70), 1],
      ]),
      track(sid, 'opacity', [
        [0, 0, 'hold'],
        [f(0), 1, 'hold'],
        [f(58), 1, EASE.in],
        [f(80), 0],
      ]),
    );
  }
  return { pieces, tracks };
}

// ═══════════════════════════════ Announce ═══════════════════════════════
// Bandeau des grands moments : ¡Corte!, ¡El Mero Mero!, ¡Viva El Presidente!…
function announce() {
  const vm = viewModel('Announce', [
    ['title', 'String', '¡Corte!'],
    ['text', 'String', 'Pancho coupe à 4 et relance'],
    ['accent', 'Color', C.naranja],
    ['big', 'Boolean', true],
    ['calm', 'Boolean', false],
    ['play', 'Trigger'],
    // Déclenché par le fichier à la fin de chaque annonce : l'application passe à la suivante.
    ['done', 'Trigger'],
  ]);
  const W = 600;
  const H = 300;
  const root = id();
  const burst = id();
  const ribbon = id();
  const shine = id();
  const cf = confetti(18, 7, 250, 4);

  const content = [
    group(
      { x: W / 2, y: H / 2, opacity: 0, name: 'Root', id: root },
      cf.pieces,
      text({
        x: 0,
        y: -18,
        width: 500,
        height: 76,
        font: FONT_RYE,
        size: 58,
        color: C.amarillo,
        shadow: C.cafe,
        value: '¡Corte!',
        bindTo: vm.path('title'),
        name: 'Title',
      }),
      text({
        x: 0,
        y: 40,
        width: 470,
        height: 40,
        font: FONT_SLAB,
        size: 21,
        color: C.crema,
        value: 'Pancho coupe à 4 et relance',
        bindTo: vm.path('text'),
        name: 'Subtitle',
      }),
      group(
        { name: 'Ribbon', id: ribbon },
        shape(
          { name: 'Inner Border' },
          h('Rectangle', { width: 500, height: 132, cornerRadiusTL: 20, name: 'Path' }),
          h(
            'Stroke',
            { thickness: 2, name: 'Stroke' },
            h('SolidColor', { colorValue: alpha(C.crema, 0.55), name: 'Color' }),
            h(
              'DashPath',
              { name: 'Dashes' },
              h('Dash', { length: 8, name: 'On' }),
              h('Dash', { length: 6, name: 'Off' }),
            ),
          ),
        ),
        shape(
          { x: 0, y: -40, opacity: 0.18, name: 'Shine', id: shine },
          h('Rectangle', { width: 500, height: 40, cornerRadiusTL: 18, name: 'Path' }),
          fill(C.crema),
        ),
        shape(
          { name: 'Plate' },
          h('Rectangle', { width: 524, height: 156, cornerRadiusTL: 28, name: 'Path' }),
          fillId(C.naranja, id(), bind(vm.path('accent'), 37)),
          stroke(C.cafe, 5),
        ),
        // Queues du ruban, de part et d'autre.
        shape(
          { name: 'Tails' },
          svgPath('M-262 -40 L-300 -40 L-284 0 L-300 40 L-262 40 Z'),
          svgPath('M262 -40 L300 -40 L284 0 L300 40 L262 40 Z'),
          fill(C.rosaDark),
          stroke(C.cafe, 4),
        ),
        shape(
          { x: 0, y: 9, name: 'Drop Shadow' },
          h('Rectangle', { width: 524, height: 156, cornerRadiusTL: 28, name: 'Path' }),
          fill(C.shadow),
        ),
      ),
      shape(
        { opacity: 0, name: 'Burst', id: burst },
        h('Star', { width: 520, height: 520, points: 18, innerRadius: 0.62, name: 'Path' }),
        h(
          'Fill',
          { name: 'Fill' },
          h(
            'RadialGradient',
            { startX: 0, startY: 0, endX: 260, endY: 0, name: 'Gradient' },
            h('GradientStop', { colorValue: alpha(C.amarillo, 0.55), position: 0 }),
            h('GradientStop', { colorValue: alpha(C.amarillo, 0), position: 1 }),
          ),
        ),
      ),
    ),
  ];

  const idle = id();
  const aIdle = id();
  const aSmall = id();
  const aBig = id();
  const aCalm = id();
  const sSmall = id();
  const sBig = id();
  const sCalm = id();
  const backToIdle = () =>
    afterEnd(
      idle,
      h('StateMachineFireTrigger', { viewModelPathIds: vm.path('done').join('-'), occursValue: 'atStart' }),
    );

  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layerWithAny(
      'Announce',
      idle,
      [
        h('StateTransition', { stateToId: sCalm }, whenTrigger(vm.path('play')), whenBool(vm.path('calm'), true)),
        h(
          'StateTransition',
          { stateToId: sBig },
          whenTrigger(vm.path('play')),
          whenBool(vm.path('calm'), false),
          whenBool(vm.path('big'), true),
        ),
        h(
          'StateTransition',
          { stateToId: sSmall },
          whenTrigger(vm.path('play')),
          whenBool(vm.path('calm'), false),
          whenBool(vm.path('big'), false),
        ),
      ],
      state(aIdle, 160, 0, idle),
      state(aSmall, 400, -120, sSmall, backToIdle()),
      state(aBig, 400, 0, sBig, backToIdle()),
      state(aCalm, 400, 120, sCalm, backToIdle()),
    ),
  );

  const anims = [
    animation('Idle', aIdle, 1, [track(root, 'opacity', [[0, 0, 'hold']])]),
    animation('Pop Small', aSmall, 96, [
      track(root, 'opacity', [
        [0, 0, EASE.out],
        [8, 1, 'hold'],
        [80, 1, EASE.in],
        [96, 0],
      ]),
      track(root, 'y', [
        [0, H / 2 - 24, EASE.back],
        [16, H / 2, 'hold'],
        [80, H / 2, EASE.in],
        [96, H / 2 + 10],
      ]),
      track(root, 'scaleX', [
        [0, 0.7, EASE.back],
        [16, 1, 'hold'],
        [80, 1, EASE.in],
        [96, 0.92],
      ]),
      track(root, 'scaleY', [
        [0, 0.7, EASE.back],
        [16, 1, 'hold'],
        [80, 1, EASE.in],
        [96, 0.92],
      ]),
      track(shine, 'opacity', [[0, 0.18]]),
    ]),
    animation('Pop Big', aBig, 126, [
      track(root, 'opacity', [
        [0, 0, EASE.out],
        [5, 1, 'hold'],
        [110, 1, EASE.in],
        [126, 0],
      ]),
      // Ressort : dépasse, revient, se pose.
      track(root, 'scaleX', [
        [0, 0.25, EASE.out],
        [11, 1.16, EASE.inOut],
        [20, 0.95, EASE.inOut],
        [28, 1.02, EASE.inOut],
        [36, 1, 'hold'],
        [110, 1, EASE.in],
        [126, 1.08],
      ]),
      track(root, 'scaleY', [
        [0, 0.25, EASE.out],
        [11, 1.1, EASE.inOut],
        [20, 0.97, EASE.inOut],
        [28, 1.01, EASE.inOut],
        [36, 1, 'hold'],
        [110, 1, EASE.in],
        [126, 1.08],
      ]),
      track(root, 'rotation', [
        [0, -0.12, EASE.out],
        [12, 0.05, EASE.inOut],
        [24, -0.02, EASE.inOut],
        [36, 0],
      ]),
      track(burst, 'opacity', [
        [0, 0, EASE.out],
        [10, 1, 'hold'],
        [80, 1, EASE.in],
        [120, 0],
      ]),
      track(burst, 'rotation', [
        [0, 0],
        [126, 0.9],
      ]),
      track(burst, 'scaleX', [
        [0, 0.3, EASE.out],
        [24, 1],
      ]),
      track(burst, 'scaleY', [
        [0, 0.3, EASE.out],
        [24, 1],
      ]),
      track(shine, 'opacity', [
        [0, 0.18],
        [14, 0.6, EASE.out],
        [40, 0.18],
      ]),
      ...cf.tracks,
    ]),
    animation('Pop Calm', aCalm, 96, [
      track(root, 'opacity', [
        [0, 0, EASE.out],
        [12, 1, 'hold'],
        [80, 1, EASE.in],
        [96, 0],
      ]),
    ]),
  ];
  return [artboard({ name: 'Announce', width: W, height: H, x: 0, vm, sm, smId, content, anims }), vm.el];
}

// ═══════════════════════════════ Hero ═══════════════════════════════
// Le logo vivant de l'accueil : le sombrero se balance, la moustache frémit.
function hero() {
  const vm = viewModel('Hero', [
    ['calm', 'Boolean', false],
    ['poke', 'Trigger'],
  ]);
  const W = 360;
  const H = 270;
  const hat = id();
  const moustache = id();
  const brim = id();
  const body = id();
  const shadowId = id();
  const stars = [
    { x: 58, y: 70, s: 26 },
    { x: 300, y: 54, s: 20 },
    { x: 316, y: 170, s: 14 },
    { x: 40, y: 182, s: 16 },
  ].map((s) => Object.assign(s, { id: id() }));

  const content = [
    stars.map((s) =>
      shape(
        { x: s.x, y: s.y, name: 'Sparkle', id: s.id },
        h('Star', { width: s.s, height: s.s, points: 4, innerRadius: 0.32, name: 'Path' }),
        fill(C.amarillo),
      ),
    ),
    group({ x: W / 2, y: 140, name: 'Body', id: body }, sombrero(2.5, { hat, moustache, brim })),
    shape(
      { x: W / 2, y: 248, name: 'Floor Shadow', id: shadowId },
      h('Ellipse', { width: 210, height: 22, name: 'Path' }),
      fill(alpha('FF000000', 0.3)),
    ),
  ];

  const aIdle = id();
  const aPoke = id();
  const aCalm = id();
  const sIdle = id();
  const sPoke = id();
  const sCalm = id();
  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layerWithAny(
      'Hero',
      sIdle,
      [h('StateTransition', { stateToId: sPoke }, whenTrigger(vm.path('poke')), whenBool(vm.path('calm'), false))],
      state(aIdle, 160, 0, sIdle, h('StateTransition', { stateToId: sCalm }, whenBool(vm.path('calm'), true))),
      state(aPoke, 400, 0, sPoke, afterEnd(sIdle)),
      state(aCalm, 400, 140, sCalm, h('StateTransition', { stateToId: sIdle }, whenBool(vm.path('calm'), false))),
    ),
  );

  const twinkle = (s: (typeof stars)[number], offset: number): Track[] => {
    return [
      track(s.id, 'scaleX', [
        [0, 0.4, EASE.inOut],
        [offset, 0.4, EASE.out],
        [offset + 18, 1.15, EASE.in],
        [offset + 40, 0.4, 'hold'],
        [180, 0.4],
      ]),
      track(s.id, 'scaleY', [
        [0, 0.4, EASE.inOut],
        [offset, 0.4, EASE.out],
        [offset + 18, 1.15, EASE.in],
        [offset + 40, 0.4, 'hold'],
        [180, 0.4],
      ]),
      track(s.id, 'opacity', [
        [0, 0.25],
        [offset, 0.25, EASE.out],
        [offset + 18, 1, EASE.in],
        [offset + 40, 0.25, 'hold'],
        [180, 0.25],
      ]),
      track(s.id, 'rotation', [
        [0, 0],
        [180, Math.PI / 2],
      ]),
    ];
  };

  const anims = [
    animation(
      'Idle',
      aIdle,
      180,
      [
        // Balancement lent du chapeau, la moustache suit avec un temps de retard.
        track(body, 'y', [
          [0, 140, EASE.inOut],
          [90, 132, EASE.inOut],
          [180, 140],
        ]),
        track(body, 'rotation', [
          [0, -0.05, EASE.inOut],
          [90, 0.05, EASE.inOut],
          [180, -0.05],
        ]),
        track(shadowId, 'scaleX', [
          [0, 1, EASE.inOut],
          [90, 0.9, EASE.inOut],
          [180, 1],
        ]),
        track(hat, 'rotation', [
          [0, 0.02, EASE.inOut],
          [100, -0.03, EASE.inOut],
          [180, 0.02],
        ]),
        track(moustache, 'scaleX', [
          [0, 1, 'hold'],
          [120, 1, EASE.out],
          [126, 1.12, EASE.inOut],
          [132, 0.96, EASE.inOut],
          [138, 1.08, EASE.inOut],
          [146, 1],
        ]),
        track(moustache, 'rotation', [
          [0, 0, 'hold'],
          [120, 0, EASE.out],
          [126, 0.06, EASE.inOut],
          [134, -0.05, EASE.inOut],
          [146, 0],
        ]),
        ...twinkle(stars[0]!, 10),
        ...twinkle(stars[1]!, 60),
        ...twinkle(stars[2]!, 110),
        ...twinkle(stars[3]!, 130),
      ],
      true,
    ),
    animation('Poke', aPoke, 60, [
      track(hat, 'y', [
        [0, 0, EASE.out],
        [12, -38, EASE.in],
        [24, 0, EASE.out],
        [30, -6, EASE.in],
        [36, 0],
      ]),
      track(hat, 'rotation', [
        [0, 0, EASE.out],
        [12, -0.25, EASE.inOut],
        [24, 0.08, EASE.inOut],
        [36, 0],
      ]),
      track(body, 'scaleY', [
        [0, 1, EASE.out],
        [6, 0.9, EASE.back],
        [16, 1.04, EASE.inOut],
        [26, 1],
      ]),
      track(body, 'scaleX', [
        [0, 1, EASE.out],
        [6, 1.08, EASE.back],
        [16, 0.98, EASE.inOut],
        [26, 1],
      ]),
      track(moustache, 'scaleX', [
        [0, 1, EASE.out],
        [10, 1.2, EASE.inOut],
        [20, 0.94, EASE.inOut],
        [32, 1],
      ]),
    ]),
    animation('Calm', aCalm, 1, [track(body, 'y', [[0, 140]]), track(body, 'rotation', [[0, 0]])]),
  ];
  return [artboard({ name: 'Hero', width: W, height: H, x: 700, vm, sm, smId, content, anims }), vm.el];
}

// ═══════════════════════════════ Loader ═══════════════════════════════
function loader() {
  const vm = viewModel('Loader', [['calm', 'Boolean', false]]);
  const W = 160;
  const H = 160;
  const body = id();
  const hat = id();
  const moustache = id();
  const shadowId = id();
  const dots = [0, 1, 2].map((k) => ({ k, id: id() }));
  const content = [
    dots.map((d) =>
      shape(
        { x: W / 2 - 22 + d.k * 22, y: 146, name: 'Dot', id: d.id },
        h('Ellipse', { width: 9, height: 9, name: 'Path' }),
        fill(C.amarillo),
      ),
    ),
    group({ x: W / 2, y: 74, name: 'Body', id: body }, sombrero(1.05, { hat, moustache })),
    shape(
      { x: W / 2, y: 124, name: 'Floor Shadow', id: shadowId },
      h('Ellipse', { width: 90, height: 12, name: 'Path' }),
      fill(alpha('FF000000', 0.35)),
    ),
  ];
  const aBounce = id();
  const aCalm = id();
  const sBounce = id();
  const sCalm = id();
  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layer(
      'Loader',
      sBounce,
      state(aBounce, 160, 0, sBounce, h('StateTransition', { stateToId: sCalm }, whenBool(vm.path('calm'), true))),
      state(aCalm, 400, 0, sCalm, h('StateTransition', { stateToId: sBounce }, whenBool(vm.path('calm'), false))),
    ),
  );
  const anims = [
    animation(
      'Bounce',
      aBounce,
      60,
      [
        track(body, 'y', [
          [0, 74, EASE.out],
          [26, 46, EASE.in],
          [52, 74, 'hold'],
          [60, 74],
        ]),
        track(body, 'scaleY', [
          [0, 0.88, EASE.out],
          [8, 1.04, EASE.inOut],
          [48, 1, EASE.in],
          [52, 0.88, 'hold'],
          [60, 0.88],
        ]),
        track(body, 'scaleX', [
          [0, 1.08, EASE.out],
          [8, 0.97, EASE.inOut],
          [48, 1, EASE.in],
          [52, 1.08, 'hold'],
          [60, 1.08],
        ]),
        track(hat, 'rotation', [
          [0, 0, EASE.out],
          [26, 0.18, EASE.in],
          [52, 0],
        ]),
        track(shadowId, 'scaleX', [
          [0, 1, EASE.out],
          [26, 0.6, EASE.in],
          [52, 1],
        ]),
        ...dots.flatMap((d) => [
          track(d.id, 'opacity', [
            [0, 0.3],
            [d.k * 12, 0.3, EASE.out],
            [d.k * 12 + 12, 1, EASE.in],
            [d.k * 12 + 24, 0.3],
            [60, 0.3],
          ]),
          track(d.id, 'y', [
            [0, 146],
            [d.k * 12, 146, EASE.out],
            [d.k * 12 + 12, 140, EASE.in],
            [d.k * 12 + 24, 146],
            [60, 146],
          ]),
        ]),
      ],
      true,
    ),
    animation('Calm', aCalm, 1, [track(body, 'y', [[0, 74]])]),
  ];
  return [artboard({ name: 'Loader', width: W, height: H, x: 1160, vm, sm, smId, content, anims }), vm.el];
}

// ═══════════════════════════════ TurnRing ═══════════════════════════════
// Chrono du tour : anneau qui se vide, secondes au centre, pulsation dans les 10 dernières.
function turnRing() {
  const vm = viewModel('TurnRing', [
    ['fraction', 'Number', 0.65],
    ['seconds', 'Number', 12],
    ['urgent', 'Boolean', false],
    ['calm', 'Boolean', false],
    ['ping', 'Trigger'],
  ]);
  const W = 120;
  const toText = id();
  const root = id();
  const arcColor = id();
  const wave = id();
  const content = [
    group(
      { x: W / 2, y: W / 2, name: 'Root', id: root },
      text({
        x: 0,
        y: 2,
        width: 70,
        height: 44,
        font: FONT_SLAB,
        size: 34,
        color: C.crema,
        value: '12',
        bindTo: vm.path('seconds'),
        converterId: toText,
        name: 'Seconds',
      }),
      shape(
        { rotation: -Math.PI / 2, name: 'Arc' },
        h('Ellipse', { width: 92, height: 92, name: 'Path' }),
        h(
          'Stroke',
          { thickness: 10, cap: 'round', name: 'Stroke' },
          h('SolidColor', { colorValue: C.amarillo, name: 'Color', id: arcColor }),
          h('TrimPath', { start: 0, end: 0.65, modeValue: 'sequential', name: 'Trim' }, bind(vm.path('fraction'), 115)),
        ),
      ),
      shape({ name: 'Track' }, h('Ellipse', { width: 92, height: 92, name: 'Path' }), stroke(alpha(C.crema, 0.18), 10)),
      shape({ name: 'Disc' }, h('Ellipse', { width: 80, height: 80, name: 'Path' }), fill(alpha(C.night, 0.75))),
      shape(
        { opacity: 0, name: 'Wave', id: wave },
        h('Ellipse', { width: 92, height: 92, name: 'Path' }),
        stroke(C.amarillo, 4),
      ),
    ),
  ];
  const aRest = id();
  const aUrgent = id();
  const aPing = id();
  const aNone = id();
  const sRest = id();
  const sUrgent = id();
  const sPing = id();
  const sNone = id();
  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layer(
      'Urgency',
      sRest,
      state(
        aRest,
        160,
        0,
        sRest,
        h('StateTransition', { stateToId: sUrgent, duration: 200 }, whenBool(vm.path('urgent'), true)),
      ),
      state(
        aUrgent,
        400,
        0,
        sUrgent,
        h('StateTransition', { stateToId: sRest, duration: 200 }, whenBool(vm.path('urgent'), false)),
      ),
    ),
    layerWithAny(
      'Ping',
      sNone,
      [h('StateTransition', { stateToId: sPing }, whenTrigger(vm.path('ping')), whenBool(vm.path('calm'), false))],
      state(aNone, 160, 0, sNone),
      state(aPing, 400, 0, sPing, afterEnd(sNone)),
    ),
  );
  const anims = [
    animation('Rest', aRest, 1, [
      track(arcColor, 'colorValue', [[0, C.amarillo]]),
      track(root, 'scaleX', [[0, 1]]),
      track(root, 'scaleY', [[0, 1]]),
    ]),
    animation(
      'Urgent',
      aUrgent,
      40,
      [
        track(arcColor, 'colorValue', [[0, C.rosa]]),
        track(root, 'scaleX', [
          [0, 1, EASE.inOut],
          [20, 1.08, EASE.inOut],
          [40, 1],
        ]),
        track(root, 'scaleY', [
          [0, 1, EASE.inOut],
          [20, 1.08, EASE.inOut],
          [40, 1],
        ]),
      ],
      true,
    ),
    animation('None', aNone, 1, [track(wave, 'opacity', [[0, 0, 'hold']])]),
    animation('Ping', aPing, 42, [
      track(wave, 'opacity', [
        [0, 0.9, EASE.out],
        [42, 0],
      ]),
      track(wave, 'scaleX', [
        [0, 1, EASE.out],
        [42, 1.6],
      ]),
      track(wave, 'scaleY', [
        [0, 1, EASE.out],
        [42, 1.6],
      ]),
    ]),
  ];
  return [
    artboard({ name: 'TurnRing', width: W, height: W, x: 1400, vm, sm, smId, content, anims }),
    vm.el,
    h('DataConverterToString', { decimals: 0, round: true, name: 'To Text', id: toText }),
  ];
}

// Une marche qui sort du sol avec un rebond ; un nom qui apparaît en grossissant.
const rise = (sid: string, at: number) => [
  track(sid, 'scaleY', [
    [0, 0, 'hold'],
    [at, 0, EASE.out],
    [at + 14, 1.08, EASE.inOut],
    [at + 22, 0.97, EASE.inOut],
    [at + 30, 1],
  ]),
];
const pop = (sid: string, at: number) => [
  track(sid, 'opacity', [
    [0, 0, 'hold'],
    [at, 0, EASE.out],
    [at + 10, 1],
  ]),
  track(sid, 'scaleX', [
    [0, 0.4, 'hold'],
    [at, 0.4, EASE.back],
    [at + 16, 1],
  ]),
  track(sid, 'scaleY', [
    [0, 0.4, 'hold'],
    [at, 0.4, EASE.back],
    [at + 16, 1],
  ]),
];

// ═══════════════════════════════ Podium ═══════════════════════════════
function podium() {
  const vm = viewModel('Podium', [
    ['first', 'String', 'Pancho'],
    ['second', 'String', 'Lupita'],
    ['last', 'String', 'Chucho'],
    ['calm', 'Boolean', false],
    ['play', 'Trigger'],
  ]);
  const W = 440;
  const H = 300;
  const ground = 250;
  const steps = [
    { key: 'second', x: 100, h: 92, color: C.crema, label: '2', id: id(), name: id() },
    { key: 'first', x: 220, h: 132, color: C.amarillo, label: '1', id: id(), name: id() },
  ];
  const pit = id();
  const lastName = id();
  const crown = id();
  const cf = confetti(16, 11, 170, 30);
  const cfGroup = id();

  const step = (s: (typeof steps)[number]) =>
    group(
      { x: s.x, y: ground, name: `Step ${s.label}`, id: s.id },
      group(
        { x: 0, y: -s.h - 26, name: 'Name', id: s.name },
        text({
          x: 0,
          y: 0,
          width: 118,
          height: 30,
          font: FONT_SLAB,
          size: 18,
          color: C.crema,
          shadow: C.cafe,
          value: s.key,
          bindTo: vm.path(s.key),
          name: 'Name',
        }),
      ),
      text({
        x: 0,
        y: -s.h / 2,
        width: 60,
        height: 60,
        font: FONT_RYE,
        size: 52,
        color: C.cafe,
        value: s.label,
        name: 'Rank',
      }),
      shape(
        { x: 0, y: -s.h / 2, name: 'Block' },
        h('Rectangle', { width: 112, height: s.h, cornerRadiusTL: 10, name: 'Path' }),
        fill(s.color),
        stroke(C.cafe, 4),
      ),
    );

  const content = [
    group({ x: 220, y: 120, name: 'Confetti', id: cfGroup }, cf.pieces),
    group(
      { x: 220, y: ground - 132 - 64, name: 'Crown', id: crown },
      shape(
        { x: 0, y: -19, name: 'Gem' },
        h('Ellipse', { width: 10, height: 10, name: 'Path' }),
        fill(C.rosa),
        stroke(C.cafe, 2),
      ),
      shape(
        { name: 'Crown' },
        svgPath('M-26 14 L-30 -14 L-14 0 L0 -20 L14 0 L30 -14 L26 14 Z'),
        fill(C.amarillo),
        stroke(C.cafe, 3),
      ),
    ),
    steps.map(step),
    group(
      { x: 344, y: ground, name: 'Pit', id: pit },
      group(
        { x: 0, y: -30, name: 'Name', id: lastName },
        text({
          x: 0,
          y: 0,
          width: 118,
          height: 30,
          font: FONT_SLAB,
          size: 18,
          color: C.crema,
          shadow: C.cafe,
          value: 'last',
          bindTo: vm.path('last'),
          name: 'Name',
        }),
      ),
      text({
        x: 0,
        y: 1,
        width: 70,
        height: 18,
        font: FONT_SLAB,
        size: 12,
        color: alpha(C.crema, 0.75),
        value: 'TROU',
        name: 'Label',
      }),
      shape(
        { name: 'Hole' },
        h('Ellipse', { width: 104, height: 26, name: 'Path' }),
        fill(C.cafe),
        stroke(alpha(C.crema, 0.25), 3),
      ),
    ),
    shape(
      { x: W / 2, y: ground + 3, name: 'Ground' },
      h('Rectangle', { width: 400, height: 6, cornerRadiusTL: 3, name: 'Path' }),
      fill(alpha(C.crema, 0.25)),
    ),
  ];

  const aRise = id();
  const aLoop = id();
  const aCalm = id();
  const sRise = id();
  const sLoop = id();
  const sCalm = id();
  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layerWithAny(
      'Podium',
      sRise,
      [h('StateTransition', { stateToId: sRise }, whenTrigger(vm.path('play')), whenBool(vm.path('calm'), false))],
      state(
        aRise,
        160,
        0,
        sRise,
        afterEnd(sLoop),
        h('StateTransition', { stateToId: sCalm }, whenBool(vm.path('calm'), true)),
      ),
      state(aLoop, 400, 0, sLoop),
      state(aCalm, 400, 140, sCalm, h('StateTransition', { stateToId: sRise }, whenBool(vm.path('calm'), false))),
    ),
  );
  const anims = [
    animation('Rise', aRise, 110, [
      ...rise(steps[0]!.id, 6),
      ...rise(steps[1]!.id, 0),
      ...pop(steps[1]!.name, 22),
      ...pop(steps[0]!.name, 28),
      ...pop(lastName, 40),
      track(pit, 'scaleX', [
        [0, 0, 'hold'],
        [12, 0, EASE.back],
        [30, 1],
      ]),
      track(crown, 'y', [
        [0, -40, 'hold'],
        [26, -40, EASE.in],
        [44, ground - 132 - 64, EASE.out],
        [50, ground - 132 - 58, EASE.out],
        [58, ground - 132 - 64],
      ]),
      track(crown, 'rotation', [
        [0, -0.5, 'hold'],
        [26, -0.5, EASE.out],
        [50, 0.06, EASE.inOut],
        [62, 0],
      ]),
      ...cf.tracks,
    ]),
    animation(
      'Loop',
      aLoop,
      150,
      [
        track(crown, 'y', [
          [0, ground - 132 - 64, EASE.inOut],
          [75, ground - 132 - 70, EASE.inOut],
          [150, ground - 132 - 64],
        ]),
        track(crown, 'rotation', [
          [0, 0, EASE.inOut],
          [75, 0.06, EASE.inOut],
          [150, 0],
        ]),
        track(lastName, 'rotation', [
          [0, -0.04, EASE.inOut],
          [75, 0.04, EASE.inOut],
          [150, -0.04],
        ]),
      ],
      true,
    ),
    animation('Calm', aCalm, 1, [track(crown, 'y', [[0, ground - 132 - 64]])]),
  ];
  return [artboard({ name: 'Podium', width: W, height: H, x: 1600, vm, sm, smId, content, anims }), vm.el];
}

// ═══════════════════════════════ Confetti ═══════════════════════════════
// Petite explosion réutilisable : lien copié, nouveau joueur, mention.
function burstArtboard() {
  const vm = viewModel('Confetti', [
    ['calm', 'Boolean', false],
    ['burst', 'Trigger'],
  ]);
  const W = 240;
  const cf = confetti(20, 23, 110, 0);
  const root = id();
  const content = [group({ x: W / 2, y: W / 2, name: 'Root', id: root }, cf.pieces)];
  const aNone = id();
  const aBurst = id();
  const sNone = id();
  const sBurst = id();
  const smId = id();
  const sm = h(
    'StateMachine',
    { name: 'State Machine', id: smId },
    layerWithAny(
      'Burst',
      sNone,
      [h('StateTransition', { stateToId: sBurst }, whenTrigger(vm.path('burst')), whenBool(vm.path('calm'), false))],
      state(aNone, 160, 0, sNone),
      state(aBurst, 400, 0, sBurst, afterEnd(sNone)),
    ),
  );
  const anims = [
    animation('None', aNone, 1, [track(root, 'opacity', [[0, 0, 'hold']])]),
    animation('Burst', aBurst, 84, [track(root, 'opacity', [[0, 1, 'hold']]), ...cf.tracks]),
  ];
  return [artboard({ name: 'Confetti', width: W, height: W, x: 2100, vm, sm, smId, content, anims }), vm.el];
}

// ——— Écriture ———
mkdirSync(OUT, { recursive: true });
const files: Record<string, (El | El[])[]> = {
  'fonts.rml': [
    h('FontAsset', { file: 'fonts/Rye-Regular.ttf', name: 'Rye', id: FONT_RYE }),
    h('FontAsset', { file: 'fonts/AlfaSlabOne-Regular.ttf', name: 'Alfa Slab One', id: FONT_SLAB }),
  ],
  'announce.rml': announce(),
  'hero.rml': hero(),
  'loader.rml': loader(),
  'turn-ring.rml': turnRing(),
  'podium.rml': podium(),
  'confetti.rml': burstArtboard(),
};
for (const [name, roots] of Object.entries(files)) writeFileSync(join(OUT, name), doc(...roots));
console.log(`scènes écrites dans ${OUT}`);
