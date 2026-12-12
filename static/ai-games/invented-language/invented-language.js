function e(e, t) {
	let n = document.createElementNS("http://www.w3.org/2000/svg", e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function t(t, n, r, i = "start") {
	let a = e("text", {
		x: t,
		y: n,
		"text-anchor": i
	});
	return a.textContent = r, a;
}
var n = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
};
function r(r, i = 160, a = "", o = "") {
	let s = e("svg", {
		class: "ag-chart",
		viewBox: `0 0 320 ${i + 18}`,
		role: "img"
	}), c = r.flatMap((e) => e.points.map(([e]) => e)), l = r.flatMap((e) => e.points.map(([, e]) => e)), u = Math.max(1, ...c), d = Math.max(1, ...l), f = 320 - n.left - n.right, p = i - n.top - n.bottom, m = (e) => n.left + e / u * f, h = (e) => n.top + p - e / d * p;
	return s.append(e("line", {
		x1: n.left,
		y1: n.top + p,
		x2: 320 - n.right,
		y2: n.top + p,
		stroke: "var(--ag-line)"
	}), e("line", {
		x1: n.left,
		y1: n.top,
		x2: n.left,
		y2: n.top + p,
		stroke: "var(--ag-line)"
	}), t(n.left - 4, n.top + 8, String(Math.round(d)), "end"), t(n.left - 4, n.top + p, "0", "end"), t(320 - n.right, i - 6, `${Math.round(u)}${a ? ` ${a}` : ""}`, "end")), o && s.append(t(n.left + 4, n.top + 8, o)), r.forEach((r, a) => {
		let o = `var(--ag-series-${a % 4 + 1})`;
		if (r.points.length) {
			let t = r.points.map(([e, t], n) => `${n ? "L" : "M"}${m(e).toFixed(1)},${h(t).toFixed(1)}`).join("");
			s.append(e("path", {
				d: t,
				fill: "none",
				stroke: o,
				"stroke-width": 2
			}));
		}
		let c = n.left + a * 120;
		s.append(e("rect", {
			x: c,
			y: i + 6,
			width: 10,
			height: 10,
			fill: o,
			rx: 2
		}), t(c + 14, i + 15, r.name));
	}), s.setAttribute("aria-label", r.map((e) => e.name).join(", ")), s;
}
// src/shell/dom.ts
function i(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function a(e, t, n = {}) {
	let r = i("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var o = 0;
function s(e) {
	return o += 1, `${e}-${o}`;
}
function c(e, ...t) {
	return i("section", { class: "ag-panel" }, i("h3", { class: "ag-panel-title" }, e), ...t);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function l(e) {
	"@babel/helpers - typeof";
	return l = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, l(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function u(e, t) {
	if (l(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (l(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function d(e) {
	var t = u(e, "string");
	return l(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function f(e, t, n) {
	return (t = d(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var p = class {
	constructor(e, t = (...e) => fetch(...e)) {
		f(this, "base", void 0), f(this, "fetcher", void 0), f(this, "manifestPromise", null), f(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function m(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function h(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return h(t);
		return 0;
	}
	return e.x ?? 0;
}
function g(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(h(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function _() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		g(this, e, t, n, r, i);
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
.ai-game .ag-chart text { fill: var(--ag-muted); font: 11px var(--ag-font); }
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
function C(e) {
	S(e, "base", x);
}
// src/shell/mount.ts
var w = /* @__PURE__ */ new WeakMap();
function T(e, t) {
	let n = (e, n = {}) => {
		let r = w.get(e);
		if (r) return r;
		_(), C(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw E(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), w.delete(e);
		} };
		return w.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function E(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function D(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function O(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (w.has(n) && D(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function k(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: i("div", { class: "ag-top" }),
		stage: i("div", { class: "ag-stage" }),
		side: i("div", { class: "ag-side" }),
		live: i("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, i("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function ee(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/language/draw.ts
var A = "http://www.w3.org/2000/svg", j = [
	"ka",
	"lo",
	"mi",
	"nu",
	"ri",
	"sa",
	"te",
	"vo",
	"wi",
	"zu"
], M = [
	"M20 6a14 14 0 1 0 .1 0",
	"M20 5V35M12 30h16",
	"M8 32L20 8L32 32",
	"M6 12l9 16l5-12l5 12l9-16",
	"M9 9L31 31M31 9L9 31",
	"M6 16q7-10 14 0t14 0M6 28q7-10 14 0t14 0",
	"M9 9h22v22H9zM20 18v4",
	"M8 10l12 10l-12 10M20 10l12 10l-12 10",
	"M7 10h26M7 20h26M7 30h26",
	"M28 9a10 10 0 1 0 2 14l-8-6"
], N = [
	"#e5484d",
	"#30a46c",
	"#4a7dff",
	"#f0c419"
], P = [
	.42,
	.58,
	.76,
	.94
];
function F(e, t) {
	let n = document.createElementNS(A, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function I(e) {
	return j[e] ?? `#${e}`;
}
function L(e, t = "il-glyph") {
	let n = F("svg", {
		viewBox: "0 0 40 40",
		class: t,
		"aria-hidden": "true"
	}), r = M[e];
	if (r) n.append(F("path", {
		d: r,
		fill: "none",
		"stroke-width": 3.6,
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	}));
	else {
		let t = F("text", {
			x: 20,
			y: 26,
			"text-anchor": "middle"
		});
		t.textContent = String(e), n.append(t);
	}
	return n;
}
function R(e, t) {
	let n = 44 * t;
	if (e === 0) return F("circle", {
		cx: 50,
		cy: 50,
		r: n
	});
	if (e === 1) return F("rect", {
		x: 50 - n * .86,
		y: 50 - n * .86,
		width: n * 1.72,
		height: n * 1.72,
		rx: n * .12
	});
	if (e === 2) {
		let e = n * 1.7;
		return F("path", { d: `M50 ${50 - e * .6}L${50 + n * 1.05} ${50 + e * .4}L${50 - n * 1.05} ${50 + e * .4}Z` });
	}
	let r = "";
	for (let e = 0; e < 10; e++) {
		let t = -Math.PI / 2 + e * Math.PI / 5, i = e % 2 ? n * .45 : n * 1.08;
		r += `${e ? "L" : "M"}${(50 + i * Math.cos(t)).toFixed(1)} ${(50 + i * Math.sin(t)).toFixed(1)}`;
	}
	return F("path", { d: `${r}Z` });
}
function z(e, t) {
	let n = F("pattern", {
		id: t,
		width: 12,
		height: 12,
		patternUnits: "userSpaceOnUse"
	});
	return e === 1 ? (n.setAttribute("patternTransform", "rotate(45)"), n.append(F("rect", {
		width: 5,
		height: 12,
		fill: "rgba(255,255,255,.75)"
	}))) : e === 2 ? n.append(F("circle", {
		cx: 6,
		cy: 6,
		r: 2.6,
		fill: "rgba(255,255,255,.85)"
	})) : n.append(F("rect", {
		width: 6,
		height: 6,
		fill: "rgba(255,255,255,.6)"
	}), F("rect", {
		x: 6,
		y: 6,
		width: 6,
		height: 6,
		fill: "rgba(255,255,255,.6)"
	})), n;
}
function B(e, t) {
	let [n = 0, r = 0, i = 0, a = 0] = e, o = F("svg", {
		viewBox: "0 0 100 100",
		class: "il-object",
		role: "img",
		"aria-label": t
	}), c = R(n, P[i] ?? 1);
	if (c.setAttribute("fill", N[r] ?? "#888"), c.setAttribute("stroke", "rgba(0,0,0,.4)"), c.setAttribute("stroke-width", "1.5"), o.append(c), a > 0) {
		let e = s("il-pattern"), t = R(n, P[i] ?? 1);
		t.setAttribute("fill", `url(#${e})`);
		let r = F("defs", {});
		r.append(z(a, e)), o.append(r, t);
	}
	return o;
}
// src/language/language.ts
function V(e, t, n) {
	return [...e.slice(t * n, (t + 1) * n)].map((e) => parseInt(e, 36));
}
function H(e) {
	return JSON.parse(new TextDecoder().decode(e));
}
// src/language/objects.ts
function U(e, t) {
	let n = Array(t.length), r = e;
	for (let e = t.length - 1; e >= 0; e--) {
		let i = t[e];
		n[e] = r % i, r = Math.floor(r / i);
	}
	return n;
}
function te(e, t) {
	return e.reduce((e, n, r) => e * t[r] + n, 0);
}
function ne(e, t) {
	return e.map((e, n) => t[n][e]).join(" ");
}
function W(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) e[r] !== t[r] && n++;
	return n === 1;
}
// src/language/receiver.ts
var G = (e) => 1 / (1 + Math.exp(-e));
function K(e, t) {
	let { vocab: n, embedding: r, hidden: i, candidate_dim: a, inputs: o } = t, s = 0, c = (t) => {
		let n = e.subarray(s, s + t);
		return s += t, n;
	}, l = c(r * n), u = c(3 * i * r), d = c(3 * i * i), f = c(3 * i), p = c(3 * i), m = c(a * i), h = c(a), g = c(a * o), _ = c(a);
	if (s !== e.length) throw Error(`The receiver holds ${e.length} numbers, but its settings describe ${s}.`);
	return {
		settings: t,
		read: (e) => {
			let t = new Float32Array(i);
			for (let a of e) {
				let e = new Float32Array(r);
				for (let t = 0; t < r; t++) e[t] = l[t * n + a];
				let o = new Float32Array(3 * i), s = new Float32Array(3 * i);
				for (let n = 0; n < 3 * i; n++) {
					let a = f[n], c = p[n];
					for (let t = 0; t < r; t++) a += u[n * r + t] * e[t];
					for (let e = 0; e < i; e++) c += d[n * i + e] * t[e];
					o[n] = a, s[n] = c;
				}
				let c = new Float32Array(i);
				for (let e = 0; e < i; e++) {
					let n = G(o[e] + s[e]), r = G(o[i + e] + s[i + e]), a = Math.tanh(o[2 * i + e] + n * s[2 * i + e]);
					c[e] = (1 - r) * a + r * t[e];
				}
				t = c;
			}
			let s = new Float32Array(a);
			for (let e = 0; e < a; e++) {
				let n = h[e];
				for (let r = 0; r < i; r++) n += m[e * i + r] * t[r];
				s[e] = n;
			}
			return (e) => {
				let t = 0;
				for (let n = 0; n < a; n++) {
					let r = _[n];
					for (let t of e) r += g[n * o + t];
					t += r * s[n];
				}
				return t;
			};
		}
	};
}
function q(e, t) {
	let n = 0;
	return e.map((e, r) => {
		let i = n + e;
		return n += t[r], i;
	});
}
function J(e) {
	let t = Math.max(...e), n = e.map((e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
// src/language/rounds.ts
var Y = (e) => Math.floor(Math.random() * e);
function X(e, t, n, r, i = 4) {
	let a = t.reduce((e, t) => e * t, 1), o = e[r(e.length)], s = U(o, t), c = [];
	if (n) {
		let e = [...Array(a).keys()].filter((e) => W(U(e, t), s));
		for (; c.length < i && e.length;) c.push(e.splice(r(e.length), 1)[0]);
	}
	for (; c.length < i;) {
		let e = r(a);
		e !== o && !c.includes(e) && c.push(e);
	}
	let l = [o, ...c];
	for (let e = l.length - 1; e > 0; e--) {
		let t = r(e + 1);
		[l[e], l[t]] = [l[t], l[e]];
	}
	return {
		target: o,
		candidates: l
	};
}
// src/language/page.ts
var Z = "invented-language", re = "\n.ai-game--invented-language { --ag-clay: #c4623a; --ag-clay-deep: #6b2a12; --ag-carve: #2a0e03; }\n.ai-game--invented-language .il-slab { background: linear-gradient(160deg, var(--ag-clay), var(--ag-clay-deep)); border-radius: 18px 22px 16px 24px; padding: 16px 14px 12px; box-shadow: inset 0 2px 0 rgba(255,255,255,.18), inset 0 -5px 0 rgba(0,0,0,.2); }\n.ai-game--invented-language .il-cells, .ai-game--invented-language .il-names { display: grid; grid-template-columns: repeat(var(--il-length, 4), minmax(0, 1fr)); gap: 8px; max-width: 420px; margin: 0 auto; }\n.ai-game--invented-language .il-cell { aspect-ratio: 1; border-radius: 10px; background: rgba(0,0,0,.16); box-shadow: inset 0 3px 6px rgba(0,0,0,.35); display: grid; place-items: center; }\n.ai-game--invented-language .il-cell .il-glyph { width: 70%; height: 70%; stroke: var(--ag-carve); }\n.ai-game--invented-language .il-names { margin-top: 6px; text-align: center; color: #fff1ea; font-weight: 700; }\n.ai-game--invented-language .il-caption { color: #ffe3d6; font-size: 14px; margin-top: 8px; text-align: center; }\n.ai-game--invented-language .il-glyph { stroke: var(--ag-ink); fill: var(--ag-ink); }\n.ai-game--invented-language .il-cands { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }\n@container (max-width: 420px) { .ai-game--invented-language .il-cands { grid-template-columns: repeat(3, minmax(0, 1fr)); } }\n.ai-game--invented-language .il-cand { position: relative; aspect-ratio: 1; padding: 4px; border-radius: 10px; border: 2px solid var(--ag-line); background: var(--ag-panel); cursor: pointer; }\n.ai-game--invented-language .il-cand:hover { border-color: var(--ag-accent-ink); }\n.ai-game--invented-language .il-cand .il-object { width: 100%; height: 100%; display: block; }\n.ai-game--invented-language .il-cand.il-target { border-color: var(--ag-clay); border-width: 3px; }\n.ai-game--invented-language .il-cand.il-right { border-color: var(--ag-good); border-width: 3px; }\n.ai-game--invented-language .il-cand.il-wrong { border-color: var(--ag-bad); border-width: 3px; }\n.ai-game--invented-language .il-cand.il-agent { outline: 3px dashed var(--ag-ink); outline-offset: 2px; }\n.ai-game--invented-language .il-tag { position: absolute; left: 4px; top: 4px; font-size: 12px; padding: 0 5px; border-radius: 5px; background: var(--ag-bg); color: var(--ag-muted); }\n.ai-game--invented-language .il-keys { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }\n.ai-game--invented-language .il-keys .ag-button { display: grid; place-items: center; gap: 2px; min-height: 52px; }\n.ai-game--invented-language .il-keys .il-glyph { width: 26px; height: 26px; }\n.ai-game--invented-language .il-dict { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }\n@container (min-width: 760px) { .ai-game--invented-language .il-dict { grid-template-columns: repeat(4, minmax(0, 1fr)); } }\n.ai-game--invented-language .il-entry { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 8px; align-items: center; padding: 6px 0; border-top: 1px solid var(--ag-line); }\n.ai-game--invented-language .il-entry .il-glyph { width: 26px; height: 26px; }\n.ai-game--invented-language .il-grid16 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }\n.ai-game--invented-language .il-o16 { background: var(--ag-panel); border-radius: 8px; padding: 6px; text-align: center; }\n.ai-game--invented-language .il-o16 .il-object { width: 48px; height: 48px; }\n.ai-game--invented-language .il-mini { display: flex; justify-content: center; gap: 2px; }\n.ai-game--invented-language .il-mini .il-glyph { width: 16px; height: 16px; }\n.ai-game--invented-language input[type=range] { width: 100%; accent-color: var(--ag-clay); }\n.ai-game--invented-language .il-start { display: grid; gap: 12px; justify-items: start; }\n@media (prefers-reduced-motion: no-preference) { .ai-game--invented-language .il-cell .il-glyph { animation: il-in .3s ease-out both; } @keyframes il-in { from { opacity: 0; transform: scale(.6); } } }\n";
function Q(e, t) {
	let n = i("div", { class: "il-cells" }), r = i("div", { class: "il-names" });
	for (let t of e) {
		let e = i("div", { class: "il-cell" });
		t !== null && e.append(L(t)), n.append(e), r.append(i("span", {}, t === null ? "\xA0" : I(t)));
	}
	let a = i("div", { class: "il-slab" }, n, r, i("p", { class: "il-caption" }, t));
	return a.style.setProperty("--il-length", String(e.length)), a;
}
function $(e, t, n) {
	let r = i("div", {
		class: "ag-row",
		role: "group"
	});
	for (let [i, o] of e) {
		let e = a(o, () => n(i), { "aria-pressed": String(i === t) });
		r.append(e);
	}
	return r;
}
function ie(e) {
	let { reset_every: t, settle_share: n, games: r } = e.run;
	if (t <= 0) return [];
	let a = (1 - n) * r / 1e6;
	return [i("p", { class: "ag-muted" }, `During training a newcomer replaced one agent every ${t.toLocaleString("en-US")} games until ${a.toFixed(2)} million games, and after that the population was left alone to settle, which is when it got good at describing new objects.`)];
}
function ae(e, t, n) {
	S(e.ownerDocument, Z, re);
	let o = k(e, Z), s = new p(t.modelBase ?? n), l = null, u = "read", d = {
		targets: "held",
		close: !1,
		round: null,
		answered: !1,
		you: 0,
		agent: 0,
		played: 0
	}, f = {
		round: null,
		message: []
	}, h = -1, g = (e) => {
		o.live.textContent = e;
	}, _ = (e) => l ? ne(U(e, l.sizes), l.names) : "", v = (e, t = l.language.messages) => V(t, e, l.language.run.length), y = () => [...Array(l.sizes.reduce((e, t) => e * t, 1)).keys()], b = () => {
		let e = new Set(l.language.heldOut);
		return y().filter((t) => !e.has(t));
	}, x = (e, t) => {
		let n = l.receiver.read(e);
		return t.map((e) => n(q(U(e, l.sizes), l.sizes)));
	}, C = (e, t, n) => {
		let r = {
			class: "il-cand",
			"aria-label": _(e)
		}, a = n ? i("button", {
			type: "button",
			...r
		}) : i("div", r);
		return n && a.addEventListener("click", n), t && a.append(i("span", { class: "il-tag" }, t)), a.append(B(U(e, l.sizes), _(e))), a;
	};
	function w() {
		let e = d.targets === "held" ? l.language.heldOut : b();
		d.round = X(e, l.sizes, d.close, Y), d.answered = !1, P();
	}
	function T(e) {
		let t = d.round;
		if (!t || d.answered) return;
		d.answered = !0;
		let n = x(v(t.target), t.candidates), r = n.indexOf(Math.max(...n)), i = t.candidates[e] === t.target;
		d.played += 1, d.you += Number(i), d.agent += Number(t.candidates[r] === t.target), P(e, r);
	}
	function E(e, t) {
		let n = d.round, r = new Set(l.language.heldOut), o = i("div", { class: "il-cands" });
		n.candidates.forEach((i, a) => {
			let s = C(i, r.has(i) ? "new" : null, () => T(a));
			e !== void 0 && (i === n.target ? s.classList.add("il-right") : a === e && s.classList.add("il-wrong"), a === t && s.classList.add("il-agent")), o.append(s);
		});
		let s = "Pick the object you think the glyphs describe, by clicking it or by pressing 1 to 5.";
		if (e !== void 0 && t !== void 0) {
			let r = n.candidates[e] === n.target, i = n.candidates[t] === n.target;
			s = `It was the ${_(n.target)}, so ${r ? "you got it right" : "you picked the wrong one"}, and the receiver network picked ${i ? "it as well" : `the ${_(n.candidates[t])}`}, which has the dashed outline.`, g(s);
		}
		return i("div", { class: "ag-stage" }, Q(v(n.target), "This is the message the sender wrote, so which object do you think it means?"), o, i("p", { "aria-live": "polite" }, s), i("div", { class: "ag-row" }, a("Next round", w, { class: "ag-button ag-primary" })));
	}
	function D() {
		let e = f.round, t = l.language.run.length, n = [...f.message, ...Array(t - f.message.length).fill(null)], r = i("div", { class: "il-keys" });
		for (let e = 0; e < l.language.run.vocab; e++) {
			let n = a("", () => {
				f.message.length < t && f.message.push(e), P();
			}, { "aria-label": `Glyph ${I(e)}` });
			n.append(L(e), i("span", { class: "ag-muted" }, I(e))), r.append(n);
		}
		let o = i("div", { class: "il-cands" }), s = i("div", { class: "ag-stage" }), c = `Write a message for the outlined ${_(e.target)}, and you have ${t - f.message.length} glyph${t - f.message.length === 1 ? "" : "s"} left.`, u = -1;
		if (f.message.length === t) {
			let t = J(x(f.message, e.candidates));
			u = t.indexOf(Math.max(...t)), c = e.candidates[u] === e.target ? `The receiver understood you and picked your object, and it was ${(t[u] * 100).toFixed(0)}% sure.` : `The receiver misread your message and picked the ${_(e.candidates[u])}.`, g(c), e.candidates.forEach((n, r) => {
				let a = i("div", { class: "ag-meter" }, i("span", { style: `width:${(t[r] * 100).toFixed(1)}%` }));
				s.append(i("p", { class: "ag-numbers" }, `${_(n)}${n === e.target ? " (yours)" : ""}: ${(t[r] * 100).toFixed(0)}%`), a);
			});
		}
		return e.candidates.forEach((t, n) => {
			let r = C(t, t === e.target ? "yours" : null, null);
			t === e.target && r.classList.add("il-target"), n === u && r.classList.add(e.candidates[u] === e.target ? "il-right" : "il-wrong"), o.append(r);
		}), i("div", { class: "ag-stage" }, Q(n, "This is your message, so pick glyphs that describe the outlined object."), r, i("div", { class: "ag-row" }, a("Erase", () => {
			f.message.pop(), P();
		}), a("Show the sender's words", () => {
			f.message = v(e.target), P();
		}), a("New object", () => {
			f.round = X(l.language.heldOut, l.sizes, !1, Y), f.message = [], P();
		}, { class: "ag-button ag-primary" })), o, i("p", {}, c), s);
	}
	function A() {
		let e = i("div", { class: "il-dict" });
		for (let t = 0; t < l.language.run.length; t++) {
			let n = c(`Place ${t + 1}`), r = l.language.dictionary.filter((e) => e.position === t).sort((e, t) => t.count - e.count);
			for (let e of r) {
				let t = i("div", { class: "ag-meter" }, i("span", { style: `width:${(e.purity * 100).toFixed(0)}%` }));
				n.append(i("div", { class: "il-entry" }, L(e.symbol), i("div", {}, i("strong", {}, I(e.symbol)), ` ${e.value} `, i("span", { class: "ag-muted" }, `(${e.attribute})`), t, i("span", { class: "ag-muted ag-numbers" }, `${(e.purity * 100).toFixed(0)}% pure, ${e.count} objects`))));
			}
			e.append(n);
		}
		return i("div", { class: "ag-stage" }, i("p", { class: "ag-muted" }, "This is what each glyph most often means at each of the four places in a message, which I read off the sender's messages for all 256 objects. A glyph near 100% pure always means the same thing there, like a word, and a lower number means it mixes several meanings."), e);
	}
	function j() {
		let e = l.language.snapshots;
		h < 0 && (h = e.length - 1);
		let t = i("input", {
			type: "range",
			min: "0",
			max: String(e.length - 1),
			value: String(h),
			"aria-label": "Point in training"
		}), n = i("p", { class: "ag-numbers" }), a = i("div", { class: "il-grid16" }), o = () => {
			let t = e[h];
			n.textContent = `After ${t.games.toLocaleString("en")} games`, a.replaceChildren();
			for (let e = 0; e < 4; e++) for (let n = 0; n < 4; n++) {
				let r = te([
					e,
					n,
					2,
					0
				], l.sizes), o = i("div", { class: "il-mini" });
				for (let e of v(r, t.messages)) o.append(L(e));
				a.append(i("div", { class: "il-o16" }, B(U(r, l.sizes), _(r)), o));
			}
		};
		t.addEventListener("input", () => {
			h = Number(t.value), o();
		}), o();
		let s = l.language.history, c = r([{
			name: "New objects picked out of all 256",
			points: s.map((e) => [e.games / 1e6, e.full_held_out_accuracy])
		}, {
			name: "Topographic similarity",
			points: s.map((e) => [e.games / 1e6, e.topsim])
		}], 160, "M games");
		return i("div", { class: "ag-stage" }, t, n, a, i("p", { class: "ag-muted" }, "These are 16 large plain objects, one for each of the 4 shapes in each of the 4 colours, so you can drag the slider and watch their messages change during training and then settle. Topographic similarity measures how much objects that look alike also get messages that look alike, so a higher number means a language built from parts that combine."), c, ...ie(l.language));
	}
	function M() {
		let e = l.language, t = e.final, n = c("These agents", i("p", {}, `${e.run.senders === 1 ? "This sender and receiver" : `These ${e.run.senders} senders and ${e.run.receivers} receivers`} played ${(e.run.games / 1e6).toFixed(2)} million games${e.run.senders === 1 ? " together" : ` in random pairs${e.run.reset_every > 0 ? `, with one of them replaced by a newcomer every ${e.run.reset_every.toLocaleString("en-US")} games` : ""}`}, and they learned with ${e.run.method === "gumbel" ? "Gumbel-softmax" : "REINFORCE"}. They had ${e.run.vocab} glyphs to choose from and ${e.run.length} places in each message, and ${e.run.distractors === "close" ? "the four wrong objects in each training game were mostly ones that differ from the right one in a single way, so a message had to describe everything about the object to win" : "the four wrong objects in each training game were picked at random"}.`), i("p", {}, `On the ${e.heldOut.length} objects they never saw in training, they win ${(t.held_out_accuracy * 100).toFixed(0)}% of the five-object games, and the receiver picks the right object ${(t.full_held_out_accuracy * 100).toFixed(0)}% of the time when it has to choose from all 256, which is the harder test since the message has to pin down every part of the object.`), i("p", {}, `Their topographic similarity is ${t.topsim.toFixed(2)} on a scale where 0 means similar objects get unrelated messages and 1 means the message changes exactly as much as the object does, and on average ${t.unique_messages} of the 256 objects get a message that no other object shares.`));
		if (u !== "read") return [n];
		let r = c("Round settings", i("p", { class: "ag-muted" }, "Targets"), $([["held", "Never seen in training"], ["seen", "Seen in training"]], d.targets, (e) => {
			d.targets = e, w();
		}), i("p", { class: "ag-muted" }, "The four wrong objects"), $([["random", "Random"], ["close", "One attribute off"]], d.close ? "close" : "random", (e) => {
			d.close = e === "close", w();
		}));
		return [
			c("Score", i("p", { class: "ag-numbers" }, d.played ? `You got ${d.you} of ${d.played} right and the receiver network got ${d.agent} of ${d.played}.` : "No rounds played yet.")),
			r,
			n
		];
	}
	function N() {
		let e = i("div", {
			class: "ag-tabs",
			role: "tablist"
		});
		for (let [t, n] of [
			["read", "Read their words"],
			["speak", "Speak to the receiver"],
			["dictionary", "Dictionary"],
			["forming", "How it formed"]
		]) {
			let r = i("button", {
				type: "button",
				class: "ag-tab",
				role: "tab",
				"aria-selected": String(t === u)
			}, n);
			r.addEventListener("click", () => {
				u = t, P();
			}), e.append(r);
		}
		return e;
	}
	function P(e, t) {
		if (!l) return;
		o.top.replaceChildren(N());
		let n = u === "read" ? E(e, t) : u === "speak" ? D() : u === "dictionary" ? A() : j();
		o.stage.replaceChildren(n), o.side.replaceChildren(...M());
	}
	async function F(e, t) {
		t.disabled = !0;
		try {
			let t = await s.entry("receiver"), n = (t) => (n, r) => {
				e.textContent = `Loading the ${t}: ${m(n)} of ${m(r)}`;
			}, r = await s.load("language", H, n("language"));
			l = {
				language: r,
				receiver: await s.load("receiver", (e) => K(new Float32Array(e), t.settings), n("receiver")),
				sizes: r.attributes.map(([, e]) => e.length),
				names: r.attributes.map(([, e]) => e)
			}, f.round = X(r.heldOut, l.sizes, !1, Y), w(), g("The agents are loaded.");
		} catch (n) {
			e.textContent = n instanceof Error ? n.message : String(n), e.className = "ag-error", t.disabled = !1;
		}
	}
	function R() {
		let e = i("p", {
			class: "ag-muted",
			"aria-live": "polite"
		}, "Checking the download size..."), t = a("Start", () => void F(e, t), { class: "ag-button ag-primary" });
		o.stage.replaceChildren(i("div", { class: "il-start" }, Q([
			0,
			5,
			2,
			8
		], "Four glyphs from a language that small neural networks invented between them."), i("p", {}, "In each game the sender sees one object and writes four glyphs about it, and the receiver sees those glyphs and five objects and has to pick the right one. Nobody told either network what any glyph means, so the meanings are the ones they settled on themselves."), t, e)), s.manifest().then((t) => {
			let n = t.models.reduce((e, t) => e + t.bytes, 0);
			e.textContent = `Start downloads the language and the receiver network, which is ${m(n)}.`;
		}).catch(() => {
			e.textContent = "I could not read the download size, but Start will try to load the agents anyway.";
		});
	}
	let z = (t) => {
		if (l && u === "read" && O(e)) {
			if (t.key >= "1" && t.key <= "5") T(Number(t.key) - 1);
			else if (t.key === "Enter" && d.answered) w();
			else return;
			t.preventDefault();
		}
	};
	return e.ownerDocument.addEventListener("keydown", z), R(), { destroy() {
		e.ownerDocument.removeEventListener("keydown", z), ee(e, Z);
	} };
}
// src/games/invented-language.ts
var oe = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), se = T(Z, (e, t) => ae(e, t, oe));
export { se as mount };
