// src/shell/compat.ts
function e(t) {
	if (t === void 0) return 0;
	if (typeof t == "number") return t;
	if (Symbol.iterator in Object(t)) {
		for (let n of t) return e(n);
		return 0;
	}
	return t.x ?? 0;
}
function t(t, n, r, i, a, o) {
	let s = Math.max(0, Math.min(e(o), Math.abs(i) / 2, Math.abs(a) / 2));
	t.moveTo(n + s, r), t.arcTo(n + i, r, n + i, r + a, s), t.arcTo(n + i, r + a, n, r + a, s), t.arcTo(n, r + a, n, r, s), t.arcTo(n, r, n + i, r, s), t.closePath();
}
function n() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, n, r, i, a) {
		t(this, e, n, r, i, a);
	});
}
// src/shell/theme.ts
var r = "#3b74b8", i = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": r,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": r,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function a() {
	return Object.entries(i).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
function o(e, t) {
	return getComputedStyle(e).getPropertyValue(t).trim() || i[t];
}
// src/shell/styles.ts
var s = `
.ai-game {
  ${a()}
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
function c(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function l(e) {
	c(e, "base", s);
}
// src/shell/mount.ts
var u = /* @__PURE__ */ new WeakMap();
function d(e, t) {
	let r = (e, r = {}) => {
		let i = u.get(e);
		if (i) return i;
		n(), l(e.ownerDocument);
		let a;
		try {
			a = t(e, r);
		} catch (t) {
			throw f(e, t), t;
		}
		let o = { destroy: () => {
			a.destroy(), u.delete(e);
		} };
		return u.set(e, o), o;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) r(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return r;
}
function f(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function p(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function m(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (u.has(n) && p(n)) return n === e;
	return !1;
}
// src/shell/chart.ts
var h = "http://www.w3.org/2000/svg";
function g(e, t) {
	let n = document.createElementNS(h, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function _(e, t, n, r = "start") {
	let i = g("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
var v = 320, y = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
};
function ee(e, t = 160, n = "", r = "") {
	let i = g("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${v} ${t + 18}`,
		role: "img"
	}), a = e.flatMap((e) => e.points.map(([e]) => e)), o = e.flatMap((e) => e.points.map(([, e]) => e)), s = Math.max(1, ...a), c = Math.max(1, ...o), l = v - y.left - y.right, u = t - y.top - y.bottom, d = (e) => y.left + e / s * l, f = (e) => y.top + u - e / c * u;
	return i.append(g("line", {
		x1: y.left,
		y1: y.top + u,
		x2: v - y.right,
		y2: y.top + u,
		stroke: "var(--ag-line)"
	}), g("line", {
		x1: y.left,
		y1: y.top,
		x2: y.left,
		y2: y.top + u,
		stroke: "var(--ag-line)"
	}), _(y.left - 4, y.top + 8, String(Math.round(c)), "end"), _(y.left - 4, y.top + u, "0", "end"), _(v - y.right, t - 6, `${Math.round(s)}${n ? ` ${n}` : ""}`, "end")), r && i.append(_(y.left + 4, y.top + 8, r)), e.forEach((e, n) => {
		let r = `var(--ag-series-${n % 4 + 1})`;
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${d(e).toFixed(1)},${f(t).toFixed(1)}`).join("");
			i.append(g("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2
			}));
		}
		let a = y.left + n * 120;
		i.append(g("rect", {
			x: a,
			y: t + 6,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), _(a + 14, t + 15, e.name));
	}), i.setAttribute("aria-label", e.map((e) => e.name).join(", ")), i;
}
function te(e, t) {
	let n = g("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${v} ${e.length * 22 + 4}`,
		role: "img"
	}), r = Math.max(1, t ?? Math.max(...e.map((e) => e.value)));
	return e.forEach((e, t) => {
		let i = 2 + t * 22, a = `var(--ag-series-${t % 4 + 1})`;
		n.append(_(104, i + 14, e.label, "end"), g("rect", {
			x: 110,
			y: i + 3,
			width: Math.max(1, e.value / r * 140),
			height: 14,
			fill: a,
			rx: 2
		}), _(110 + Math.max(1, e.value / r * 140) + 4, i + 14, e.note ?? String(e.value)));
	}), n.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), n;
}
// src/shell/dom.ts
function b(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function x(e, t, n = {}) {
	let r = b("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var S = 0;
function ne(e) {
	return S += 1, `${e}-${S}`;
}
function C(e, ...t) {
	return b("section", { class: "ag-panel" }, b("h3", { class: "ag-panel-title" }, e), ...t);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function w(e) {
	"@babel/helpers - typeof";
	return w = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, w(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function re(e, t) {
	if (w(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (w(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function ie(e) {
	var t = re(e, "string");
	return w(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function T(e, t, n) {
	return (t = ie(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var ae = class {
	constructor(e, t = (...e) => fetch(...e)) {
		T(this, "base", void 0), T(this, "fetcher", void 0), T(this, "manifestPromise", null), T(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function oe(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function se(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: b("div", { class: "ag-top" }),
		stage: b("div", { class: "ag-stage" }),
		side: b("div", { class: "ag-side" }),
		live: b("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, b("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function ce(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/walkers/physics.ts
var le = 1e-9, ue = {
	xs: [0, 1],
	heights: [0, 0]
};
function E(e, t) {
	let { xs: n, heights: r } = e, i = n.length - 1;
	if (t < n[0]) return r[0];
	if (t >= n[i]) return r[i];
	let a = 0, o = i;
	for (; o - a > 1;) {
		let e = a + o >> 1;
		n[e] <= t ? a = e : o = e;
	}
	return t === n[a] ? r[a] : (r[a + 1] - r[a]) / (n[a + 1] - n[a]) * (t - n[a]) + r[a];
}
function de(e, t, n, r) {
	let i = t.nodes.length, a = new Float64Array(2 * i);
	t.nodes.forEach(([e, t], n) => {
		a[2 * n] = e, a[2 * n + 1] = t;
	});
	let o = 1e400;
	for (let e = 0; e < i; e++) o = Math.min(o, a[2 * e]);
	for (let e = 0; e < i; e++) a[2 * e] = a[2 * e] - o;
	let s = 1e400;
	for (let e = 0; e < i; e++) s = Math.min(s, a[2 * e + 1] - E(n, a[2 * e]));
	let c = s - e.spawn_height;
	for (let e = 0; e < i; e++) a[2 * e + 1] = a[2 * e + 1] - c;
	if (r) for (let e = 0; e < 2 * i; e++) a[e] = a[e] + r[e];
	let l = new Float64Array(t.springs.length), u = new Int32Array(t.springs.length), d = 0;
	return t.springs.forEach((e, n) => {
		let r = t.nodes[e.b][0] - t.nodes[e.a][0], i = t.nodes[e.b][1] - t.nodes[e.a][1];
		l[n] = Math.sqrt(r * r + i * i), u[n] = e.muscle ? d++ : -1;
	}), {
		params: e,
		body: t,
		terrain: n,
		rest0: l,
		slot: u,
		muscles: d,
		pos: a,
		prev: a.slice(),
		activation: new Float64Array(d),
		contact: new Uint8Array(i),
		capSteps: 0,
		maxStrain: 0,
		steps: 0
	};
}
function fe(e, t) {
	let n = e.params, { pos: r, prev: i, activation: a } = e, o = e.body.springs, s = r.length / 2;
	for (let r = 0; r < e.muscles; r++) {
		let e = Math.min(1, Math.max(-1, t[r]));
		a[r] = a[r] + n.muscle_response * (e - a[r]);
	}
	let c = new Float64Array(2 * o.length), l = !1;
	for (let t = 0; t < o.length; t++) {
		let { a: s, b: u } = o[t], d = r[2 * u] - r[2 * s], f = r[2 * u + 1] - r[2 * s + 1], p = Math.sqrt(d * d + f * f), m = p > le, h = m ? d / p : 0, g = m ? f / p : 0, _ = (r[2 * s] - i[2 * s]) / n.dt, v = (r[2 * s + 1] - i[2 * s + 1]) / n.dt, y = (r[2 * u] - i[2 * u]) / n.dt, ee = (r[2 * u + 1] - i[2 * u + 1]) / n.dt, te = (y - _) * h + (ee - v) * g, b = e.slot[t], x = e.rest0[t] * (1 + n.muscle_amplitude * (b >= 0 ? a[b] : 0)), S = n.stiffness * (p - x) + n.damping * te;
		Math.abs(S) > n.max_force && (l = !0, S = Math.min(n.max_force, Math.max(-n.max_force, S))), e.maxStrain = Math.max(e.maxStrain, Math.abs(p / x - 1)), c[2 * t] = S * h, c[2 * t + 1] = S * g;
	}
	let u = new Float64Array(2 * s);
	for (let e = 0; e < o.length; e++) {
		let t = o[e].a;
		u[2 * t] = u[2 * t] + c[2 * e], u[2 * t + 1] = u[2 * t + 1] + c[2 * e + 1];
	}
	for (let e = 0; e < o.length; e++) {
		let t = o[e].b;
		u[2 * t] = u[2 * t] + -c[2 * e], u[2 * t + 1] = u[2 * t + 1] + -c[2 * e + 1];
	}
	let d = n.max_speed * n.dt;
	for (let t = 0; t < s; t++) {
		let a = u[2 * t] / n.node_mass, o = u[2 * t + 1] / n.node_mass - n.gravity, s = (r[2 * t] - i[2 * t]) * (1 - n.drag) + a * (n.dt * n.dt), c = (r[2 * t + 1] - i[2 * t + 1]) * (1 - n.drag) + o * (n.dt * n.dt), f = Math.sqrt(s * s + c * c);
		f > d && (l = !0, s *= d / f, c *= d / f);
		let p = r[2 * t], m = r[2 * t + 1], h = p + s, g = m + c, _ = E(e.terrain, h);
		g < _ ? (r[2 * t] = p + (h - p) * (1 - n.friction), r[2 * t + 1] = _, i[2 * t] = p, i[2 * t + 1] = _, e.contact[t] = 1) : (r[2 * t] = h, r[2 * t + 1] = g, i[2 * t] = p, i[2 * t + 1] = m, e.contact[t] = 0);
	}
	l && (e.capSteps += 1), e.steps += 1;
}
function D(e, t = e.pos) {
	let n = t.length / 2, r = 0, i = 0;
	for (let e = 0; e < n; e++) r += t[2 * e], i += t[2 * e + 1];
	return [r / n, i / n];
}
// src/walkers/brain.ts
function pe(e) {
	return [e[2] - e[0], e[3] - e[1]];
}
function O(e) {
	let [t, n] = D(e);
	return n - E(e.terrain, t);
}
function k(e) {
	return {
		height: O(e),
		segment: pe(e.pos)
	};
}
function me(e, t, n) {
	let r = e.steps * e.params.dt, i = [];
	for (let e of n.clock_hz) {
		let t = 2 * Math.PI * e * r;
		i.push(Math.sin(t), Math.cos(t));
	}
	let [a, o] = D(e), [s, c] = D(e, e.prev), l = pe(e.pos), u = t.segment, d = Math.sqrt(l[0] * l[0] + l[1] * l[1]) * Math.sqrt(u[0] * u[0] + u[1] * u[1]) + 1e-12, f = 0;
	for (let t of e.contact) f += t;
	return i.push((a - s) / e.params.dt / n.speed_scale, (o - c) / e.params.dt / n.speed_scale, (u[0] * l[1] - u[1] * l[0]) / d, (u[0] * l[0] + u[1] * l[1]) / d, f / e.contact.length, (O(e) - t.height) / n.height_scale), i;
}
function A(e, t) {
	let n = e.b_in.map((n, r) => {
		let i = 0;
		return t.forEach((t, n) => i += t * e.w_in[n][r]), Math.tanh(i + n);
	});
	return e.w_out.map((t, r) => {
		let i = 0;
		return t.forEach((e, t) => i += n[t] * e), Math.tanh(i + e.b_out[r]);
	});
}
var he = class {
	constructor(e, t, n) {
		T(this, "world", void 0), T(this, "brain", void 0), T(this, "settings", void 0), T(this, "reference", void 0), T(this, "command", []), T(this, "startX", void 0), this.world = e, this.brain = t, this.settings = n, this.reference = k(e), this.startX = D(e)[0];
	}
	advance() {
		this.world.steps % this.settings.control_every === 0 && (this.command = A(this.brain, me(this.world, this.reference, this.settings))), fe(this.world, this.command);
	}
	distance() {
		return D(this.world)[0] - this.startX;
	}
}, ge = {
	results: {
		experiment: "headline",
		budget: 5e7,
		scores: {
			crawler: {
				cmaes: {
					holdout: {
						median: 4.982369525131283,
						q1: 4.414013639417837,
						q3: 5.038653280490357,
						n: 5
					},
					uneven: {
						median: 3.498392606295018,
						q1: 2.686488224468381,
						q3: 4.198318147423314,
						n: 5
					},
					train: {
						median: 5.242837851951622,
						q1: 4.866771057269297,
						q3: 5.4066998460475855,
						n: 5
					},
					seeds: 5
				},
				ga: {
					holdout: {
						median: 3.962806510636381,
						q1: 3.5434121471213755,
						q3: 3.9806874905678584,
						n: 5
					},
					uneven: {
						median: 3.1394064410740987,
						q1: 2.4853934459413027,
						q3: 3.2166987072927036,
						n: 5
					},
					train: {
						median: 4.307408283658401,
						q1: 4.066152052343229,
						q3: 4.935050914557786,
						n: 5
					},
					seeds: 5
				},
				coevolution: {
					holdout: {
						median: 6.489587392667348,
						q1: 4.913316664722133,
						q3: 7.617586104591777,
						n: 5
					},
					uneven: {
						median: 4.094366673818011,
						q1: 3.779332424414895,
						q3: 5.8211193761952655,
						n: 5
					},
					train: {
						median: 6.951452851608084,
						q1: 5.396812797850053,
						q3: 8.667621310417264,
						n: 5
					},
					seeds: 5
				},
				ppo: {
					holdout: {
						median: 2.6589802566061613,
						q1: 2.650156123799981,
						q3: 4.59176323852884,
						n: 5
					},
					uneven: {
						median: 2.462979697018494,
						q1: 2.39843511342601,
						q3: 2.9712830874458818,
						n: 5
					},
					train: {
						median: 2.810109152716287,
						q1: 2.7130010919319547,
						q3: 4.860585272147694,
						n: 5
					},
					seeds: 5
				}
			},
			strider: {
				cmaes: {
					holdout: {
						median: 8.328761448029699,
						q1: 7.673834625472269,
						q3: 8.46837599663346,
						n: 5
					},
					uneven: {
						median: 7.0827241902619535,
						q1: 6.779407237544012,
						q3: 7.2434127568415025,
						n: 5
					},
					train: {
						median: 10.825777268866474,
						q1: 9.875422525062582,
						q3: 11.760071077296487,
						n: 5
					},
					seeds: 5
				},
				ga: {
					holdout: {
						median: 7.598351171234874,
						q1: 6.35471169972549,
						q3: 7.864883106576167,
						n: 5
					},
					uneven: {
						median: 5.621585899825528,
						q1: 5.529702855158914,
						q3: 6.3573538056202965,
						n: 5
					},
					train: {
						median: 10.104576162712362,
						q1: 9.710519650229761,
						q3: 10.447611363741693,
						n: 5
					},
					seeds: 5
				},
				coevolution: {
					holdout: {
						median: 14.252034769693518,
						q1: 9.284833758610413,
						q3: 15.633206995333092,
						n: 5
					},
					uneven: {
						median: 9.1623424528974,
						q1: 7.6532703366734465,
						q3: 11.791336257678942,
						n: 5
					},
					train: {
						median: 15.114504457450455,
						q1: 11.176529249941783,
						q3: 16.29060065695196,
						n: 5
					},
					seeds: 5
				},
				ppo: {
					holdout: {
						median: 9.160178839784408,
						q1: 5.047070021801707,
						q3: 9.804402227482083,
						n: 5
					},
					uneven: {
						median: 6.928365601042453,
						q1: 4.827806500800938,
						q3: 7.365630694866144,
						n: 5
					},
					train: {
						median: 10.635468946536175,
						q1: 6.215818902458823,
						q3: 12.761514308773192,
						n: 5
					},
					seeds: 5
				}
			},
			tripod: {
				cmaes: {
					holdout: {
						median: 12.239603717276216,
						q1: 11.348994612198979,
						q3: 12.519024316221724,
						n: 5
					},
					uneven: {
						median: 9.430463997975183,
						q1: 8.933800751388096,
						q3: 9.757684989991066,
						n: 5
					},
					train: {
						median: 12.863220538027814,
						q1: 11.519795054577617,
						q3: 13.528607971788848,
						n: 5
					},
					seeds: 5
				},
				ga: {
					holdout: {
						median: 10.734644848563223,
						q1: 10.370058810922595,
						q3: 11.35174796456771,
						n: 5
					},
					uneven: {
						median: 9.270133563753124,
						q1: 7.798493906498597,
						q3: 9.444723692619874,
						n: 5
					},
					train: {
						median: 12.87119736711055,
						q1: 12.197862736625547,
						q3: 13.661833933111113,
						n: 5
					},
					seeds: 5
				},
				coevolution: {
					holdout: {
						median: 15.041054269122668,
						q1: 13.365838136523873,
						q3: 15.251024567774826,
						n: 5
					},
					uneven: {
						median: 10.640883037022103,
						q1: 9.60529782207024,
						q3: 11.941240043385328,
						n: 5
					},
					train: {
						median: 15.645389987928638,
						q1: 14.183386142819604,
						q3: 15.784884211771955,
						n: 5
					},
					seeds: 5
				},
				ppo: {
					holdout: {
						median: 8.99026512019655,
						q1: 6.8005725862088084,
						q3: 11.383787302912861,
						n: 5
					},
					uneven: {
						median: 7.210565040753909,
						q1: 6.30921493862205,
						q3: 8.53478463388891,
						n: 5
					},
					train: {
						median: 14.278187257943452,
						q1: 11.724627141482447,
						q3: 15.761972923256366,
						n: 5
					},
					seeds: 5
				}
			}
		},
		verdicts: {
			crawler: {
				baseline: "cmaes",
				challenger_median: 6.489587392667348,
				baseline_median: 4.982369525131283,
				u: 19,
				p: .1111111111111111,
				significant: !1
			},
			strider: {
				baseline: "cmaes",
				challenger_median: 14.252034769693518,
				baseline_median: 8.328761448029699,
				u: 20,
				p: .07539682539682539,
				significant: !1
			},
			tripod: {
				baseline: "cmaes",
				challenger_median: 15.041054269122668,
				baseline_median: 12.239603717276216,
				u: 22,
				p: .027777777777777776,
				significant: !0
			}
		},
		claim_holds: !1
	},
	curves: /* @__PURE__ */ JSON.parse("{\"crawler\":{\"cmaes\":{\"steps\":[80000,1098775,2117551,3136326,4155102,5173877,6192653,7211428,8230204,9248979,10267755,11286530,12305306,13324081,14342857,15361632,16380408,17399183,18417959,19436734,20455510,21474285,22493061,23511836,24530612,25549387,26568163,27586938,28605714,29624489,30643265,31662040,32680816,33699591,34718367,35737142,36755918,37774693,38793469,39812244,40831020,41849795,42868571,43887346,44906122,45924897,46943673,47962448,48981224,50000000],\"median\":[0.29,1.59,2.55,3.26,3.6,3.73,3.89,4.17,4.17,4.2,4.2,4.56,4.76,4.86,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.95,4.95,4.95,4.95,4.95,4.97,5.04,5.04,5.04,5.06,5.06,5.06,5.1,5.1,5.1,5.1,5.1,5.1,5.11,5.18,5.18,5.18,5.2,5.2,5.2,5.24,5.24],\"q1\":[0.17,1.43,2.35,2.96,3.26,3.63,3.63,3.63,3.7,3.8,3.83,4.33,4.33,4.34,4.35,4.41,4.41,4.41,4.46,4.46,4.83,4.83,4.83,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87,4.87],\"q3\":[0.32,1.82,2.83,3.63,3.63,3.82,4.08,4.2,4.2,4.46,4.64,4.71,4.85,4.87,5.11,5.11,5.11,5.11,5.15,5.15,5.21,5.32,5.32,5.32,5.32,5.32,5.32,5.32,5.32,5.37,5.37,5.37,5.37,5.37,5.37,5.37,5.37,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41,5.41]},\"coevolution\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[0.77,1.59,2.22,2.77,3.64,3.72,3.82,4.16,4.33,4.44,4.79,4.79,4.79,5.14,6.17,6.27,6.27,6.27,6.27,6.56,6.56,6.56,6.56,6.56,6.56,6.56,6.56,6.56,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95,6.95],\"q1\":[0.61,1.32,2.09,2.65,3.27,3.65,3.65,3.83,4.1,4.14,4.44,4.52,4.52,4.52,4.6,4.69,5.08,5.08,5.08,5.08,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.3,5.36,5.36,5.36,5.36,5.36,5.36,5.36,5.37,5.37,5.37,5.4,5.4,5.4,5.4,5.4,5.4,5.4],\"q3\":[0.8,1.71,2.38,3.64,4.29,4.51,4.51,5.35,5.35,5.81,6.02,6.37,6.74,7.09,7.09,7.09,7.09,7.09,7.09,7.2,7.2,7.28,7.37,7.53,7.53,7.53,7.94,7.94,7.94,7.99,8.01,8.08,8.22,8.22,8.28,8.28,8.31,8.33,8.33,8.4,8.63,8.63,8.67,8.67,8.67,8.67,8.67,8.67,8.67,8.67]},\"ga\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[0.77,1.67,1.9,2.47,2.84,3.08,3.43,3.43,3.67,3.78,3.82,3.82,3.82,3.82,3.83,3.83,3.85,3.85,3.85,3.85,3.86,3.86,3.86,3.86,3.86,3.86,3.93,3.93,3.93,3.93,3.93,4.0,4.0,4.0,4.0,4.02,4.13,4.13,4.13,4.17,4.17,4.31,4.31,4.31,4.31,4.31,4.31,4.31,4.31,4.31],\"q1\":[0.61,1.25,1.81,2.38,2.83,3.05,3.21,3.41,3.58,3.7,3.7,3.7,3.7,3.7,3.78,3.78,3.78,3.78,3.78,3.78,3.85,3.85,3.85,3.85,3.85,3.85,3.86,3.86,3.93,3.93,3.93,3.93,3.93,3.93,3.93,3.93,4.06,4.06,4.06,4.06,4.06,4.06,4.06,4.06,4.06,4.07,4.07,4.07,4.07,4.07],\"q3\":[0.8,1.76,1.95,2.65,2.95,3.12,3.6,3.67,3.75,3.78,3.98,4.13,4.13,4.13,4.25,4.26,4.26,4.31,4.38,4.38,4.38,4.63,4.63,4.63,4.63,4.63,4.63,4.63,4.64,4.76,4.76,4.81,4.81,4.81,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94,4.94]},\"ppo\":{\"steps\":[68000,1086612,2105224,3123836,4142448,5161061,6179673,7198285,8216897,9235510,10254122,11272734,12291346,13309959,14328571,15347183,16365795,17384408,18403020,19421632,20440244,21458857,22477469,23496081,24514693,25533306,26551918,27570530,28589142,29607755,30626367,31644979,32663591,33682204,34700816,35719428,36738040,37756653,38775265,39793877,40812489,41831102,42849714,43868326,44886938,45905551,46924163,47942775,48961387,49980000],\"median\":[-0.05,0.11,0.66,1.1,1.36,1.48,1.59,1.67,1.67,1.71,1.8,1.88,2.1,2.11,2.11,2.21,2.43,2.45,2.45,2.46,2.47,2.52,2.52,2.52,2.56,2.57,2.57,2.59,2.59,2.61,2.62,2.62,2.62,2.64,2.65,2.67,2.76,2.76,2.76,2.76,2.76,2.77,2.81,2.81,2.81,2.81,2.81,2.81,2.81,2.81],\"q1\":[-0.09,0.01,0.38,0.86,0.94,1.15,1.24,1.36,1.47,1.47,1.65,1.78,1.94,1.99,2.01,2.18,2.25,2.3,2.34,2.39,2.41,2.45,2.48,2.5,2.5,2.52,2.54,2.54,2.56,2.57,2.61,2.61,2.62,2.62,2.62,2.67,2.69,2.69,2.69,2.69,2.69,2.69,2.69,2.71,2.71,2.71,2.71,2.71,2.71,2.71],\"q3\":[0.03,0.24,0.78,2.42,2.64,3.09,3.42,3.76,3.92,3.98,4.08,4.13,4.16,4.23,4.33,4.39,4.39,4.47,4.54,4.57,4.59,4.59,4.63,4.72,4.74,4.74,4.74,4.74,4.74,4.74,4.74,4.74,4.74,4.74,4.78,4.81,4.81,4.81,4.83,4.83,4.83,4.83,4.83,4.83,4.83,4.83,4.83,4.86,4.86,4.86]}},\"strider\":{\"cmaes\":{\"steps\":[80000,1098775,2117551,3136326,4155102,5173877,6192653,7211428,8230204,9248979,10267755,11286530,12305306,13324081,14342857,15361632,16380408,17399183,18417959,19436734,20455510,21474285,22493061,23511836,24530612,25549387,26568163,27586938,28605714,29624489,30643265,31662040,32680816,33699591,34718367,35737142,36755918,37774693,38793469,39812244,40831020,41849795,42868571,43887346,44906122,45924897,46943673,47962448,48981224,50000000],\"median\":[1.88,3.27,5.07,5.72,6.53,7.22,7.22,7.78,7.78,7.78,7.78,7.91,7.91,7.91,7.91,7.91,8.6,8.6,8.6,9.14,9.14,9.14,9.14,9.14,9.14,9.14,9.14,9.37,9.37,9.48,9.48,9.69,10.45,10.45,10.45,10.45,10.45,10.45,10.45,10.45,10.45,10.57,10.57,10.61,10.61,10.61,10.61,10.61,10.61,10.83],\"q1\":[1.47,3.2,4.93,5.69,5.94,6.14,6.14,7.64,7.64,7.64,7.64,7.78,7.78,7.78,7.78,7.83,7.91,7.91,8.0,8.0,8.07,8.46,8.49,8.49,8.49,9.09,9.09,9.14,9.14,9.37,9.37,9.48,9.69,9.69,9.69,9.69,9.69,9.69,9.69,9.69,9.88,9.88,9.88,9.88,9.88,9.88,9.88,9.88,9.88,9.88],\"q3\":[2.09,3.59,5.55,5.81,6.78,7.34,7.34,7.91,7.91,7.91,7.91,8.4,9.0,9.63,9.63,9.63,9.63,9.76,9.77,9.77,9.77,9.77,9.77,9.98,9.98,9.98,9.98,10.48,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.09,11.31,11.68,11.68,11.68,11.68,11.68,11.68,11.76,11.76]},\"coevolution\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[2.44,3.76,4.47,5.52,6.73,7.62,8.44,8.89,9.17,9.32,9.34,10.23,10.23,10.4,10.4,10.91,11.41,12.2,12.2,12.2,12.2,12.2,12.2,12.76,12.76,12.76,12.76,12.76,12.76,12.76,13.46,13.46,13.89,13.89,14.39,14.39,14.39,14.58,14.58,14.58,14.99,15.11,15.11,15.11,15.11,15.11,15.11,15.11,15.11,15.11],\"q1\":[1.98,3.62,4.33,5.1,6.68,6.96,7.99,8.44,9.01,9.27,9.27,9.27,9.27,9.27,9.27,9.27,9.27,9.27,9.27,9.27,9.68,9.68,9.68,9.68,9.68,9.68,9.68,9.7,9.7,10.06,10.06,10.06,10.06,10.06,10.06,10.06,10.06,10.06,10.2,10.22,10.22,10.22,11.18,11.18,11.18,11.18,11.18,11.18,11.18,11.18],\"q3\":[2.62,3.83,5.52,6.47,7.34,8.43,8.89,9.01,9.27,9.34,10.23,10.39,10.81,11.95,12.18,12.58,13.05,13.05,13.05,13.05,13.05,13.05,13.07,13.19,13.19,13.19,13.46,13.46,13.46,13.46,13.58,13.97,14.66,14.66,14.66,15.11,15.11,15.11,15.11,15.11,15.11,15.68,15.98,15.98,15.98,15.98,15.98,16.23,16.29,16.29]},\"ga\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[2.44,4.05,4.7,5.31,5.52,6.08,6.67,7.09,7.17,7.74,8.15,8.15,8.15,8.45,8.45,8.45,8.64,8.64,9.05,9.05,9.05,9.05,9.11,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.75,9.75,9.75,9.75,9.75,9.75,9.75,9.75,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1],\"q1\":[1.98,3.83,4.52,4.75,5.27,6.0,6.47,6.85,7.15,7.7,7.84,7.98,7.98,8.15,8.15,8.15,8.15,8.15,8.15,8.15,8.15,8.15,9.05,9.05,9.05,9.45,9.45,9.45,9.51,9.51,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71,9.71],\"q3\":[2.62,4.3,4.91,5.44,5.84,6.27,7.2,7.2,7.7,7.84,8.37,8.37,8.37,8.59,8.59,9.05,9.05,9.05,9.09,9.09,9.09,9.11,9.71,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.42,10.42,10.42,10.42,10.42,10.42,10.42,10.45,10.45,10.45,10.45,10.45]},\"ppo\":{\"steps\":[68000,1086612,2105224,3123836,4142448,5161061,6179673,7198285,8216897,9235510,10254122,11272734,12291346,13309959,14328571,15347183,16365795,17384408,18403020,19421632,20440244,21458857,22477469,23496081,24514693,25533306,26551918,27570530,28589142,29607755,30626367,31644979,32663591,33682204,34700816,35719428,36738040,37756653,38775265,39793877,40812489,41831102,42849714,43868326,44886938,45905551,46924163,47942775,48961387,49980000],\"median\":[-0.25,0.27,0.79,1.46,3.21,3.21,3.53,5.26,5.67,6.77,6.95,8.1,8.1,8.56,8.56,8.67,8.67,8.71,9.21,9.31,9.78,9.78,9.78,9.78,9.82,9.82,9.82,9.82,9.82,9.82,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.1,10.12,10.14,10.25,10.39,10.39,10.39,10.39,10.39,10.39,10.39,10.64,10.64],\"q1\":[-0.38,0.02,0.59,1.12,1.31,1.66,2.17,2.54,3.62,3.62,3.62,3.62,4.16,4.16,4.16,4.73,5.13,5.13,5.13,5.17,5.17,5.17,5.17,5.61,5.61,5.61,5.61,5.61,5.61,5.61,5.61,5.61,5.61,5.66,5.66,5.66,5.66,5.66,5.66,5.66,5.66,5.66,5.66,5.66,5.66,6.22,6.22,6.22,6.22,6.22],\"q3\":[0.77,1.73,2.65,3.21,4.23,5.24,5.4,6.08,6.82,7.3,7.71,8.31,8.56,8.67,8.67,8.75,9.29,9.31,9.31,9.7,10.74,10.74,10.74,10.74,10.74,10.74,10.74,10.74,10.8,11.33,11.33,11.33,11.6,11.6,11.63,11.63,11.63,11.71,12.05,12.45,12.45,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.76]}},\"tripod\":{\"cmaes\":{\"steps\":[80000,1098775,2117551,3136326,4155102,5173877,6192653,7211428,8230204,9248979,10267755,11286530,12305306,13324081,14342857,15361632,16380408,17399183,18417959,19436734,20455510,21474285,22493061,23511836,24530612,25549387,26568163,27586938,28605714,29624489,30643265,31662040,32680816,33699591,34718367,35737142,36755918,37774693,38793469,39812244,40831020,41849795,42868571,43887346,44906122,45924897,46943673,47962448,48981224,50000000],\"median\":[2.07,5.66,6.9,7.3,7.57,8.64,8.75,8.75,8.75,8.75,9.22,9.47,9.98,10.33,10.33,10.33,10.33,10.33,10.33,10.33,10.33,10.33,10.33,10.33,10.45,10.99,10.99,10.99,11.63,11.7,11.7,11.94,12.19,12.57,12.57,12.57,12.71,12.71,12.71,12.71,12.71,12.85,12.85,12.85,12.85,12.86,12.86,12.86,12.86,12.86],\"q1\":[1.9,4.64,6.14,7.15,7.3,8.3,8.3,8.3,8.67,8.67,8.95,9.43,9.43,9.51,9.51,9.51,9.54,9.76,9.76,9.76,10.01,10.01,10.01,10.01,10.01,10.01,10.01,10.09,10.09,10.09,10.91,10.91,10.91,10.91,10.96,10.97,11.04,11.4,11.4,11.4,11.52,11.52,11.52,11.52,11.52,11.52,11.52,11.52,11.52,11.52],\"q3\":[2.58,6.1,7.15,7.5,7.77,9.13,9.3,9.67,9.93,9.93,10.27,10.33,10.33,10.47,10.47,10.47,11.03,11.15,11.15,11.15,11.15,11.62,11.96,11.96,12.19,12.19,12.19,12.69,12.69,12.69,12.69,12.69,12.69,12.71,12.71,12.71,12.93,13.09,13.49,13.49,13.53,13.53,13.53,13.53,13.53,13.53,13.53,13.53,13.53,13.53]},\"coevolution\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[3.17,5.32,6.77,7.84,9.43,10.19,10.26,11.87,12.07,12.07,12.07,12.07,12.41,12.41,13.01,13.57,13.57,13.57,13.57,13.57,13.57,13.88,14.76,14.76,14.76,14.76,14.88,14.88,14.88,14.88,14.88,14.88,14.88,14.88,14.88,14.88,15.48,15.48,15.48,15.48,15.48,15.65,15.65,15.65,15.65,15.65,15.65,15.65,15.65,15.65],\"q1\":[3.13,5.13,6.74,7.3,8.01,8.68,10.08,10.37,10.7,10.7,10.79,10.79,11.21,11.21,11.21,11.21,11.21,11.25,11.25,11.25,11.25,11.25,11.47,11.47,11.47,11.91,11.91,11.91,12.21,12.25,12.36,12.62,12.62,12.7,13.13,13.13,13.13,13.13,13.13,13.49,13.96,13.96,13.96,13.96,14.17,14.17,14.17,14.17,14.18,14.18],\"q3\":[3.42,6.77,7.41,9.07,9.67,11.02,11.35,12.07,12.79,12.79,12.79,12.79,13.97,14.05,14.05,14.05,14.05,14.38,14.38,14.48,14.48,14.93,14.93,14.93,14.93,15.16,15.16,15.21,15.48,15.48,15.48,15.48,15.48,15.48,15.48,15.48,15.65,15.65,15.65,15.65,15.65,15.78,15.78,15.78,15.78,15.78,15.78,15.78,15.78,15.78]},\"ga\":{\"steps\":[256000,1269877,2283755,3297632,4311510,5325387,6339265,7353142,8367020,9380897,10394775,11408653,12422530,13436408,14450285,15464163,16478040,17491918,18505795,19519673,20533551,21547428,22561306,23575183,24589061,25602938,26616816,27630693,28644571,29658448,30672326,31686204,32700081,33713959,34727836,35741714,36755591,37769469,38783346,39797224,40811102,41824979,42838857,43852734,44866612,45880489,46894367,47908244,48922122,49936000],\"median\":[3.17,6.21,7.08,8.83,9.02,9.57,10.5,10.65,10.65,10.79,10.79,10.79,10.95,10.95,11.05,11.59,11.59,11.59,11.59,11.59,11.59,12.0,12.0,12.0,12.0,12.0,12.0,12.0,12.11,12.11,12.11,12.11,12.31,12.48,12.48,12.55,12.55,12.55,12.66,12.87,12.87,12.87,12.87,12.87,12.87,12.87,12.87,12.87,12.87,12.87],\"q1\":[3.13,5.94,6.84,8.07,8.48,8.5,8.67,9.48,9.8,10.36,10.36,10.36,10.36,10.57,10.57,10.57,10.57,10.57,10.57,11.26,11.26,11.26,11.26,11.35,11.35,11.35,11.35,11.57,11.57,11.57,11.62,11.62,11.62,11.62,11.62,11.62,11.62,11.62,11.71,11.71,11.71,11.71,11.71,12.2,12.2,12.2,12.2,12.2,12.2,12.2],\"q3\":[3.42,7.06,8.32,9.19,9.52,9.97,10.95,10.95,11.04,11.07,11.07,11.3,11.3,11.3,11.72,11.72,11.83,11.86,11.86,11.86,11.86,12.05,12.05,12.08,12.59,12.59,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66,13.66]},\"ppo\":{\"steps\":[68000,1086612,2105224,3123836,4142448,5161061,6179673,7198285,8216897,9235510,10254122,11272734,12291346,13309959,14328571,15347183,16365795,17384408,18403020,19421632,20440244,21458857,22477469,23496081,24514693,25533306,26551918,27570530,28589142,29607755,30626367,31644979,32663591,33682204,34700816,35719428,36738040,37756653,38775265,39793877,40812489,41831102,42849714,43868326,44886938,45905551,46924163,47942775,48961387,49980000],\"median\":[0.23,2.74,4.2,6.14,6.9,8.45,8.45,8.81,9.48,9.73,9.99,9.99,10.79,11.77,11.95,11.95,11.95,12.06,12.89,12.89,12.89,12.89,12.89,12.98,13.03,13.03,13.06,13.4,13.4,13.76,13.76,13.9,13.9,14.12,14.12,14.12,14.12,14.16,14.16,14.2,14.26,14.28,14.28,14.28,14.28,14.28,14.28,14.28,14.28,14.28],\"q1\":[0.16,1.9,2.95,4.49,4.88,5.15,5.32,5.86,5.86,6.05,6.12,6.2,6.39,6.73,6.73,6.73,6.73,6.89,7.81,7.81,7.81,7.81,8.49,8.49,8.49,8.49,8.49,8.49,8.49,8.49,9.13,9.13,9.13,9.13,9.13,9.13,9.13,9.13,9.13,10.06,10.62,11.72,11.72,11.72,11.72,11.72,11.72,11.72,11.72,11.72],\"q3\":[2.15,2.84,5.01,6.35,7.35,8.57,9.7,9.71,10.79,10.79,11.14,11.59,12.11,12.11,12.11,12.84,12.84,12.98,13.42,13.42,13.42,13.42,13.42,13.42,13.42,13.42,13.42,14.51,14.51,15.19,15.19,15.19,15.31,15.4,15.4,15.4,15.4,15.4,15.4,15.4,15.4,15.4,15.76,15.76,15.76,15.76,15.76,15.76,15.76,15.76]}}}"),
	confirm: {
		experiment: "confirm",
		budget: 5e7,
		scores: {
			crawler: {
				cmaes: {
					holdout: {
						median: 4.395993065479497,
						q1: 4.160689540140416,
						q3: 5.413346743468631,
						n: 10
					},
					uneven: {
						median: 3.695434554056937,
						q1: 3.418979079748514,
						q3: 4.381759070497347,
						n: 10
					},
					train: {
						median: 4.761385085621891,
						q1: 4.288831555939366,
						q3: 5.479951108985636,
						n: 10
					},
					seeds: 10
				},
				coevolution: {
					holdout: {
						median: 5.2056465607591615,
						q1: 4.806202918723983,
						q3: 5.440624370895241,
						n: 10
					},
					uneven: {
						median: 3.066414504944534,
						q1: 2.8424012209589327,
						q3: 3.6723031950942846,
						n: 10
					},
					train: {
						median: 5.524606491590509,
						q1: 5.133610280541495,
						q3: 5.66155286051107,
						n: 10
					},
					seeds: 10
				}
			},
			strider: {
				cmaes: {
					holdout: {
						median: 8.954760289535976,
						q1: 8.150262743298283,
						q3: 10.500224727112196,
						n: 10
					},
					uneven: {
						median: 7.765406881010796,
						q1: 6.954976197068779,
						q3: 8.336879573871327,
						n: 10
					},
					train: {
						median: 12.244568130066998,
						q1: 10.401112742516535,
						q3: 12.831313223248248,
						n: 10
					},
					seeds: 10
				},
				coevolution: {
					holdout: {
						median: 13.88925968237459,
						q1: 12.527264253299915,
						q3: 15.038717898949177,
						n: 10
					},
					uneven: {
						median: 10.98345357852645,
						q1: 8.947542204914198,
						q3: 12.786291547130727,
						n: 10
					},
					train: {
						median: 16.96524485125923,
						q1: 15.788108592603786,
						q3: 18.46306613949174,
						n: 10
					},
					seeds: 10
				}
			},
			tripod: {
				cmaes: {
					holdout: {
						median: 10.110471980740485,
						q1: 8.547395395760919,
						q3: 11.895784016896775,
						n: 10
					},
					uneven: {
						median: 8.66524179565466,
						q1: 7.483993898626722,
						q3: 9.09209645226997,
						n: 10
					},
					train: {
						median: 13.296798346153683,
						q1: 11.547159813509777,
						q3: 13.87081168375857,
						n: 10
					},
					seeds: 10
				},
				coevolution: {
					holdout: {
						median: 15.399134850460452,
						q1: 13.204431246524809,
						q3: 16.372654054580895,
						n: 10
					},
					uneven: {
						median: 11.473944664103133,
						q1: 10.580655002151971,
						q3: 13.562144059871349,
						n: 10
					},
					train: {
						median: 16.828714965332267,
						q1: 14.976898462772763,
						q3: 19.190070618379416,
						n: 10
					},
					seeds: 10
				}
			}
		},
		verdicts: {
			crawler: {
				baseline: "cmaes",
				challenger_median: 5.2056465607591615,
				baseline_median: 4.395993065479497,
				u: 66,
				p: .12372534586156878,
				significant: !1
			},
			strider: {
				baseline: "cmaes",
				challenger_median: 13.88925968237459,
				baseline_median: 8.954760289535976,
				u: 84,
				p: .004465348892593475,
				significant: !0
			},
			tripod: {
				baseline: "cmaes",
				challenger_median: 15.399134850460452,
				baseline_median: 10.110471980740485,
				u: 94,
				p: .00016237632336703545,
				significant: !0
			}
		},
		claim_holds: !0
	},
	levels: [{
		experiment: "headline",
		levels: [
			"flat",
			"bumpy",
			"pits",
			"rough",
			"boulders",
			"hills",
			"stairs",
			"mountains"
		],
		ground_seeds: [
			1,
			2,
			3,
			4,
			5
		],
		runs: [
			{
				body: "crawler",
				method: "cmaes",
				seed: 0,
				scores: {
					flat: 5.131,
					bumpy: 1.092,
					pits: 1.742,
					rough: .967,
					boulders: 1.435,
					hills: 1.672,
					stairs: .543,
					mountains: 1.117
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 2.831,
					bumpy: .39,
					pits: 1.704,
					rough: -.234,
					boulders: .992,
					hills: .991,
					stairs: .197,
					mountains: .749
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 5.144,
					bumpy: 1.66,
					pits: 1.766,
					rough: .687,
					boulders: 1.319,
					hills: 1.257,
					stairs: 1.191,
					mountains: .71
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 4.466,
					bumpy: 3.089,
					pits: 1.889,
					rough: 1.547,
					boulders: 1.777,
					hills: 2.558,
					stairs: 1.705,
					mountains: 1.267
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 4.799,
					bumpy: 2.586,
					pits: 1.94,
					rough: 1.724,
					boulders: 1.473,
					hills: .3,
					stairs: -.158,
					mountains: .517
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 7.25,
					bumpy: 2.674,
					pits: 1.867,
					rough: .713,
					boulders: 1.26,
					hills: 3.043,
					stairs: .938,
					mountains: 1.316
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 4.611,
					bumpy: 3.192,
					pits: 1.849,
					rough: 1.136,
					boulders: 1.259,
					hills: 1.677,
					stairs: 1.01,
					mountains: .876
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 4.798,
					bumpy: .817,
					pits: 1.719,
					rough: .477,
					boulders: 1.3,
					hills: .723,
					stairs: .827,
					mountains: .414
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 6.288,
					bumpy: 2.383,
					pits: .875,
					rough: .848,
					boulders: 1.326,
					hills: .364,
					stairs: -.731,
					mountains: -.081
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 15.6,
					bumpy: 8.409,
					pits: 3.13,
					rough: 2.841,
					boulders: 2.952,
					hills: 4.564,
					stairs: 4.632,
					mountains: 2.599
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 0,
				scores: {
					flat: 4.044,
					bumpy: .872,
					pits: 1.534,
					rough: .434,
					boulders: 1.148,
					hills: .76,
					stairs: .007,
					mountains: .237
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 1,
				scores: {
					flat: 3.432,
					bumpy: .062,
					pits: 1.656,
					rough: -.043,
					boulders: 1.266,
					hills: .176,
					stairs: .002,
					mountains: .189
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 2,
				scores: {
					flat: 4.227,
					bumpy: 1.435,
					pits: 1.545,
					rough: .614,
					boulders: 1.071,
					hills: 1.399,
					stairs: .447,
					mountains: .824
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 3,
				scores: {
					flat: 4.34,
					bumpy: .613,
					pits: 1.611,
					rough: .005,
					boulders: 1.367,
					hills: 1.46,
					stairs: .631,
					mountains: .588
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 4,
				scores: {
					flat: 4.037,
					bumpy: 1.301,
					pits: 1.565,
					rough: .631,
					boulders: 1.305,
					hills: .647,
					stairs: -.145,
					mountains: .416
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 2.554,
					bumpy: .686,
					pits: 1.606,
					rough: .288,
					boulders: 1.319,
					hills: .813,
					stairs: -.58,
					mountains: .644
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 2.628,
					bumpy: 1.18,
					pits: 1.601,
					rough: .423,
					boulders: 1.218,
					hills: 1.042,
					stairs: .695,
					mountains: .434
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 4.759,
					bumpy: 2.034,
					pits: 1.662,
					rough: 1.247,
					boulders: 1.926,
					hills: 1.67,
					stairs: .94,
					mountains: .862
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 2.031,
					bumpy: 1.408,
					pits: 1.602,
					rough: .786,
					boulders: 1.273,
					hills: .768,
					stairs: .884,
					mountains: .702
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 5.431,
					bumpy: .825,
					pits: 1.717,
					rough: .67,
					boulders: 1.606,
					hills: 1.229,
					stairs: .967,
					mountains: 1.459
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 0,
				scores: {
					flat: 8.686,
					bumpy: 3.933,
					pits: 2.924,
					rough: 1.725,
					boulders: 1.909,
					hills: 1.335,
					stairs: .466,
					mountains: .486
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 7.38,
					bumpy: 5.314,
					pits: 3.966,
					rough: 4.246,
					boulders: 3.066,
					hills: .735,
					stairs: 2.309,
					mountains: .869
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 8.115,
					bumpy: 6.332,
					pits: 3.847,
					rough: 2.499,
					boulders: 3.348,
					hills: 1.141,
					stairs: .278,
					mountains: -.094
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 8.375,
					bumpy: 4.078,
					pits: 2.283,
					rough: 4.711,
					boulders: 2.115,
					hills: .89,
					stairs: 2.402,
					mountains: 1.185
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 9.107,
					bumpy: 5.273,
					pits: 3.634,
					rough: 4.387,
					boulders: 4.787,
					hills: .792,
					stairs: 1.046,
					mountains: .617
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 12.201,
					bumpy: 4.895,
					pits: 2.618,
					rough: 2.152,
					boulders: 2.743,
					hills: 2.581,
					stairs: 2.589,
					mountains: 1.959
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 15.746,
					bumpy: 9.221,
					pits: 2.86,
					rough: 7.508,
					boulders: 3.709,
					hills: 7.578,
					stairs: 5.518,
					mountains: 4.081
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 5.951,
					bumpy: 2.928,
					pits: 2.879,
					rough: 2.071,
					boulders: 2.979,
					hills: .568,
					stairs: 2.08,
					mountains: .862
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 16.114,
					bumpy: 11.067,
					pits: 3.013,
					rough: 4.874,
					boulders: 2.285,
					hills: 4.305,
					stairs: 4.456,
					mountains: .731
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 7.692,
					bumpy: 3.114,
					pits: 2.374,
					rough: 2.571,
					boulders: 2.846,
					hills: .571,
					stairs: .59,
					mountains: .486
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 0,
				scores: {
					flat: 10.102,
					bumpy: 5.748,
					pits: 3.038,
					rough: 2.827,
					boulders: 1.702,
					hills: 2.291,
					stairs: -.171,
					mountains: 1.068
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 1,
				scores: {
					flat: 6.273,
					bumpy: 4.345,
					pits: 3.93,
					rough: 1.328,
					boulders: 1.957,
					hills: .987,
					stairs: .532,
					mountains: .742
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 2,
				scores: {
					flat: 7.908,
					bumpy: 2.093,
					pits: 2.806,
					rough: 1.111,
					boulders: 2.089,
					hills: .783,
					stairs: .772,
					mountains: .424
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 3,
				scores: {
					flat: 8.123,
					bumpy: 3.789,
					pits: 3.189,
					rough: 2.627,
					boulders: 2.225,
					hills: -.059,
					stairs: .536,
					mountains: -.459
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 4,
				scores: {
					flat: 3.806,
					bumpy: 3.848,
					pits: 3.632,
					rough: 1.495,
					boulders: .797,
					hills: -.647,
					stairs: .907,
					mountains: .142
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 9.71,
					bumpy: 2.51,
					pits: 3.384,
					rough: 2.549,
					boulders: 3.591,
					hills: 1.143,
					stairs: 1.026,
					mountains: .905
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 10.555,
					bumpy: 6.375,
					pits: 5.208,
					rough: 4.199,
					boulders: 2.7,
					hills: .647,
					stairs: 2.527,
					mountains: .161
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 10.05,
					bumpy: 3.326,
					pits: 2.862,
					rough: 1.432,
					boulders: 1.824,
					hills: 2.175,
					stairs: 1.797,
					mountains: .976
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 3.247,
					bumpy: 2.027,
					pits: 2.242,
					rough: 1.244,
					boulders: 1.635,
					hills: 2.205,
					stairs: 1.879,
					mountains: 1.106
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 4.705,
					bumpy: 1.681,
					pits: 3.58,
					rough: 1.527,
					boulders: 3.149,
					hills: .662,
					stairs: .125,
					mountains: .808
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 0,
				scores: {
					flat: 11.352,
					bumpy: 5.986,
					pits: 3.112,
					rough: 2.265,
					boulders: 1.754,
					hills: -.108,
					stairs: -.213,
					mountains: -.39
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 10.926,
					bumpy: 6.547,
					pits: 2.585,
					rough: 3.698,
					boulders: 2.458,
					hills: .916,
					stairs: .094,
					mountains: .101
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 13.284,
					bumpy: 5.159,
					pits: 3.86,
					rough: 3.13,
					boulders: 2.432,
					hills: .719,
					stairs: .628,
					mountains: .714
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 11.239,
					bumpy: 6.715,
					pits: 4.202,
					rough: 1.902,
					boulders: .445,
					hills: 1.161,
					stairs: 1.446,
					mountains: .067
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 9.239,
					bumpy: 6.632,
					pits: 3.716,
					rough: 3.656,
					boulders: 1.592,
					hills: 1.627,
					stairs: 4.383,
					mountains: .516
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 11.791,
					bumpy: 8.271,
					pits: 3.426,
					rough: 4.347,
					boulders: 2.338,
					hills: 1.81,
					stairs: 1.47,
					mountains: -.755
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 14.563,
					bumpy: 6.45,
					pits: 2.79,
					rough: 2.99,
					boulders: 2.402,
					hills: 3.448,
					stairs: 1.551,
					mountains: 1.149
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 11.221,
					bumpy: 6.446,
					pits: 2.985,
					rough: 3.004,
					boulders: 2.498,
					hills: 2.869,
					stairs: 1.782,
					mountains: .376
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 14.133,
					bumpy: 10.549,
					pits: 3.268,
					rough: 3.934,
					boulders: 2.637,
					hills: 2.45,
					stairs: 3.536,
					mountains: 2.061
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 15.316,
					bumpy: 10.259,
					pits: 2.896,
					rough: 5.639,
					boulders: 3.01,
					hills: 6.109,
					stairs: 4.471,
					mountains: 3.35
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 0,
				scores: {
					flat: 10.516,
					bumpy: 7.073,
					pits: 2.792,
					rough: 4.071,
					boulders: 2.312,
					hills: 3.32,
					stairs: 2.603,
					mountains: 1.454
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 1,
				scores: {
					flat: 6.871,
					bumpy: 2.201,
					pits: 2.978,
					rough: 1.455,
					boulders: 2.09,
					hills: .49,
					stairs: 1.607,
					mountains: .747
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 2,
				scores: {
					flat: 10.679,
					bumpy: 6.432,
					pits: 3.4,
					rough: 3.326,
					boulders: 2.335,
					hills: 1.472,
					stairs: 1.965,
					mountains: .752
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 3,
				scores: {
					flat: 14.036,
					bumpy: 1.817,
					pits: 2.346,
					rough: 1.256,
					boulders: .73,
					hills: .358,
					stairs: .06,
					mountains: -.313
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 4,
				scores: {
					flat: 10.187,
					bumpy: 4.845,
					pits: 3.53,
					rough: 3.884,
					boulders: 2.589,
					hills: 1.278,
					stairs: 2.031,
					mountains: 1.233
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 9.451,
					bumpy: 3.074,
					pits: 3.5,
					rough: 4.089,
					boulders: 3.375,
					hills: 2.078,
					stairs: 2.625,
					mountains: .812
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 10.267,
					bumpy: 7.116,
					pits: 3.788,
					rough: 4.305,
					boulders: 4.408,
					hills: .212,
					stairs: 2.823,
					mountains: 1.607
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 2.282,
					bumpy: 7.884,
					pits: 2.898,
					rough: 3.609,
					boulders: 1.927,
					hills: .895,
					stairs: 3.142,
					mountains: .628
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 12.531,
					bumpy: 7.539,
					pits: 3.103,
					rough: 5.368,
					boulders: 1.827,
					hills: 7.033,
					stairs: 5.196,
					mountains: 1.644
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 6.183,
					bumpy: 5.929,
					pits: 2.874,
					rough: 4.024,
					boulders: 3.122,
					hills: 1.992,
					stairs: 1.765,
					mountains: 1.404
				}
			}
		]
	}, {
		experiment: "confirm",
		levels: [
			"flat",
			"bumpy",
			"pits",
			"rough",
			"boulders",
			"hills",
			"stairs",
			"mountains"
		],
		ground_seeds: [
			1,
			2,
			3,
			4,
			5
		],
		runs: [
			{
				body: "crawler",
				method: "cmaes",
				seed: 10,
				scores: {
					flat: 4.337,
					bumpy: 1.762,
					pits: 1.864,
					rough: .602,
					boulders: 1.468,
					hills: .952,
					stairs: 1.198,
					mountains: 1.022
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 3.986,
					bumpy: 1.629,
					pits: 1.892,
					rough: .919,
					boulders: 1.35,
					hills: 1.807,
					stairs: .181,
					mountains: 1.326
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 4.261,
					bumpy: 1.319,
					pits: 1.908,
					rough: 1.163,
					boulders: 1.431,
					hills: .95,
					stairs: .665,
					mountains: .299
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 5.709,
					bumpy: 2.229,
					pits: 1.959,
					rough: .544,
					boulders: 1.083,
					hills: 1.546,
					stairs: -.327,
					mountains: .496
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 5.425,
					bumpy: 1.816,
					pits: 1.586,
					rough: .809,
					boulders: 1.725,
					hills: 1.494,
					stairs: 1.029,
					mountains: 1.125
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 5.158,
					bumpy: 1.867,
					pits: 1.771,
					rough: .464,
					boulders: 1.586,
					hills: 1.568,
					stairs: 1.56,
					mountains: 1.014
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 4.521,
					bumpy: 2.014,
					pits: 1.886,
					rough: 1.179,
					boulders: 1.5,
					hills: 1.48,
					stairs: 1.2,
					mountains: 1.126
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 4.065,
					bumpy: 1.341,
					pits: 1.759,
					rough: .842,
					boulders: 1.238,
					hills: 1.795,
					stairs: 1.499,
					mountains: 1.244
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 3.696,
					bumpy: 1.897,
					pits: 1.647,
					rough: .575,
					boulders: 1.231,
					hills: .793,
					stairs: -.126,
					mountains: .606
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 6.194,
					bumpy: 2.496,
					pits: 1.783,
					rough: 1.204,
					boulders: 1.442,
					hills: 1.821,
					stairs: .461,
					mountains: .903
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 6.818,
					bumpy: 4.403,
					pits: 2.584,
					rough: 2.124,
					boulders: 2.162,
					hills: 2.293,
					stairs: .951,
					mountains: 1.479
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 5.123,
					bumpy: -.028,
					pits: 1.657,
					rough: .082,
					boulders: 1.423,
					hills: -.017,
					stairs: .401,
					mountains: -.049
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 5.246,
					bumpy: 1.604,
					pits: 1.734,
					rough: .92,
					boulders: 1.894,
					hills: 1.573,
					stairs: .909,
					mountains: .962
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 7.393,
					bumpy: 2.094,
					pits: 1.843,
					rough: 1.395,
					boulders: 1.62,
					hills: 2.138,
					stairs: 2.307,
					mountains: 1.925
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 5.368,
					bumpy: 1.327,
					pits: 1.62,
					rough: .698,
					boulders: 1.097,
					hills: .592,
					stairs: .805,
					mountains: .069
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 4.948,
					bumpy: 1.791,
					pits: 1.743,
					rough: .733,
					boulders: 1.36,
					hills: .481,
					stairs: .184,
					mountains: .774
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 4.735,
					bumpy: .439,
					pits: 1.589,
					rough: .29,
					boulders: 1.308,
					hills: .372,
					stairs: .469,
					mountains: .243
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 3.669,
					bumpy: 1.398,
					pits: 1.686,
					rough: .296,
					boulders: 1.492,
					hills: .91,
					stairs: .789,
					mountains: .671
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 5.323,
					bumpy: .195,
					pits: .736,
					rough: -.792,
					boulders: 1.373,
					hills: 1.133,
					stairs: -.681,
					mountains: .763
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 4.515,
					bumpy: .815,
					pits: 1.491,
					rough: .099,
					boulders: 1.625,
					hills: .058,
					stairs: .685,
					mountains: -.053
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 10,
				scores: {
					flat: 6.106,
					bumpy: 3.429,
					pits: 2.79,
					rough: 1.349,
					boulders: 1.984,
					hills: .916,
					stairs: .442,
					mountains: .56
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 8.373,
					bumpy: 2.746,
					pits: 1.57,
					rough: 1.862,
					boulders: 2.449,
					hills: -.07,
					stairs: -.351,
					mountains: -.088
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 17.518,
					bumpy: 2.862,
					pits: 1.723,
					rough: 2.398,
					boulders: 2.543,
					hills: .17,
					stairs: 1.152,
					mountains: -.155
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 8.428,
					bumpy: 6.917,
					pits: 2.725,
					rough: 2.921,
					boulders: 3.267,
					hills: 1.56,
					stairs: 3.948,
					mountains: .62
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 8.354,
					bumpy: 5.992,
					pits: 2.681,
					rough: 2.769,
					boulders: 2.326,
					hills: 2.226,
					stairs: 3.362,
					mountains: .188
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 7.821,
					bumpy: 6.335,
					pits: 3.273,
					rough: 6.09,
					boulders: 3.197,
					hills: .808,
					stairs: 1.81,
					mountains: .503
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 8.288,
					bumpy: 5.59,
					pits: 3.999,
					rough: 4.671,
					boulders: 3.103,
					hills: 4.481,
					stairs: 1.084,
					mountains: .556
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 8.516,
					bumpy: 6.234,
					pits: 3.528,
					rough: 3.455,
					boulders: 3.476,
					hills: .647,
					stairs: 3.348,
					mountains: .696
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 5.568,
					bumpy: 4.915,
					pits: 3.445,
					rough: 3.488,
					boulders: 4.335,
					hills: 1.306,
					stairs: 2.141,
					mountains: .844
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 11.251,
					bumpy: 7.174,
					pits: 4.601,
					rough: 5.422,
					boulders: 1.124,
					hills: -.294,
					stairs: 2.243,
					mountains: .726
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 20.394,
					bumpy: 5.976,
					pits: 3.576,
					rough: 1.934,
					boulders: 2.099,
					hills: 1.265,
					stairs: 3.117,
					mountains: 1.081
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 8.375,
					bumpy: 5.718,
					pits: 4.784,
					rough: 6.111,
					boulders: 3.167,
					hills: 2.064,
					stairs: .642,
					mountains: 2.124
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 15.351,
					bumpy: 9.18,
					pits: 6.508,
					rough: 5.697,
					boulders: 3.069,
					hills: 6.2,
					stairs: 3.095,
					mountains: 1.003
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 19.083,
					bumpy: 10.512,
					pits: 1.262,
					rough: 11.565,
					boulders: 2.28,
					hills: 8.605,
					stairs: 8.844,
					mountains: .509
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 5.909,
					bumpy: 3.721,
					pits: 3.55,
					rough: 4.5,
					boulders: .448,
					hills: 3.518,
					stairs: 5.925,
					mountains: 3.173
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 11.045,
					bumpy: 5.796,
					pits: 3.799,
					rough: 1.32,
					boulders: 2.33,
					hills: 2.054,
					stairs: 1.417,
					mountains: .759
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 16.387,
					bumpy: 9.647,
					pits: 4.968,
					rough: 6.551,
					boulders: 1.58,
					hills: 8.103,
					stairs: 4.413,
					mountains: 2.547
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 7.781,
					bumpy: 9.108,
					pits: 1.997,
					rough: 6.642,
					boulders: 3.048,
					hills: 7.001,
					stairs: 7.775,
					mountains: 7.546
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 9.023,
					bumpy: 4.248,
					pits: 3.471,
					rough: 2.522,
					boulders: 3.649,
					hills: 1.304,
					stairs: 2.551,
					mountains: .546
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 14.675,
					bumpy: 9.812,
					pits: 5.475,
					rough: 9.84,
					boulders: 4.418,
					hills: 3.606,
					stairs: 1.693,
					mountains: -.123
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 10,
				scores: {
					flat: 12.074,
					bumpy: 5.167,
					pits: 3.35,
					rough: 2.484,
					boulders: 1.237,
					hills: -.085,
					stairs: 1.495,
					mountains: .362
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 9.029,
					bumpy: 7.233,
					pits: 3.611,
					rough: 6.03,
					boulders: 3.56,
					hills: 1.783,
					stairs: 3.231,
					mountains: 1.314
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 7.949,
					bumpy: 6.415,
					pits: 4.238,
					rough: 4.784,
					boulders: 2.927,
					hills: 5.815,
					stairs: 1.171,
					mountains: 2.076
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 7.41,
					bumpy: 5.334,
					pits: 2.774,
					rough: 4.138,
					boulders: 2.63,
					hills: 4.713,
					stairs: 1.937,
					mountains: 1.056
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 12.225,
					bumpy: 8.687,
					pits: 4.096,
					rough: 3.81,
					boulders: 2.183,
					hills: 3.157,
					stairs: 2.281,
					mountains: 1.252
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 16.196,
					bumpy: 8.291,
					pits: 2.01,
					rough: 2.85,
					boulders: 3.015,
					hills: 1.433,
					stairs: 1.499,
					mountains: .575
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 7.848,
					bumpy: 8.777,
					pits: 3.855,
					rough: 4.342,
					boulders: 3.39,
					hills: 1.413,
					stairs: 2.792,
					mountains: 1.083
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 10.081,
					bumpy: 3.839,
					pits: 2.829,
					rough: 1.967,
					boulders: 4.454,
					hills: .441,
					stairs: 1.927,
					mountains: -.353
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 11.002,
					bumpy: 6.123,
					pits: 3.702,
					rough: 3.044,
					boulders: 1.758,
					hills: 1.268,
					stairs: 2.01,
					mountains: .444
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 10.457,
					bumpy: 6.233,
					pits: 5.045,
					rough: 5.125,
					boulders: 3.454,
					hills: 4.188,
					stairs: 2.686,
					mountains: 1.115
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 18.786,
					bumpy: 11.707,
					pits: 5.076,
					rough: 5.537,
					boulders: 3.012,
					hills: 4.129,
					stairs: 5.624,
					mountains: 1.331
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 4.312,
					bumpy: 3.346,
					pits: 3.64,
					rough: 2.138,
					boulders: 1.796,
					hills: 1.418,
					stairs: .111,
					mountains: 1.407
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 12.626,
					bumpy: 6.592,
					pits: 3.161,
					rough: 2.413,
					boulders: 2.734,
					hills: .894,
					stairs: 2.406,
					mountains: .9
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 15.218,
					bumpy: 9.097,
					pits: 3.123,
					rough: 3.169,
					boulders: 2.587,
					hills: 3.017,
					stairs: 2.514,
					mountains: .301
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 13.594,
					bumpy: 10.26,
					pits: 4.7,
					rough: 6.179,
					boulders: 2.842,
					hills: 5.115,
					stairs: 4.674,
					mountains: 1.177
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 16.972,
					bumpy: 12.089,
					pits: 3.773,
					rough: 6.979,
					boulders: 1.677,
					hills: 2.126,
					stairs: 5.289,
					mountains: -.201
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 12.494,
					bumpy: 7.368,
					pits: 4.316,
					rough: 3.18,
					boulders: 2.553,
					hills: 4.135,
					stairs: 1.277,
					mountains: 1.701
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 11.818,
					bumpy: 6.126,
					pits: 4.21,
					rough: 5.227,
					boulders: 2.359,
					hills: 1.835,
					stairs: 4.248,
					mountains: .974
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 19.436,
					bumpy: 9.615,
					pits: 3.312,
					rough: 3.187,
					boulders: 1.925,
					hills: 6.454,
					stairs: 2.449,
					mountains: 1.666
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 13.913,
					bumpy: 11.865,
					pits: 3.661,
					rough: 7.634,
					boulders: 3.205,
					hills: 8.265,
					stairs: 7.945,
					mountains: 4.07
				}
			}
		]
	}]
}, j = [
	"cmaes",
	"ga",
	"coevolution",
	"ppo"
], M = {
	cmaes: "CMA-ES",
	ga: "Genetic algorithm",
	coevolution: "Co-evolution",
	ppo: "PPO"
}, _e = [
	"strider",
	"crawler",
	"tripod"
], N = ge;
function ve(e) {
	return JSON.parse(new TextDecoder().decode(e));
}
// src/walkers/curves.ts
var ye = "http://www.w3.org/2000/svg", P = 320, F = 170, I = {
	left: 34,
	right: 8,
	top: 8,
	bottom: 24
};
function L(e, t) {
	let n = document.createElementNS(ye, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function R(e, t, n, r) {
	let i = L("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function be(e) {
	let t = L("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${P} ${F}`,
		role: "img"
	}), n = Math.max(...e.flatMap(([, e]) => e.steps)), r = Math.ceil(Math.max(1, ...e.flatMap(([, e]) => e.q3))), i = P - I.left - I.right, a = F - I.top - I.bottom, o = (e) => I.left + e / n * i, s = (e) => I.top + a - Math.max(0, e) / r * a;
	t.append(L("line", {
		x1: I.left,
		y1: I.top + a,
		x2: P - I.right,
		y2: I.top + a,
		stroke: "var(--ag-line)"
	}), L("line", {
		x1: I.left,
		y1: I.top,
		x2: I.left,
		y2: I.top + a,
		stroke: "var(--ag-line)"
	}), R(I.left - 4, I.top + 8, `${r} m`, "end"), R(I.left - 4, I.top + a, "0", "end"), R(I.left, 164, "0", "start"), R(P - I.right, 164, `${Math.round(n / 1e6)} million steps`, "end")), e.forEach(([, e], n) => {
		let r = `var(--ag-series-${n + 1})`, i = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q3[n]).toFixed(1)}`), a = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q1[n]).toFixed(1)}`).reverse();
		t.append(L("polygon", {
			points: [...i, ...a].join(" "),
			fill: r,
			"fill-opacity": .14
		}));
	}), e.forEach(([, e], n) => {
		let r = e.steps.map((t, n) => `${n ? "L" : "M"}${o(t).toFixed(1)},${s(e.median[n]).toFixed(1)}`).join("");
		t.append(L("path", {
			d: r,
			fill: "none",
			stroke: `var(--ag-series-${n + 1})`,
			"stroke-width": 2
		}));
	});
	let c = e.map(([e, t]) => `${M[e]} ${t.median[t.median.length - 1].toFixed(1)} m`);
	return t.setAttribute("aria-label", `Learning curves, median at the end: ${c.join(", ")}`), b("div", {}, t, b("ul", { class: "wc-legend" }, ...e.map(([e], t) => b("li", {}, b("span", {
		class: "wc-swatch",
		style: `background: var(--ag-series-${t + 1})`
	}), M[e]))));
}
// src/walkers/levelchart.ts
var z = "http://www.w3.org/2000/svg", B = 320, xe = 92, V = 9, H = 8, U = 22;
function W(e, t) {
	let n = document.createElementNS(z, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function Se(e, t, n, r) {
	let i = W("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function Ce(e) {
	let t = [...e].sort((e, t) => e - t), n = t.length >> 1;
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function we(e, t, n) {
	let r = e.runs.filter((e) => e.body === t), i = j.filter((e) => r.some((t) => t.method === e)), a = i.length * V + H, o = e.levels.length * a + U, s = Math.max(5, Math.ceil(Math.max(...r.flatMap((e) => Object.values(e.scores))) / 5) * 5), c = (e) => xe + Math.max(-1, e) / s * 202, l = W("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${B} ${o}`,
		role: "img"
	});
	for (let e = 0; e <= s; e += 5) l.append(W("line", {
		x1: c(e),
		y1: 0,
		x2: c(e),
		y2: o - U + 4,
		stroke: "var(--ag-line)"
	}), Se(c(e), o - 6, e === s ? `${e} m` : String(e), "middle"));
	let u = [];
	return e.levels.forEach((e, t) => {
		let o = t * a + H / 2;
		l.append(Se(84, o + i.length * V / 2 + 4, n[e] ?? e, "end"));
		let s = [];
		i.forEach((t, n) => {
			let i = o + n * V + V / 2, a = `var(--ag-series-${j.indexOf(t) + 1})`, u = r.filter((e) => e.method === t).map((t) => t.scores[e]);
			for (let e of u) l.append(W("circle", {
				cx: c(e),
				cy: i,
				r: 2.6,
				fill: a,
				"fill-opacity": .75
			}));
			let d = Ce(u);
			l.append(W("line", {
				x1: c(d),
				y1: i - 4,
				x2: c(d),
				y2: i + 4,
				stroke: a,
				"stroke-width": 2.5
			})), s.push(`${M[t]} ${d.toFixed(1)} m`);
		}), u.push(`${n[e] ?? e}: ${s.join(", ")}`);
	}), l.setAttribute("aria-label", `Median distance per level. ${u.join(". ")}.`), b("div", {}, l, b("ul", { class: "wc-legend" }, ...i.map((e) => b("li", {}, b("span", {
		class: "wc-swatch",
		style: `background: var(--ag-series-${j.indexOf(e) + 1})`
	}), M[e]))));
}
// src/walkers/levels.ts
function Te(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = Math.imul(t ^ t >>> 15, t | 1);
		return e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function Ee(e, t, n) {
	let r = [], i = [], a = 0, o = Math.floor(e.length / t.spacing) + 1;
	for (let s = 0; s < o; s++) {
		let o = s * t.spacing, c = (2 * n() - 1) * t.roughness;
		o > e.flat_start && (a += c), r.push(o), i.push(a);
	}
	return {
		xs: r,
		heights: i
	};
}
function De(e, t) {
	let n = [0], r = [0], i = Math.floor((e.length - e.flat_start) / t.spacing) + 1;
	for (let a = 0; a < i; a++) {
		let i = e.flat_start + a * t.spacing;
		n.push(i), r.push(.5 * t.amplitude * (1 - Math.cos(2 * Math.PI * (i - e.flat_start) / t.wavelength)));
	}
	return {
		xs: n,
		heights: r
	};
}
function G(e, t) {
	let n = [0], r = [0], i = 0, a = e.flat_start;
	for (; a + t.ramp <= e.length;) n.push(a, a + t.ramp), r.push(i, i + t.rise), i += t.rise, a += t.tread;
	return {
		xs: n,
		heights: r
	};
}
function Oe(e, t, n) {
	let r = [0], i = [0], a = e.flat_start;
	for (;;) {
		a += t.min_gap + n() * (t.max_gap - t.min_gap);
		let o = t.min_width + n() * (t.max_width - t.min_width), s = t.min_height + n() * (t.max_height - t.min_height);
		if (a + o > e.length) break;
		r.push(a, a + o / 2, a + o), i.push(0, s, 0), a += o;
	}
	return {
		xs: r,
		heights: i
	};
}
function ke(e, t, n) {
	let r = e.levels.find((e) => e.name === t);
	if (!r) throw Error(`No level called ${t}.`);
	let i = Te(n);
	switch (r.kind) {
		case "flat": return {
			xs: [0, 1],
			heights: [0, 0]
		};
		case "walk": return Ee(e, r, i);
		case "hills": return De(e, r);
		case "stairs": return G(e, r);
		case "boulders": return Oe(e, r, i);
	}
}
function Ae(e) {
	return e.kind === "walk" || e.kind === "boulders";
}
// src/walkers/editor.ts
var je = 260, K = 16, Me = 14, Ne = 4;
function q(e) {
	return {
		nodes: e.nodes.map(([e, t]) => [e, t]),
		springs: e.springs.map((e) => ({ ...e }))
	};
}
function Pe(e) {
	return Math.round(e * 100) / 100;
}
function Fe(e, t, n) {
	let r = n[0] - t[0], i = n[1] - t[1], a = Math.max(0, Math.min(1, ((e[0] - t[0]) * r + (e[1] - t[1]) * i) / (r * r + i * i || 1)));
	return Math.hypot(e[0] - t[0] - a * r, e[1] - t[1] - a * i);
}
function Ie(e, t, n) {
	let r = document.createElement("canvas");
	r.className = "wc-editor", r.setAttribute("role", "img");
	let i = q(e), a = null, s = !1, c = null, [l, u, d, f] = t.box;
	function p() {
		return Math.min(je, Math.round((r.clientWidth - 32) * (f - u) / (d - l) + 32));
	}
	function m() {
		return Math.min((r.clientWidth - 32) / (d - l), (p() - 32) / (f - u));
	}
	function h([e, t]) {
		let n = m();
		return [(r.clientWidth - n * (d - l)) / 2 + (e - l) * n, p() - K - (t - u) * n];
	}
	function g(e, t) {
		let n = m(), i = (r.clientWidth - n * (d - l)) / 2, a = Math.max(l, Math.min(d, l + (e - i) / n)), o = Math.max(u, Math.min(f, u + (p() - K - t) / n));
		return [Pe(a), Pe(o)];
	}
	function _(e, t) {
		let n = null, r = Me;
		return i.nodes.forEach((i, a) => {
			let [o, s] = h(i), c = Math.hypot(o - e, s - t);
			c < r && (r = c, n = a);
		}), n;
	}
	function v(e, t) {
		let n = null, r = Me / 2;
		return i.springs.forEach((a, o) => {
			let s = Fe([e, t], h(i.nodes[a.a]), h(i.nodes[a.b]));
			s < r && (r = s, n = o);
		}), n;
	}
	function y() {
		x(), n();
	}
	function ee(e, t) {
		let n = i.springs.findIndex((n) => n.a === e && n.b === t || n.a === t && n.b === e);
		n < 0 ? i.springs.push({
			a: Math.min(e, t),
			b: Math.max(e, t),
			muscle: !1
		}) : i.springs[n].muscle ? i.springs.splice(n, 1) : i.springs[n].muscle = !0;
	}
	function te(e) {
		i.nodes.splice(e, 1), i.springs = i.springs.filter((t) => t.a !== e && t.b !== e).map((t) => ({
			a: t.a > e ? t.a - 1 : t.a,
			b: t.b > e ? t.b - 1 : t.b,
			muscle: t.muscle
		}));
	}
	function b(e) {
		let t = r.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	}
	r.addEventListener("pointerdown", (e) => {
		let [n, o] = b(e), l = _(n, o);
		if (s) {
			if (l !== null) te(l);
			else {
				let e = v(n, o);
				e !== null && i.springs.splice(e, 1);
			}
			a = null, y();
		} else l === null ? (a === null ? i.nodes.length < t.maxNodes && i.nodes.push(g(n, o)) : a = null, y()) : (c = {
			node: l,
			startX: n,
			startY: o,
			moved: !1
		}, r.setPointerCapture(e.pointerId));
	}), r.addEventListener("pointermove", (e) => {
		if (!c) return;
		let [t, n] = b(e);
		!c.moved && Math.hypot(t - c.startX, n - c.startY) < Ne || (c.moved = !0, i.nodes[c.node] = g(t, n), y());
	}), r.addEventListener("pointerup", () => {
		if (!c) return;
		let { node: e, moved: t } = c;
		c = null, t || (a === null ? a = e : (a === e || ee(a, e), a = null), y());
	});
	function x() {
		let e = window.devicePixelRatio || 1, t = r.clientWidth;
		if (!t) return;
		let n = p();
		r.style.height = `${n}px`, (r.width !== Math.round(t * e) || r.height !== Math.round(n * e)) && (r.width = Math.round(t * e), r.height = Math.round(n * e));
		let s = r.getContext("2d");
		if (!s) return;
		let c = (e) => o(r, e);
		s.setTransform(e, 0, 0, e, 0, 0), s.clearRect(0, 0, t, n);
		let [m, g] = h([l, f]), [_, v] = h([d, u]);
		s.strokeStyle = c("--ag-line"), s.lineWidth = 1;
		for (let e = Math.ceil(l * 2) / 2; e <= d; e += .5) {
			let [t] = h([e, 0]);
			s.beginPath(), s.moveTo(t, g), s.lineTo(t, v), s.stroke();
		}
		for (let e = Math.ceil(u * 2) / 2; e <= f; e += .5) {
			let [, t] = h([0, e]);
			s.beginPath(), s.moveTo(m, t), s.lineTo(_, t), s.stroke();
		}
		s.fillStyle = c("--ag-muted"), s.fillRect(m, v, _ - m, 2), s.lineCap = "round";
		for (let e of i.springs) {
			let t = h(i.nodes[e.a]), n = h(i.nodes[e.b]);
			s.strokeStyle = e.muscle ? c("--ag-accent-ink") : c("--ag-muted"), s.lineWidth = e.muscle ? 4 : 2, s.beginPath(), s.moveTo(t[0], t[1]), s.lineTo(n[0], n[1]), s.stroke();
		}
		i.nodes.forEach((e, t) => {
			let [n, r] = h(e);
			s.fillStyle = c(t === a ? "--ag-warn" : "--ag-ink"), s.beginPath(), s.arc(n, r, t === a ? 7 : 5, 0, 2 * Math.PI), s.fill();
		});
		let y = i.springs.filter((e) => e.muscle).length;
		r.setAttribute("aria-label", `A body with ${i.nodes.length} nodes, ${i.springs.length} springs and ${y} muscles.`);
	}
	return {
		canvas: r,
		body: () => q(i),
		set(e) {
			i = q(e), a = null, x();
		},
		setRemoving(e) {
			s = e, a = null, x();
		},
		draw: x
	};
}
// src/walkers/rules.ts
function Le(e, t, n) {
	let r = e.nodes.length, i = [];
	if (e.springs.some((e) => e.a < 0 || e.b < 0 || e.a >= r || e.b >= r)) return [`a spring refers to a node outside 0..${r - 1}`];
	let a = new Set(e.springs.map((e) => `${Math.min(e.a, e.b)}-${Math.max(e.a, e.b)}`));
	e.springs.some((e) => e.a === e.b) && i.push("a spring joins a node to itself"), a.size !== e.springs.length && i.push("two springs join the same pair of nodes");
	let o = e.springs.map((t) => {
		let n = e.nodes[t.b][0] - e.nodes[t.a][0], r = e.nodes[t.b][1] - e.nodes[t.a][1];
		return Math.sqrt(n * n + r * r);
	});
	o.length && Math.min(...o) < n && i.push(`a spring is shorter than ${n} m`);
	let s = Array(r).fill(0);
	for (let t of e.springs) s[t.a] += 1, s[t.b] += 1;
	r && Math.min(...s) < t && i.push(`a node has fewer than ${t} springs`);
	let c = /* @__PURE__ */ new Set([0]), l = [0];
	for (; l.length;) {
		let t = l.pop();
		for (let n of e.springs) for (let [e, r] of [[n.a, n.b], [n.b, n.a]]) e === t && !c.has(r) && (c.add(r), l.push(r));
	}
	return c.size !== r && i.push("the body is in more than one piece"), i;
}
// src/walkers/train.ts
var Re = 1e3;
function J(e) {
	return () => {
		let t = 1 - e();
		return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * e());
	};
}
function Y(e) {
	return e.springs.filter((e) => e.muscle).length;
}
function ze(e) {
	return 2 * e.clock_hz.length + 6;
}
function Be(e, t, n, r) {
	let i = (t) => Array.from({ length: t }, () => r * e());
	return {
		w_in: Array.from({ length: ze(n) }, () => i(n.hidden_size)),
		b_in: i(n.hidden_size),
		w_out: Array.from({ length: t }, () => i(n.hidden_size)),
		b_out: i(t)
	};
}
function Ve(e, t, n) {
	let r = (e) => e.map((e) => e + n * t());
	return {
		w_in: e.w_in.map(r),
		b_in: r(e.b_in),
		w_out: e.w_out.map(r),
		b_out: r(e.b_out)
	};
}
function He(e, t, n, r, i, a) {
	let o = de(e, r, ue, a), s = new he(o, i, t);
	for (let e = 0; e < n.episode_steps; e++) s.advance();
	let c = s.distance();
	return Number.isFinite(c) && o.maxStrain <= n.max_strain && o.capSteps / Math.max(o.steps, 1) <= n.max_cap_fraction ? c : n.invalid_fitness;
}
function Ue(e, t, n, r) {
	return Array.from({ length: t }, () => Array.from({ length: 2 * n }, () => r * e()));
}
function We(e, t, n, r, i) {
	return Ue(J(Te(Re)), 5, r.nodes.length, n.rollout.start_jitter).reduce((a, o) => a + He(e, t, n.rollout, r, i, o), 0) / 5;
}
var Ge = class {
	constructor(e, t, n, r, i) {
		T(this, "params", void 0), T(this, "settings", void 0), T(this, "rules", void 0), T(this, "shape", void 0), T(this, "steps", 0), T(this, "curve", []), T(this, "best", null), T(this, "population", []), T(this, "fitness", []), T(this, "candidates", void 0), T(this, "totals", void 0), T(this, "cursor", 0), T(this, "offsets", void 0), T(this, "conditions", void 0), T(this, "uniform", void 0), T(this, "normal", void 0), this.params = e, this.settings = t, this.rules = n, this.shape = r, this.uniform = Te(i), this.normal = J(this.uniform), this.conditions = n.rollout.conditions, this.offsets = Ue(this.normal, this.conditions, r.nodes.length, n.rollout.start_jitter);
		let a = Y(r);
		this.candidates = Array.from({ length: n.ga.population }, () => Be(this.normal, a, t, n.ga.init_sigma)), this.totals = Array(this.candidates.length).fill(0);
	}
	generationSteps() {
		return (this.rules.ga.population - this.rules.ga.elites) * this.conditions * this.rules.rollout.episode_steps;
	}
	work(e) {
		let t = !1;
		do {
			let e = Math.floor(this.cursor / this.conditions), n = this.cursor % this.conditions;
			this.totals[e] += He(this.params, this.settings, this.rules.rollout, this.shape, this.candidates[e], this.offsets[n]), this.steps += this.rules.rollout.episode_steps, this.cursor += 1, this.cursor === this.candidates.length * this.conditions && (this.nextGeneration(), t = !0);
		} while (!e());
		return t;
	}
	nextGeneration() {
		let e = this.totals.map((e) => e / this.conditions);
		if (!this.population.length) this.population = this.candidates, this.fitness = e;
		else {
			let t = this.fitness.map((e, t) => t).sort((e, t) => this.fitness[t] - this.fitness[e] || e - t).slice(0, this.rules.ga.elites);
			this.population = [...t.map((e) => this.population[e]), ...this.candidates], this.fitness = [...t.map((e) => this.fitness[e]), ...e];
		}
		let t = 0;
		if (this.fitness.forEach((e, n) => {
			e > this.fitness[t] && (t = n);
		}), !this.best || this.fitness[t] > this.best.fitness) {
			let e = this.population[t], n = We(this.params, this.settings, this.rules, this.shape, e);
			this.best = {
				shape: this.shape,
				brain: e,
				fitness: this.fitness[t],
				steps: this.steps,
				tested: n
			};
		}
		let n = this.fitness.reduce((e, t) => e + t, 0) / this.fitness.length;
		this.curve.push({
			steps: this.steps,
			best: this.best.fitness,
			mean: n
		});
		let r = this.rules.ga.population - this.rules.ga.elites;
		this.candidates = Array.from({ length: r }, () => Ve(this.population[this.tournament()], this.normal, this.rules.mutation.weight_sigma)), this.totals = Array(r).fill(0), this.cursor = 0;
	}
	tournament() {
		let e = /* @__PURE__ */ new Set();
		for (; e.size < this.rules.ga.tournament;) e.add(Math.floor(this.uniform() * this.population.length));
		let t = -1;
		for (let n of e) (t < 0 || this.fitness[n] > this.fitness[t]) && (t = n);
		return t;
	}
}, X = "ai-games/walking-creatures/own-walker";
function Ke(e, t) {
	let { min_nodes: n, max_nodes: r } = t.mutation, i = [];
	return e.nodes.length < n && i.push(`a body needs at least ${n} nodes`), e.nodes.length > r && i.push(`a body can have at most ${r} nodes`), Y(e) || i.push("a body needs at least 1 muscle"), [...i, ...Le(e, t.body.min_springs_per_node, t.body.min_spring_length)];
}
function Z(e, t) {
	return Array.isArray(e) && e.length === t && e.every((e) => typeof e == "number" && Number.isFinite(e));
}
function qe(e, t, n) {
	return Array.isArray(e) && e.length === t && e.every((e) => Z(e, n));
}
function Je(e, t, n) {
	if (!e) return null;
	try {
		let { shape: r, brain: i, fitness: a, steps: o, tested: s } = JSON.parse(e), c = [
			a,
			o,
			s
		].every((e) => typeof e == "number" && Number.isFinite(e));
		if (!r || !i || !c || !Array.isArray(r.nodes) || !r.nodes.every((e) => Z(e, 2)) || !Array.isArray(r.springs) || !r.springs.every((e) => Number.isInteger(e.a) && Number.isInteger(e.b) && typeof e.muscle == "boolean") || Ke(r, n).length) return null;
		let l = t.hidden_size, u = Y(r), d = 2 * t.clock_hz.length + 6;
		return qe(i.w_in, d, l) && Z(i.b_in, l) && qe(i.w_out, u, l) && Z(i.b_out, u) ? {
			shape: r,
			brain: i,
			fitness: a,
			steps: o,
			tested: s
		} : null;
	} catch {
		return null;
	}
}
function Ye(e, t) {
	try {
		return Je(window.localStorage.getItem(X), e, t);
	} catch {
		return null;
	}
}
function Xe(e) {
	try {
		return e ? window.localStorage.setItem(X, JSON.stringify(e)) : window.localStorage.removeItem(X), !0;
	} catch {
		return !1;
	}
}
// src/walkers/styles.ts
var Ze = "\n.ai-game--walking-creatures .wc-race {\n  display: block; width: 100%; border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-panel);\n}\n.ai-game--walking-creatures .wc-status { min-height: 1.4em; }\n.ai-game--walking-creatures .wc-train-curve { max-width: 420px; }\n.ai-game--walking-creatures .wc-editor {\n  display: block; width: 100%; margin: 8px 0; border: 1px solid var(--ag-line); border-radius: var(--ag-radius);\n  background: var(--ag-bg); touch-action: none; cursor: crosshair;\n}\n.ai-game--walking-creatures .wc-note { font-size: 13px; }\n.ai-game--walking-creatures .wc-verdicts { display: flex; flex-direction: column; gap: 6px; }\n.ai-game--walking-creatures .wc-legend {\n  display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 4px 0 0; padding: 0; list-style: none; font-size: 13px; color: var(--ag-muted);\n}\n.ai-game--walking-creatures .wc-legend li { display: flex; align-items: center; gap: 6px; }\n.ai-game--walking-creatures .wc-swatch { width: 10px; height: 10px; border-radius: 2px; }\n", Q = 130, Qe = 24, $e = 12, et = 30, tt = 70, nt = 14, rt = 60;
function it(e) {
	return et + e * $e;
}
function at(e) {
	return it(e) + e * Q;
}
function ot(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 2) t += e[n];
	return t / (e.length / 2);
}
function st(e, t, n) {
	let r = e.map((e) => ot(e.pos)), i = Math.min(...r), a = Math.max(...r), o = (i + a) / 2, s = Math.max(nt, Math.min(tt, t / 6, (t - 90) / (a - i + 1.6))), c = 1e400, l = -1e400, u = t / 2 / s;
	for (let e = 0; e <= rt; e++) {
		let t = E(n, o - u + 2 * u * e / rt);
		c = Math.min(c, t), l = Math.max(l, t);
	}
	for (let t of e) for (let e = 1; e < t.pos.length; e += 2) c = Math.min(c, t.pos[e]), l = Math.max(l, t.pos[e]);
	let d = Math.max(nt, Math.min(s, 78 / Math.max(l - c, .01)));
	return {
		x: o,
		y: c,
		scale: d
	};
}
function ct(e, t, n, r) {
	let i = Math.max(0, ...t.map((e) => e.distance)), a = Math.max(10, Math.ceil((i + 2) / 5) * 5), o = n - 14, s = (e) => 34 + Math.max(0, e) / a * (o - 34);
	e.fillStyle = r("--ag-muted"), e.font = `11px ${r("--ag-font")}`, e.textAlign = "center";
	for (let n = 0; n <= a; n += 5) e.fillRect(s(n) - .5, 8, 1, it(t.length) - 24), e.fillText(`${n} m`, s(n), it(t.length) - 4);
	t.forEach((t, n) => {
		let i = 14 + n * $e;
		e.fillStyle = r("--ag-line"), e.fillRect(34, i - .5, o - 34, 1), e.fillStyle = r(t.colour), e.fillRect(34, i - 1.5, s(t.distance) - 34, 3), e.beginPath(), e.arc(s(t.distance), i, 4.5, 0, 2 * Math.PI), e.fill();
	}), e.textAlign = "left", e.fillStyle = r("--ag-muted"), e.fillText("Start", 0, 18);
}
function lt(e, t, n, r, i) {
	let a = window.devicePixelRatio || 1, s = e.clientWidth, c = at(t.length);
	(e.width !== Math.round(s * a) || e.height !== Math.round(c * a)) && (e.width = Math.round(s * a), e.height = Math.round(c * a));
	let l = e.getContext("2d");
	if (!l || (l.setTransform(a, 0, 0, a, 0, 0), l.clearRect(0, 0, s, c), !t.length)) return;
	let u = (t) => o(e, t);
	ct(l, t, s, u);
	let d = st(t, s, r), f = i ? 1 : .12;
	n.x += (d.x - n.x) * f, n.y += (d.y - n.y) * f, n.scale += (d.scale - n.scale) * f;
	let { scale: p } = n, m = n.x - s / 2 / p, h = n.x + s / 2 / p, g = p < 30 ? 5 : 1, _ = it(t.length);
	t.forEach((e, t) => {
		let i = _ + t * Q, a = i + Q - Qe, o = (e) => s / 2 + (e - n.x) * p, c = (e) => a - (e - n.y) * p;
		l.save(), l.beginPath(), l.rect(0, i, s, Q), l.clip(), l.fillStyle = u("--ag-line"), l.fillRect(0, i, s, 1);
		let d = new Path2D();
		for (let e = 0; e <= s; e += 3) {
			let t = c(E(r, m + e / p));
			e === 0 ? d.moveTo(e, t) : d.lineTo(e, t);
		}
		let f = new Path2D(d);
		f.lineTo(s, i + Q), f.lineTo(0, i + Q), f.closePath(), l.fillStyle = u("--ag-bg"), l.fill(f), l.strokeStyle = u("--ag-muted"), l.lineWidth = 1, l.stroke(d), l.fillStyle = u("--ag-muted"), l.font = `11px ${u("--ag-font")}`, l.textAlign = "center";
		for (let e = Math.ceil(m / g) * g; e <= h; e += g) {
			let t = c(E(r, e));
			l.fillRect(o(e) - .5, t, 1, e % 5 == 0 ? 8 : 4), e % 5 == 0 && e >= 0 && l.fillText(`${e} m`, o(e), t + 19);
		}
		let v = u(e.colour);
		l.lineCap = "round";
		for (let t of e.springs) l.strokeStyle = t.muscle ? v : u("--ag-muted"), l.lineWidth = t.muscle ? 3 : 1.5, l.beginPath(), l.moveTo(o(e.pos[2 * t.a]), c(e.pos[2 * t.a + 1])), l.lineTo(o(e.pos[2 * t.b]), c(e.pos[2 * t.b + 1])), l.stroke();
		l.fillStyle = u("--ag-ink");
		let y = Math.max(2, Math.min(3.5, p / 20));
		for (let t = 0; t < e.pos.length; t += 2) l.beginPath(), l.arc(o(e.pos[t]), c(e.pos[t + 1]), y, 0, 2 * Math.PI), l.fill();
		l.textAlign = "left", l.font = `600 13px ${u("--ag-font")}`, l.fillStyle = v, l.fillRect(10, i + 12, 10, 10), l.fillStyle = u("--ag-ink"), l.fillText(e.label, 26, i + 21), l.textAlign = "right", l.fillText(`${e.place ? `${e.place}  ` : ""}${e.distance.toFixed(2)} m`, s - 10, i + 21), l.restore();
	});
}
// src/walkers/page.ts
var $ = "walking-creatures", ut = [
	.25,
	.5,
	1,
	2,
	4
], dt = .1, ft = 1e3, pt = [
	"1st",
	"2nd",
	"3rd",
	"4th",
	"5th"
], mt = 1e7, ht = 12, gt = N.levels[0]?.levels ?? ["flat"];
function _t(e, t) {
	let n = M[e.baseline] ?? e.baseline, r = e.p < 5e-4 ? "under 0.1%" : `${(e.p * 100).toFixed(1)}%`, i = e.significant ? "which is under the usual 5% line, so I count it as a real difference" : "which is above the usual 5% line, so I cannot call it a real difference from these runs alone";
	return `Over ${t} runs each, the median co-evolved walker went ${e.challenger_median.toFixed(2)} m against ${e.baseline_median.toFixed(2)} m for ${n}. If the two methods were really equally good, the chance of co-evolution coming out this far ahead by luck would be ${r} (a one-sided test), ${i}.`;
}
function vt(e) {
	return `${Math.max(.001, e * 1e3).toFixed(3)} mm`;
}
function yt(e) {
	return e[0].toUpperCase() + e.slice(1);
}
function bt(e, t) {
	c(e.ownerDocument, $, Ze);
	let n = se(e, $), r = new ae(t), i = null, a = "tripod", o = "flat", s = 1, l = 0, u = 1, d = !1, f = null, p = {
		x: 0,
		y: 0,
		scale: 70
	}, h = !0, g = 0, _ = null, v = 0, y = null, S = null, w = 0, re = b("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Body"
	}), ie = _e.map((e) => {
		let t = b("button", {
			type: "button",
			class: "ag-tab",
			role: "tab"
		}, yt(e));
		return t.addEventListener("click", () => {
			a = e, Z();
		}), re.append(t), t;
	}), T = b("select", {
		class: "ag-select",
		"aria-label": "Level"
	});
	gt.forEach((e, t) => T.append(b("option", { value: e }, `Level ${t + 1}: ${yt(e)}`))), T.addEventListener("change", () => {
		o = T.value, J();
	});
	let le = x("New ground", () => {
		s += 1, J();
	}), E = x("Start the race", () => void ze(), { class: "ag-button ag-primary" }), fe = x("Restart", () => J()), D = b("select", {
		id: ne("wc-speed"),
		class: "ag-select"
	});
	for (let e of ut) {
		let t = b("option", { value: String(e) }, `${e}x`);
		t.selected = e === u, D.append(t);
	}
	D.addEventListener("change", () => {
		u = Number(D.value);
	});
	let pe = x("Step", () => Ue(), { title: `Pause and play ${dt} s of the race` });
	n.top.append(re, b("div", { class: "ag-row" }, T, le), b("div", { class: "ag-row" }, E, fe, b("label", {
		for: D.id,
		class: "ag-muted"
	}, "Speed"), D, pe));
	let O = b("canvas", {
		class: "wc-race",
		role: "img",
		"aria-label": "The race"
	}), k = b("p", { class: "wc-status ag-muted ag-numbers" }), me = b("p", { class: "wc-note ag-muted" });
	n.stage.append(O, k, me);
	let A = x("Build your own walker", () => {
		Y().then((e) => {
			e && (f || J(), W());
		});
	}), ge = b("p", { class: "wc-note ag-muted" }, "Draw a body and then train its brain here in your browser with the same genetic algorithm I used in the project, and your walker then joins every race in a fifth lane."), ye = b("div", { class: "ag-row" }), P = x("Remove mode", () => {
		H = !H, P.setAttribute("aria-pressed", String(H)), V?.setRemoving(H);
	}, { "aria-pressed": "false" }), F = b("div", {}), I = b("p", {
		class: "wc-note ag-numbers",
		"aria-live": "polite"
	}), L = x("Train", () => Te(), { class: "ag-button ag-primary" }), R = x("Forget my walker", () => {
		y = null, Xe(null), J(), G();
	}), z = b("p", {
		class: "wc-note ag-numbers",
		"aria-live": "polite"
	}), B = b("div", { class: "wc-train-curve" }), xe = b("div", { hidden: "" }, ye, b("p", { class: "wc-note ag-muted" }, "Tap empty space to add a node and drag a node to move it. Tap two nodes to join them with a spring, tap the same two again to turn that spring into a muscle (drawn thick), and tap them a third time to remove it."), F, I, b("div", { class: "ag-row" }, L, P, R), z, B);
	n.stage.append(C("Build your own walker", ge, A, xe));
	let V = null, H = !1, U = 0;
	function W() {
		if (!i || V) return;
		let e = i.rules;
		V = Ie(y?.shape ?? e.body.bodies.tripod, {
			box: e.mutation.box,
			maxNodes: e.mutation.max_nodes
		}, () => {
			Ce() || Ee(), G();
		});
		for (let [t, n] of Object.entries(e.body.bodies)) ye.append(x(`Start from the ${t}`, () => {
			Ee(), V?.set(n), G();
		}));
		F.append(V.canvas), A.hidden = !0, xe.hidden = !1, V.draw(), G();
	}
	function Se() {
		return V ? V.body() : null;
	}
	function Ce() {
		return S !== null && V !== null && JSON.stringify(S.shape) === JSON.stringify(V.body());
	}
	function Te() {
		if (!i || !V) return;
		if (S && w > S.steps) {
			Ee(), J(), G();
			return;
		}
		let e = V.body();
		Ke(e, i.rules).length || (Ce() || (S = new Ge(i.params, i.brain_settings, i.rules, e, Date.now() >>> 0)), w = S.steps + mt, d = !1, X(), G());
	}
	function Ee() {
		S && (w = S.steps);
	}
	function De(e) {
		!S || S.steps >= w || (S.work(() => performance.now() - e > ht || S.steps >= w) && S.best && (!y || y !== S.best) && (y = S.best, Xe(y)), S.steps >= w && (J(), n.live.textContent = `Training finished, and your walker went ${(y?.tested ?? 0).toFixed(2)} m from starting positions it never trained on, so it now joins the race.`), G());
	}
	function G() {
		if (!i || !V) return;
		let e = Se(), t = Ke(e, i.rules), n = e.springs.filter((e) => e.muscle).length, r = `${e.nodes.length} nodes, ${e.springs.length} springs, ${n} muscles`;
		I.textContent = t.length ? `${r}, and it cannot train yet because ${t.join(" and ")}.` : `${r}, and it is ready to train.`, I.classList.toggle("ag-error", t.length > 0);
		let a = S !== null && S.steps < w;
		if (L.textContent = a ? "Stop training" : Ce() ? "Train more" : "Train", L.disabled = !a && t.length > 0, R.hidden = y === null || a, S && S.curve.length) {
			let e = S.curve[S.curve.length - 1], t = S.best ? ` From 5 starting positions it never trained on, the best one walks ${S.best.tested.toFixed(2)} m.` : "";
			z.textContent = `Generation ${S.curve.length}, after ${(S.steps / 1e6).toFixed(1)} million physics steps. The best walker in training went ${e.best.toFixed(2)} m and the population went ${e.mean.toFixed(2)} m on average.${t}${a ? "" : " It is racing in the fifth lane above."}`, B.replaceChildren(ee([{
				name: "Best so far, m",
				points: S.curve.map((e) => [e.steps / 1e6, Math.max(0, e.best)])
			}], 140, "million steps"));
		} else a ? (z.textContent = "Scoring the first 64 brains, which all start out random.", B.replaceChildren()) : (z.textContent = y ? `Your saved walker walks ${y.tested.toFixed(2)} m from 5 starting positions it never trained on, against ${y.fitness.toFixed(2)} m in training after ${(y.steps / 1e6).toFixed(1)} million steps, and it races in the fifth lane above.` : `Each press of Train runs ${mt / 1e6} million physics steps, which takes about 35 seconds on a fast computer and longer on a phone, and for comparison each of my headline runs had 50 million.`, B.replaceChildren());
	}
	let Oe = b("div", {}), je = b("div", { class: "wc-verdicts" }), K = b("div", {}), Me = b("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Runs"
	}), Ne = N.levels.map((e, t) => {
		let n = b("button", {
			type: "button",
			class: "ag-tab",
			role: "tab"
		}, t === 0 ? "Headline runs" : "Confirmation runs");
		return n.addEventListener("click", () => {
			l = t, qe();
		}), Me.append(n), {
			tab: n,
			scored: e
		};
	}), q = b("div", {}), Pe = b("p", { class: "wc-note ag-muted" });
	n.side.append(C("How far each method walks in 10 seconds", Oe, je), C("Learning curves", K, b("p", { class: "wc-note ag-muted" }, "Each line is the median of 5 training runs per method and the shaded band holds the middle half of the runs. Every run had the same budget of physics steps, so the methods are compared on the same amount of work.")), ...N.levels.length ? [C("Every run on every level", Me, q, Pe)] : []);
	function Fe() {
		return !i || o === "flat" ? ue : ke(i.levels, o, s);
	}
	function Le() {
		let e = i?.levels.levels.find((e) => e.name === o);
		return e ? Ae(e) : !1;
	}
	function Re() {
		if (!i) return null;
		let e = Fe(), t = [], n = [], r = [];
		if (j.forEach((s, c) => {
			let l = i.walkers.find((e) => e.body === a && e.method === s);
			if (!l) return;
			let u = de(i.params, l.shape, e, o === "flat" ? l.offsets.flat() : void 0), d = new he(u, l.brain, i.brain_settings);
			t.push(d), n.push(l.distance), r.push({
				label: M[s],
				colour: `--ag-series-${c + 1}`,
				pos: u.pos,
				springs: l.shape.springs,
				distance: 0,
				place: ""
			});
		}), y) {
			let a = de(i.params, y.shape, e);
			t.push(new he(a, y.brain, i.brain_settings)), n.push(null), r.push({
				label: "Yours",
				colour: "--ag-ink",
				pos: a.pos,
				springs: y.shape.springs,
				distance: 0,
				place: ""
			});
		}
		return {
			walkers: t,
			expected: o === "flat" ? n : null,
			lanes: r,
			terrain: e,
			steps: 0,
			done: !1
		};
	}
	function J() {
		f = Re(), h = !0, d = f !== null, v = 0, X();
	}
	async function Y() {
		if (i) return !0;
		E.disabled = !0, A.disabled = !0;
		try {
			let e = await r.entry("walkers");
			return k.textContent = `Loading the walkers (${oe(e.bytes)}).`, i = await r.load("walkers", ve, (e, t) => {
				k.textContent = `Loading the walkers: ${oe(e)} of ${oe(t)}.`;
			}), y = Ye(i.brain_settings, i.rules), !0;
		} catch (e) {
			return k.textContent = e instanceof Error ? e.message : "The walkers could not be loaded.", k.classList.add("ag-error"), !1;
		} finally {
			E.disabled = !1, A.disabled = !1;
		}
	}
	async function ze() {
		i ? (d = !d || (f?.done ?? !1), f?.done && J(), X()) : await Y() && (J(), W());
	}
	function Be(e) {
		e.done = !0, d = !1;
		let t = [...e.lanes].sort((e, t) => t.distance - e.distance);
		t.forEach((e, t) => e.place = pt[t]), n.live.textContent = `Race over. ${t.map((e) => `${e.label} ${e.distance.toFixed(2)} m`).join(", ")}.`;
	}
	function Ve(e) {
		g = requestAnimationFrame(Ve);
		let t = _ === null ? 0 : Math.min(.1, (e - _) / 1e3);
		if (_ = e, S && De(performance.now()), f && d && i) {
			v += t * u / i.params.dt;
			let e = Math.floor(v);
			v -= e, He(f, e);
		}
		We();
	}
	function He(e, t) {
		for (let n = 0; n < t && e.steps < ft; n += 1) {
			for (let t of e.walkers) t.advance();
			e.steps += 1;
		}
		e.lanes.forEach((t, n) => t.distance = e.walkers[n].distance()), e.steps >= ft && Be(e), X();
	}
	function Ue() {
		f && !f.done && i && (d = !1, v = 0, He(f, Math.round(dt / i.params.dt)));
	}
	function We() {
		O.style.height = `${at(f?.lanes.length ?? j.length)}px`, lt(O, f?.lanes ?? [], p, f?.terrain ?? ue, h), V && V.canvas.clientWidth !== U && (U = V.canvas.clientWidth, V.draw()), f && (h = !1);
	}
	function X() {
		let e = i !== null;
		if (le.hidden = !Le(), fe.disabled = !e, pe.disabled = !f || f.done, E.textContent = e ? d ? "Pause" : f?.done ? "Race again" : "Play" : "Start the race", f && i) {
			let e = (f.steps * i.params.dt).toFixed(1);
			if (k.classList.remove("ag-error"), k.textContent = `${e} s of 10 s.`, f.done && f.expected) {
				let e = f.expected, t = f.walkers.flatMap((t, n) => e[n] === null ? [] : [Math.abs(t.distance() - e[n])]), n = Math.max(...t);
				k.textContent += ` Every evolved walker ended within ${vt(n)} of where the Python code that trained it put it, so the browser runs the same physics as the training did.`;
			}
		} else !e && !k.textContent && (k.textContent = "The four walkers for each body, one per method, load when you start the race.");
		me.textContent = o === "flat" ? "This is flat ground from the first test start, a starting position none of the walkers trained from, and it is the same walk the Python code ran. Each walker is the best of its method's 5 runs, and all the lanes share one distance scale, so the walker furthest to the right is in the lead." : `This is ${o} ground${Le() ? `, number ${s}` : ""}, and since every walker trained on flat ground only, it shows how they cope with ground they have never seen. All the lanes share one distance scale, so the walker furthest to the right is in the lead.`, y && (me.textContent += " Yours is the walker you trained here, and it starts without the small nudge the test walkers get.");
	}
	function Z() {
		ie.forEach((e, t) => e.setAttribute("aria-selected", String(_e[t] === a)));
		let e = N.results.scores[a] ?? {};
		Oe.replaceChildren(te(j.map((t) => {
			let n = e[t]?.holdout.median ?? 0;
			return {
				label: M[t],
				value: n,
				note: `${n.toFixed(2)} m`
			};
		})), b("p", { class: "wc-note ag-muted" }, "Each bar is the median over 5 training runs per method, and every walker is scored from 20 slightly nudged starting positions it never trained from."));
		let t = N.results.verdicts[a], n = N.confirm?.verdicts[a], r = (e) => e?.scores[a]?.coevolution?.seeds ?? 0;
		je.replaceChildren(...t ? [b("p", { class: "wc-note" }, `Co-evolution can change the body as well as the brain, and I compare it with ${M[t.baseline] ?? t.baseline}, the best of the methods that only train the brain. ${_t(t, r(N.results))}`)] : [], ...n ? [b("p", { class: "wc-note" }, `I then repeated the comparison with ${r(N.confirm)} fresh runs per method, tested in the same way. ${_t(n, r(N.confirm))}`)] : []);
		let o = N.curves[a] ?? {};
		K.replaceChildren(be(j.filter((e) => o[e]).map((e) => [e, o[e]]))), qe(), i ? J() : X();
	}
	function qe() {
		let e = Ne[l];
		if (Ne.forEach(({ tab: e }, t) => e.setAttribute("aria-selected", String(t === l))), !e) return;
		let t = Object.fromEntries(gt.map((e, t) => [e, `${t + 1} ${yt(e)}`]));
		q.replaceChildren(we(e.scored, a, t));
		let n = new Set(e.scored.runs.filter((e) => e.body === a).map((e) => e.seed)).size;
		Pe.textContent = `Each dot is the best walker from one training run, with ${n} runs per method, and its score is its average over ${e.scored.ground_seeds.length} grounds of the level, each with its own slightly nudged start. The tick marks the median, and a walk where a spring stretched or squashed by more than 60% counts as a broken body and scores -1 m.`;
	}
	function Je(t) {
		!m(e) || t.altKey || t.ctrlKey || t.metaKey || (t.key === " " ? (t.preventDefault(), ze()) : (t.key === "r" || t.key === "R") && i && J());
	}
	return e.ownerDocument.addEventListener("keydown", Je), Z(), g = requestAnimationFrame(Ve), { destroy() {
		cancelAnimationFrame(g), e.ownerDocument.removeEventListener("keydown", Je), ce(e, $);
	} };
}
// src/games/walking-creatures.ts
var xt = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), St = d($, (e, t) => bt(e, t.modelBase ?? xt));
export { St as mount };
