import { a as e, c as t, l as n, n as r, o as i, r as a, s as o } from "./chunks/solver-C1OuLvC5.js";
import { t as s } from "./chunks/defineProperty-C0HyUsAO.js";
// ../shared/levels/showcase.peg?raw
var c = "; The showcase boards. The shapes are my own except the English and French crosses, which are public domain.\n; Format: - not a hole, . empty hole, o peg, x empty target hole, * peg on the target hole.\n\n; English cross\n; The classic 33-hole board, public domain. Finish on the centre.\n--ooo--\n--ooo--\nooooooo\noooxooo\nooooooo\n--ooo--\n--ooo--\n\n; Tee\n; One peg left, anywhere.\nooooooo\noooooo.\n--ooo--\n--ooo--\n--ooo--\n--ooo--\n\n; Arrow, the hard way\n; The same arrow with the gap at the top of the shaft.\n---o---\n--o.o--\n-ooooo-\nooooooo\n--ooo--\n--ooo--\n--ooo--\n\n; Wide\n; Forty pegs in a wide room. One peg left, anywhere.\n-ooooooo-\nooooooooo\nooooooooo\nooooooooo\n-ooo.ooo-\n\n; Arrow\n; Clear the arrow down to one peg, anywhere.\n---o---\n--ooo--\n-o.ooo-\nooooooo\n--ooo--\n--ooo--\n--ooo--\n\n; Square cross\n; Twenty pegs in a five by five square with the corners cut. No solution exists, and the search proves it.\n-ooo-\nooooo\noo.oo\nooooo\n-ooo-\n\n; French cross\n; The classic 37-hole board, public domain. From a full board with the centre empty, the centre finish is impossible: Conway's position classes prove it before any jump.\n--ooo--\n-ooooo-\nooooooo\noooxooo\nooooooo\n-ooooo-\n--ooo--\n", l = class {
	constructor(e) {
		s(this, "state", void 0), this.state = e >>> 0;
	}
	next() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state;
		return e = Math.imul(e ^ e >>> 15, e | 1), e = e + Math.imul(e ^ e >>> 7, e | 61) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	}
	below(e) {
		return Math.floor(this.next() * e);
	}
};
// src/peg/generator.ts
function u(e, t) {
	let { rows: n, cols: r } = e, i = Math.floor(n / 2) + 1, a = Math.floor(r / 2) + 1, o = Array(n * r).fill(!1);
	for (let s = 0; s < e.rectangles; s++) {
		let e = t.below(i), s = t.below(a), c, l;
		t.below(2) === 0 ? (c = i - 1, l = s + t.below(a - s)) : (c = e + t.below(i - e), l = a - 1);
		for (let t = e; t <= c; t++) for (let e = s; e <= l; e++) for (let [i, a] of [
			[t, e],
			[n - 1 - t, e],
			[t, r - 1 - e],
			[n - 1 - t, r - 1 - e]
		]) o[i * r + a] = !0;
	}
	return o;
}
function d(e, t, n, r) {
	let i = [...e], a = !0;
	for (; a;) {
		a = !1;
		let e = o(t, n, i, null, new Uint8Array(t * n)), s = /* @__PURE__ */ new Set();
		for (let t of e.jumps) for (let e of [
			t.start,
			t.over,
			t.land
		]) s.add(e);
		let c = new Set(i[r] ? [r] : []), l = [...c];
		for (; l.length;) {
			let e = l.pop(), r = Math.floor(e / n), a = e % n;
			for (let [e, o] of [
				[r - 1, a],
				[r + 1, a],
				[r, a - 1],
				[r, a + 1]
			]) {
				let r = e * n + o;
				e >= 0 && e < t && o >= 0 && o < n && i[r] && !c.has(r) && (c.add(r), l.push(r));
			}
		}
		for (let e = 0; e < t * n; e++) !i[e] || s.has(e) && c.has(e) || (i[e] = !1, a = !0);
	}
	return i;
}
function f(e, t) {
	return e.filter((e) => t[e.land] === 1 && t[e.start] === 0 && t[e.over] === 0);
}
function p(e) {
	let t = 0;
	for (let n of e) t += n;
	return t;
}
function m(e, t, n) {
	let r = new Uint8Array(e.rows * e.cols);
	r[e.target] = 1;
	let i = 1;
	for (; i < n;) {
		let n = f(e.jumps, r);
		if (n.length === 0) break;
		let a = n[t.below(n.length)];
		r[a.land] = 0, r[a.start] = 1, r[a.over] = 1, i += 1;
	}
	return r;
}
function h(e) {
	let t = e.holeCells, n = t.map((t) => Math.floor(t / e.cols)), r = t.map((t) => t % e.cols), i = Math.min(...n), a = Math.max(...n), s = Math.min(...r), c = Math.max(...r) - s + 1, l = a - i + 1, u = (t) => (Math.floor(t / e.cols) - i) * c + t % e.cols - s, d = Array(l * c).fill(!1), f = new Uint8Array(l * c);
	for (let n of t) d[u(n)] = !0, e.start[n] && (f[u(n)] = 1);
	return o(l, c, d, e.target === null ? null : u(e.target), f, e.title);
}
function g(e) {
	let t = new l(e.seed), { rows: n, cols: r } = e, i = Math.floor(n / 2) * r + Math.floor(r / 2), a = null, s = 0;
	for (let o = 0; o < 100; o++) {
		let o = d(u(e, t), n, r, i);
		if (s = o.filter(Boolean).length, s >= e.minHoles && s <= e.maxHoles) {
			a = o;
			break;
		}
	}
	if (a === null) throw Error("No shape within the hole limits came out of 100 tries; widen the limits.");
	let c = o(n, r, a, i, new Uint8Array(n * r)), f = new Uint8Array(n * r);
	f[i] = 1;
	let g = s - e.empty;
	for (let n = 0; n < (e.attempts ?? 20); n++) {
		let e = m(c, t, g);
		if (p(e) > p(f) && (f = e), p(f) === g) break;
	}
	return h(o(n, r, a, i, f, `seed ${e.seed}`));
}
// src/core/collection.ts
function _(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split(/\r?\n/), ""]) i.startsWith(";") ? n.length === 0 && !r && (r = i.slice(1).trim()) : i.trim() ? n.push(i) : (n.length && (t.push({
		title: r,
		text: n.join("\n")
	}), n = []), r = "");
	return t;
}
// src/peg/levels.ts
function ee(e) {
	return _(e).map((e) => t(e.text, e.title));
}
// src/shell/dom.ts
function v(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function y(e, t, n = {}) {
	let r = v("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var b = 0;
function x(e) {
	return b += 1, `${e}-${b}`;
}
function S(e, t, n, r) {
	let i = x("ag-field"), a = v("input", {
		id: i,
		type: "number",
		inputmode: "numeric",
		min: String(n),
		max: String(r),
		step: "1",
		value: String(t)
	});
	return {
		wrap: v("div", { class: "ag-field" }, v("label", { for: i }, e), a),
		input: a
	};
}
function C(e, ...t) {
	return v("section", { class: "ag-panel" }, v("h3", { class: "ag-panel-title" }, e), ...t);
}
function w(e, ...t) {
	return v("figure", { class: "ag-figure" }, v("h4", { class: "ag-figure-title" }, e), ...t);
}
function te(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// src/shell/models.ts
var ne = class {
	constructor(e, t = (...e) => fetch(...e)) {
		s(this, "base", void 0), s(this, "fetcher", void 0), s(this, "manifestPromise", null), s(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
	}
	manifest() {
		return this.manifestPromise ??= this.fetcher(new URL("manifest.json", this.base)).then(async (e) => {
			if (!e.ok) throw Error(`The model list could not be loaded (HTTP ${e.status}).`);
			return await e.json();
		}), this.manifestPromise;
	}
	async entry(e) {
		let t = (await this.manifest()).models.find((t) => t.name === e);
		if (!t) throw Error(`No model called ${e}.`);
		return t;
	}
	isLoaded(e) {
		return this.loaded.has(e);
	}
	load(e, t, n) {
		let r = this.loaded.get(e);
		if (r) return r;
		let i = (async () => {
			let r = await this.entry(e);
			return t(await this.download(new URL(r.file, this.base), r.bytes, n));
		})();
		return this.loaded.set(e, i), i.catch(() => this.loaded.delete(e)), i;
	}
	async download(e, t, n) {
		let r = await this.fetcher(e);
		if (!r.ok) throw Error(`The model could not be downloaded (HTTP ${r.status}).`);
		if (!r.body || !n) return r.arrayBuffer();
		let i = r.body.getReader(), a = [], o = 0;
		for (;;) {
			let { done: e, value: r } = await i.read();
			if (e) break;
			a.push(r), o += r.length, n(o, Math.max(t, o));
		}
		let s = new Uint8Array(o), c = 0;
		for (let e of a) s.set(e, c), c += e.length;
		return s.buffer;
	}
};
function T(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function E(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return E(t);
		return 0;
	}
	return e.x ?? 0;
}
function re(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(E(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function ie() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		re(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var D = "#3b74b8", ae = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": D,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": D,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function oe() {
	return Object.entries(ae).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var se = `
.ai-game {
  ${oe()}
  container-type: inline-size;
  box-sizing: border-box;
  display: block;
  max-width: 100%;
  padding: var(--ag-gap);
  border: 1px solid var(--ag-line);
  border-radius: calc(var(--ag-radius) + 2px);
  background: var(--ag-frame);
  color: var(--ag-ink);
  font: 15px/1.4 var(--ag-font);
  text-align: left;
}
.ai-game *, .ai-game *::before, .ai-game *::after { box-sizing: border-box; }
.ai-game [hidden] { display: none !important; }
.ai-game p { margin: 0; }
.ai-game .ag-sr-only {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.ai-game .ag-top, .ai-game .ag-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.ai-game .ag-top { justify-content: space-between; margin-bottom: 10px; }
.ai-game .ag-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ag-gap); }
.ai-game .ag-stage { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.ai-game .ag-side { display: flex; flex-direction: column; gap: var(--ag-gap); min-width: 0; }
.ai-game .ag-wide { display: flex; flex-direction: column; gap: var(--ag-gap); min-width: 0; margin-top: var(--ag-gap); }
.ai-game .ag-wide:empty { display: none; }
.ai-game .ag-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--ag-gap); }
.ai-game .ag-figure { display: flex; flex-direction: column; gap: 4px; min-width: 0; margin: 0; }
.ai-game .ag-figure-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--ag-ink); }
.ai-game .ag-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--ag-gap); }
.ai-game .ag-stat {
  display: flex; flex-direction: column; gap: 2px; padding: 10px 12px;
  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-bg);
}
.ai-game .ag-stat strong { font-size: 28px; line-height: 1.1; font-weight: 600; font-variant-numeric: tabular-nums; }
.ai-game .ag-stat span { font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-select, .ai-game input, .ai-game textarea {
  font: inherit; color: var(--ag-ink); background: var(--ag-bg);
  border: 1px solid var(--ag-line); border-radius: 6px; padding: 6px 8px; margin: 0; max-width: 100%;
}
.ai-game .ag-select { min-width: 0; max-width: 16em; }
.ai-game .ag-button {
  font: inherit; font-size: 14px; line-height: 1.2; color: var(--ag-ink); background: var(--ag-raised);
  border: 1px solid var(--ag-line); border-radius: 6px; padding: 8px 12px; margin: 0;
  min-height: 36px; cursor: pointer; touch-action: manipulation;
}
.ai-game .ag-button:hover:not(:disabled) { border-color: var(--ag-accent-ink); }
.ai-game .ag-button:disabled { opacity: 0.45; cursor: default; }
.ai-game .ag-button.ag-primary, .ai-game .ag-button[aria-pressed="true"] {
  background: var(--ag-accent); border-color: var(--ag-accent); color: #fff;
}
.ai-game :focus-visible { outline: 3px solid var(--ag-warn); outline-offset: 2px; }
.ai-game .ag-panel {
  display: flex; flex-direction: column; gap: 8px; padding: var(--ag-gap);
  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-panel);
}
.ai-game .ag-panel-title { margin: 0; font-size: 16px; font-weight: 600; color: var(--ag-ink); }
.ai-game .ag-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.ai-game .ag-field { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ai-game .ag-field label { font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-check { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--ag-accent); }
.ai-game .ag-field input, .ai-game .ag-field .ag-select { width: 100%; max-width: none; }
.ai-game .ag-muted { color: var(--ag-muted); }
.ai-game .ag-numbers { font-variant-numeric: tabular-nums; }
.ai-game .ag-status:empty { display: none; }
.ai-game .ag-status { color: var(--ag-good); font-weight: 600; }
.ai-game .ag-error, .ai-game .ag-status.ag-error { color: var(--ag-bad); font-weight: 400; }
.ai-game .ag-tabs { display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 1px solid var(--ag-line); }
.ai-game .ag-tab {
  font: inherit; font-size: 14px; color: var(--ag-muted); background: none; border: 0;
  border-bottom: 2px solid transparent; padding: 6px 10px; cursor: pointer;
}
.ai-game .ag-tab[aria-selected="true"] { color: var(--ag-ink); border-bottom-color: var(--ag-accent); }
.ai-game .ag-meter { height: 8px; border-radius: 4px; background: var(--ag-bg); overflow: hidden; }
.ai-game .ag-meter > span { display: block; height: 100%; width: 0; background: var(--ag-accent); }
.ai-game .ag-chart { display: block; width: 100%; height: auto; }
.ai-game .ag-chart-box { min-width: 0; }
.ai-game .ag-chart text { fill: var(--ag-muted); font: 11px var(--ag-font); }
.ai-game .ag-chart .ag-hit:hover { fill: var(--ag-ink); fill-opacity: 0.35; }
.ai-game .ag-playback {
  display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; grid-column: 1 / -1;
  border: 1px solid var(--ag-line); border-radius: 6px; background: var(--ag-bg);
}
.ai-game .ag-playback[hidden] { display: none; }
.ai-game .ag-playback-head { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; font-size: 14px; }
.ai-game .ag-playback-title { font-weight: 600; }
.ai-game .ag-playback-position { color: var(--ag-muted); }
.ai-game .ag-playback-buttons { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
.ai-game .ag-playback-play { min-width: 6.5em; }
.ai-game .ag-playback-speed { min-width: 2.6em; text-align: center; font-size: 14px; }
.ai-game .ag-touch-only { display: none; }
@media (hover: none) and (pointer: coarse) {
  .ai-game .ag-keys-only { display: none; }
  .ai-game .ag-touch-only { display: revert; }
}
.ag-start-error {
  margin: 0; padding: 12px; border: 1px solid #e06a78; border-radius: 8px;
  background: #16222f; color: #e06a78; font: 15px/1.4 system-ui, -apple-system, sans-serif;
}
@container (min-width: 760px) {
  .ai-game .ag-main { grid-template-columns: minmax(0, 1fr) 320px; align-items: start; }
}
`;
function O(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function ce(e) {
	O(e, "base", se);
}
// src/shell/mount.ts
var k = /* @__PURE__ */ new WeakMap();
function le(e, t) {
	let n = (e, n = {}) => {
		let r = k.get(e);
		if (r) return r;
		ie(), ce(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw ue(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), k.delete(e);
		} };
		return k.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function ue(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function de(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function fe(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (k.has(n) && de(n)) return n === e;
	return !1;
}
// src/shell/replay.ts
var pe = 8e3, me = 90, he = 30, A = [
	.125,
	.25,
	.5,
	1,
	2,
	4
], ge = A.indexOf(1), _e = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function ve(e) {
	return Math.min(me, Math.max(he, pe / Math.max(1, e)));
}
function ye(e) {
	return `${e === .125 ? "⅛" : String(e)}×`;
}
var be = class {
	constructor(e, t) {
		s(this, "frames", void 0), s(this, "options", void 0), s(this, "current", 0), s(this, "shown", -1), s(this, "speedIndex", ge), s(this, "cancel", null), s(this, "anchor", {
			index: 0,
			time: null
		}), s(this, "step", void 0), s(this, "schedule", void 0), s(this, "now", void 0), this.frames = e, this.options = t, this.step = t.step ?? ve(e - 1), this.schedule = t.schedule ?? _e, this.now = t.now ?? (() => performance.now());
	}
	get index() {
		return this.current;
	}
	get playing() {
		return this.cancel !== null;
	}
	get speed() {
		return A[this.speedIndex];
	}
	get atStart() {
		return this.current === 0;
	}
	get atEnd() {
		return this.current >= this.frames - 1;
	}
	play() {
		this.playing || (this.atEnd && this.shown >= 0 && this.show(0), this.anchor = {
			index: this.current,
			time: null
		}, this.cancel = this.schedule(() => this.tick()), this.options.onChange?.());
	}
	pause() {
		this.halt() && this.options.onChange?.();
	}
	toggle() {
		this.playing ? this.pause() : this.play();
	}
	stepBy(e) {
		this.halt(), this.show(Math.max(0, Math.min(this.frames - 1, this.current + e))), this.options.onChange?.();
	}
	faster() {
		this.setSpeed(this.speedIndex + 1);
	}
	slower() {
		this.setSpeed(this.speedIndex - 1);
	}
	get fastest() {
		return this.speedIndex === A.length - 1;
	}
	get slowest() {
		return this.speedIndex === 0;
	}
	stop() {
		this.halt();
	}
	setSpeed(e) {
		let t = Math.max(0, Math.min(A.length - 1, e));
		t !== this.speedIndex && (this.speedIndex = t, this.playing && (this.anchor = {
			index: this.current,
			time: this.now()
		}), this.options.onChange?.());
	}
	halt() {
		return this.cancel ? (this.cancel(), this.cancel = null, !0) : !1;
	}
	show(e) {
		this.current = e, e !== this.shown && (this.shown = e, this.options.show(e));
	}
	tick() {
		this.cancel = null;
		let e = this.now();
		this.anchor.time ??= e;
		let t = this.anchor.index + Math.floor((e - this.anchor.time) * this.speed / this.step);
		this.show(Math.min(this.frames - 1, t)), this.atEnd ? (this.options.onChange?.(), this.options.onEnd?.()) : (this.cancel = this.schedule(() => this.tick()), this.options.onChange?.());
	}
}, j = class {
	constructor() {
		s(this, "element", void 0), s(this, "player", null), s(this, "onClose", null), s(this, "unit", "Move"), s(this, "title", v("span", { class: "ag-playback-title" })), s(this, "position", v("span", { class: "ag-playback-position ag-numbers" })), s(this, "back", y("‹ Back", () => this.player?.stepBy(-1), { "aria-label": "Back one move" })), s(this, "playButton", y("Pause", () => this.player?.toggle(), { class: "ag-button ag-primary ag-playback-play" })), s(this, "next", y("Next ›", () => this.player?.stepBy(1), { "aria-label": "Forward one move" })), s(this, "slower", y("Slower", () => this.player?.slower())), s(this, "speed", v("span", {
			class: "ag-playback-speed ag-numbers",
			"aria-live": "polite"
		})), s(this, "faster", y("Faster", () => this.player?.faster())), s(this, "close", y("Stop replay", () => this.stop())), this.element = v("div", {
			class: "ag-playback",
			role: "group",
			"aria-label": "Replay controls",
			hidden: ""
		}, v("div", { class: "ag-playback-head" }, this.title, this.position), v("div", { class: "ag-playback-buttons" }, v("div", { class: "ag-row" }, this.back, this.playButton, this.next), v("div", { class: "ag-row" }, this.slower, this.speed, this.faster), this.close));
	}
	get active() {
		return this.player !== null;
	}
	start(e, t, n, r) {
		this.stop(), this.title.textContent = e, this.unit = n.unit ?? "Move";
		let i = new be(t, {
			show: n.show,
			onChange: () => this.refresh(),
			...n.schedule ? { schedule: n.schedule } : {},
			...n.step ? { step: n.step } : {}
		});
		this.player = i, this.onClose = () => r?.(i.atEnd), this.element.hidden = !1, i.play(), this.refresh();
	}
	stop() {
		let e = this.player, t = this.onClose;
		this.player = null, this.onClose = null, this.element.hidden = !0, e && (e.stop(), t?.());
	}
	refresh() {
		let e = this.player;
		e && (this.position.textContent = `${this.unit} ${e.index} of ${e.frames - 1}`, this.playButton.textContent = e.playing ? "Pause" : e.atEnd ? "Play again" : "Play", this.back.disabled = e.atStart, this.next.disabled = e.atEnd, this.slower.disabled = e.slowest, this.faster.disabled = e.fastest, this.speed.textContent = ye(e.speed));
	}
};
// src/shell/page.ts
function xe(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: v("div", { class: "ag-top" }),
		stage: v("div", { class: "ag-stage" }),
		side: v("div", { class: "ag-side" }),
		wide: v("div", { class: "ag-wide" }),
		live: v("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, v("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function Se(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/page/catalog.ts
var M = [
	{
		id: "classical",
		name: "Classical search",
		about: "Depth-first search that tries first the jump leaving the fewest lone pegs and the pegs closest together, and it skips mirrored positions and positions that a pagoda function proves hopeless.",
		model: null,
		create: (e, t) => r(e, t)
	},
	{
		id: "learned",
		name: "Learned search",
		about: "The same depth-first search, except that it tries first the jump whose position a small net thinks most likely to be solvable, and the net learned from positions labelled by an exact solver.",
		model: "value",
		create: (e, t, n) => {
			let r = n;
			return r.solvers.learnedRun(e, t, r.net);
		}
	},
	{
		id: "policy",
		name: "Policy net",
		about: "There is no search at all, since a net picks one jump after another and never takes one back, so one wrong jump strands it.",
		model: "policy",
		create: (e, t, n) => {
			let r = n;
			return new r.solvers.PolicyRun(e, t, r.net);
		}
	},
	{
		id: "zero",
		name: "Self-play search",
		about: "A tree search guided by a net that learned only from its own games, with no labels and no hand-written rules.",
		model: "zero",
		create: (e, t, n) => {
			let r = n;
			return new r.solvers.ZeroRun(e, t, r.net, r.exploration, r.simulations);
		}
	}
];
async function N(e, t) {
	if (e.model === null) return null;
	let n = e.model, [r, i] = await Promise.all([import("./chunks/solvers-COiHCnZD.js"), import("./chunks/net-BYzwI1xH.js")]), a = {
		value: i.parseValue,
		policy: i.parsePolicy,
		zero: i.parseZero
	}[n], o = await t.load(n, (e) => a(e)), s = (await t.entry(n)).settings;
	return {
		solvers: r,
		net: o,
		exploration: s?.exploration ?? 1.5,
		simulations: s?.simulations ?? 16
	};
}
// src/page/painter.ts
function P(e, t, n) {
	return [(t % e.cols + .5) * n, (Math.floor(t / e.cols) + .5) * n];
}
function F(e, t, n, r, i) {
	e.fillStyle = i.pegShade, e.beginPath(), e.arc(t, n + r * .12, r, 0, Math.PI * 2), e.fill(), e.fillStyle = i.peg, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill(), e.fillStyle = "rgba(255, 255, 255, 0.35)", e.beginPath(), e.arc(t - r * .3, n - r * .32, r * .28, 0, Math.PI * 2), e.fill();
}
function I(e, t, n, r, i, a = {}) {
	e.clearRect(0, 0, t.cols * r, t.rows * r);
	let o = r * .08;
	e.fillStyle = i.plate;
	for (let n of t.holeCells) {
		let i = n % t.cols * r, a = Math.floor(n / t.cols) * r;
		e.beginPath(), e.roundRect(i + o / 2, a + o / 2, r - o, r - o, r * .22), e.fill();
	}
	a.heat && (e.fillStyle = i.heat, a.heat.forEach((n, i) => {
		if (n === 0 || !t.holes[i]) return;
		e.globalAlpha = .12 + .55 * n;
		let a = i % t.cols * r, s = Math.floor(i / t.cols) * r;
		e.beginPath(), e.roundRect(a + o / 2, s + o / 2, r - o, r - o, r * .22), e.fill();
	}), e.globalAlpha = 1);
	let s = r * .2, c = r * .34;
	for (let n of t.holeCells) {
		let [a, o] = P(t, n, r);
		e.fillStyle = i.hole, e.beginPath(), e.arc(a, o, s, 0, Math.PI * 2), e.fill(), n === t.target && (e.strokeStyle = i.target, e.lineWidth = Math.max(2, r * .06), e.beginPath(), e.arc(a, o, c + r * .04, 0, Math.PI * 2), e.stroke());
	}
	let l = a.jump;
	for (let a of t.holeCells) {
		if (!n[a] || l && a === l.jump.start) continue;
		let [o, s] = P(t, a, r);
		l && a === l.jump.over ? (e.globalAlpha = Math.max(0, 1 - l.progress * 1.4), F(e, o, s, c * (1 - .4 * l.progress), i), e.globalAlpha = 1) : F(e, o, s, c, i);
	}
	if (l) {
		let [n, a] = P(t, l.jump.start, r), [o, s] = P(t, l.jump.land, r), u = l.progress, d = Math.sin(Math.PI * u);
		F(e, n + (o - n) * u, a + (s - a) * u - d * r * .35, c * (1 + .15 * d), i);
	}
	if (e.lineWidth = Math.max(2, r * .06), a.selected !== void 0 && a.selected >= 0) {
		let [n, o] = P(t, a.selected, r);
		e.strokeStyle = i.mark, e.beginPath(), e.arc(n, o, c + r * .06, 0, Math.PI * 2), e.stroke();
	}
	for (let n of a.landings ?? []) {
		let [a, o] = P(t, n, r);
		e.fillStyle = i.mark, e.beginPath(), e.arc(a, o, r * .1, 0, Math.PI * 2), e.fill();
	}
	if (a.cursor !== void 0 && a.cursor >= 0) {
		let n = a.cursor % t.cols * r, o = Math.floor(a.cursor / t.cols) * r;
		e.strokeStyle = i.mark, e.setLineDash([r * .12, r * .08]), e.strokeRect(n + 2, o + 2, r - 4, r - 4), e.setLineDash([]);
	}
}
// src/shell/chart.ts
var Ce = "http://www.w3.org/2000/svg", L = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, we = 6.2;
function R(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function z(e) {
	return Math.ceil(e.length * we);
}
function B(e, t) {
	let n = document.createElementNS(Ce, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function V(e, t, n, r = "start") {
	let i = B("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function H(e, t) {
	let n = B("title", {});
	return n.textContent = t, e.append(n), e;
}
function U(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + z(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function Te(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = U(e.map((e) => e.name), L.left, o - L.right), l = B("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - L.left - L.right, h = s - L.top - L.bottom, g = (e) => L.left + e / f * m, _ = (e) => L.top + h - e / p * h;
	return l.append(B("line", {
		x1: L.left,
		y1: L.top + h,
		x2: o - L.right,
		y2: L.top + h,
		stroke: "var(--ag-line)"
	}), B("line", {
		x1: L.left,
		y1: L.top,
		x2: L.left,
		y2: L.top + h,
		stroke: "var(--ag-line)"
	}), V(L.left - 4, L.top + 8, String(Math.round(p)), "end"), V(L.left - 4, L.top + h, "0", "end"), V(o - L.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(V(L.left + 4, L.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? R(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(B("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = B("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(H(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(B("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), V(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function Ee(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => z(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => z(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
	return {
		labelEnd: i,
		barStart: a,
		bars: e.map((e) => {
			let t = Math.max(1, Math.min(e.value, r) / r * s);
			return {
				length: t,
				noteX: a + t + 4
			};
		})
	};
}
function De(e, t, n = {}) {
	let r = n.width ?? 320, i = B("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = Ee(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? R(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
			fill: "none",
			stroke: r,
			"stroke-width": 1.5,
			x: a.barStart + .75,
			y: n + 3.75,
			width: Math.max(1, o - 1.5),
			height: 12.5
		} : {
			fill: r,
			x: a.barStart,
			y: n + 3,
			width: o,
			height: 14
		}, l = e.note ?? String(e.value);
		i.append(V(a.labelEnd, n + 14, e.label, "end"), H(B("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), V(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function Oe(e, t) {
	let n = 0, r = () => {
		let r = Math.round(e.clientWidth) || 320;
		Math.abs(r - n) < 8 || (n = r, e.replaceChildren(t(r)));
	};
	r();
	let i = e.ownerDocument.defaultView;
	if (!i || !("ResizeObserver" in i)) return () => void 0;
	let a = new i.ResizeObserver(r);
	return a.observe(e), () => a.disconnect();
}
function ke(e, t, n, r, i) {
	return n ? r + Math.log10(Math.min(Math.max(1, e), t)) / Math.log10(Math.max(10, t)) * i : r + Math.min(e, t) / Math.max(1, t) * i;
}
function Ae(e) {
	let t = [];
	for (let n = 1; n <= e; n *= 10) t.push(n);
	return t;
}
function je(e, t, n, r) {
	let i = Math.max(e[e.length - 1][0], t ?? 0), a = `M${n(e[0][0]).toFixed(1)},${r(e[0][1]).toFixed(1)}`;
	for (let [t, i] of e.slice(1)) a += `H${n(t).toFixed(1)}V${r(i).toFixed(1)}`;
	return `${a}H${n(i).toFixed(1)}`;
}
function W(e) {
	return e >= 1e3 && e % 1e3 == 0 ? `${e / 1e3}k` : String(Math.round(e * 10) / 10);
}
function Me(e, t) {
	let { xMax: n, logX: r = !1, xLabel: i = "", yLabel: a = "", yUnit: o = "", reference: s } = t, c = t.width ?? 320, l = t.height ?? 160, u = U(e.map((e) => e.name), L.left, c - L.right), d = B("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${c} ${l + 18 * Math.max(1, ...u.map((e) => e.row + 1))}`,
		role: "img"
	}), f = e.flatMap((e) => e.points.map(([, e]) => e));
	s && f.push(s.y);
	let p = t.yMin ?? (f.length ? Math.min(...f) : 0), m = Math.max(p + 1, ...f), h = (m - p) * .08, g = t.yMin ?? p - h, _ = m + h, ee = c - L.left - L.right, v = l - L.top - L.bottom, y = (e) => ke(e, n, r, L.left, ee), b = (e) => L.top + v - (e - g) / (_ - g) * v;
	d.append(B("line", {
		x1: L.left,
		y1: L.top + v,
		x2: c - L.right,
		y2: L.top + v,
		stroke: "var(--ag-line)"
	}), B("line", {
		x1: L.left,
		y1: L.top,
		x2: L.left,
		y2: L.top + v,
		stroke: "var(--ag-line)"
	}), V(L.left - 4, b(m) + 4, `${W(m)}${o}`, "end"), V(L.left - 4, Math.min(L.top + v, b(p) + 4), `${W(p)}${o}`, "end"));
	let x = `${W(n)}${i ? ` ${i}` : ""}`, S = c - L.right - z(x) - 6, C = r ? Ae(n).filter((e) => e < n) : [0];
	for (let e of C) {
		let t = y(e);
		d.append(B("line", {
			x1: t,
			y1: L.top + v,
			x2: t,
			y2: L.top + v + 3,
			stroke: "var(--ag-line)"
		}));
		let n = W(e), i = t + z(n) / 2 < S;
		(e > 1 || !r) && i && d.append(V(t, l - 6, n, "middle"));
	}
	if (d.append(V(c - L.right, l - 6, x, "end")), a && d.append(V(L.left + 4, L.top + 8, a)), s) {
		let e = b(s.y).toFixed(1);
		d.append(B("line", {
			x1: L.left,
			y1: e,
			x2: c - L.right,
			y2: e,
			stroke: "var(--ag-muted)",
			"stroke-dasharray": "2 3"
		}));
		let t = V(L.left + 4, Number(e) - 3, s.label);
		d.append(t);
	}
	return e.forEach((e, t) => {
		let n = e.colour ?? R(t), r = [...e.points].sort((e, t) => e[0] - t[0]);
		if (r.length) {
			let t = {
				d: je(r, e.until, y, b),
				fill: "none",
				stroke: n,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			};
			e.dashed && (t["stroke-dasharray"] = "5 3"), d.append(B("path", t));
			let [a, s] = r[0];
			d.append(B("circle", {
				cx: y(a).toFixed(1),
				cy: b(s).toFixed(1),
				r: 3,
				fill: n
			}));
			for (let [t, n] of r) {
				let r = B("circle", {
					cx: y(t).toFixed(1),
					cy: b(n).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				d.append(H(r, `${e.name}, ${W(t)}${i ? ` ${i}` : ""}: ${W(n)}${o}`));
			}
		}
		let { x: a, row: s } = u[t], c = l + 6 + s * 18, f = e.dashed ? B("rect", {
			x: a + .75,
			y: c + .75,
			width: 8.5,
			height: 8.5,
			fill: "none",
			stroke: n,
			"stroke-width": 1.5,
			rx: 2
		}) : B("rect", {
			x: a,
			y: c,
			width: 10,
			height: 10,
			fill: n,
			rx: 2
		});
		d.append(f, V(a + 14, c + 9, e.name));
	}), d.setAttribute("aria-label", e.map((e) => e.name).join(", ")), d;
}
// src/shell/heat.ts
var Ne = class {
	constructor(e, t) {
		s(this, "values", void 0), s(this, "growth", void 0), s(this, "weight", 1), this.values = new Float64Array(e), this.growth = 2 ** (1 / t);
	}
	add(e) {
		for (let t of e) this.values[t] += this.weight;
		if (this.weight *= this.growth, this.weight > 1e200) {
			for (let e = 0; e < this.values.length; e++) this.values[e] /= this.weight;
			this.weight = 1;
		}
	}
	clear() {
		this.values.fill(0), this.weight = 1;
	}
	shades() {
		let e = 0;
		for (let t of this.values) e = Math.max(e, t);
		return this.values.map((t) => e > 0 ? Math.sqrt(t / e) : 0);
	}
}, Pe = 2e4, Fe = 2e5, Ie = 4, Le = 14, G = 20;
function K(e, t, n, r) {
	let i = Number.parseInt(e, 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
function Re(e) {
	let t = 0;
	for (let n of e.start) t += n;
	return t;
}
function q(e, t, n) {
	let r = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": {
			let t = e.positionsExamined - n;
			return `Solved after ${r} positions${t === 0 ? ", the fewest possible" : `, ${t.toLocaleString("en")} over the fewest possible`}.`;
		}
		case "unsolvable": return e.positionsExamined === 0 ? "No solution exists, since the position classes rule it out before any jump." : `No solution exists, which it proved after ${r} positions.`;
		case "budget": return e.positionsExamined >= t ? `Out of budget, with all ${t.toLocaleString("en")} positions used.` : `Out of budget after ${r} positions, since its searches kept finding nothing new.`;
		case "stuck": return `Stuck after ${r} positions with no jump left, since it never goes back.`;
	}
}
function ze(e, t) {
	for (let n of e) n.done === null && n.run && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function Be(e, t, n) {
	let r = [e.start.slice()];
	for (let e of t) r.push(n(r[r.length - 1], e));
	return r;
}
var Ve = class {
	constructor(e, t, n) {
		s(this, "host", void 0), s(this, "loader", void 0), s(this, "apply", void 0), s(this, "element", void 0), s(this, "lanes", void 0), s(this, "budget", void 0), s(this, "startButton", void 0), s(this, "stopButton", void 0), s(this, "message", v("p", { class: "ag-muted pg-race-message" })), s(this, "table", v("div", { class: "pg-scroll" })), s(this, "cancel", null), s(this, "generation", 0), s(this, "chartStop", null), s(this, "playback", new j()), s(this, "finished", null), this.host = e, this.loader = t, this.apply = n;
		let r = S("Budget for each (positions examined)", Pe, 1, Fe);
		this.budget = r.input, this.startButton = y("Race all four", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = y("Stop", () => this.reset()), this.stopButton.disabled = !0, this.lanes = M.map((e) => ({
			entry: e,
			canvas: v("canvas", { "aria-hidden": "true" }),
			meter: v("span"),
			result: v("p", { class: "pg-lane-result" }),
			run: null,
			done: null,
			heat: new Ne(0, 200),
			replay: v("button", {
				type: "button",
				class: "ag-button pg-lane-replay",
				hidden: ""
			}, "Replay solution"),
			replaying: !1
		}));
		for (let e of this.lanes) e.replay.addEventListener("click", () => this.toggleReplay(e));
		this.element = C("Race", v("p", { class: "ag-muted" }, "These are the four solvers on this board with the same budget of positions examined, and each lane shows the position its solver looked at last, while the pink tint shows where its recent positions have cleared pegs. Every solution has the same number of jumps, so the race is about how few positions a solver needs, given that a solver that never picks a losing jump needs one per peg."), v("div", { class: "pg-race-controls" }, r.wrap, v("div", { class: "ag-row" }, this.startButton, this.stopButton)), v("div", { class: "pg-race" }, ...this.lanes.map((e) => v("div", { class: "pg-lane" }, v("span", { class: "pg-lane-name" }, e.entry.name), e.canvas, v("div", { class: "ag-meter" }, e.meter), e.result, e.replay))), this.playback.element, this.message, this.table);
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.chartStop?.(), this.chartStop = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.table.replaceChildren(), this.finished = null;
		let e = this.host.board();
		for (let t of this.lanes) t.replay.hidden = !0, t.heat = new Ne(e.rows * e.cols, 200), t.run = null, t.done = null, t.result.textContent = "", t.result.classList.remove("pg-won"), t.meter.style.width = "0", this.drawLane(t, e.start, !1);
		this.playback.stop();
	}
	destroy() {
		this.generation += 1, this.cancel?.(), this.chartStop?.(), this.playback.stop();
	}
	drawLane(e, t, n) {
		let r = this.host.board(), i = e.canvas.ownerDocument.defaultView?.devicePixelRatio ?? 1, a = Math.round(r.cols * G * i), o = Math.round(r.rows * G * i);
		e.canvas.width !== a && (e.canvas.width = a), e.canvas.height !== o && (e.canvas.height = o), e.canvas.style.width = `${r.cols * G}px`, e.canvas.style.height = `${r.rows * G}px`;
		let s = e.canvas.getContext("2d");
		s !== null && (s.setTransform(i, 0, 0, i, 0, 0), I(s, r, t, G, this.host.colours(), n ? { heat: e.heat.shades() } : {}));
	}
	async start() {
		this.reset();
		let e = this.generation, t = K(this.budget.value, 1, Fe, Pe);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.board();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				if (i && !this.loader.isLoaded(i)) {
					let e = T((await this.loader.entry(i)).bytes);
					this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${e}).`;
				}
				let a = await N(r.entry, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(n, t, a);
				let o = r.heat;
				r.run.watch((e) => {
					let t = [];
					for (let r of n.holeCells) !e[r] && n.start[r] && t.push(r);
					o.add(t);
				});
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.";
		let r = () => {
			this.cancel = null;
			let e = performance.now(), i = ze(this.lanes, Ie);
			for (; !i && performance.now() - e < Le;) i = ze(this.lanes, Ie);
			for (let e of this.lanes) this.update(e, t);
			if (i) this.finish(n, t);
			else {
				let e = requestAnimationFrame(r);
				this.cancel = () => cancelAnimationFrame(e);
			}
		}, i = requestAnimationFrame(r);
		this.cancel = () => cancelAnimationFrame(i);
	}
	update(e, t) {
		let n = e.run;
		e.meter.style.width = `${Math.min(100, n.positionsExamined / t * 100)}%`, n.lastExamined && this.drawLane(e, n.lastExamined, !0), e.done === null && (e.result.textContent = `${n.positionsExamined.toLocaleString("en")} positions examined`);
	}
	finish(e, t) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let n = Re(e);
		for (let e of this.lanes) e.result.textContent = q(e.done, t, n), e.replay.hidden = e.done.status !== "solved";
		this.finished = {
			budget: t,
			minimum: n
		};
		let r = this.lanes.filter((e) => e.done.status === "solved"), i = Math.min(...r.map((e) => e.done.positionsExamined));
		for (let e of r) e.done.positionsExamined === i && e.result.classList.add("pg-won");
		let a = r.length ? `Fewest positions: ${r.filter((e) => e.done.positionsExamined === i).map((e) => e.entry.name).join(" and ")}.` : this.lanes.some((e) => e.done.status === "unsolvable") ? "This board has no solution." : "No solver found a solution within the budget.";
		this.message.textContent = a, this.host.announce(a), this.table.replaceChildren(this.resultTable(t, n), this.chart(t, n));
	}
	chart(e, t) {
		let n = v("div", { class: "ag-chart-box" }), r = [{
			label: "Fewest possible",
			value: t,
			colour: "var(--ag-good)",
			outline: !0
		}, ...this.lanes.map((e, t) => {
			let n = e.done, r = n.positionsExamined, i = n.status === "solved" ? void 0 : `${r.toLocaleString("en")}, not solved`;
			return {
				label: e.entry.name,
				value: r,
				note: i,
				colour: `var(--ag-series-${t + 1})`
			};
		})], i = (n) => De(r, Math.max(e, t), { width: n }), a = this.generation;
		return requestAnimationFrame(() => {
			a === this.generation && (this.chartStop = Oe(n, i));
		}), w("Positions examined, out of the budget", n);
	}
	toggleReplay(e) {
		if (e.replaying) return this.playback.stop();
		let t = e.done;
		if (t?.status !== "solved") return;
		let n = Be(this.host.board(), t.moves, this.apply);
		e.replaying = !0, e.replay.textContent = "Stop replay", e.canvas.parentElement?.after(this.playback.element), this.playback.start(`${e.entry.name}, ${t.moves.length} jumps`, n.length, {
			show: (t) => {
				this.drawLane(e, n[t], !1), e.result.textContent = `Jump ${t} of ${n.length - 1}.`;
			},
			unit: "Jump"
		}, (t) => this.endReplay(e, t)), te(this.playback.element);
	}
	endReplay(e, t) {
		e.replaying = !1, e.replay.textContent = "Replay solution", e.done && e.run && this.finished && (e.result.textContent = q(e.done, this.finished.budget, this.finished.minimum), !t && e.run.lastExamined && this.drawLane(e, e.run.lastExamined, !0));
	}
	resultTable(e, t) {
		let n = v("tr", {}, ...[
			"Solver",
			"Result",
			"Positions examined",
			"Over the fewest possible",
			""
		].map((e) => v("th", { scope: "col" }, e))), r = this.lanes.map((e) => {
			let n = e.done, r = n.status === "solved", i = {
				solved: "Solved",
				budget: "Out of budget",
				stuck: "Stuck",
				unsolvable: "No solution"
			}[n.status], a = r ? y("Play", () => this.host.play(n.moves), { "aria-label": `Play ${e.entry.name}'s solution` }) : "";
			return v("tr", {}, v("th", { scope: "row" }, e.entry.name), v("td", {}, i), v("td", {}, n.positionsExamined.toLocaleString("en")), v("td", {}, r ? (n.positionsExamined - t).toLocaleString("en") : ""), v("td", {}, a));
		});
		return v("table", { class: "pg-table ag-numbers" }, v("caption", { class: "ag-muted" }, `Budget ${e.toLocaleString("en")} positions each. The fewest possible is ${t}: the start and one position per jump, with never a losing jump.`), v("thead", {}, n), v("tbody", {}, ...r));
	}
};
// src/page/results.ts
function He(e) {
	return `${Math.round(e * 100)}%`;
}
function Ue(e, t) {
	let n = v("tr", {}, ...[
		"Solver",
		"Solved",
		"Median positions",
		"Median over the fewest",
		"Solved with no wrong jump"
	].map((e) => v("th", { scope: "col" }, e))), r = Object.entries(t).map(([t, n]) => {
		let r = e.cells[t];
		if (!r) return v("tr", {}, v("th", { scope: "row" }, n));
		let i = r.solved > 0;
		return v("tr", {}, v("th", { scope: "row" }, n), v("td", {}, He(r.solved)), v("td", {}, i ? r.median_examined.toLocaleString("en") : ""), v("td", {}, i ? r.median_over.toLocaleString("en") : ""), v("td", {}, He(r.perfect)));
	});
	return v("table", { class: "pg-table ag-numbers" }, v("caption", { class: "ag-muted" }, `${e.name}: ${e.count} held-out boards, ${e.mean_pegs.toFixed(1)} pegs on average.`), v("thead", {}, n), v("tbody", {}, ...r));
}
function We(e) {
	let { groups: t, solvers: n } = e.benchmark, r = t.reduce((e, t) => e + t.count, 0);
	return Object.entries(n).map(([n, i], a) => {
		let o = t.flatMap((e) => e.cells[n]?.examined ?? []).sort((e, t) => e - t), s = [[1, 0]];
		return o.forEach((e, t) => {
			let n = Math.round((t + 1) / r * 1e3) / 10;
			s[s.length - 1][0] === e ? s[s.length - 1][1] = n : s.push([e, n]);
		}), {
			name: i,
			points: s,
			until: e.benchmark.budget,
			colour: `var(--ag-series-${a + 1})`
		};
	});
}
var Ge = class {
	constructor(e, t = (...e) => fetch(...e)) {
		s(this, "base", void 0), s(this, "fetcher", void 0), s(this, "element", void 0), s(this, "body", v("div", { class: "pg-scroll" })), s(this, "loadButton", void 0), s(this, "stops", []), this.base = e, this.fetcher = t, this.loadButton = y("Show the benchmark", () => void this.load()), this.element = C("Benchmark", v("p", { class: "ag-muted" }, "Every solver ran on the same generated boards, which none of them trained on, with the same budget of positions examined. Every board can be solved, since the generator makes it by playing jumps backwards, and no solver can need fewer positions than the board has pegs."), this.loadButton, this.body);
	}
	destroy() {
		for (let e of this.stops) e();
	}
	async load() {
		this.loadButton.disabled = !0;
		try {
			let e = await this.fetcher(new URL("results.json", this.base));
			if (!e.ok) throw Error(`The results could not be loaded (HTTP ${e.status}).`);
			let t = await e.json();
			this.loadButton.hidden = !0, this.render(t);
		} catch (e) {
			this.loadButton.disabled = !1, this.body.replaceChildren(v("p", { class: "ag-error" }, e instanceof Error ? e.message : String(e)));
		}
	}
	render(e) {
		let { budget: t, solvers: n, groups: r } = e.benchmark;
		this.body.replaceChildren(v("p", { class: "ag-muted" }, `Budget: ${t.toLocaleString("en")} positions examined per solver per board.`), ...r.map((e) => Ue(e, n)), this.solvedChart(e), this.curve(e));
	}
	chartBox(e) {
		let t = v("div", { class: "ag-chart-box" });
		return requestAnimationFrame(() => this.stops.push(Oe(t, e))), t;
	}
	solvedChart(e) {
		let t = We(e), n = {
			xMax: e.benchmark.budget,
			logX: !0,
			xLabel: "positions",
			yLabel: "% solved",
			yUnit: "%",
			yMin: 0
		};
		return w("Share of all boards solved, against the budget", this.chartBox((e) => Me(t, {
			...n,
			width: e,
			height: 220
		})));
	}
	curve(e) {
		let t = [...new Set(e.selfPlay.flatMap((e) => Object.keys(e.solved)))].slice(-4).map((t) => ({
			name: t,
			points: e.selfPlay.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
		}));
		return w("Self-play: share of its own games solved, per round", this.chartBox((e) => Te(t, {
			width: e,
			height: 200,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		})));
	}
}, Ke = "\n.ai-game--peg-solitaire {\n  --pg-plate: var(--ag-raised);\n  --pg-hole: #0a1016;\n  --pg-peg: #e0a43a;\n  --pg-peg-shade: #8a5a14;\n  --pg-target: var(--ag-good);\n  --pg-mark: #f4f7fb;\n  --pg-heat: #c2477d;\n}\n.ai-game--peg-solitaire .pg-title { font-weight: 600; margin: 0; }\n.ai-game--peg-solitaire .pg-about { margin: 0; font-size: 13px; color: var(--ag-muted); }\n.ai-game--peg-solitaire .pg-about:empty { display: none; }\n.ai-game--peg-solitaire .pg-board {\n  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;\n  border-radius: var(--ag-radius); background: var(--ag-bg); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--peg-solitaire .pg-board.pg-solved { outline-color: var(--ag-good); }\n.ai-game--peg-solitaire canvas { display: block; max-width: 100%; touch-action: manipulation; cursor: pointer; }\n.ai-game--peg-solitaire .pg-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--peg-solitaire .pg-board.pg-solved .pg-badge { display: block; }\n.ai-game--peg-solitaire .pg-stats {\n  display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums;\n}\n.ai-game--peg-solitaire .pg-hint { font-size: 13px; color: var(--ag-muted); margin: 0; }\n.ai-game--peg-solitaire .pg-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--peg-solitaire .pg-progress:empty { display: none; }\n.ai-game--peg-solitaire .pg-race-controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: end; }\n.ai-game--peg-solitaire .pg-race {\n  display: grid; grid-auto-flow: row dense;\n  grid-template-columns: repeat(auto-fit, minmax(max(150px, (100% - 36px) / 4), 1fr)); gap: 12px;\n}\n.ai-game--peg-solitaire .pg-lane { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.ai-game--peg-solitaire .pg-lane canvas { cursor: default; align-self: flex-start; }\n.ai-game--peg-solitaire .pg-lane-name { font-weight: 600; }\n.ai-game--peg-solitaire .pg-lane-result { margin: 0; font-size: 13px; color: var(--ag-muted); }\n.ai-game--peg-solitaire .pg-lane-result.pg-won { color: var(--ag-good); font-weight: 600; }\n.ai-game--peg-solitaire .pg-lane-replay { align-self: start; }\n.ai-game--peg-solitaire .pg-race-message:empty { display: none; }\n.ai-game--peg-solitaire .pg-scroll { overflow-x: auto; }\n.ai-game--peg-solitaire .pg-table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }\n.ai-game--peg-solitaire .pg-table caption { white-space: normal; text-align: left; caption-side: top; padding-bottom: 4px; font-size: 13px; }\n.ai-game--peg-solitaire .pg-table th, .ai-game--peg-solitaire .pg-table td {\n  padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--ag-line); white-space: nowrap;\n}\n.ai-game--peg-solitaire .pg-table th[scope=\"row\"], .ai-game--peg-solitaire .pg-table thead th:first-child {\n  text-align: left; font-weight: 600;\n}\n.ai-game--peg-solitaire .pg-table thead th { color: var(--ag-muted); font-weight: 400; white-space: normal; vertical-align: bottom; }\n.ai-game--peg-solitaire .pg-draw-tools { display: flex; flex-wrap: wrap; gap: 6px; }\n.ai-game--peg-solitaire .pg-draw-tools [aria-pressed=\"true\"] { outline: 2px solid var(--ag-accent-ink); }\n@media (max-width: 480px) {\n  .ai-game--peg-solitaire .pg-table { font-size: 13px; }\n  .ai-game--peg-solitaire .pg-table button { padding: 2px 6px; font-size: 12px; }\n  .ai-game--peg-solitaire .pg-table th, .ai-game--peg-solitaire .pg-table td { padding: 4px 3px; white-space: normal; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--peg-solitaire .pg-board { transition: none; }\n}\n";
function qe(e) {
	O(e, "peg-solitaire", Ke);
}
// src/page/page.ts
var J = "peg-solitaire", Je = 220, Y = 260, Ye = 1e5, Xe = 1e6, X = 2 ** 31 - 1, Ze = 12, Qe = 200, $e = 64, Z = 3, Q = 9, et = {
	7: {
		rows: 7,
		cols: 7,
		minHoles: 25,
		maxHoles: 41,
		rectangles: 5
	},
	9: {
		rows: 9,
		cols: 9,
		minHoles: 33,
		maxHoles: 57,
		rectangles: 6
	}
}, tt = {
	ArrowUp: [-1, 0],
	ArrowDown: [1, 0],
	ArrowLeft: [0, -1],
	ArrowRight: [0, 1]
};
function nt(e) {
	let t = null;
	return () => {
		if (t) return t;
		let n = getComputedStyle(e), r = (e, t) => n.getPropertyValue(e).trim() || t;
		return t = {
			plate: r("--pg-plate", "#1d2b3b"),
			hole: r("--pg-hole", "#0a1016"),
			peg: r("--pg-peg", "#e0a43a"),
			pegShade: r("--pg-peg-shade", "#8a5a14"),
			target: r("--pg-target", "#3fb59f"),
			mark: r("--pg-mark", "#f4f7fb"),
			heat: r("--pg-heat", "#c2477d")
		};
	};
}
function $(e) {
	let t = e.cells.map((e) => e !== 0);
	if (!t.some(Boolean)) return null;
	let n = Uint8Array.from(e.cells, (e) => +(e === 2)), r = e.target !== null && t[e.target] ? e.target : null;
	return o(e.rows, e.cols, t, r, n, "Your board");
}
function rt(e) {
	return {
		rows: e.rows,
		cols: e.cols,
		cells: e.holes.map((t, n) => t ? e.start[n] ? 2 : 1 : 0),
		target: e.target
	};
}
var it = class {
	constructor(e, t) {
		s(this, "root", void 0), s(this, "showcase", void 0), s(this, "colours", void 0), s(this, "board", void 0), s(this, "game", void 0), s(this, "history", []), s(this, "index", 0), s(this, "selected", -1), s(this, "cursor", -1), s(this, "animation", null), s(this, "playback", new j()), s(this, "frame", 0), s(this, "solveFrame", 0), s(this, "solveRun", 0), s(this, "solution", []), s(this, "drawing", null), s(this, "extraBoard", null), s(this, "beforeDrawing", null), s(this, "drawTool", "cells"), s(this, "loader", void 0), s(this, "race", void 0), s(this, "results", void 0), s(this, "live", void 0), s(this, "picker", v("select", {
			class: "ag-select",
			"aria-label": "Board"
		})), s(this, "playMode", y("Play", () => this.setMode(!1), { "aria-pressed": "true" })), s(this, "drawMode", y("Draw", () => this.setMode(!0), { "aria-pressed": "false" })), s(this, "title", v("p", { class: "pg-title" })), s(this, "about", v("p", { class: "pg-about" })), s(this, "canvas", v("canvas", {
			tabindex: "0",
			"aria-label": "Peg solitaire board"
		})), s(this, "boardBox", v("div", { class: "pg-board" }, this.canvas, v("span", { class: "pg-badge" }, "Solved"))), s(this, "pegs", v("span")), s(this, "jumps", v("span")), s(this, "status", v("p", {
			class: "ag-status",
			role: "status"
		})), s(this, "hint", v("p", { class: "pg-hint" })), s(this, "undoButton", y("Undo", () => this.undo())), s(this, "redoButton", y("Redo", () => this.redo())), s(this, "restartButton", y("Restart", () => this.restart())), s(this, "playControls", v("div", { class: "ag-row" }, this.undoButton, this.redoButton, this.restartButton)), s(this, "sizeId", x("pg-size")), s(this, "size", v("select", {
			class: "ag-select",
			id: this.sizeId
		}, v("option", { value: "7" }, "7 by 7"), v("option", { value: "9" }, "9 by 9"))), s(this, "empty", S("Empty holes at the start", 1, 1, 9)), s(this, "seed", S("Seed", 1, 0, X)), s(this, "budget", S("Positions to examine", Ye, 1, Xe)), s(this, "solverPicker", v("select", {
			class: "ag-select",
			"aria-label": "Solver"
		}, ...M.map((e) => v("option", { value: e.id }, e.name)))), s(this, "solverAbout", v("p", { class: "pg-hint" })), s(this, "solveButton", y("Solve", () => void this.solve(), { class: "ag-button ag-primary" })), s(this, "playButton", y("Play solution", () => this.playSolution())), s(this, "progress", v("p", {
			class: "pg-progress",
			"aria-live": "polite"
		})), s(this, "rows", S("Rows", 7, Z, Q)), s(this, "cols", S("Columns", 7, Z, Q)), s(this, "cellsTool", y("Holes and pegs", () => this.setTool("cells"), { "aria-pressed": "true" })), s(this, "targetTool", y("Target hole", () => this.setTool("target"), { "aria-pressed": "false" })), s(this, "drawPanel", void 0), s(this, "sidePanels", void 0), s(this, "onKey", (e) => {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select")) return;
			let n = this.root.ownerDocument.activeElement;
			if (!(n !== null && this.root.contains(n)) && !fe(this.root)) return;
			let r = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			if ((r === "z" || r === "Backspace") && this.drawing === null) {
				e.preventDefault(), this.undo();
				return;
			}
			if (r === " " || r === "Enter") {
				if (t instanceof HTMLButtonElement || this.cursor < 0) return;
				e.preventDefault(), this.press(this.cursor);
				return;
			}
			let i = tt[r];
			if (i === void 0) return;
			e.preventDefault();
			let { rows: a, cols: o } = this.board;
			if (this.cursor < 0) this.cursor = this.selected >= 0 ? this.selected : Math.floor(a / 2) * o + Math.floor(o / 2);
			else {
				let e = Math.min(a - 1, Math.max(0, Math.floor(this.cursor / o) + i[0])), t = Math.min(o - 1, Math.max(0, this.cursor % o + i[1]));
				this.cursor = e * o + t;
			}
			this.drawCanvas(this.drawing !== null);
		}), s(this, "onPointerDown", (e) => {
			let t = this.canvas.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) / t.width * this.board.cols), r = Math.floor((e.clientY - t.top) / t.height * this.board.rows);
			n < 0 || r < 0 || n >= this.board.cols || r >= this.board.rows || (this.cursor = -1, this.press(r * this.board.cols + n));
		}), s(this, "onResize", () => {
			this.resize(), this.drawCanvas(this.drawing !== null);
		}), this.root = e, this.loader = new ne(t), this.showcase = ee(c), this.colours = nt(e), this.picker.addEventListener("change", () => this.pick(this.picker.value));
		let n = v("div", { class: "pg-stats" }, this.pegs, this.jumps);
		this.solverPicker.addEventListener("change", () => this.pickSolver());
		let r = C("Solve", this.solverPicker, this.solverAbout, this.budget.wrap, v("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress), i = C("New board", v("p", { class: "pg-hint" }, "A random shape, filled by playing jumps backwards from one peg, so it can always be solved."), v("div", { class: "ag-fields" }, v("div", { class: "ag-field" }, v("label", { for: this.sizeId }, "Grid"), this.size), this.empty.wrap, this.seed.wrap), y("Make board", () => this.makeBoard()));
		this.rows.input.addEventListener("change", () => this.resizeDrawing()), this.cols.input.addEventListener("change", () => this.resizeDrawing()), this.drawPanel = C("Draw", v("p", { class: "pg-hint" }, "Click a cell to cycle it through peg, empty hole and no hole. With the target tool, click a hole to make it the one the last peg must finish on, and click it again for no target."), v("div", {
			class: "pg-draw-tools",
			role: "group",
			"aria-label": "Drawing tool"
		}, this.cellsTool, this.targetTool), v("div", { class: "ag-fields" }, this.rows.wrap, this.cols.wrap), v("div", { class: "ag-row" }, y("Fill with pegs", () => this.fillDrawing(2)), y("Empty every hole", () => this.fillDrawing(1))), y("Play this board", () => this.playDrawing(), { class: "ag-button ag-primary" })), this.drawPanel.hidden = !0, this.race = new Ve({
			board: () => this.board,
			colours: this.colours,
			play: (e) => this.playMoves(e),
			announce: (e) => {
				this.live.textContent = e;
			}
		}, this.loader, (e, t) => this.game.apply(e, t)), this.results = new Ge(t);
		let a = xe(e, J);
		this.live = a.live, a.top.append(this.picker, v("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Mode"
		}, this.playMode, this.drawMode)), a.stage.append(this.title, this.about, this.boardBox, n, this.status, this.playback.element, this.playControls, this.hint), this.sidePanels = [r, i], a.side.append(r, i, this.drawPanel), a.wide.append(this.race.element, this.results.element), this.fillPicker(), this.pickSolver(), this.canvas.addEventListener("pointerdown", this.onPointerDown), e.ownerDocument.addEventListener("keydown", this.onKey), e.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.pick("0");
	}
	destroy() {
		this.stopSolver(), this.playback.stop(), this.race.destroy(), this.results.destroy(), cancelAnimationFrame(this.frame), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), Se(this.root, J);
	}
	fillPicker(e = null) {
		let t = this.showcase.map((e, t) => v("option", { value: String(t) }, `${t + 1}. ${e.title}`));
		e !== null && t.push(v("option", { value: "extra" }, e)), this.picker.replaceChildren(...t);
	}
	pick(e) {
		let t = e === "extra" ? this.extraBoard : this.showcase[Number(e)];
		t && (this.picker.value = e, this.setMode(!1), this.load(t));
	}
	makeBoard() {
		let e = et[this.size.value] ?? et[7], t = K(this.empty.input.value, 1, 9, 1), n = K(this.seed.input.value, 0, X, 1);
		this.empty.input.value = String(t);
		let r;
		try {
			r = g({
				...e,
				empty: t,
				seed: n
			});
		} catch (e) {
			this.setStatus(e instanceof Error ? e.message : String(e), !0);
			return;
		}
		this.fillPicker(`New board, seed ${n}`), this.picker.value = "extra", this.extraBoard = {
			...r,
			title: `New board, seed ${n}`
		}, this.load(this.extraBoard), this.seed.input.value = String(n === X ? 0 : n + 1);
	}
	load(t) {
		this.solution = [], this.stopSolver(), this.playback.stop(), this.animation = null, this.board = t, this.game = new a(t), this.history = [this.game.start()], this.index = 0, this.selected = -1, this.cursor = -1, this.solution = [], this.title.textContent = t.title || "Untitled board";
		let n = t.target === null ? "Finish with one peg, anywhere." : "Finish with one peg, on the ringed hole.", r = e(t).length === 0 ? " Position classes prove this board can never be finished." : "";
		this.about.textContent = n + r, this.hint.replaceChildren(v("span", { class: "ag-keys-only" }, "Click a peg and then where it should land, or move with the arrow keys and press Space. Z undoes."), v("span", { class: "ag-touch-only" }, "Tap a peg, then where it should land.")), this.progress.textContent = "", this.setStatus("", !1), this.resize(), this.update(), this.race.reset();
	}
	setMode(e) {
		if (e !== (this.drawing !== null)) {
			this.playMode.setAttribute("aria-pressed", String(!e)), this.drawMode.setAttribute("aria-pressed", String(e)), this.drawPanel.hidden = !e, this.playControls.hidden = e;
			for (let t of this.sidePanels) t.hidden = e;
			if (this.race.element.hidden = e, this.results.element.hidden = e, e) this.stopSolver(), this.race.reset(), this.playback.stop(), this.animation = null, this.beforeDrawing = {
				board: this.board,
				history: this.history,
				index: this.index
			}, this.drawing = rt({
				...this.board,
				start: this.state
			}), this.rows.input.value = String(this.drawing.rows), this.cols.input.value = String(this.drawing.cols), this.title.textContent = "Drawing a board", this.about.textContent = "", this.hint.textContent = "Click cells to draw. Press Play this board when it is ready.", this.renderDrawing();
			else {
				this.drawing = null;
				let e = this.beforeDrawing;
				if (this.beforeDrawing = null, e === null) return;
				this.load(e.board), this.history = e.history, this.index = e.index, this.update();
			}
		}
	}
	setTool(e) {
		this.drawTool = e, this.cellsTool.setAttribute("aria-pressed", String(e === "cells")), this.targetTool.setAttribute("aria-pressed", String(e === "target"));
	}
	resizeDrawing() {
		let e = this.drawing;
		if (e === null) return;
		let t = K(this.rows.input.value, Z, Q, e.rows), n = K(this.cols.input.value, Z, Q, e.cols);
		this.rows.input.value = String(t), this.cols.input.value = String(n);
		let r = [];
		for (let i = 0; i < t; i++) for (let t = 0; t < n; t++) r.push(i < e.rows && t < e.cols ? e.cells[i * e.cols + t] : 0);
		let i = null;
		if (e.target !== null) {
			let r = Math.floor(e.target / e.cols), a = e.target % e.cols;
			r < t && a < n && (i = r * n + a);
		}
		this.drawing = {
			rows: t,
			cols: n,
			cells: r,
			target: i
		}, this.cursor = -1, this.renderDrawing();
	}
	fillDrawing(e) {
		this.drawing !== null && (this.drawing.cells = this.drawing.cells.map((t) => t === 0 ? 0 : e), this.renderDrawing());
	}
	drawingCell(e) {
		let t = this.drawing;
		if (!(e < 0 || e >= t.cells.length)) {
			if (this.drawTool === "target") {
				if (t.cells[e] === 0) return;
				t.target = t.target === e ? null : e;
			} else {
				let n = {
					0: 2,
					2: 1,
					1: 0
				}[t.cells[e]];
				t.cells[e] = n, n === 0 && t.target === e && (t.target = null);
			}
			this.renderDrawing();
		}
	}
	renderDrawing() {
		let t = this.drawing, n = $(t), r = n ?? o(t.rows, t.cols, t.cells.map(() => !1), null, new Uint8Array(t.cells.length));
		this.board = r, this.game = new a(r), this.history = [r.start.slice()], this.index = 0;
		let i = t.cells.filter((e) => e === 2).length;
		this.pegs.textContent = `Pegs: ${i}`, this.jumps.textContent = `Holes: ${t.cells.filter((e) => e !== 0).length}`;
		let s = "";
		n === null ? s = "Draw at least one hole." : i === 0 ? s = "Put at least one peg on the board." : e(n).length === 0 && (s = "As drawn, position classes prove this board can never be finished."), this.setStatus(s, !1), this.resize(), this.drawCanvas(!0);
	}
	playDrawing() {
		let e = this.drawing;
		if (e === null) return;
		let t = $(e);
		t === null || n(t.start) === 0 ? this.setStatus("Draw at least one hole with a peg first.", !0) : (this.setMode(!1), this.fillPicker("Your board"), this.picker.value = "extra", this.extraBoard = t, this.load(t));
	}
	get state() {
		return this.history[this.index];
	}
	jumpByName(e) {
		return this.game.byName.get(e);
	}
	apply(e, t = Je) {
		this.playback.stop();
		let n = this.game.apply(this.state, e);
		this.history = [...this.history.slice(0, this.index + 1), n], this.animate(this.jumpByName(e), t), this.index += 1, this.selected = -1, this.update();
	}
	animate(e, t) {
		let n = this.root.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		this.animation = {
			jump: e,
			started: performance.now(),
			duration: n ? 0 : t
		}, cancelAnimationFrame(this.frame);
		let r = (e) => {
			let t = this.animation;
			if (t === null) return;
			let n = t.duration ? Math.min(1, (e - t.started) / t.duration) : 1;
			n < 1 ? (this.drawCanvas(!1, {
				jump: t.jump,
				progress: n
			}, this.history[this.index - 1]), this.frame = requestAnimationFrame(r)) : (this.animation = null, this.drawCanvas(!1));
		};
		this.frame = requestAnimationFrame(r);
	}
	undo() {
		this.index !== 0 && (this.playback.stop(), this.animation = null, --this.index, this.selected = -1, this.update());
	}
	redo() {
		this.index >= this.history.length - 1 || (this.playback.stop(), this.animation = null, this.index += 1, this.selected = -1, this.update());
	}
	restart() {
		this.playback.stop(), this.animation = null, cancelAnimationFrame(this.frame), this.history = [this.history[0]], this.index = 0, this.selected = -1, this.update();
	}
	press(e) {
		if (this.drawing !== null) {
			this.drawingCell(e);
			return;
		}
		if (this.animation) return;
		let t = i(this.board, this.state), n = t.find((t) => t.start === this.selected && t.land === e);
		n ? this.apply(n.name) : (this.selected = t.some((t) => t.start === e) && this.selected !== e ? e : -1, this.drawCanvas(!1));
	}
	cellSize() {
		let { cols: e, rows: t } = this.board, n = Math.max(120, (this.boardBox.clientWidth || 360) - 16);
		return Math.max(24, Math.min($e, Math.floor(n / e), Math.floor(n * 1.2 / t)));
	}
	resize() {
		let { cols: e, rows: t } = this.board, n = this.cellSize(), r = this.root.ownerDocument.defaultView?.devicePixelRatio ?? 1;
		this.canvas.width = Math.round(e * n * r), this.canvas.height = Math.round(t * n * r), this.canvas.style.width = `${e * n}px`, this.canvas.style.height = `${t * n}px`;
	}
	drawCanvas(e, t, n = this.state) {
		let r = this.canvas.getContext("2d");
		if (r === null) return;
		let a = this.canvas.width / Math.max(1, Number.parseFloat(this.canvas.style.width) || this.canvas.width), o = this.canvas.width / a / this.board.cols;
		r.setTransform(a, 0, 0, a, 0, 0);
		let s = this.colours();
		if (e) {
			r.clearRect(0, 0, this.board.cols * o, this.board.rows * o), I(r, this.board, n, o, s, this.cursor >= 0 ? { cursor: this.cursor } : {}), r.strokeStyle = s.plate, r.lineWidth = 1;
			for (let e = 0; e < this.board.rows * this.board.cols; e++) this.board.holes[e] || r.strokeRect(e % this.board.cols * o + 2, Math.floor(e / this.board.cols) * o + 2, o - 4, o - 4);
			return;
		}
		let c = this.selected >= 0 ? i(this.board, n).filter((e) => e.start === this.selected).map((e) => e.land) : [];
		I(r, this.board, n, o, s, {
			selected: this.selected,
			landings: c,
			cursor: this.cursor,
			...t ? { jump: t } : {}
		});
	}
	update() {
		let e = n(this.state);
		this.pegs.textContent = `Pegs left: ${e}`, this.jumps.textContent = `Jumps: ${this.index}`, this.undoButton.disabled = this.index === 0, this.redoButton.disabled = this.index >= this.history.length - 1;
		let t = this.game.isSolved(this.state);
		this.boardBox.classList.toggle("pg-solved", t), t && this.index > 0 ? this.setStatus(`Solved in ${this.index} jumps.`, !1) : i(this.board, this.state).length === 0 && this.index > 0 ? this.setStatus(`No jump left with ${e} pegs. Undo and try another way.`, !1) : this.status.classList.contains("ag-error") || this.setStatus("", !1), this.animation === null && this.drawCanvas(!1);
	}
	setStatus(e, t) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t);
	}
	pickSolver() {
		let e = M.find((e) => e.id === this.solverPicker.value) ?? M[0];
		this.solverAbout.textContent = e.about;
	}
	async solve() {
		this.stopSolver();
		let e = ++this.solveRun, t = M.find((e) => e.id === this.solverPicker.value) ?? M[0], n = K(this.budget.input.value, 1, Xe, Ye);
		this.budget.input.value = String(n), this.restart(), this.solution = [], this.playButton.disabled = !0, this.solveButton.disabled = !0;
		let r;
		try {
			if (t.model && !this.loader.isLoaded(t.model)) {
				let n = (await this.loader.entry(t.model)).bytes;
				if (e !== this.solveRun) return;
				this.progress.textContent = `Loading the model (${T(n)})...`;
			}
			r = await N(t, this.loader);
		} catch (t) {
			if (e !== this.solveRun) return;
			this.solveButton.disabled = !1, this.progress.textContent = t instanceof Error ? t.message : String(t);
			return;
		}
		if (e !== this.solveRun) return;
		let i = t.create(this.board, n, r), a = () => {
			let e = performance.now(), t = null;
			for (; t === null && performance.now() - e < Ze;) t = i.run(Qe);
			t === null ? (this.progress.textContent = `Examined ${i.positionsExamined.toLocaleString("en")} positions...`, this.solveFrame = requestAnimationFrame(a)) : this.finishSolve(t, n);
		};
		this.solveFrame = requestAnimationFrame(a);
	}
	finishSolve(e, t) {
		this.solveButton.disabled = !1, e.status === "solved" && (this.solution = e.moves, this.playButton.disabled = !1), this.progress.textContent = q(e, t, Re(this.board));
	}
	stopSolver() {
		this.solveRun += 1, cancelAnimationFrame(this.solveFrame), this.solveButton.disabled = !1, this.playButton.disabled = this.solution.length === 0;
	}
	playMoves(e) {
		this.restart();
		let t = [this.state];
		for (let n of e) t.push(this.game.apply(t[t.length - 1], n));
		this.history = t, this.update(), this.playback.start(`Solution: ${e.length} jumps`, t.length, {
			show: (t) => this.seek(t, e),
			step: Y,
			unit: "Jump"
		}), te(this.boardBox);
	}
	seek(e, t) {
		let n = e === this.index + 1;
		this.animation = null, this.index = e, this.selected = -1, n && this.animate(this.jumpByName(t[e - 1]), Y), this.update();
	}
	playSolution() {
		this.solution.length && this.playMoves(this.solution);
	}
};
function at(e, t) {
	qe(e.ownerDocument);
	let n = new it(e, t);
	return { destroy: () => n.destroy() };
}
// src/games/peg-solitaire.ts
var ot = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), st = le(J, (e, t) => at(e, t.modelBase ?? ot));
export { st as mount };
