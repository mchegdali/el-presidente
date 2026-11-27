// @bun
// ../../packages/game/src/cards.ts
var RANKS = "3456789TJQKA2";
var SUITS = "CDHS";
var DECK_SIZE = 52;
var QUEEN_OF_HEARTS = cardOf(10, 2);
function cardOf(rank, suitIndex) {
  return (rank - 1) * 4 + suitIndex;
}
var rankOf = (card) => (card >> 2) + 1;
function parseCard(text) {
  if (text.length !== 2)
    return -1;
  const r = RANKS.indexOf(text[0]);
  const s = SUITS.indexOf(text[1]);
  return r < 0 || s < 0 ? -1 : r * 4 + s;
}
var CARD_TEXT = Array.from({ length: DECK_SIZE }, (_, c) => RANKS[c >> 2] + SUITS[c & 3]);
var formatCard = (card) => CARD_TEXT[card];
var formatCards = (cards) => cards.map(formatCard);
// ../../node_modules/.bun/better-result@3.0.1/node_modules/better-result/dist/index.mjs
function e(e, t) {
  return e === 2 ? (...e) => e.length >= 2 ? t(e[0], e[1]) : (n) => t(n, e[0]) : e === 3 ? (...e) => e.length >= 3 ? t(e[0], e[1], e[2]) : (n) => t(n, e[0], e[1]) : e === 4 ? (...e) => e.length >= 4 ? t(e[0], e[1], e[2], e[3]) : (n) => t(n, e[0], e[1], e[2]) : (...n) => n.length >= e ? t(...n) : (e) => t(e, ...n);
}
var t = (e) => e instanceof Error ? { name: e.name, message: e.message, stack: e.stack } : e;
var n = class e extends Error {
  _tag = `Panic`;
  static is(t) {
    return t instanceof e;
  }
  constructor(e) {
    if (super(e.message, e.cause === undefined ? undefined : { cause: e.cause }), Object.assign(this, e), Object.setPrototypeOf(this, new.target.prototype), this.name = `Panic`, e.cause instanceof Error && e.cause.stack) {
      let t = e.cause.stack.replace(/\n/g, `
  `);
      this.stack = `${this.stack}
Caused by: ${t}`;
    }
  }
  toJSON() {
    return { ...this, _tag: this._tag, name: this.name, message: this.message, cause: t(this.cause), stack: this.stack };
  }
  *[Symbol.iterator]() {
    return yield* d(this), i(`Unreachable: Err yielded in Panic but generator continued`, this);
  }
};
var i = (e, t) => {
  throw new n({ message: e, cause: t });
};
var a = (e, t) => {
  try {
    return e();
  } catch (e) {
    throw i(t, e);
  }
};
var o = async (e, t) => {
  try {
    return await e();
  } catch (e) {
    throw i(t, e);
  }
};
var c = class e {
  status = `error`;
  constructor(e) {
    this.error = e;
  }
  isOk() {
    return false;
  }
  isErr() {
    return true;
  }
  map(e) {
    return this;
  }
  mapError(t) {
    return a(() => new e(t(this.error)), `mapError callback threw`);
  }
  tryRecover(e) {
    return a(() => e(this.error), `tryRecover callback threw`);
  }
  tryRecoverAsync(e) {
    return o(() => e(this.error), `tryRecoverAsync callback threw`);
  }
  andThen(e) {
    return this;
  }
  andThenAsync(e) {
    return Promise.resolve(this);
  }
  match(e) {
    return a(() => e.err(this.error), `match err handler threw`);
  }
  unwrap(e) {
    return i(e ?? `Unwrap called on Err: ${String(this.error)}`, this.error);
  }
  unwrapOr(e) {
    return e;
  }
  tap(e) {
    return this;
  }
  tapError(e) {
    return a(() => (e(this.error), this), `tapError callback threw`);
  }
  tapAsync(e) {
    return Promise.resolve(this);
  }
  tapErrorAsync(e) {
    return o(async () => (await e(this.error), this), `tapErrorAsync callback threw`);
  }
  tapBoth(e) {
    return a(() => (e.err(this.error), this), `tapBoth err callback threw`);
  }
  tapBothAsync(e) {
    return o(async () => (await e.err(this.error), this), `tapBothAsync err callback threw`);
  }
  *[Symbol.iterator]() {
    return yield this, i(`Unreachable: Err yielded in Result.gen but generator continued`, this.error);
  }
};
var d = (e) => new c(e);
var p = (e) => e instanceof Error ? { name: e.name, message: e.message, stack: e.stack } : e;
var m = (e) => e instanceof Error && (`_tag` in e) && typeof e._tag == `string` && (`toJSON` in e) && typeof e.toJSON == `function`;
var h = (e) => {

  class t extends Error {
    _tag = e;
    constructor(t) {
      let n = t && `message` in t && typeof t.message == `string` ? t.message : undefined, r = t && `cause` in t ? t.cause : undefined;
      if (super(n, r === undefined ? undefined : { cause: r }), t && Object.assign(this, t), Object.setPrototypeOf(this, new.target.prototype), this.name = e, r instanceof Error && r.stack) {
        let e2 = r.stack.replace(/\n/g, `
  `);
        this.stack = `${this.stack}
Caused by: ${e2}`;
      }
    }
    toJSON() {
      return { ...this, _tag: this._tag, name: this.name, message: this.message, cause: p(this.cause), stack: this.stack };
    }
    match(e2) {
      return g(this, e2);
    }
    *[Symbol.iterator]() {
      return yield* d(this), i(`Unreachable: Err yielded in TaggedError but generator continued`, this);
    }
    static is(e2) {
      return e2 instanceof this;
    }
  }
  return t;
};
h.is = m;
var g = e(2, (e, t) => {
  let n = t[e._tag];
  try {
    return n(e);
  } catch (e) {
    return i(`matchError handler threw`, e);
  }
});
var x = class extends h(`UnhandledException`) {
  constructor(e) {
    let t = e.cause instanceof Error ? `Unhandled exception: ${e.cause.message}` : `Unhandled exception: ${String(e.cause)}`;
    super({ message: t, cause: e.cause });
  }
};
var S = class extends h(`ResultDeserializationError`) {
  constructor(e) {
    super({ message: e.issues ? `Failed to deserialize Result payload` : `Failed to deserialize value as Result: expected { status: "ok", value } or { status: "error", error }`, value: e.value, issues: e.issues });
  }
};
var C = class extends h(`ResultSerializationError`) {
  constructor(e) {
    super({ message: `Failed to serialize Result payload`, value: e.value, issues: e.issues });
  }
};
var D = e(2, (e, t) => e.map(t));
var O = e(2, (e, t) => e.mapError(t));
var k = e(2, (e, t) => e.tryRecover(t));
var A = e(2, (e, t) => e.andThen(t));
var ee = e(2, (e, t) => e.tryRecoverAsync(t));
var te = e(2, (e, t) => e.andThenAsync(t));
var ne = e(2, (e, t) => e.match(t));
var j = e(2, (e, t) => e.tap(t));
var M = e(2, (e, t) => e.tapAsync(t));
var N = e(2, (e, t) => e.tapError(t));
var P = e(2, (e, t) => e.tapErrorAsync(t));
var F = e(2, (e, t) => e.tapBoth(t));
var I = e(2, (e, t) => e.tapBothAsync(t));
var z = e(2, (e, t) => e.unwrapOr(t));

// ../../packages/game/src/errors.ts
class GameRuleError extends h("GameRuleError") {
}

// ../../packages/game/src/random.ts
var POOL = new Uint32Array(64);
var poolIndex = POOL.length;

// ../../packages/game/src/state.ts
var MAX_EVENTS = 20;

// ../../packages/game/src/engine.ts
function forcedRank(trick, trickSize) {
  if (trickSize !== 1 || trick.length < 2)
    return 0;
  const prev = trick[trick.length - 2].c;
  const last = trick[trick.length - 1].c;
  if (prev === null || last === null)
    return 0;
  const r = rankOf(last[0]);
  return rankOf(prev[0]) === r ? r : 0;
}
// ../../packages/game/src/hints.ts
function legalPlays(hand, trickSize, trickRank, forced = 0) {
  const byRank = new Map;
  for (const c of hand) {
    const r = rankOf(c);
    const cards = byRank.get(r);
    if (cards)
      cards.push(c);
    else
      byRank.set(r, [c]);
  }
  const plays = [];
  for (const [r, cards] of byRank) {
    if (trickSize === 0) {
      for (let k = 1;k <= cards.length; k++)
        plays.push(cards.slice(0, k));
    } else if (cards.length >= trickSize && r >= trickRank && (forced === 0 || r === forced)) {
      plays.push(cards.slice(0, trickSize));
    }
  }
  return plays;
}
// ../../packages/game/src/protocol/buffer.ts
var encoder = new TextEncoder;
var decoder = new TextDecoder("utf-8", { fatal: true });

class Writer {
  buf;
  view;
  pos = 0;
  constructor(size = 1024) {
    this.buf = new Uint8Array(size);
    this.view = new DataView(this.buf.buffer);
  }
  reset() {
    this.pos = 0;
    return this;
  }
  ensure(bytes) {
    if (this.pos + bytes <= this.buf.length)
      return;
    const next = new Uint8Array(Math.max(this.buf.length * 2, this.pos + bytes));
    next.set(this.buf.subarray(0, this.pos));
    this.buf = next;
    this.view = new DataView(next.buffer);
  }
  u8(v) {
    this.ensure(1);
    this.buf[this.pos++] = v;
    return this;
  }
  i8(v) {
    this.ensure(1);
    this.view.setInt8(this.pos++, v);
    return this;
  }
  u16(v) {
    this.ensure(2);
    this.view.setUint16(this.pos, v);
    this.pos += 2;
    return this;
  }
  u32(v) {
    this.ensure(4);
    this.view.setUint32(this.pos, v);
    this.pos += 4;
    return this;
  }
  f64(v) {
    this.ensure(8);
    this.view.setFloat64(this.pos, v);
    this.pos += 8;
    return this;
  }
  bytes(values) {
    this.ensure(values.length);
    for (let i = 0;i < values.length; i++)
      this.buf[this.pos++] = values[i];
    return this;
  }
  text(s) {
    this.ensure(s.length * 3);
    const { written } = encoder.encodeInto(s, this.buf.subarray(this.pos));
    this.pos += written;
    return this;
  }
  finish() {
    return this.buf.subarray(0, this.pos);
  }
  copy() {
    return this.buf.slice(0, this.pos);
  }
}

class DecodeError extends Error {
}

class Reader {
  buf;
  view;
  pos = 0;
  constructor(buf) {
    this.buf = buf;
    this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  need(bytes) {
    if (this.pos + bytes > this.buf.length)
      throw new DecodeError("message tronqu\xE9");
  }
  get remaining() {
    return this.buf.length - this.pos;
  }
  u8() {
    this.need(1);
    return this.buf[this.pos++];
  }
  i8() {
    this.need(1);
    return this.view.getInt8(this.pos++);
  }
  u16() {
    this.need(2);
    const v = this.view.getUint16(this.pos);
    this.pos += 2;
    return v;
  }
  u32() {
    this.need(4);
    const v = this.view.getUint32(this.pos);
    this.pos += 4;
    return v;
  }
  f64() {
    this.need(8);
    const v = this.view.getFloat64(this.pos);
    this.pos += 8;
    return v;
  }
  smallList(max) {
    const k = this.u8();
    if (k > max)
      throw new DecodeError("liste trop longue");
    this.need(k);
    const out = [];
    for (let i = 0;i < k; i++)
      out.push(this.buf[this.pos++]);
    return out;
  }
  text(maxBytes) {
    if (this.remaining > maxBytes)
      throw new DecodeError("texte trop long");
    const s = decoder.decode(this.buf.subarray(this.pos));
    this.pos = this.buf.length;
    return s;
  }
  end() {
    if (this.pos !== this.buf.length)
      throw new DecodeError("octets en trop");
  }
}
// ../../packages/game/src/protocol/delta.ts
var CLOSING = new Set(["cut", "two", "won", "round_over"]);
function applyMove(side, d) {
  const v = side.view;
  const counts = [...v.counts];
  let trick = v.trick;
  let exchanges = v.exchanges;
  let hand = side.hand;
  const lastBefore = v.lastPlayer;
  if (d.kind === "play") {
    const cards = formatCards([...d.cards ?? []].sort((a, b) => a - b));
    trick = [...trick, { p: d.seat, c: cards }];
    counts[d.seat] -= d.count;
    if (hand !== null && d.seat === side.me)
      hand = hand.filter((c) => !cards.includes(c));
  } else if (d.kind === "pass") {
    trick = [...trick, { p: d.seat, pass: true }];
  } else {
    counts[d.seat] -= d.count;
    counts[d.to] += d.count;
    let marked = false;
    exchanges = exchanges.map((e) => {
      if (marked || e.from !== d.seat || e.done)
        return e;
      marked = true;
      const done = { ...e, done: true };
      if ("cards" in e)
        done.cards = d.cards === null ? null : formatCards([...d.cards].sort((a, b) => a - b));
      return done;
    });
    if (hand !== null && d.cards !== null) {
      const given = d.cards.map(formatCard);
      if (d.seat === side.me)
        hand = hand.filter((c) => !given.includes(c));
      else if (d.to === side.me)
        hand = [...hand, ...given].sort((a, b) => parseCard(a) - parseCard(b));
    }
  }
  let prevTrick = v.prevTrick;
  let prevWinner = v.prevWinner;
  const closing = d.events.find((e) => CLOSING.has(e.type));
  if (closing !== undefined && trick.length > 0) {
    prevTrick = trick;
    prevWinner = closing.type === "round_over" ? d.kind === "play" ? d.seat : lastBefore : closing.player;
    trick = [];
  }
  const finished = [...v.finished];
  const burned = [...v.burned ?? []];
  for (const e of d.events) {
    if (e.type === "finished")
      finished.push(e.player);
    if (e.type === "burned")
      burned.push(e.player);
    if (e.type === "round_over") {
      for (let s = 0;s < counts.length; s++)
        if (counts[s] > 0 && !finished.includes(s))
          finished.push(s);
      for (let i = burned.length - 1;i >= 0; i--)
        finished.push(burned[i]);
    }
  }
  const events = [...v.events, ...d.events];
  return {
    me: side.me,
    hand,
    view: {
      phase: d.phase,
      roundNo: v.roundNo,
      turn: d.turn,
      turnStartedAt: d.turnStartedAt,
      trick,
      trickSize: d.trickSize,
      trickRank: d.trickRank,
      lastPlayer: d.lastPlayer,
      passes: d.passes,
      prevTrick,
      prevWinner,
      finished,
      noTwoFinish: v.noTwoFinish,
      burned,
      exchanges,
      events: events.length > MAX_EVENTS ? events.slice(events.length - MAX_EVENTS) : events,
      counts
    }
  };
}
// ../../packages/game/src/protocol/messages.ts
var C2S = {
  play: 1,
  pass: 2,
  give: 3,
  emote: 4,
  presence: 5,
  sync: 6,
  chat: 7
};
function encodeClient(w, msg) {
  w.reset();
  switch (msg.op) {
    case "play":
    case "give":
      w.u8(C2S[msg.op]).u16(msg.req).u8(msg.cards.length).bytes(msg.cards);
      break;
    case "pass":
      w.u8(C2S.pass).u16(msg.req);
      break;
    case "emote":
      w.u8(C2S.emote).u8(msg.emote);
      break;
    case "presence":
      w.u8(C2S.presence).u8(msg.active ? 1 : 0);
      break;
    case "sync":
      w.u8(C2S.sync);
      break;
    case "chat":
      w.u8(C2S.chat).u16(msg.req).text(msg.body);
      break;
  }
  return w.finish();
}
var S2C = {
  snapshot: 128,
  ack: 129,
  reject: 130,
  move: 131,
  hand: 132,
  emote: 133,
  presence: 134,
  chat: 135,
  fatal: 136
};
var PHASES = ["exchange", "playing", "over"];
var KINDS = ["play", "pass", "give"];
var EVENT_TYPES = [
  "round_start",
  "exchange_done",
  "cut",
  "two",
  "won",
  "finished",
  "round_over",
  "timeout",
  "burned"
];
var TIMEOUT_ACTIONS = ["pass", "play", "give"];
function readEvent(r) {
  const type = EVENT_TYPES[r.u8()];
  const seq = r.u16();
  const player = r.i8();
  const extra = r.u8();
  switch (type) {
    case "round_start":
      return { seq, type, player, reason: extra === 1 ? "trou" : "queen" };
    case "finished":
    case "burned":
      return { seq, type, player, position: extra };
    case "timeout":
      return { seq, type, player, action: TIMEOUT_ACTIONS[extra] ?? "pass" };
    case "round_over":
      return { seq, type };
    case "exchange_done":
    case "cut":
    case "two":
    case "won":
      return { seq, type, player };
    default:
      throw new DecodeError("\xE9v\xE9nement inconnu");
  }
}
var MAX_JSON_BYTES = 256 * 1024;
function decodeServer(data) {
  const r = new Reader(data);
  const op = r.u8();
  switch (op) {
    case S2C.snapshot:
      return { op: "snapshot", snapshot: JSON.parse(r.text(MAX_JSON_BYTES)) };
    case S2C.ack:
      return { op: "ack", req: r.u16() };
    case S2C.reject:
      return { op: "reject", req: r.u16(), message: r.text(MAX_JSON_BYTES) };
    case S2C.move: {
      const version = r.u32();
      const kind = KINDS[r.u8()] ?? "play";
      const seat = r.i8();
      const count = r.u8();
      const visible = r.u8() === 1;
      const cards = visible ? [] : null;
      if (cards !== null)
        for (let i = 0;i < count; i++)
          cards.push(r.u8());
      const to = r.i8();
      const phase = PHASES[r.u8()] ?? "playing";
      const turn = r.i8();
      const trickSize = r.u8();
      const trickRank = r.u8();
      const lastPlayer = r.i8();
      const passes = r.u8();
      const turnStartedAt = r.f64();
      const events = [];
      for (let i = r.u8();i > 0; i--)
        events.push(readEvent(r));
      return {
        op: "move",
        version,
        kind,
        seat,
        count,
        cards,
        to,
        phase,
        turn,
        trickSize,
        trickRank,
        lastPlayer,
        passes,
        turnStartedAt,
        events
      };
    }
    case S2C.hand:
      return { op: "hand", cards: r.smallList(DECK_SIZE) };
    case S2C.emote:
      return { op: "emote", seat: r.i8(), emote: r.u8(), at: r.f64() };
    case S2C.presence:
      return { op: "presence", seat: r.i8(), online: r.u8() === 1 };
    case S2C.chat:
      return { op: "chat", message: JSON.parse(r.text(MAX_JSON_BYTES)) };
    case S2C.fatal:
      return { op: "fatal", message: r.text(MAX_JSON_BYTES) };
    default:
      throw new DecodeError("opcode inconnu");
  }
}
// load/game.ts
import { parseArgs } from "util";

// lib/hist.ts
var EXACT = 256;
var SUB = 128;
function bucketOf(us) {
  const v = Math.max(0, Math.floor(us));
  if (v < EXACT)
    return v;
  const m = 31 - Math.clz32(v);
  const s = m - 7;
  const q = v >>> s;
  return EXACT + (s - 1) * SUB + (q - SUB);
}
function boundsOf(index) {
  if (index < EXACT)
    return [index, index + 1];
  const k = index - EXACT;
  const s = Math.floor(k / SUB) + 1;
  const q = k % SUB + SUB;
  return [q * 2 ** s, (q + 1) * 2 ** s];
}
function valueOf(index) {
  const [lo, hi] = boundsOf(index);
  return index < EXACT ? lo : (lo + hi - 1) / 2;
}

class Histogram {
  counts = new Map;
  total = 0;
  max = 0;
  recordMs(ms) {
    this.recordUs(ms * 1000);
  }
  recordUs(us) {
    const i = bucketOf(us);
    this.counts.set(i, (this.counts.get(i) ?? 0) + 1);
    this.total++;
    if (us > this.max)
      this.max = us;
  }
  add(other) {
    for (const [i, n] of other.counts)
      this.counts.set(i, (this.counts.get(i) ?? 0) + n);
    this.total += other.total;
    this.max = Math.max(this.max, other.max);
  }
  percentileMs(p) {
    if (this.total === 0)
      return Number.NaN;
    const rank = Math.max(1, Math.ceil(p / 100 * this.total));
    let seen = 0;
    for (const i of [...this.counts.keys()].sort((a, b) => a - b)) {
      seen += this.counts.get(i);
      if (seen >= rank)
        return Math.min(valueOf(i), this.max) / 1000;
    }
    return this.max / 1000;
  }
  toJSON() {
    return { total: this.total, maxUs: this.max, buckets: [...this.counts].sort((a, b) => a[0] - b[0]) };
  }
  static fromJSON(h) {
    const out = new Histogram;
    for (const [i, n] of h.buckets)
      out.counts.set(i, n);
    out.total = h.total;
    out.max = h.maxUs;
    return out;
  }
}

// load/game.ts
var { values: opt } = parseArgs({
  options: {
    api: { type: "string", default: "http://localhost:4000" },
    origin: { type: "string", default: "http://localhost:3000" },
    plan: { type: "string" },
    shard: { type: "string", default: "S0" },
    "setup-concurrency": { type: "string", default: "20" },
    out: { type: "string" },
    "codes-out": { type: "string" },
    label: { type: "string", default: "" }
  }
});
var plan = JSON.parse(opt.plan ?? "[]");
if (plan.length === 0)
  throw new Error("--plan : au moins une \xE9tape");
var API = opt.api.replace(/\/$/, "");
var WS = API.replace(/^http/, "ws");
var tls = API.startsWith("https") ? { rejectUnauthorized: false } : undefined;
var perf = (epochMs) => epochMs - performance.timeOrigin;

class StageStats {
  ack = new Histogram;
  fanout = new Histogram;
  loopLag = new Histogram;
  setup = new Histogram;
  counts = {
    scheduled: 0,
    moves: 0,
    missed: 0,
    restarts: 0,
    rejects: 0,
    closes: 0,
    httpErrors: 0,
    resyncs: 0,
    httpRetries: 0
  };
  rejectReasons = new Map;
  late = false;
  aborted = null;
}
var stats = plan.map(() => new StageStats);
var current = stats[0];
var measuring = null;
async function post(path, cookie, body = {}) {
  for (let attempt = 0;; attempt++) {
    let res;
    try {
      res = await fetch(`${API}${path}`, {
        method: "POST",
        headers: { "content-type": "application/json", origin: opt.origin, ...cookie ? { cookie } : {} },
        body: JSON.stringify(body),
        tls
      });
    } catch (error) {
      if (attempt >= 4)
        throw error;
      current.counts.httpRetries++;
      await Bun.sleep(50 * 2 ** attempt);
      continue;
    }
    if (res.status === 409 && attempt > 0)
      return {};
    if (!res.ok)
      throw new Error(`${path} \u2192 ${res.status} ${(await res.text()).slice(0, 200)}`);
    return await res.json();
  }
}

class Player {
  cookie;
  flight;
  ws;
  state;
  w = new Writer(64);
  req = 0;
  pending = null;
  closing = false;
  constructor(cookie, flight) {
    this.cookie = cookie;
    this.flight = flight;
  }
  connect(code) {
    this.ws = new WebSocket(`${WS}/tables/${code}/ws`, {
      headers: { cookie: this.cookie, origin: opt.origin },
      tls
    });
    this.ws.binaryType = "arraybuffer";
    this.ws.addEventListener("message", (e) => {
      const now = performance.now();
      this.onMessage(decodeServer(new Uint8Array(e.data)), now);
    });
    this.ws.addEventListener("close", () => {
      if (!this.closing)
        current.counts.closes++;
    });
    return new Promise((resolve, reject) => {
      const timer = setInterval(() => {
        if (this.state !== undefined) {
          clearInterval(timer);
          resolve();
        }
      }, 10);
      this.ws.addEventListener("error", () => {
        clearInterval(timer);
        fetch(`${API}/tables/${code}/ws`, {
          headers: { cookie: this.cookie, origin: opt.origin },
          tls
        }).then(async (r) => `${r.status} ${(await r.text()).slice(0, 160)}`).catch((e) => `r\xE9seau : ${String(e)}`).then((why) => reject(new Error(`WebSocket refus\xE9e (table ${code}) : ${why}`)));
      }, { once: true });
    });
  }
  onMessage(msg, now) {
    switch (msg.op) {
      case "snapshot":
        this.state = msg.snapshot;
        return;
      case "ack":
        if (this.pending?.req === msg.req) {
          measuring?.ack.recordMs(now - this.pending.at);
          this.pending = null;
        }
        return;
      case "reject":
        current.counts.rejects++;
        current.rejectReasons.set(msg.message, (current.rejectReasons.get(msg.message) ?? 0) + 1);
        if (this.pending?.req === msg.req)
          this.pending = null;
        this.send({ op: "sync" });
        current.counts.resyncs++;
        return;
      case "move": {
        const sentAt = this.flight.get(msg.version);
        if (sentAt !== undefined)
          measuring?.fanout.recordMs(now - sentAt);
        const s = this.state;
        if (!s?.game)
          return;
        if (msg.version !== s.version + 1) {
          this.send({ op: "sync" });
          current.counts.resyncs++;
          return;
        }
        const next = applyMove({ view: s.game, hand: s.hand, me: s.me }, msg);
        const status = next.view.phase === "over" ? "finished" : next.view.phase;
        this.state = { ...s, version: msg.version, status, game: next.view, hand: next.hand };
        return;
      }
      default:
    }
  }
  send(msg) {
    this.ws.send(encodeClient(this.w, msg));
  }
  decide() {
    const s = this.state;
    const g = s?.game;
    if (!s || !g || s.me === null || s.hand === null || this.pending !== null)
      return null;
    const hand = s.hand.map(parseCard).sort((a, b) => a - b);
    if (g.phase === "exchange") {
      const give = g.exchanges.find((e) => e.from === s.me && !e.done);
      return give ? { op: "give", req: ++this.req, cards: hand.slice(0, give.count) } : null;
    }
    if (g.phase !== "playing" || g.turn !== s.me)
      return null;
    const trick = g.trick.map((t) => ({ p: t.p, c: "c" in t ? t.c.map(parseCard) : null }));
    const plays = legalPlays(hand, g.trickSize, g.trickRank, forcedRank(trick, g.trickSize));
    const play = plays[0];
    return play === undefined ? { op: "pass", req: ++this.req } : { op: "play", req: ++this.req, cards: play };
  }
  play(move, version) {
    const at = performance.now();
    this.flight.set(version, at);
    this.flight.delete(version - 8);
    this.pending = { req: move.req, at };
    this.send(move);
  }
}

class Table {
  flight = new Map;
  players = [];
  code = "";
  restarting = false;
  async setup(index, into) {
    const started = performance.now();
    for (let i = 0;i < 4; i++) {
      const { cookie } = await post("/test/login", null, { name: `${opt.shard}T${index}J${i}` });
      this.players.push(new Player(cookie, this.flight));
    }
    const host = this.players[0];
    ({ code: this.code } = await post("/tables", host.cookie, {}));
    for (const p of this.players.slice(1))
      await post(`/tables/${this.code}/join`, p.cookie);
    await Promise.all(this.players.map((p) => p.connect(this.code)));
    await post(`/tables/${this.code}/rounds`, host.cookie);
    into.setup.recordMs(performance.now() - started);
  }
  tick() {
    const m = measuring;
    if (m)
      m.counts.scheduled++;
    const host = this.players[0].state;
    if (host?.status === "finished") {
      if (!this.restarting) {
        this.restarting = true;
        post(`/tables/${this.code}/rounds`, this.players[0].cookie).catch(() => current.counts.httpErrors++).finally(() => this.restarting = false);
      }
      if (m) {
        m.counts.scheduled--;
        m.counts.restarts++;
      }
      return;
    }
    for (const p of this.players) {
      const move = p.decide();
      if (move === null)
        continue;
      p.play(move, (p.state?.version ?? 0) + 1);
      if (m)
        m.counts.moves++;
      return;
    }
    if (m)
      m.counts.missed++;
  }
}
var tables = [];
var concurrency = Number(opt["setup-concurrency"]);
async function grow(target, into) {
  const first = tables.length;
  for (let i = first;i < target; i++)
    tables.push(new Table);
  let next = first;
  await Promise.all(Array.from({ length: Math.min(concurrency, target - first) }, async () => {
    while (next < target) {
      const i = next++;
      await tables[i].setup(i, into);
    }
  }));
}
var generation = 0;
function schedule(st) {
  const g = ++generation;
  if (st.rate <= 0 || tables.length === 0)
    return;
  const period = 1000 * tables.length / st.rate;
  const start = Math.max(perf(st.startAt), performance.now());
  for (const [i, t] of tables.entries()) {
    let at = start + period * i / tables.length;
    const step = () => {
      if (g !== generation)
        return;
      t.tick();
      at += period;
      setTimeout(step, Math.max(0, at - performance.now()));
    };
    setTimeout(step, Math.max(0, at - performance.now()));
  }
}
var expected = performance.now() + 10;
var lagTimer = setInterval(() => {
  const now = performance.now();
  measuring?.loopLag.recordMs(Math.max(0, now - expected));
  expected = now + 10;
}, 10);
var sleepUntil = (epochMs) => Bun.sleep(Math.max(0, perf(epochMs) - performance.now()));
for (const [i, st] of plan.entries()) {
  const s = stats[i];
  const added = st.tables > tables.length;
  current = s;
  try {
    await grow(st.tables, s);
  } catch (error) {
    for (const rest of stats.slice(i))
      rest.aborted = String(error).slice(0, 300);
    break;
  }
  if (i === 0 && opt["codes-out"])
    await Bun.write(opt["codes-out"], JSON.stringify(tables.map((t) => t.code)));
  if (added && performance.now() > perf(st.startAt) + 100)
    s.late = true;
  await sleepUntil(st.startAt);
  schedule(st);
  await sleepUntil(st.from);
  measuring = s;
  await sleepUntil(st.to);
  measuring = null;
}
generation++;
var cpu = process.cpuUsage();
await Bun.sleep(1000);
clearInterval(lagTimer);
for (const t of tables)
  for (const p of t.players) {
    p.closing = true;
    p.ws?.close();
  }
var ms = (h, p) => h.total ? Math.round(h.percentileMs(p) * 1000) / 1000 : null;
var report = {
  label: opt.label,
  shard: opt.shard,
  api: API,
  stages: Array.from(plan, (st, i) => {
    const s = stats[i];
    return {
      tables: st.tables,
      connections: st.tables * 4,
      targetRate: st.rate,
      window: { fromEpochMs: st.from, toEpochMs: st.to, seconds: (st.to - st.from) / 1000 },
      ...s.counts,
      late: s.late,
      aborted: s.aborted,
      deliveredRatio: s.counts.scheduled ? s.counts.moves / s.counts.scheduled : st.rate > 0 ? 0 : 1,
      rejectReasons: Object.fromEntries(s.rejectReasons),
      latencyMs: {
        ackP50: ms(s.ack, 50),
        ackP99: ms(s.ack, 99),
        fanoutP50: ms(s.fanout, 50),
        fanoutP99: ms(s.fanout, 99),
        fanoutP999: ms(s.fanout, 99.9),
        loopLagP99: ms(s.loopLag, 99),
        setupP99: ms(s.setup, 99)
      },
      histograms: {
        ack: s.ack.toJSON(),
        fanout: s.fanout.toJSON(),
        loopLag: s.loopLag.toJSON(),
        setup: s.setup.toJSON()
      }
    };
  }),
  generator: {
    cpuMs: (cpu.user + cpu.system) / 1000,
    rssMb: Math.round(process.memoryUsage().rss / 1e6)
  }
};
var json = JSON.stringify(report);
if (opt.out)
  await Bun.write(opt.out, json);
else
  console.log(json);
process.exit(0);
