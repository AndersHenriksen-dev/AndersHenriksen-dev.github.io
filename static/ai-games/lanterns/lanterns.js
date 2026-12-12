// src/shell/dom.ts
function e(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function t(t, n, r = {}) {
	let i = e("button", {
		type: "button",
		class: "ag-button",
		...r
	}, t);
	return i.addEventListener("click", n), i;
}
var n = 0;
function r(e) {
	return n += 1, `${e}-${n}`;
}
function i(t, n, i, a) {
	let o = r("ag-field"), s = e("input", {
		id: o,
		type: "number",
		inputmode: "numeric",
		min: String(i),
		max: String(a),
		step: "1",
		value: String(n)
	});
	return {
		wrap: e("div", { class: "ag-field" }, e("label", { for: o }, t), s),
		input: s
	};
}
function a(t, n) {
	let i = r("ag-check"), a = e("input", {
		id: i,
		type: "checkbox"
	});
	return a.checked = n, {
		wrap: e("div", { class: "ag-check" }, a, e("label", { for: i }, t)),
		input: a
	};
}
function o(t, ...n) {
	return e("section", { class: "ag-panel" }, e("h3", { class: "ag-panel-title" }, t), ...n);
}
function s(t, n) {
	return e("div", { class: "ag-stat" }, e("strong", {}, t), e("span", {}, n));
}
function c(t, ...n) {
	return e("figure", { class: "ag-figure" }, e("h4", { class: "ag-figure-title" }, t), ...n);
}
function l(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function u(e) {
	"@babel/helpers - typeof";
	return u = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, u(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function d(e, t) {
	if (u(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (u(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function f(e) {
	var t = d(e, "string");
	return u(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function p(e, t, n) {
	return (t = f(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var m = class {
	constructor(e, t = (...e) => fetch(...e)) {
		p(this, "base", void 0), p(this, "fetcher", void 0), p(this, "manifestPromise", null), p(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function h(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function g(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return g(t);
		return 0;
	}
	return e.x ?? 0;
}
function _(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(g(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function ee() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		_(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var v = "#3b74b8", y = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": v,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": v,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function b() {
	return Object.entries(y).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var x = `
.ai-game {
  ${b()}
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
function S(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function te(e) {
	S(e, "base", x);
}
// src/shell/mount.ts
var C = /* @__PURE__ */ new WeakMap();
function ne(e, t) {
	let n = (e, n = {}) => {
		let r = C.get(e);
		if (r) return r;
		ee(), te(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw re(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), C.delete(e);
		} };
		return C.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function re(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function ie(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function ae(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (C.has(n) && ie(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function oe(t, n) {
	t.classList.add("ai-game", `ai-game--${n}`);
	let r = {
		top: e("div", { class: "ag-top" }),
		stage: e("div", { class: "ag-stage" }),
		side: e("div", { class: "ag-side" }),
		wide: e("div", { class: "ag-wide" }),
		live: e("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return t.replaceChildren(r.top, e("div", { class: "ag-main" }, r.stage, r.side), r.wide, r.live), r;
}
function se(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
function w(e) {
	return 1n << BigInt(e);
}
function T(e, t) {
	return (e >> BigInt(t) & 1n) == 1n;
}
function E(e) {
	let t = 0;
	for (let n = e; n > 0n; n &= n - 1n) t += 1;
	return t;
}
function D(e, t, n) {
	if (!(e >= 1 && e <= 8 && t >= 1 && t <= 8)) throw Error(`A board is 1 to 8 cells on each side, not ${e} by ${t}.`);
	if (n >> BigInt(e * t)) throw Error("A lantern lies outside the board.");
	let r = [], i = [];
	for (let a = 0; a < e * t; a++) {
		if (!T(n, a)) {
			r.push(0n);
			continue;
		}
		i.push(a);
		let o = Math.floor(a / t), s = a % t, c = w(a);
		for (let [r, i] of [
			[o - 1, s],
			[o + 1, s],
			[o, s - 1],
			[o, s + 1]
		]) r >= 0 && r < e && i >= 0 && i < t && T(n, r * t + i) && (c |= w(r * t + i));
		r.push(c);
	}
	return {
		rows: e,
		cols: t,
		inside: n,
		masks: r,
		lanterns: i
	};
}
function ce(e, t) {
	return D(e, t, (1n << BigInt(e * t)) - 1n);
}
function O(e, t, n) {
	return t ^ e.masks[n];
}
function le(e) {
	let t = "", n = [];
	for (let r of e.split(/\r?\n/)) {
		let e = r.trimEnd();
		e.startsWith(";") ? t = e.slice(1).trim() : e && n.push(e);
	}
	if (n.length === 0) throw Error("A level needs at least one row.");
	let r = Math.max(...n.map((e) => e.length)), i = 0n, a = 0n;
	return n.forEach((e, t) => {
		[...e.padEnd(r, "#")].forEach((e, n) => {
			if (e !== "o" && e !== "." && e !== "#") throw Error(`Unknown character "${e}" in row ${t + 1}.`);
			e !== "#" && (i |= w(t * r + n)), e === "o" && (a |= w(t * r + n));
		});
	}), {
		board: D(n.length, r, i),
		lights: a,
		title: t
	};
}
function ue(e) {
	return e.split(/\r?\n\s*\r?\n/).filter((e) => e.trim()).map(le);
}
// src/learned/net.ts
var de = "lanterns-heuristic/1", fe = "lanterns-policy/1", pe = "lanterns-zero/1";
function me(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * r * 2 ** -24 : n === 31 ? r ? NaN : t * 1e400 : t * (1 + r / 1024) * 2 ** (n - 15);
}
function he(e, t) {
	let n = new DataView(e), r = n.getUint32(0, !0), i = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 4, r)));
	if (i.format !== t || i.dtype !== "float16") throw Error(`Not a ${t} file.`);
	let a = 4 + r, o = (e) => {
		let t = new Float32Array(e);
		for (let r = 0; r < e; r++) t[r] = me(n.getUint16(a + 2 * r, !0));
		return a += 2 * e, t;
	};
	return i.layers.map((e) => {
		let t = o(e.out * e.in * e.kernel * e.kernel), n = e.kernel * e.kernel, r = new Float32Array(t.length);
		for (let i = 0; i < e.out; i++) for (let a = 0; a < e.in; a++) for (let o = 0; o < n; o++) r[(i * n + o) * e.in + a] = t[(i * e.in + a) * n + o];
		return {
			...e,
			weight: r,
			bias: o(e.out)
		};
	});
}
function ge(e, t) {
	let n = new Int32Array(e * t * 9);
	for (let r = 0; r < e; r++) for (let i = 0; i < t; i++) for (let a = 0; a < 9; a++) {
		let o = r + Math.floor(a / 3) - 1, s = i + a % 3 - 1;
		n[(r * t + i) * 9 + a] = o >= 0 && o < e && s >= 0 && s < t ? o * t + s : -1;
	}
	return n;
}
var _e = class {
	constructor(e) {
		p(this, "layers", void 0), p(this, "cache", /* @__PURE__ */ new Map()), this.layers = e;
	}
	get outputs() {
		return this.layers[this.layers.length - 1].out;
	}
	maps(e) {
		let { rows: t, cols: n, channels: r, data: i } = e, a = t * n, o = `${t}x${n}`, s = this.cache.get(o);
		s || (s = ge(t, n), this.cache.set(o, s));
		let c = new Float32Array(a * r);
		for (let e = 0; e < r; e++) for (let t = 0; t < a; t++) c[t * r + e] = i[e * a + t];
		let l = (e) => i[e] !== 0;
		this.layers.forEach((e, t) => {
			let n = new Float32Array(a * e.out), r = e.kernel * e.kernel, i = t === this.layers.length - 1;
			for (let o = 0; o < a; o++) if (l(o)) for (let a = 0; a < e.out; a++) {
				let l = e.bias[a];
				for (let t = 0; t < r; t++) {
					let n = r === 1 ? o : s[o * 9 + t];
					if (n < 0) continue;
					let i = (a * r + t) * e.in, u = n * e.in;
					for (let t = 0; t < e.in; t++) l += e.weight[i + t] * c[u + t];
				}
				i ? n[o * e.out + a] = l : t === 0 ? n[o * e.out + a] = l > 0 ? l : 0 : n[o * e.out + a] = c[o * e.in + a] + (l > 0 ? l : 0);
			}
			c = n;
		});
		let u = this.outputs, d = new Float32Array(u * a);
		for (let e = 0; e < u; e++) for (let t = 0; t < a; t++) d[e * a + t] = c[t * u + e];
		return d;
	}
};
function ve(e, t) {
	return new _e(he(e, t));
}
// src/core/heap.ts
var ye = class {
	constructor(e) {
		p(this, "less", void 0), p(this, "items", []), this.less = e;
	}
	get size() {
		return this.items.length;
	}
	push(e) {
		let t = this.items;
		t.push(e);
		let n = t.length - 1;
		for (; n > 0;) {
			let e = n - 1 >> 1;
			if (!this.less(t[n], t[e])) break;
			[t[n], t[e]] = [t[e], t[n]], n = e;
		}
	}
	pop() {
		let e = this.items, t = e[0], n = e.pop();
		if (e.length === 0 || n === void 0) return t;
		e[0] = n;
		let r = 0;
		for (;;) {
			let t = 2 * r + 1, n = t + 1, i = r;
			if (t < e.length && this.less(e[t], e[i]) && (i = t), n < e.length && this.less(e[n], e[i]) && (i = n), i === r) break;
			[e[r], e[i]] = [e[i], e[r]], r = i;
		}
		return t;
	}
};
// src/core/astar.ts
function be(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var xe = class {
	constructor(e, t, n = 1) {
		p(this, "problem", void 0), p(this, "budget", void 0), p(this, "costWeight", void 0), p(this, "frontier", new ye((e, t) => {
			let n = this.costWeight * e.cost + e.h, r = this.costWeight * t.cost + t.h;
			return n === r ? e.h === t.h ? e.sequence < t.sequence : e.h < t.h : n < r;
		})), p(this, "bestCost", /* @__PURE__ */ new Map()), p(this, "closed", /* @__PURE__ */ new Set()), p(this, "sequence", 0), p(this, "examined", 0), p(this, "latest", null), p(this, "result", null), p(this, "onExamine", null), this.problem = e, this.budget = t, this.costWeight = n;
		let r = e.start(), i = e.heuristic(r);
		i === null ? this.result = {
			status: "unsolvable",
			actions: [],
			positionsExamined: 0,
			positionsGenerated: 1
		} : (this.frontier.push({
			state: r,
			cost: 0,
			h: i,
			sequence: 0,
			action: null,
			parent: null
		}), this.bestCost.set(e.key(r), 0));
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	get done() {
		return this.result;
	}
	run(e = 1e400) {
		let t = this.examined + e;
		for (; this.result === null && this.examined < t;) this.step();
		return this.result;
	}
	finish(e, t = []) {
		this.result = {
			status: e,
			actions: t,
			positionsExamined: this.examined,
			positionsGenerated: this.sequence + 1
		};
	}
	step() {
		let { problem: e } = this;
		for (;;) {
			if (this.frontier.size === 0) return this.finish("unsolvable");
			if (this.examined >= this.budget) return this.finish("budget");
			let t = this.frontier.pop(), n = e.key(t.state);
			if (!this.closed.has(n)) {
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", be(t));
				for (let [n, r] of e.successors(t.state)) {
					let i = e.key(r), a = t.cost + 1;
					if (this.closed.has(i) || (this.bestCost.get(i) ?? a + 1) <= a) continue;
					let o = e.heuristic(r);
					o !== null && (this.bestCost.set(i, a), this.sequence += 1, this.frontier.push({
						state: r,
						cost: a,
						h: o,
						sequence: this.sequence,
						action: n,
						parent: t
					}));
				}
				return;
			}
		}
	}
};
function k(e) {
	return Math.ceil(E(e) / 5);
}
var Se = class {
	constructor(e) {
		p(this, "game", void 0), this.game = e;
	}
	start() {
		return this.game.start();
	}
	key(e) {
		return this.game.key(e);
	}
	isGoal(e) {
		return this.game.isSolved(e);
	}
	*successors(e) {
		for (let t of this.game.moves()) yield [t, this.game.apply(e, t)];
	}
	heuristic(e) {
		return k(e);
	}
}, Ce = class {
	constructor(e, t, n = 1) {
		p(this, "search", void 0), this.search = new xe(e, t, n);
	}
	get positionsExamined() {
		return this.search.positionsExamined;
	}
	get lastExamined() {
		return this.search.lastExamined;
	}
	watch(e) {
		this.search.onExamine = e;
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.actions,
			positionsExamined: t.positionsExamined
		};
	}
};
function we(e, t) {
	return new Ce(new Se(e), t);
}
// src/lanterns/learned.ts
function A(e, t, n) {
	let r = e.maps(t.encode(n)), i = new Float64Array(r.length);
	for (let e = 0; e < r.length; e++) T(t.board.inside, e) && (i[e] = 1 / (1 + Math.exp(-r[e])));
	return i;
}
function Te(e) {
	let t = 0;
	for (let n of e) t += n;
	return t;
}
var Ee = class {
	constructor(e, t) {
		p(this, "game", void 0), p(this, "net", void 0), p(this, "estimates", /* @__PURE__ */ new Map()), this.game = e, this.net = t;
	}
	start() {
		return this.game.start();
	}
	key(e) {
		return this.game.key(e);
	}
	isGoal(e) {
		return e === 0n;
	}
	*successors(e) {
		let t = A(this.net, this.game, e), n = Te(t);
		this.estimates = /* @__PURE__ */ new Map();
		for (let r of this.game.moves()) {
			let i = this.game.apply(e, r);
			this.estimates.set(i, Math.max(k(i), n + 1 - 2 * t[r])), yield [r, i];
		}
	}
	heuristic(e) {
		return this.estimates.get(e) ?? Math.max(k(e), Te(A(this.net, this.game, e)));
	}
};
function De(e, t, n, r) {
	return new Ce(new Ee(e, t), n, r);
}
var Oe = class {
	constructor(e, t, n) {
		p(this, "game", void 0), p(this, "net", void 0), p(this, "budget", void 0), p(this, "state", void 0), p(this, "seen", /* @__PURE__ */ new Set()), p(this, "moves", []), p(this, "result", null), p(this, "onExamine", null), this.game = e, this.net = t, this.budget = n, this.state = e.start(), this.seen.add(this.state);
	}
	get positionsExamined() {
		return this.seen.size;
	}
	get lastExamined() {
		return this.state;
	}
	watch(e) {
		this.onExamine = e, this.moves.length === 0 && e(this.state);
	}
	run(e = 1e400) {
		for (let t = 0; this.result === null && t < e; t++) this.step();
		return this.result;
	}
	step() {
		if (this.state === 0n) return this.finish("solved");
		if (this.seen.size > this.budget) return this.finish("budget");
		let e = this.net.maps(this.game.encode(this.state)), t = -1;
		for (let n of this.game.moves()) this.seen.has(this.game.apply(this.state, n)) || (t < 0 || e[n] > e[t]) && (t = n);
		if (t < 0) return this.finish("stuck");
		this.state = this.game.apply(this.state, t), this.seen.add(this.state), this.moves.push(t), this.onExamine?.(this.state);
	}
	finish(e) {
		this.result = {
			status: e,
			moves: e === "solved" ? [...this.moves] : [],
			positionsExamined: this.seen.size
		};
	}
}, ke = class {
	constructor(e, t, n, r) {
		p(this, "game", void 0), p(this, "net", void 0), p(this, "budget", void 0), p(this, "settings", void 0), p(this, "nodes", /* @__PURE__ */ new Map()), p(this, "examined", 0), p(this, "latest", null), p(this, "solution", null), p(this, "result", null), p(this, "simulations", 0), p(this, "start", void 0), p(this, "moves", void 0), p(this, "onExamine", null), this.game = e, this.net = t, this.budget = n, this.settings = r, this.start = e.start(), this.moves = e.moves();
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	watch(e) {
		this.onExamine = e;
	}
	node(e) {
		let t = this.nodes.get(e);
		if (t) return t;
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let n = this.moves.length, r = e === 0n, i = {
			children: this.moves.map((t) => this.game.apply(e, t)),
			prior: new Float64Array(n),
			visits: new Float64Array(n),
			valueSum: new Float64Array(n),
			value: +!!r,
			terminal: r
		};
		if (!r) {
			let t = this.net.maps(this.game.encode(e)), r = t.length / 2, a = -1e400;
			for (let e of this.moves) a = Math.max(a, t[e]);
			let o = 0;
			this.moves.forEach((e, n) => {
				i.prior[n] = Math.exp(t[e] - a), o += i.prior[n];
			});
			for (let e = 0; e < n; e++) i.prior[e] /= o;
			let s = 0;
			for (let e = 0; e < r; e++) s += t[r + e];
			i.value = 1 / (1 + Math.exp(-s));
		}
		return this.nodes.set(e, i), i;
	}
	choose(e, t) {
		let n = 0;
		for (let t of e.visits) n += t;
		let r = Math.sqrt(n + 1), i = e.value * this.settings.gamma, a = -1, o = -1e400;
		for (let n = 0; n < e.children.length; n++) {
			if (t.has(e.children[n])) continue;
			let s = (e.visits[n] > 0 ? e.valueSum[n] / e.visits[n] : i) + this.settings.exploration * e.prior[n] * r / (1 + e.visits[n]);
			(a < 0 || s > o) && (a = n, o = s);
		}
		return a < 0 ? null : a;
	}
	simulate() {
		let e = this.node(this.start), t = /* @__PURE__ */ new Set([this.start]), n = [], r = [], i;
		for (;;) {
			if (e.terminal) {
				i = e.value;
				break;
			}
			let a = this.choose(e, t);
			if (a === null) {
				i = 0;
				break;
			}
			let o = e.children[a];
			n.push([e, a]), r.push(this.moves[a]), t.add(o);
			let s = this.nodes.has(o);
			if (e = this.node(o), !s) {
				i = e.value;
				break;
			}
		}
		e.terminal && this.solution === null && (this.solution = r);
		for (let e = n.length - 1; e >= 0; e--) {
			let [t, r] = n[e];
			i *= this.settings.gamma, t.visits[r] += 1, t.valueSum[r] += i;
		}
	}
	run(e = 1e400) {
		if (this.result) return this.result;
		this.node(this.start), this.start === 0n && (this.solution = []);
		let t = this.examined + e;
		for (; this.solution === null && this.examined < this.budget && this.examined < t;) {
			if (this.simulations >= 4 * this.budget) return this.finish("budget");
			this.simulations += 1, this.simulate();
		}
		return this.solution === null ? this.examined >= this.budget ? this.finish("budget") : null : this.finish("solved");
	}
	finish(e) {
		return this.result = {
			status: e,
			moves: e === "solved" ? [...this.solution ?? []] : [],
			positionsExamined: this.examined
		}, this.result;
	}
}, Ae = {
	heuristic: de,
	policy: fe,
	zero: pe
}, j = [
	{
		id: "classical",
		name: "Classical A*",
		about: "A* with the one bound the rules give, which is that a press flips at most 5 lanterns, so it finds a shortest solution if the budget lasts.",
		model: null,
		create: (e, t) => we(e, t)
	},
	{
		id: "learned",
		name: "Learned heuristic",
		about: "A* guided by a small net that guesses, for every lantern, the chance it is in a shortest solution.",
		model: "heuristic",
		create: (e, t, { net: n, settings: r }) => De(e, n, t, r.costWeight ?? .6)
	},
	{
		id: "policy",
		name: "Policy net",
		about: "There is no search here, since it presses the lantern that a net trained on exact answers likes best and never goes back.",
		model: "policy",
		create: (e, t, { net: n }) => new Oe(e, n, t)
	},
	{
		id: "zero",
		name: "Self-play search",
		about: "A tree search guided by a net that learned only from its own games, never from an answer.",
		model: "zero",
		create: (e, t, { net: n, settings: r }) => new ke(e, n, t, {
			exploration: r.exploration ?? 1.5,
			gamma: r.gamma ?? .98
		})
	}
];
async function M(e, t, n) {
	if (e.model === null) return {
		net: null,
		settings: {}
	};
	let r = Ae[e.model], [i, a] = await Promise.all([t.load(e.model, (e) => ve(e, r), n), t.entry(e.model)]);
	return {
		net: i,
		settings: a.settings ?? {}
	};
}
function je(e, t) {
	let n = BigInt(e.rows * e.cols), r = 1n << n, i = e.lanterns.map((n) => e.masks[n] | (T(t, n) ? r : 0n)), a = [], o = 0;
	for (let t of e.lanterns) {
		let e = w(t), n = -1;
		for (let t = o; t < i.length; t++) if (i[t] & e) {
			n = t;
			break;
		}
		if (!(n < 0)) {
			[i[o], i[n]] = [i[n], i[o]];
			for (let t = 0; t < i.length; t++) t !== o && i[t] & e && (i[t] ^= i[o]);
			a.push(t), o += 1;
		}
	}
	let s = e.lanterns.filter((e) => !a.includes(e));
	if (s.length > 20) throw Error(`The board has ${s.length} free presses; at most 20 can be tried.`);
	for (let e = o; e < i.length; e++) if (i[e] === r) return {
		nullity: s.length,
		sets: []
	};
	let c = [];
	for (let e = 0; e < 2 ** s.length; e++) {
		let t = 0n;
		s.forEach((n, r) => {
			e >> r & 1 && (t |= w(n));
		});
		let r = t;
		a.forEach((e, a) => {
			let o = i[a];
			Number(o >> n & 1n) ^ E(o & t & ~w(e)) & 1 && (r |= w(e));
		}), c.push(r);
	}
	let l = Math.min(...c.map(E)), u = c.filter((e) => E(e) === l).sort((e, t) => e < t ? -1 : +(e > t));
	return {
		nullity: s.length,
		sets: u
	};
}
function N(e, t) {
	let { nullity: n, sets: r } = je(e, t);
	if (r.length === 0) return {
		presses: null,
		nullity: n,
		shortestCount: 0
	};
	let i = [];
	for (let t = 0; t < e.rows * e.cols; t++) T(r[0], t) && i.push(t);
	return {
		presses: i,
		nullity: n,
		shortestCount: r.length
	};
}
function Me(e, t) {
	let n = e.rows * e.cols, r = new Float32Array(2 * n);
	for (let i = 0; i < n; i++) T(e.inside, i) && (r[i] = 1), T(t, i) && (r[n + i] = 1);
	return {
		channels: 2,
		rows: e.rows,
		cols: e.cols,
		data: r
	};
}
var P = class {
	constructor(e) {
		p(this, "level", void 0), p(this, "board", void 0), this.level = e, this.board = e.board;
	}
	start() {
		return this.level.lights;
	}
	moves() {
		return this.board.lanterns;
	}
	apply(e, t) {
		return O(this.board, e, t);
	}
	isSolved(e) {
		return e === 0n;
	}
	key(e) {
		return e.toString(36);
	}
	encode(e) {
		return Me(this.board, e);
	}
}, Ne = class {
	constructor(e) {
		p(this, "state", void 0), this.state = e >>> 0;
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
// src/lanterns/generator.ts
function Pe(e, t, n) {
	let r = [...e];
	for (let e = 0; e < t; e++) {
		let t = e + n.below(r.length - e);
		[r[e], r[t]] = [r[t], r[e]];
	}
	return r.slice(0, t);
}
function Fe(e) {
	let t = e.rows * e.cols;
	if (!(e.gaps >= 0 && e.gaps < t)) throw Error(`A ${e.rows} by ${e.cols} board can have 0 to ${t - 1} gaps.`);
	if (!(e.presses >= 1 && e.presses <= t - e.gaps)) throw Error(`Presses must be 1 to ${t - e.gaps}.`);
	let n = new Ne(e.seed), r = (1n << BigInt(t)) - 1n;
	for (let i of Pe(Array.from({ length: t }, (e, t) => t), e.gaps, n)) r &= ~w(i);
	let i = D(e.rows, e.cols, r), a = 0n;
	for (; a === 0n;) {
		a = 0n;
		for (let t of Pe(i.lanterns, e.presses, n)) a = O(i, a, t);
	}
	return {
		board: i,
		lights: a,
		title: `Seed ${e.seed}`
	};
}
function Ie(e, t) {
	let n = new Ne(t), r = 0n;
	for (; r === 0n;) for (let t of e.lanterns) n.next() < .5 && (r = O(e, r, t));
	return {
		board: e,
		lights: r,
		title: `Random start ${t}`
	};
}
// src/lanterns/numbers.ts
function F(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
function I(e) {
	return e.toLocaleString("en");
}
function L(e, t, n) {
	return `${I(e)} ${e === 1 ? t : n}`;
}
// src/shell/heat.ts
var Le = class {
	constructor(e, t) {
		p(this, "values", void 0), p(this, "growth", void 0), p(this, "weight", 1), this.values = new Float64Array(e), this.growth = 2 ** (1 / t);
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
}, Re = "http://www.w3.org/2000/svg", R = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, ze = 6.2;
function z(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function B(e) {
	return Math.ceil(e.length * ze);
}
function V(e, t) {
	let n = document.createElementNS(Re, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function H(e, t, n, r = "start") {
	let i = V("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function U(e, t) {
	let n = V("title", {});
	return n.textContent = t, e.append(n), e;
}
function Be(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + B(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function Ve(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = Be(e.map((e) => e.name), R.left, o - R.right), l = V("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - R.left - R.right, h = s - R.top - R.bottom, g = (e) => R.left + e / f * m, _ = (e) => R.top + h - e / p * h;
	return l.append(V("line", {
		x1: R.left,
		y1: R.top + h,
		x2: o - R.right,
		y2: R.top + h,
		stroke: "var(--ag-line)"
	}), V("line", {
		x1: R.left,
		y1: R.top,
		x2: R.left,
		y2: R.top + h,
		stroke: "var(--ag-line)"
	}), H(R.left - 4, R.top + 8, String(Math.round(p)), "end"), H(R.left - 4, R.top + h, "0", "end"), H(o - R.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(H(R.left + 4, R.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? z(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(V("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = V("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(U(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(V("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), H(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function He(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => B(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => B(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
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
function Ue(e, t, n = {}) {
	let r = n.width ?? 320, i = V("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = He(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? z(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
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
		i.append(H(a.labelEnd, n + 14, e.label, "end"), U(V("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), H(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function W(e, t) {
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
function We(e, t, n, r, i) {
	return n ? r + Math.log10(Math.min(Math.max(1, e), t)) / Math.log10(Math.max(10, t)) * i : r + Math.min(e, t) / Math.max(1, t) * i;
}
function Ge(e) {
	let t = [];
	for (let n = 1; n <= e; n *= 10) t.push(n);
	return t;
}
function Ke(e, t, n, r) {
	let i = Math.max(e[e.length - 1][0], t ?? 0), a = `M${n(e[0][0]).toFixed(1)},${r(e[0][1]).toFixed(1)}`;
	for (let [t, i] of e.slice(1)) a += `H${n(t).toFixed(1)}V${r(i).toFixed(1)}`;
	return `${a}H${n(i).toFixed(1)}`;
}
function G(e) {
	return e >= 1e3 && e % 1e3 == 0 ? `${e / 1e3}k` : String(Math.round(e * 10) / 10);
}
function qe(e, t) {
	let { xMax: n, logX: r = !1, xLabel: i = "", yLabel: a = "", yUnit: o = "", reference: s } = t, c = t.width ?? 320, l = t.height ?? 160, u = Be(e.map((e) => e.name), R.left, c - R.right), d = V("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${c} ${l + 18 * Math.max(1, ...u.map((e) => e.row + 1))}`,
		role: "img"
	}), f = e.flatMap((e) => e.points.map(([, e]) => e));
	s && f.push(s.y);
	let p = t.yMin ?? (f.length ? Math.min(...f) : 0), m = Math.max(p + 1, ...f), h = (m - p) * .08, g = t.yMin ?? p - h, _ = m + h, ee = c - R.left - R.right, v = l - R.top - R.bottom, y = (e) => We(e, n, r, R.left, ee), b = (e) => R.top + v - (e - g) / (_ - g) * v;
	d.append(V("line", {
		x1: R.left,
		y1: R.top + v,
		x2: c - R.right,
		y2: R.top + v,
		stroke: "var(--ag-line)"
	}), V("line", {
		x1: R.left,
		y1: R.top,
		x2: R.left,
		y2: R.top + v,
		stroke: "var(--ag-line)"
	}), H(R.left - 4, b(m) + 4, `${G(m)}${o}`, "end"), H(R.left - 4, Math.min(R.top + v, b(p) + 4), `${G(p)}${o}`, "end"));
	let x = `${G(n)}${i ? ` ${i}` : ""}`, S = c - R.right - B(x) - 6, te = r ? Ge(n).filter((e) => e < n) : [0];
	for (let e of te) {
		let t = y(e);
		d.append(V("line", {
			x1: t,
			y1: R.top + v,
			x2: t,
			y2: R.top + v + 3,
			stroke: "var(--ag-line)"
		}));
		let n = G(e), i = t + B(n) / 2 < S;
		(e > 1 || !r) && i && d.append(H(t, l - 6, n, "middle"));
	}
	if (d.append(H(c - R.right, l - 6, x, "end")), a && d.append(H(R.left + 4, R.top + 8, a)), s) {
		let e = b(s.y).toFixed(1);
		d.append(V("line", {
			x1: R.left,
			y1: e,
			x2: c - R.right,
			y2: e,
			stroke: "var(--ag-muted)",
			"stroke-dasharray": "2 3"
		}));
		let t = H(R.left + 4, Number(e) - 3, s.label);
		d.append(t);
	}
	return e.forEach((e, t) => {
		let n = e.colour ?? z(t), r = [...e.points].sort((e, t) => e[0] - t[0]);
		if (r.length) {
			let t = {
				d: Ke(r, e.until, y, b),
				fill: "none",
				stroke: n,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			};
			e.dashed && (t["stroke-dasharray"] = "5 3"), d.append(V("path", t));
			let [a, s] = r[0];
			d.append(V("circle", {
				cx: y(a).toFixed(1),
				cy: b(s).toFixed(1),
				r: 3,
				fill: n
			}));
			for (let [t, n] of r) {
				let r = V("circle", {
					cx: y(t).toFixed(1),
					cy: b(n).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				d.append(U(r, `${e.name}, ${G(t)}${i ? ` ${i}` : ""}: ${G(n)}${o}`));
			}
		}
		let { x: a, row: s } = u[t], c = l + 6 + s * 18, f = e.dashed ? V("rect", {
			x: a + .75,
			y: c + .75,
			width: 8.5,
			height: 8.5,
			fill: "none",
			stroke: n,
			"stroke-width": 1.5,
			rx: 2
		}) : V("rect", {
			x: a,
			y: c,
			width: 10,
			height: 10,
			fill: n,
			rx: 2
		});
		d.append(f, H(a + 14, c + 9, e.name));
	}), d.setAttribute("aria-label", e.map((e) => e.name).join(", ")), d;
}
// src/shell/quality.ts
function K(e, t, n, r, i = 1) {
	return Object.entries(e.solvers).map(([a, o]) => {
		let { colour: s, outline: c } = n(a), l = r(o).flatMap((t, n) => t === null ? [] : [[e.budgets[n], Math.round(t * i * 10) / 10]]);
		return {
			name: t[a] ?? a,
			points: l,
			colour: s,
			dashed: c ?? !1
		};
	});
}
function Je(t, n, r, i, a = "moves") {
	let o = t.budgets[t.budgets.length - 1] ?? 1, s = (t, n, r, a) => {
		let s = e("div", { class: "ag-chart-box" }), c = {
			xMax: o,
			logX: !0,
			xLabel: "positions",
			yLabel: n,
			yUnit: r,
			...a === void 0 ? {} : { yMin: a }
		};
		return requestAnimationFrame(() => i(W(s, (e) => qe(t, {
			...c,
			width: e,
			height: 200
		})))), s;
	}, l = t.reference === "shortest" ? "the shortest" : "the best known";
	return [
		c("Share of levels solved, against the budget", s(K(t, n, r, (e) => e.solved, 100), "% solved", "%", 0)),
		c(`Share solved in ${l} length`, s(K(t, n, r, (e) => e.optimal, 100), "% shortest", "%", 0)),
		c(`Extra ${a} over ${l}, on the levels solved`, s(K(t, n, r, (e) => e.extra), "% longer", "%", 0))
	];
}
function Ye(e) {
	return `A search that keeps looking after its first solution climbs towards its solved share in the middle chart; one that stops at its first answer stays flat. The right chart is like a loss curve: the mean of how much longer each solution is, lower is better, 0 is the shortest. A step down there is a shorter solution found by searching on; a step up is a harder level solved for the first time.${e.unproven ? ` On ${e.unproven} levels no solver proved the shortest length, so the best known stands in.` : ""}`;
}
var Xe = class {
	constructor(t, n, r = 150) {
		p(this, "unit", void 0), p(this, "everyMs", void 0), p(this, "element", void 0), p(this, "box", e("div", { class: "ag-chart-box" })), p(this, "drawnAt", -1e400), this.unit = n, this.everyMs = r, this.element = c(t, this.box);
	}
	clear() {
		this.drawnAt = -1e400, this.box.replaceChildren();
	}
	draw(e, t, n, r = !1) {
		let i = performance.now();
		if (!r && i - this.drawnAt < this.everyMs) return;
		this.drawnAt = i;
		let a = e.map((e) => ({
			name: e.name,
			colour: e.colour,
			dashed: e.dashed ?? !1,
			points: e.improvements.map((e) => [e.examined, e.length]),
			until: e.examined
		})), o = n ? {
			y: n.length,
			label: Ze(n)
		} : void 0, s = Math.round(this.box.clientWidth) || 320;
		this.box.replaceChildren(qe(a, {
			width: s,
			height: 180,
			xMax: t,
			logX: !0,
			xLabel: "positions",
			yLabel: this.unit,
			reference: o
		}));
	}
};
function Ze(e) {
	if (e.proven) return `shortest, ${e.length}`;
	let t = e.lowerBound;
	return t !== void 0 && t < e.length ? `best known ${e.length}, at least ${t}` : `best known, ${e.length}`;
}
// src/shell/replay.ts
var Qe = 8e3, $e = 90, et = 30, tt = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function nt(e) {
	return Math.min($e, Math.max(et, Qe / Math.max(1, e)));
}
function rt(e, t) {
	let n = t.step ?? nt(e - 1), r = t.schedule ?? tt, i = t.now ?? (() => performance.now()), a = null, o = null, s = -1, c = () => {
		a = null;
		let l = i();
		o ??= l;
		let u = Math.min(e - 1, Math.floor((l - o) / n));
		u !== s && (t.show(u), s = u), u >= e - 1 ? t.onEnd?.() : a = r(c);
	};
	return a = r(c), () => {
		a?.(), a = null;
	};
}
// src/lanterns/results.ts
var q = [
	"classical",
	"learned",
	"policy",
	"zero"
];
function it(e) {
	return e === "weighted" ? {
		colour: Y("classical"),
		outline: !0
	} : { colour: Y(e) };
}
function J(e) {
	return `${Math.round(e * 100)}%`;
}
function Y(e) {
	let t = q.indexOf(e);
	return z(t < 0 ? 0 : t);
}
function at(e, t) {
	return Object.entries(t).filter(([t]) => e.cells[t]).map(([t, n]) => ({
		label: n,
		value: Math.round(e.cells[t].solved * 100),
		note: J(e.cells[t].solved),
		colour: Y(t === "weighted" ? "classical" : t),
		outline: t === "weighted"
	}));
}
function ot(t, n) {
	let r = e("tr", {}, ...[
		"Solver",
		"Solved",
		"Median positions",
		"Presses over the shortest",
		"Shortest found"
	].map((t) => e("th", { scope: "col" }, t))), i = Object.entries(n).filter(([e]) => t.cells[e]).map(([n, r]) => {
		let i = t.cells[n], a = i.solved > 0;
		return e("tr", {}, e("th", { scope: "row" }, r), e("td", {}, J(i.solved)), e("td", {}, a ? I(i.median_examined) : ""), e("td", {}, a ? `+${i.extra_presses.toFixed(2)}` : ""), e("td", {}, J(i.optimal)));
	});
	return e("table", { class: "lo-table ag-numbers" }, e("caption", { class: "ag-muted" }, `${t.name}: ${t.count} held-out boards, shortest solution ${t.mean_shortest.toFixed(1)} presses on average.`), e("thead", {}, r), e("tbody", {}, ...i));
}
function st(e) {
	return [...new Set(e.selfPlay.flatMap((e) => Object.keys(e.solved)))].slice(-4).map((t) => ({
		name: t,
		points: e.selfPlay.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
	}));
}
var ct = class {
	constructor(n, r = (...e) => fetch(...e)) {
		p(this, "base", void 0), p(this, "fetcher", void 0), p(this, "element", void 0), p(this, "body", e("div", { class: "lo-results" })), p(this, "loadButton", void 0), p(this, "stops", []), p(this, "qualityBox", e("div", { class: "ag-grid" })), this.base = n, this.fetcher = r, this.loadButton = t("Show the benchmark", () => void this.load()), this.element = o("Benchmark", e("p", { class: "ag-muted" }, "Every solver ran on the same held-out boards, which none of them trained on, with the same budget of positions examined, and since each board's shortest solution is proven by the exact solver, the extra presses are exact."), this.loadButton, this.body);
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
		} catch (t) {
			this.loadButton.disabled = !1, this.body.replaceChildren(e("p", { class: "ag-error" }, t instanceof Error ? t.message : String(t)));
		}
	}
	render(t) {
		let { budget: n, solvers: r, tiers: i } = t.benchmark, a = i[i.length - 1], o = a ? e("div", { class: "ag-stats" }, ...q.filter((e) => a.cells[e]).map((e) => s(J(a.cells[e].solved), `${r[e]} on ${a.name}`))) : e("div"), l = e("div", { class: "ag-grid" }, ...i.map((t) => {
			let n = e("div");
			return requestAnimationFrame(() => this.stops.push(W(n, (e) => Ue(at(t, r), 100, { width: e })))), c(`${t.name}: boards solved`, n);
		})), u = e("select", {
			class: "ag-select",
			"aria-label": "Boards"
		});
		for (let n of Object.keys(t.curves ?? {})) u.append(e("option", { value: n }, n === "all" ? "All tiers" : n));
		let d = () => {
			let e = t.curves?.[u.value];
			if (!e) return this.qualityBox.replaceChildren();
			this.qualityBox.replaceChildren(...Je(e, r, it, (e) => this.stops.push(e), "presses"));
		};
		u.addEventListener("change", d);
		let f = e("div");
		requestAnimationFrame(() => this.stops.push(W(f, (e) => Ve(st(t), {
			width: e,
			height: 200,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		}))));
		let p = t.curves ? [
			e("h4", { class: "ag-figure-title" }, "How close each solver gets to the shortest, against the budget"),
			e("p", { class: "ag-muted" }, Ye(t.curves.all ?? Object.values(t.curves)[0])),
			u,
			this.qualityBox
		] : [];
		this.body.replaceChildren(e("p", { class: "ag-muted" }, `Budget: ${I(n)} positions examined per solver per board.`), o, l, ...p, ...i.map((e) => ot(e, r)), c(`Self-play: share of its own games solved, per round (the page uses round ${t.zeroRound})`, f)), d();
	}
}, X = {
	board: "#0d141d",
	lit: "#f2b544",
	litCore: "#fff1c9",
	dark: "#1c2a3a",
	darkRim: "#2a3b4f",
	mark: "#3fb59f",
	tint: "#c2477d",
	cursor: "#8fb5e4"
};
function lt(e, t, n, r, i, a = {}) {
	let o = t.cols * r, s = t.rows * r;
	e.clearRect(0, 0, o, s), e.fillStyle = i.board, e.fillRect(0, 0, o, s);
	let c = r * .36;
	for (let o = 0; o < t.rows * t.cols; o++) {
		if (!T(t.inside, o)) continue;
		let s = o % t.cols * r + r / 2, l = Math.floor(o / t.cols) * r + r / 2, u = a.tint?.[o] ?? 0;
		u > 0 && (e.globalAlpha = .12 + .55 * u, e.fillStyle = i.tint, e.fillRect(s - r / 2 + 1, l - r / 2 + 1, r - 2, r - 2), e.globalAlpha = 1);
		let d = T(n, o), f = a.pressed === o && a.pulse ? 1 + .12 * a.pulse : 1;
		if (e.beginPath(), e.arc(s, l, c * f, 0, Math.PI * 2), d) {
			let t = e.createRadialGradient(s, l - c * .2, c * .1, s, l, c * f);
			t.addColorStop(0, i.litCore), t.addColorStop(1, i.lit), e.fillStyle = t, e.shadowColor = i.lit, e.shadowBlur = r * .25;
		} else e.fillStyle = i.dark, e.shadowBlur = 0;
		e.fill(), e.shadowBlur = 0, d || (e.lineWidth = Math.max(1, r * .04), e.strokeStyle = i.darkRim, e.stroke()), a.marks?.has(o) && (e.beginPath(), e.arc(s, l, c + Math.max(2, r * .07), 0, Math.PI * 2), e.lineWidth = Math.max(2, r * .07), e.strokeStyle = i.mark, e.stroke()), a.cursor === o && (e.lineWidth = 2, e.strokeStyle = i.cursor, e.strokeRect(s - r / 2 + 2, l - r / 2 + 2, r - 4, r - 4));
	}
}
function ut(e, t, n) {
	let r = e.ownerDocument.defaultView?.devicePixelRatio ?? 1, i = Math.round(t.cols * n * r), a = Math.round(t.rows * n * r);
	e.width !== i && (e.width = i), e.height !== a && (e.height = a), e.style.width = `${t.cols * n}px`, e.style.height = `${t.rows * n}px`;
	let o = e.getContext("2d");
	return o?.setTransform(r, 0, 0, r, 0, 0), o;
}
function dt(e, t, n, r) {
	let i = e.getBoundingClientRect(), a = Math.floor((n - i.left) / i.width * t.cols), o = Math.floor((r - i.top) / i.height * t.rows);
	return o < 0 || o >= t.rows || a < 0 || a >= t.cols ? -1 : o * t.cols + a;
}
// src/lanterns/race.ts
var ft = 5e3, pt = 1e5, mt = 4, ht = 14, gt = 22;
function _t(e, t) {
	let n = [e.lights];
	for (let r of t) n.push(O(e.board, n[n.length - 1], r));
	return n;
}
function vt(e, t) {
	for (let n of e) n.done === null && n.run && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function Z(e, t, n) {
	let r = I(e.positionsExamined);
	switch (e.status) {
		case "solved": {
			let t = e.moves.length, r = n === null ? "" : t === n ? ", the shortest" : `, ${t - n} over the shortest`;
			return `Solved in ${L(t, "press", "presses")}${r}, after ${L(e.positionsExamined, "position", "positions")}.`;
		}
		case "unsolvable": return `No solution exists (${r} positions).`;
		case "budget": return `Out of budget after ${r} positions (budget ${I(t)}).`;
		case "stuck": return `Stuck after ${r} positions, since every press left leads back.`;
	}
}
function yt(e, t) {
	return e.board.lanterns.filter((e) => T(t, e));
}
var bt = class {
	constructor(n, r) {
		p(this, "host", void 0), p(this, "loader", void 0), p(this, "element", void 0), p(this, "lanes", void 0), p(this, "budget", void 0), p(this, "startButton", void 0), p(this, "stopButton", void 0), p(this, "message", e("p", { class: "ag-muted lo-race-message" })), p(this, "table", e("div", { class: "lo-race-table" })), p(this, "live", new Xe("Solution found, against positions examined", "presses")), p(this, "cancel", null), p(this, "generation", 0), p(this, "finished", null), this.host = n, this.loader = r;
		let a = i("Budget for each (positions examined)", ft, 1, pt);
		this.budget = a.input, this.startButton = t("Race all four", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = t("Stop", () => this.reset()), this.stopButton.disabled = !0, this.lanes = j.map((t) => ({
			entry: t,
			canvas: e("canvas", { "aria-hidden": "true" }),
			meter: e("span"),
			result: e("p", { class: "lo-lane-result" }),
			run: null,
			done: null,
			heat: new Le(0, 200),
			replay: e("button", {
				type: "button",
				class: "ag-button lo-lane-replay",
				hidden: ""
			}, "Replay solution"),
			stopReplay: null
		}));
		for (let e of this.lanes) e.replay.addEventListener("click", () => this.toggleReplay(e));
		this.element = o("Race", e("p", { class: "ag-muted" }, "These are the four solvers on this board with the same budget of positions examined, and each lane shows the position its solver looked at last, while the pink tint marks the lanterns still lit in the positions it has been looking at, with its latest ones counting most. The exact solver's answer is the finish line, and the table says how far over the shortest each solution went."), e("div", { class: "lo-race-controls" }, a.wrap, e("div", { class: "ag-row" }, this.startButton, this.stopButton)), e("div", { class: "lo-race" }, ...this.lanes.map((t) => e("div", { class: "lo-lane" }, e("span", { class: "lo-lane-name" }, t.entry.name), t.canvas, e("div", { class: "ag-meter" }, t.meter), t.result, t.replay))), this.live.element, this.message, this.table);
	}
	drawLive(e, t = !1) {
		let n = this.host.shortest();
		this.live.draw(this.lanes.map((e) => ({
			name: e.entry.name,
			...it(e.entry.id),
			improvements: e.done?.status === "solved" ? [{
				examined: e.done.positionsExamined,
				length: e.done.moves.length
			}] : [],
			examined: e.run?.positionsExamined ?? 0
		})), e, n === null ? null : {
			length: n,
			proven: !0
		}, t);
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.table.replaceChildren(), this.finished = null, this.live.clear();
		let e = this.host.level();
		for (let t of this.lanes) t.stopReplay?.(), t.stopReplay = null, t.replay.textContent = "Replay solution", t.replay.hidden = !0, t.heat = new Le(e.board.rows * e.board.cols, 200), t.run = null, t.done = null, t.result.textContent = "", t.result.classList.remove("lo-won"), t.meter.style.width = "0", this.drawLane(t, e.lights);
	}
	destroy() {
		this.generation += 1, this.cancel?.();
		for (let e of this.lanes) e.stopReplay?.();
	}
	drawLane(e, t, n = null) {
		let r = this.host.level(), i = ut(e.canvas, r.board, gt);
		i !== null && lt(i, r.board, t, gt, this.host.colours(), { tint: n?.shades() ?? null });
	}
	async start() {
		this.reset();
		let e = this.generation, t = F(this.budget.value, 1, pt, ft);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.level();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				if (i && !this.loader.isLoaded(i)) {
					let e = h((await this.loader.entry(i)).bytes);
					this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${e}).`;
				}
				let a = await M(r.entry, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(new P(n), t, a);
				let o = r.heat;
				r.run.watch((e) => o.add(yt(n, e)));
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.";
		let r = () => {
			this.cancel = null;
			let e = performance.now(), n = vt(this.lanes, mt);
			for (; !n && performance.now() - e < ht;) n = vt(this.lanes, mt);
			for (let e of this.lanes) this.update(e, t);
			if (this.drawLive(t, n), n) this.finish(t);
			else {
				let e = requestAnimationFrame(r);
				this.cancel = () => cancelAnimationFrame(e);
			}
		}, i = requestAnimationFrame(r);
		this.cancel = () => cancelAnimationFrame(i);
	}
	update(e, t) {
		let n = e.run;
		e.meter.style.width = `${Math.min(100, n.positionsExamined / t * 100)}%`, n.lastExamined !== null && this.drawLane(e, n.lastExamined, e.heat), e.done === null && (e.result.textContent = `${I(n.positionsExamined)} positions examined`);
	}
	finish(e) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let t = this.host.shortest();
		for (let n of this.lanes) n.result.textContent = Z(n.done, e, t), n.replay.hidden = n.done.status !== "solved";
		this.finished = {
			budget: e,
			shortest: t
		};
		let n = this.lanes.filter((e) => e.done.status === "solved"), r = Math.min(...n.map((e) => e.done.positionsExamined));
		for (let e of n) e.done.positionsExamined === r && e.result.classList.add("lo-won");
		let i = n.filter((e) => e.done.positionsExamined === r).map((e) => e.entry.name), a = n.length ? i.length === this.lanes.length ? `All four tied on ${L(r, "position", "positions")}.` : `Fewest positions: ${xt(i)}.` : "No solver found a solution within the budget.";
		this.message.textContent = a, this.host.announce(a), this.table.replaceChildren(this.resultTable(e, t));
	}
	toggleReplay(e) {
		if (e.stopReplay) return this.endReplay(e, !1);
		let t = e.done;
		if (t?.status !== "solved") return;
		let n = _t(this.host.level(), t.moves);
		e.replay.textContent = "Stop replay", e.stopReplay = rt(n.length, {
			show: (t) => {
				this.drawLane(e, n[t]), e.result.textContent = `Press ${t} of ${n.length - 1}.`;
			},
			onEnd: () => this.endReplay(e, !0)
		});
	}
	endReplay(e, t) {
		e.stopReplay?.(), e.stopReplay = null, e.replay.textContent = "Replay solution", e.done && e.run && this.finished && (e.result.textContent = Z(e.done, this.finished.budget, this.finished.shortest), t || e.run.lastExamined === null || this.drawLane(e, e.run.lastExamined, e.heat));
	}
	resultTable(n, r) {
		let i = e("tr", {}, ...[
			"Solver",
			"Presses",
			"Over the shortest",
			"Positions examined",
			""
		].map((t) => e("th", { scope: "col" }, t))), a = this.lanes.map((n) => {
			let i = n.done, a = i.status === "solved", o = {
				solved: "",
				budget: "Out of budget",
				stuck: "Stuck",
				unsolvable: "No solution"
			}[i.status], s = a && r !== null ? String(i.moves.length - r) : "", c = a ? t("Play", () => this.host.play(i.moves), { "aria-label": `Play ${n.entry.name}'s solution` }) : "";
			return e("tr", {}, e("th", { scope: "row" }, n.entry.name), e("td", {}, a ? String(i.moves.length) : o), e("td", {}, s), e("td", {}, I(i.positionsExamined)), e("td", {}, c));
		});
		return e("table", { class: "lo-table ag-numbers" }, e("caption", { class: "ag-muted" }, r === null ? `Budget ${I(n)} positions each. This board has no solution, and the exact solver proves it.` : `Budget ${I(n)} positions each. The proven shortest solution is ${L(r, "press", "presses")}.`), e("thead", {}, i), e("tbody", {}, ...a));
	}
};
function xt(e) {
	return e.length < 2 ? e[0] ?? "" : `${e.slice(0, -1).join(", ")} and ${e.at(-1)}`;
}
// src/lanterns/styles.ts
var St = "\n.ai-game--lanterns {\n  --lo-board: var(--ag-bg);\n  --lo-lit: #f2b544;\n  --lo-lit-core: #fff1c9;\n  --lo-dark: #1c2a3a;\n  --lo-dark-rim: var(--ag-line);\n  --lo-mark: var(--ag-good);\n  --lo-tint: #c2477d;\n  --lo-cursor: var(--ag-accent-ink);\n}\n.ai-game--lanterns .lo-title { font-weight: 600; }\n.ai-game--lanterns .lo-board {\n  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;\n  border-radius: var(--ag-radius); background: var(--lo-board); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--lanterns .lo-board.lo-solved { outline-color: var(--ag-good); }\n.ai-game--lanterns .lo-board.lo-editing { outline-color: var(--ag-warn); }\n.ai-game--lanterns canvas { display: block; max-width: 100%; touch-action: manipulation; cursor: pointer; }\n.ai-game--lanterns .lo-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--lanterns .lo-board.lo-solved .lo-badge { display: block; }\n.ai-game--lanterns .lo-stats {\n  display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums;\n}\n.ai-game--lanterns .lo-hint { font-size: 13px; color: var(--ag-muted); }\n.ai-game--lanterns .lo-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--lanterns .lo-progress:empty { display: none; }\n.ai-game--lanterns .lo-race-controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: end; }\n.ai-game--lanterns .lo-race { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }\n.ai-game--lanterns .lo-lane { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.ai-game--lanterns .lo-lane canvas { cursor: default; align-self: flex-start; }\n.ai-game--lanterns .lo-lane-name { font-weight: 600; }\n.ai-game--lanterns .lo-lane-result { margin: 0; font-size: 13px; color: var(--ag-muted); }\n.ai-game--lanterns .lo-lane-result.lo-won { color: var(--ag-good); font-weight: 600; }\n.ai-game--lanterns .lo-lane-replay { align-self: start; }\n.ai-game--lanterns .lo-race-message:empty { display: none; }\n.ai-game--lanterns .lo-race-table, .ai-game--lanterns .lo-results { overflow-x: auto; display: flex; flex-direction: column; gap: var(--ag-gap); }\n.ai-game--lanterns .lo-table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }\n.ai-game--lanterns .lo-table caption { white-space: normal; text-align: left; caption-side: top; padding-bottom: 4px; font-size: 13px; }\n.ai-game--lanterns .lo-table th, .ai-game--lanterns .lo-table td {\n  padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--ag-line); white-space: nowrap;\n}\n.ai-game--lanterns .lo-table th[scope=\"row\"], .ai-game--lanterns .lo-table thead th:first-child { text-align: left; font-weight: 600; }\n.ai-game--lanterns .lo-table thead th { color: var(--ag-muted); font-weight: 400; white-space: normal; vertical-align: bottom; }\n@media (max-width: 480px) {\n  .ai-game--lanterns .lo-table { font-size: 13px; }\n  .ai-game--lanterns .lo-table button { padding: 2px 6px; font-size: 12px; }\n  .ai-game--lanterns .lo-table th, .ai-game--lanterns .lo-table td { padding: 4px 3px; white-space: normal; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--lanterns .lo-board { transition: none; }\n}\n";
function Ct(e) {
	S(e, "lanterns", St);
}
// src/lanterns/page.ts
var Q = "lanterns", wt = 64, Tt = 28, Et = 260, Dt = 220, Ot = 5e3, kt = 2e5, $ = 2 ** 31 - 1, At = 12, jt = 50;
function Mt(e) {
	let t = null;
	return () => {
		if (t) return t;
		let n = getComputedStyle(e), r = (e, t) => n.getPropertyValue(e).trim() || t;
		return t = {
			board: r("--lo-board", X.board),
			lit: r("--lo-lit", X.lit),
			litCore: r("--lo-lit-core", X.litCore),
			dark: r("--lo-dark", X.dark),
			darkRim: r("--lo-dark-rim", X.darkRim),
			mark: r("--lo-mark", X.mark),
			tint: r("--lo-tint", X.tint),
			cursor: r("--lo-cursor", X.cursor)
		};
	};
}
function Nt(e, t) {
	let { board: n } = e;
	return T(n.inside, t) ? T(e.lights, t) ? n.lanterns.length === 1 ? {
		...e,
		lights: e.lights & ~w(t)
	} : {
		...e,
		board: D(n.rows, n.cols, n.inside & ~w(t)),
		lights: e.lights & ~w(t)
	} : {
		...e,
		lights: e.lights | w(t)
	} : {
		...e,
		board: D(n.rows, n.cols, n.inside | w(t)),
		lights: e.lights & ~w(t)
	};
}
function Pt(e, t, n) {
	let r = 0n, i = 0n;
	for (let a = 0; a < t; a++) for (let t = 0; t < n; t++) {
		let o = a * n + t, s = a * e.board.cols + t, c = a < e.board.rows && t < e.board.cols;
		(!c || T(e.board.inside, s)) && (r |= w(o)), c && T(e.lights, s) && (i |= w(o));
	}
	return {
		board: D(t, n, r),
		lights: i,
		title: e.title
	};
}
var Ft = class {
	constructor(n, r) {
		p(this, "root", void 0), p(this, "showcase", void 0), p(this, "colours", void 0), p(this, "loader", void 0), p(this, "race", void 0), p(this, "results", void 0), p(this, "live", void 0), p(this, "level", void 0), p(this, "history", []), p(this, "presses", []), p(this, "index", 0), p(this, "editing", !1), p(this, "cursor", -1), p(this, "pulse", null), p(this, "queue", []), p(this, "playTimer", 0), p(this, "frame", 0), p(this, "solveFrame", 0), p(this, "solveGeneration", 0), p(this, "chances", null), p(this, "solution", []), p(this, "picker", e("select", {
			class: "ag-select",
			"aria-label": "Board"
		})), p(this, "editButton", t("Edit board", () => this.toggleEdit(), { "aria-pressed": "false" })), p(this, "randomButton", t("Random start", () => this.randomStart(), { class: "ag-button ag-primary" })), p(this, "title", e("p", { class: "lo-title" })), p(this, "canvas", e("canvas", {
			tabindex: "0",
			"aria-label": "Lantern board"
		})), p(this, "board", e("div", { class: "lo-board" }, this.canvas, e("span", { class: "lo-badge" }, "All dark"))), p(this, "pressCount", e("span")), p(this, "shortest", e("span")), p(this, "status", e("p", {
			class: "ag-status",
			role: "status"
		})), p(this, "hint", e("p", { class: "lo-hint" })), p(this, "undoButton", t("Undo", () => this.undo())), p(this, "redoButton", t("Redo", () => this.redo())), p(this, "answerField", a("Show a shortest answer", !1)), p(this, "netField", a("Show what the net expects", !1)), p(this, "answer", this.answerField.input), p(this, "netView", this.netField.input), p(this, "editRows", i("Rows", 5, 1, 8)), p(this, "editCols", i("Columns", 5, 1, 8)), p(this, "rows", i("Rows", 5, 1, 8)), p(this, "cols", i("Columns", 5, 1, 8)), p(this, "gaps", i("Gaps", 0, 0, 40)), p(this, "pressesField", i("Random presses", 8, 1, 64)), p(this, "seed", i("Seed", 1, 0, $)), p(this, "budget", i("Positions to examine", Ot, 1, kt)), p(this, "solverPicker", e("select", {
			class: "ag-select",
			"aria-label": "Solver"
		}, ...j.map((t) => e("option", { value: t.id }, t.name)))), p(this, "solverAbout", e("p", { class: "lo-hint" })), p(this, "solveButton", t("Solve", () => void this.solve(), { class: "ag-button ag-primary" })), p(this, "playButton", t("Play solution", () => this.playMoves(this.solution))), p(this, "progress", e("p", {
			class: "lo-progress",
			"aria-live": "polite"
		})), p(this, "editSize", e("div", {
			class: "ag-row",
			hidden: ""
		})), p(this, "onClick", (e) => {
			let t = dt(this.canvas, this.level.board, e.clientX, e.clientY);
			t < 0 || (this.stopPlaying(), this.cursor = -1, this.pressCell(t));
		}), p(this, "onKey", (e) => {
			let t = e.target === this.canvas;
			if (!t && !ae(this.root) || e.altKey || e.ctrlKey || e.metaKey) return;
			let { rows: n, cols: r } = this.level.board, i = {
				ArrowUp: [-1, 0],
				ArrowDown: [1, 0],
				ArrowLeft: [0, -1],
				ArrowRight: [0, 1]
			};
			if (e.key in i) {
				let [t, a] = i[e.key], o = this.cursor;
				if (o < 0) o = this.level.board.lanterns[0] ?? 0;
				else {
					let e = Math.min(n - 1, Math.max(0, Math.floor(o / r) + t)), i = Math.min(r - 1, Math.max(0, o % r + a));
					o = e * r + i;
				}
				this.cursor = o, this.draw();
			} else if ((e.key === " " || e.key === "Enter") && this.cursor >= 0) (t || e.key === " ") && this.pressCell(this.cursor);
			else if (e.key === "u" || e.key === "U") this.undo();
			else if (e.key === "r" || e.key === "R") this.restart();
			else if (e.key === "n" || e.key === "N") this.randomStart();
			else return;
			e.preventDefault();
		}), p(this, "onResize", () => this.draw()), this.root = n, Ct(n.ownerDocument), this.loader = new m(r), this.showcase = ue("; First light\n.o.\nooo\n.o.\n\n; Plus\n#o#\n...\n#o#\n\n; Corner pair\noo..\no...\n...o\n..oo\n\n; Ladder\no#.\no#o\n.oo\n.#.\n.#o\n...\n.#o\n\n; Window\n.o.o.\noo.oo\n.....\noo.oo\n.o.o.\n\n; Ring\n#oo.o#\noo.ooo\noo##o.\noo##..\nooo.o.\n#o.oo#\n\n; Heart\n#o.#.o#\nooooooo\n.oo.oo.\n#.ooo.#\n##o.o##\n###o###\n\n; Diamond\n###o###\n##.oo##\n#ooo..#\n...o...\n#..ooo#\n##oo.##\n###o###\n\n; Stairs\no######\n.o#####\n..o####\n...o###\n....o##\n.....o#\n......o\n\n; Lantern\n##o.##\n#.o.o#\n.oo.o.\n.o.oo.\n#o.o.#\n##.o##\n\n; Checker\nooooo.\noo.o.o\no.o.oo\n.ooooo\n.o.o.o\n......\n\n; Full house\noo.o.oo\no.ooo.o\no..o..o\noo.o.oo\no..o..o\no.ooo.o\noo.o.oo\n"), this.colours = Mt(n), this.showcase.forEach((t, n) => this.picker.append(e("option", { value: String(n) }, `${n + 1}. ${t.title}`))), this.picker.append(e("option", {
			value: "own",
			hidden: ""
		}, "Your board")), this.picker.addEventListener("change", () => {
			let e = Number(this.picker.value);
			Number.isInteger(e) && this.load(this.showcase[e]);
		}), this.answer.addEventListener("change", () => this.draw()), this.netView.addEventListener("change", () => void this.toggleNet());
		let s = e("div", { class: "lo-stats" }, this.pressCount, this.shortest), c = e("div", { class: "ag-row" }, this.undoButton, this.redoButton, t("Restart", () => this.restart())), l = e("div", { class: "ag-row" }, this.answerField.wrap, this.netField.wrap);
		this.editSize.append(this.editRows.wrap, this.editCols.wrap, t("Resize", () => this.resize()), t("All dark", () => this.setEdited({
			...this.level,
			lights: 0n
		})), t("All lit", () => this.setEdited({
			...this.level,
			lights: this.level.board.inside
		}))), this.solverPicker.addEventListener("change", () => this.pickSolver());
		let u = o("Solve", this.solverPicker, this.solverAbout, this.budget.wrap, e("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress), d = o("New board", e("div", { class: "ag-fields" }, this.rows.wrap, this.cols.wrap, this.gaps.wrap, this.pressesField.wrap, this.seed.wrap), e("p", { class: "lo-hint" }, "Presses random lanterns on a dark board, so every new board can be solved."), t("Make board", () => this.makeBoard()));
		this.race = new bt({
			level: () => this.current(),
			shortest: () => N(this.level.board, this.lights).presses?.length ?? null,
			colours: this.colours,
			play: (e) => this.playMoves(e),
			announce: (e) => {
				this.live.textContent = e;
			}
		}, this.loader), this.results = new ct(r);
		let f = oe(n, Q);
		this.live = f.live, f.top.append(this.picker, this.randomButton, this.editButton), f.stage.append(this.title, this.board, s, this.status, c, l, this.editSize, this.hint), f.side.append(u, d), f.wide.append(this.race.element, this.results.element), this.pickSolver(), this.canvas.addEventListener("click", this.onClick), n.ownerDocument.addEventListener("keydown", this.onKey), n.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.load(this.showcase[0] ?? {
			board: ce(3, 3),
			lights: 1n,
			title: ""
		});
	}
	destroy() {
		this.stopSolver(), this.stopPlaying(), this.race.destroy(), this.results.destroy(), cancelAnimationFrame(this.frame), this.canvas.removeEventListener("click", this.onClick), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), se(this.root, Q);
	}
	get lights() {
		return this.history[this.index];
	}
	current() {
		return {
			...this.level,
			lights: this.lights
		};
	}
	load(e) {
		this.stopSolver(), this.stopPlaying(), this.level = e, this.history = [e.lights], this.presses = [], this.index = 0, this.cursor = -1, this.solution = [], this.playButton.disabled = !0, this.progress.textContent = "", this.editRows.input.value = String(e.board.rows), this.editCols.input.value = String(e.board.cols), this.changed();
	}
	changed() {
		this.chances = null, this.netView.checked && this.toggleNet(), this.race.reset(), this.update();
	}
	update() {
		let t = N(this.level.board, this.lights), n = this.lights === 0n;
		if (this.title.textContent = this.editing ? "You are editing, so tap a cell to make it dark, lit or a gap." : this.level.title || "Your board", this.pressCount.textContent = `Presses: ${this.index}`, this.shortest.textContent = t.presses === null ? "No set of presses darkens this board." : `Shortest from here: ${t.presses.length} (proven, no search)`, this.board.classList.toggle("lo-solved", n && !this.editing), this.board.classList.toggle("lo-editing", this.editing), this.undoButton.disabled = this.editing || this.index === 0, this.redoButton.disabled = this.editing || this.index >= this.presses.length, n && this.index > 0 && !this.editing) {
			let e = N(this.level.board, this.level.lights).presses?.length, t = e === this.index ? ", the shortest possible." : `. The shortest is ${e}.`;
			this.setStatus(`All dark in ${L(this.index, "press", "presses")}${t} Random start gives a new board of this shape.`);
		} else this.setStatus("");
		this.hint.replaceChildren(), this.hint.append(e("span", { class: "ag-keys-only" }, "Click a lantern to press it, or use the arrow keys and Space. U undoes, R restarts, N gives a random start. "), e("span", { class: "ag-touch-only" }, "Tap a lantern to press it. "), "A press flips the lantern and its neighbours above, below, left and right. Make every lantern dark."), this.draw();
	}
	setStatus(e, t = !1) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t), e && (this.live.textContent = e);
	}
	cellSize(e) {
		let t = (this.board.clientWidth || 360) - 16;
		return Math.max(Tt, Math.min(wt, Math.floor(t / e.cols)));
	}
	draw() {
		let { board: e } = this.level, t = this.cellSize(e), n = ut(this.canvas, e, t);
		if (!n) return;
		let r = this.answer.checked && !this.editing ? new Set(N(e, this.lights).presses ?? []) : void 0, i = this.pulse ? Math.max(0, 1 - (performance.now() - this.pulse.started) / Dt) : 0;
		lt(n, e, this.lights, t, this.colours(), {
			...r ? { marks: r } : {},
			tint: this.netView.checked && !this.editing ? this.chances : null,
			cursor: this.cursor,
			...this.pulse ? {
				pressed: this.pulse.cell,
				pulse: i
			} : {}
		}), i > 0 ? (cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.draw())) : this.pulse = null;
	}
	pressCell(e) {
		if (!T(this.level.board.inside, e)) return;
		if (this.editing) {
			this.setEdited(Nt(this.level, e));
			return;
		}
		let t = O(this.level.board, this.lights, e);
		this.history = [...this.history.slice(0, this.index + 1), t], this.presses = [...this.presses.slice(0, this.index), e], this.index += 1, this.pulse = {
			cell: e,
			started: performance.now()
		}, this.changed();
	}
	undo() {
		this.index !== 0 && (this.stopPlaying(), --this.index, this.changed());
	}
	redo() {
		this.index >= this.presses.length || (this.index += 1, this.changed());
	}
	restart() {
		this.stopPlaying(), this.index = 0, this.changed();
	}
	toggleEdit() {
		this.editing = !this.editing, this.editButton.setAttribute("aria-pressed", String(this.editing)), this.editButton.textContent = this.editing ? "Done editing" : "Edit board", this.editSize.hidden = !this.editing, this.editing ? (this.stopPlaying(), this.setEdited(this.current())) : this.load({
			...this.level,
			title: "Your board"
		}), this.picker.value = "own";
	}
	setEdited(e) {
		this.level = e, this.history = [e.lights], this.presses = [], this.index = 0, this.changed();
	}
	resize() {
		let e = F(this.editRows.input.value, 1, 8, this.level.board.rows), t = F(this.editCols.input.value, 1, 8, this.level.board.cols);
		this.editRows.input.value = String(e), this.editCols.input.value = String(t), this.setEdited(Pt(this.level, e, t));
	}
	randomStart() {
		this.editing && this.toggleEdit();
		let e = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] % ($ + 1);
		this.load(Ie(this.level.board, e)), this.picker.value = "own";
	}
	makeBoard() {
		let e = F(this.rows.input.value, 1, 8, 5), t = F(this.cols.input.value, 1, 8, 5), n = F(this.gaps.input.value, 0, e * t - 1, 0), r = F(this.pressesField.input.value, 1, e * t - n, Math.min(8, e * t - n)), i = F(this.seed.input.value, 0, $, 1);
		for (let [a, o] of [
			[this.rows, e],
			[this.cols, t],
			[this.gaps, n],
			[this.pressesField, r],
			[this.seed, i]
		]) a.input.value = String(o);
		try {
			this.editing && this.toggleEdit(), this.load(Fe({
				rows: e,
				cols: t,
				gaps: n,
				presses: r,
				seed: i
			})), this.picker.value = "own", this.seed.input.value = String(i + 1);
		} catch (e) {
			this.setStatus(e instanceof Error ? e.message : String(e), !0);
		}
	}
	async toggleNet() {
		if (!this.netView.checked) {
			this.draw();
			return;
		}
		let e = j.find((e) => e.model === "heuristic");
		try {
			this.loader.isLoaded("heuristic") || (this.progress.textContent = `Loading the heuristic net (${h((await this.loader.entry("heuristic")).bytes)}).`);
			let { net: t } = await M(e, this.loader);
			this.progress.textContent = "";
			let n = this.lights, r = A(t, new P(this.current()), n);
			if (n !== this.lights) return;
			this.chances = r, this.draw();
		} catch (e) {
			this.netView.checked = !1, this.progress.textContent = e instanceof Error ? e.message : String(e);
		}
	}
	pickSolver() {
		let e = j.find((e) => e.id === this.solverPicker.value) ?? j[0];
		this.solverAbout.textContent = e.about;
	}
	stopSolver() {
		this.solveGeneration += 1, cancelAnimationFrame(this.solveFrame), this.solveButton.textContent = "Solve";
	}
	async solve() {
		if (this.solveButton.textContent === "Stop") return this.stopSolver();
		this.stopSolver();
		let e = this.solveGeneration, t = j.find((e) => e.id === this.solverPicker.value) ?? j[0], n = F(this.budget.input.value, 1, kt, Ot);
		this.budget.input.value = String(n), this.solution = [], this.playButton.disabled = !0;
		try {
			t.model && !this.loader.isLoaded(t.model) && (this.progress.textContent = `Loading the ${t.name.toLowerCase()} model (${h((await this.loader.entry(t.model)).bytes)}).`);
			let r = await M(t, this.loader);
			if (e !== this.solveGeneration) return;
			let i = this.current(), a = N(i.board, i.lights).presses?.length ?? null, o = t.create(new P(i), n, r);
			this.solveButton.textContent = "Stop";
			let s = () => {
				if (e !== this.solveGeneration) return;
				let t = performance.now(), r = o.run(jt);
				for (; r === null && performance.now() - t < At;) r = o.run(jt);
				r === null ? (this.progress.textContent = `${I(o.positionsExamined)} positions examined.`, this.solveFrame = requestAnimationFrame(s)) : (this.solveButton.textContent = "Solve", this.progress.textContent = Z(r, n, a), r.status === "solved" && (this.solution = r.moves, this.playButton.disabled = r.moves.length === 0));
			};
			s();
		} catch (e) {
			this.progress.textContent = e instanceof Error ? e.message : String(e);
		}
	}
	playMoves(e) {
		this.editing && this.toggleEdit(), this.stopPlaying(), this.queue = [...e], l(this.board);
		let t = () => {
			let e = this.queue.shift();
			e !== void 0 && (this.pressCell(e), this.playTimer = window.setTimeout(t, Et));
		};
		t();
	}
	stopPlaying() {
		this.queue = [], window.clearTimeout(this.playTimer);
	}
};
function It(e, t) {
	let n = new Ft(e, t);
	return { destroy: () => n.destroy() };
}
// src/games/lanterns.ts
var Lt = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Rt = ne(Q, (e, t) => It(e, t.modelBase ?? Lt));
export { Rt as mount };
