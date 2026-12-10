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
var v = 320;
function y(e, t) {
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
function S(e, ...t) {
	return b("section", { class: "ag-panel" }, b("h3", { class: "ag-panel-title" }, e), ...t);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function C(e) {
	"@babel/helpers - typeof";
	return C = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, C(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function w(e, t) {
	if (C(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (C(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function T(e) {
	var t = w(e, "string");
	return C(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function E(e, t, n) {
	return (t = T(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var ee = class {
	constructor(e, t = (...e) => fetch(...e)) {
		E(this, "base", void 0), E(this, "fetcher", void 0), E(this, "manifestPromise", null), E(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function te(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function ne(e, t) {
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
function re(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/walkers/physics.ts
var D = 1e-9, ie = {
	xs: [0, 1],
	heights: [0, 0]
};
function O(e, t) {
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
function ae(e, t, n, r) {
	let i = t.nodes.length, a = new Float64Array(2 * i);
	t.nodes.forEach(([e, t], n) => {
		a[2 * n] = e, a[2 * n + 1] = t;
	});
	let o = 1e400;
	for (let e = 0; e < i; e++) o = Math.min(o, a[2 * e]);
	for (let e = 0; e < i; e++) a[2 * e] = a[2 * e] - o;
	let s = 1e400;
	for (let e = 0; e < i; e++) s = Math.min(s, a[2 * e + 1] - O(n, a[2 * e]));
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
function oe(e, t) {
	let n = e.params, { pos: r, prev: i, activation: a } = e, o = e.body.springs, s = r.length / 2;
	for (let r = 0; r < e.muscles; r++) {
		let e = Math.min(1, Math.max(-1, t[r]));
		a[r] = a[r] + n.muscle_response * (e - a[r]);
	}
	let c = new Float64Array(2 * o.length), l = !1;
	for (let t = 0; t < o.length; t++) {
		let { a: s, b: u } = o[t], d = r[2 * u] - r[2 * s], f = r[2 * u + 1] - r[2 * s + 1], p = Math.sqrt(d * d + f * f), m = p > D, h = m ? d / p : 0, g = m ? f / p : 0, _ = (r[2 * s] - i[2 * s]) / n.dt, v = (r[2 * s + 1] - i[2 * s + 1]) / n.dt, y = (r[2 * u] - i[2 * u]) / n.dt, b = (r[2 * u + 1] - i[2 * u + 1]) / n.dt, x = (y - _) * h + (b - v) * g, S = e.slot[t], C = e.rest0[t] * (1 + n.muscle_amplitude * (S >= 0 ? a[S] : 0)), w = n.stiffness * (p - C) + n.damping * x;
		Math.abs(w) > n.max_force && (l = !0, w = Math.min(n.max_force, Math.max(-n.max_force, w))), e.maxStrain = Math.max(e.maxStrain, Math.abs(p / C - 1)), c[2 * t] = w * h, c[2 * t + 1] = w * g;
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
		let p = r[2 * t], m = r[2 * t + 1], h = p + s, g = m + c, _ = O(e.terrain, h);
		g < _ ? (r[2 * t] = p + (h - p) * (1 - n.friction), r[2 * t + 1] = _, i[2 * t] = p, i[2 * t + 1] = _, e.contact[t] = 1) : (r[2 * t] = h, r[2 * t + 1] = g, i[2 * t] = p, i[2 * t + 1] = m, e.contact[t] = 0);
	}
	l && (e.capSteps += 1), e.steps += 1;
}
function k(e, t = e.pos) {
	let n = t.length / 2, r = 0, i = 0;
	for (let e = 0; e < n; e++) r += t[2 * e], i += t[2 * e + 1];
	return [r / n, i / n];
}
// src/walkers/brain.ts
function A(e) {
	return [e[2] - e[0], e[3] - e[1]];
}
function j(e) {
	let [t, n] = k(e);
	return n - O(e.terrain, t);
}
function se(e) {
	return {
		height: j(e),
		segment: A(e.pos)
	};
}
function M(e, t, n) {
	let r = e.steps * e.params.dt, i = [];
	for (let e of n.clock_hz) {
		let t = 2 * Math.PI * e * r;
		i.push(Math.sin(t), Math.cos(t));
	}
	let [a, o] = k(e), [s, c] = k(e, e.prev), l = A(e.pos), u = t.segment, d = Math.sqrt(l[0] * l[0] + l[1] * l[1]) * Math.sqrt(u[0] * u[0] + u[1] * u[1]) + 1e-12, f = 0;
	for (let t of e.contact) f += t;
	return i.push((a - s) / e.params.dt / n.speed_scale, (o - c) / e.params.dt / n.speed_scale, (u[0] * l[1] - u[1] * l[0]) / d, (u[0] * l[0] + u[1] * l[1]) / d, f / e.contact.length, (j(e) - t.height) / n.height_scale), i;
}
function N(e, t) {
	let n = e.b_in.map((n, r) => {
		let i = 0;
		return t.forEach((t, n) => i += t * e.w_in[n][r]), Math.tanh(i + n);
	});
	return e.w_out.map((t, r) => {
		let i = 0;
		return t.forEach((e, t) => i += n[t] * e), Math.tanh(i + e.b_out[r]);
	});
}
var ce = class {
	constructor(e, t, n) {
		E(this, "world", void 0), E(this, "brain", void 0), E(this, "settings", void 0), E(this, "reference", void 0), E(this, "command", []), E(this, "startX", void 0), this.world = e, this.brain = t, this.settings = n, this.reference = se(e), this.startX = k(e)[0];
	}
	advance() {
		this.world.steps % this.settings.control_every === 0 && (this.command = N(this.brain, M(this.world, this.reference, this.settings))), oe(this.world, this.command);
	}
	distance() {
		return k(this.world)[0] - this.startX;
	}
}, le = {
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
			"rough",
			"hills",
			"stairs",
			"boulders"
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
					bumpy: 2.62,
					rough: 2.807,
					hills: 2.234,
					stairs: 2.291,
					boulders: 4.218
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 2.831,
					bumpy: 2.141,
					rough: 1.906,
					hills: 2.205,
					stairs: 1.64,
					boulders: 2.831
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 5.144,
					bumpy: 3.675,
					rough: 2.953,
					hills: 2.576,
					stairs: 3.285,
					boulders: 4.229
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 4.466,
					bumpy: 3.99,
					rough: 3.773,
					hills: 3.418,
					stairs: 3.97,
					boulders: 4.249
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 4.799,
					bumpy: 4.479,
					rough: 3.06,
					hills: 2.288,
					stairs: 3.118,
					boulders: 4.046
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 7.25,
					bumpy: 5.283,
					rough: 4.972,
					hills: 4.521,
					stairs: 5.552,
					boulders: 5.259
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 4.611,
					bumpy: 4.34,
					rough: 3.752,
					hills: 2.927,
					stairs: 3.479,
					boulders: 4.297
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 4.798,
					bumpy: 3.443,
					rough: 2.532,
					hills: 2.485,
					stairs: 2.241,
					boulders: 3.674
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 6.288,
					bumpy: 4.991,
					rough: 3.702,
					hills: 2.568,
					stairs: 2.737,
					boulders: 4.596
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 15.6,
					bumpy: 12.544,
					rough: 10.202,
					hills: 6.467,
					stairs: 7.179,
					boulders: 7.836
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 0,
				scores: {
					flat: 4.044,
					bumpy: 3.613,
					rough: 2.448,
					hills: 2.267,
					stairs: 1.41,
					boulders: 3.539
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 1,
				scores: {
					flat: 3.432,
					bumpy: 1.956,
					rough: 1.697,
					hills: 1.649,
					stairs: 1.314,
					boulders: 3.248
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 2,
				scores: {
					flat: 4.227,
					bumpy: 3.314,
					rough: 2.552,
					hills: 2.219,
					stairs: 1.975,
					boulders: 3.256
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 3,
				scores: {
					flat: 4.34,
					bumpy: 2.981,
					rough: 2.322,
					hills: 2.482,
					stairs: 1.899,
					boulders: 3.641
				}
			},
			{
				body: "crawler",
				method: "ga",
				seed: 4,
				scores: {
					flat: 4.037,
					bumpy: 3.067,
					rough: 2.364,
					hills: 2.151,
					stairs: 2.407,
					boulders: 3.666
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 2.554,
					bumpy: 2.183,
					rough: 2.071,
					hills: 2.051,
					stairs: 1.612,
					boulders: 2.554
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 2.628,
					bumpy: 2.488,
					rough: 2.199,
					hills: 1.99,
					stairs: 1.812,
					boulders: 2.628
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 4.759,
					bumpy: 3.359,
					rough: 3,
					hills: 2.477,
					stairs: 3.437,
					boulders: 4.044
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 2.031,
					bumpy: 2.045,
					rough: 1.907,
					hills: 1.994,
					stairs: 1.543,
					boulders: 2.031
				}
			},
			{
				body: "crawler",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 5.431,
					bumpy: 3.078,
					rough: 2.553,
					hills: 2.702,
					stairs: 3.22,
					boulders: 4.221
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 0,
				scores: {
					flat: 8.686,
					bumpy: 5.577,
					rough: 5.705,
					hills: 2.879,
					stairs: 4.127,
					boulders: 5.605
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 7.38,
					bumpy: 7.875,
					rough: 6.069,
					hills: 4.744,
					stairs: 6.388,
					boulders: 7.975
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 8.115,
					bumpy: 9.108,
					rough: 6.491,
					hills: 2.5,
					stairs: 6.423,
					boulders: 7.205
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 8.375,
					bumpy: 8.057,
					rough: 6.874,
					hills: 2.948,
					stairs: 5.667,
					boulders: 6.176
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 9.107,
					bumpy: 6.979,
					rough: 5.442,
					hills: 2.492,
					stairs: 7.213,
					boulders: 6.683
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 12.201,
					bumpy: 10.373,
					rough: 6.254,
					hills: 4.858,
					stairs: 8.084,
					boulders: 7.511
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 15.746,
					bumpy: 15.886,
					rough: 11.56,
					hills: 7.784,
					stairs: 10.665,
					boulders: 9.182
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 5.951,
					bumpy: 4.832,
					rough: 4.151,
					hills: 2.413,
					stairs: 4.043,
					boulders: 5.003
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 16.114,
					bumpy: 11.456,
					rough: 10.062,
					hills: 7.167,
					stairs: 8.395,
					boulders: 8.597
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 7.692,
					bumpy: 6.856,
					rough: 7.092,
					hills: 2.595,
					stairs: 2.998,
					boulders: 7.708
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 0,
				scores: {
					flat: 10.102,
					bumpy: 8.558,
					rough: 5.756,
					hills: 3.881,
					stairs: 4.24,
					boulders: 6.505
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 1,
				scores: {
					flat: 6.273,
					bumpy: 5.903,
					rough: 5.105,
					hills: 3.897,
					stairs: 6.353,
					boulders: 6.572
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 2,
				scores: {
					flat: 7.908,
					bumpy: 5.502,
					rough: 5.646,
					hills: 3.924,
					stairs: 4.946,
					boulders: 6.254
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 3,
				scores: {
					flat: 8.123,
					bumpy: 6.167,
					rough: 4.056,
					hills: 2.724,
					stairs: 3.855,
					boulders: 6.424
				}
			},
			{
				body: "strider",
				method: "ga",
				seed: 4,
				scores: {
					flat: 3.806,
					bumpy: 5.04,
					rough: 2.689,
					hills: 1.906,
					stairs: 1.381,
					boulders: 3.011
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 9.71,
					bumpy: 6.357,
					rough: 7.879,
					hills: 4.5,
					stairs: 5.524,
					boulders: 6.363
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 10.555,
					bumpy: 8.745,
					rough: 7.383,
					hills: 6.635,
					stairs: 7.69,
					boulders: 9.71
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 10.05,
					bumpy: 8.815,
					rough: 6.977,
					hills: 3.219,
					stairs: 5.58,
					boulders: 5.342
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 3.247,
					bumpy: 3.016,
					rough: 2.738,
					hills: 2.972,
					stairs: 2.772,
					boulders: 3.247
				}
			},
			{
				body: "strider",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 4.705,
					bumpy: 5.476,
					rough: 3.259,
					hills: 4.011,
					stairs: 3.31,
					boulders: 4.909
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 0,
				scores: {
					flat: 11.352,
					bumpy: 10.952,
					rough: 8.391,
					hills: 3.64,
					stairs: 7.087,
					boulders: 7.924
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 1,
				scores: {
					flat: 10.926,
					bumpy: 8.16,
					rough: 7.743,
					hills: 4.331,
					stairs: 8.072,
					boulders: 6.313
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 2,
				scores: {
					flat: 13.284,
					bumpy: 10.581,
					rough: 6.637,
					hills: 2.27,
					stairs: 3.269,
					boulders: 8.286
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 3,
				scores: {
					flat: 11.239,
					bumpy: 9.798,
					rough: 8.513,
					hills: 2.503,
					stairs: 6.907,
					boulders: 8.182
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 4,
				scores: {
					flat: 9.239,
					bumpy: 8.439,
					rough: 6.225,
					hills: 4.778,
					stairs: 6.67,
					boulders: 7.694
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 0,
				scores: {
					flat: 11.791,
					bumpy: 9.596,
					rough: 5.913,
					hills: 4.551,
					stairs: 5.888,
					boulders: 7.149
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 1,
				scores: {
					flat: 14.563,
					bumpy: 12.162,
					rough: 7.899,
					hills: 6.653,
					stairs: 7.469,
					boulders: 8.866
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 2,
				scores: {
					flat: 11.221,
					bumpy: 9.898,
					rough: 6.977,
					hills: 5.331,
					stairs: 6.211,
					boulders: 7.191
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 3,
				scores: {
					flat: 14.133,
					bumpy: 11.264,
					rough: 7.61,
					hills: 4.903,
					stairs: 5.146,
					boulders: 9.743
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 4,
				scores: {
					flat: 15.316,
					bumpy: 14.028,
					rough: 9.825,
					hills: 11.155,
					stairs: 13.166,
					boulders: 10.921
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 0,
				scores: {
					flat: 10.516,
					bumpy: 9.749,
					rough: 6.879,
					hills: 6.683,
					stairs: 8.479,
					boulders: 7.573
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 1,
				scores: {
					flat: 6.871,
					bumpy: 5.364,
					rough: 4.621,
					hills: 3.505,
					stairs: 4.479,
					boulders: 5.064
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 2,
				scores: {
					flat: 10.679,
					bumpy: 8.397,
					rough: 6.829,
					hills: 3.562,
					stairs: 8.014,
					boulders: 7.767
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 3,
				scores: {
					flat: 14.036,
					bumpy: 8.502,
					rough: 5.779,
					hills: 5.128,
					stairs: 2.775,
					boulders: 6.437
				}
			},
			{
				body: "tripod",
				method: "ga",
				seed: 4,
				scores: {
					flat: 10.187,
					bumpy: 7.986,
					rough: 6.59,
					hills: 6.254,
					stairs: 5.413,
					boulders: 8.108
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 0,
				scores: {
					flat: 9.451,
					bumpy: 8.915,
					rough: 5.543,
					hills: 3.996,
					stairs: 7.334,
					boulders: 10.001
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 1,
				scores: {
					flat: 10.267,
					bumpy: 7.774,
					rough: 5.495,
					hills: 4.696,
					stairs: 5.033,
					boulders: 7.845
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 2,
				scores: {
					flat: 2.282,
					bumpy: 7.244,
					rough: 9.652,
					hills: 2.795,
					stairs: 9.103,
					boulders: 6.954
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 3,
				scores: {
					flat: 12.531,
					bumpy: 11.15,
					rough: 8.644,
					hills: 8.091,
					stairs: 8.212,
					boulders: 9.041
				}
			},
			{
				body: "tripod",
				method: "ppo",
				seed: 4,
				scores: {
					flat: 6.183,
					bumpy: 6.265,
					rough: 6.539,
					hills: 3.836,
					stairs: 5.06,
					boulders: 6.417
				}
			}
		]
	}, {
		experiment: "confirm",
		levels: [
			"flat",
			"bumpy",
			"rough",
			"hills",
			"stairs",
			"boulders"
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
					bumpy: 3.751,
					rough: 3.179,
					hills: 2.289,
					stairs: 2.897,
					boulders: 3.908
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 3.986,
					bumpy: 3.392,
					rough: 3.027,
					hills: 2.921,
					stairs: 2.466,
					boulders: 3.692
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 4.261,
					bumpy: 3.484,
					rough: 2.524,
					hills: 2.259,
					stairs: 2.139,
					boulders: 3.883
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 5.709,
					bumpy: 4.834,
					rough: 3.799,
					hills: 3.106,
					stairs: 3.713,
					boulders: 4.951
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 5.425,
					bumpy: 4.269,
					rough: 2.953,
					hills: 3.111,
					stairs: 2.592,
					boulders: 4.238
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 5.158,
					bumpy: 4.438,
					rough: 3.772,
					hills: 3.271,
					stairs: 3.095,
					boulders: 4.408
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 4.521,
					bumpy: 3.484,
					rough: 3.076,
					hills: 2.798,
					stairs: 2.829,
					boulders: 4.121
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 4.065,
					bumpy: 3.135,
					rough: 2.827,
					hills: 2.962,
					stairs: 2.756,
					boulders: 3.811
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 3.696,
					bumpy: 3.128,
					rough: 2.651,
					hills: 2.512,
					stairs: 2.556,
					boulders: 3.607
				}
			},
			{
				body: "crawler",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 6.194,
					bumpy: 4.608,
					rough: 3.991,
					hills: 3.389,
					stairs: 3.799,
					boulders: 4.638
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 6.818,
					bumpy: 6.691,
					rough: 4.491,
					hills: 3.426,
					stairs: 3.262,
					boulders: 5.062
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 5.123,
					bumpy: 1.954,
					rough: 1.785,
					hills: 1.645,
					stairs: 1.762,
					boulders: 3.648
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 5.246,
					bumpy: 3.45,
					rough: 3.108,
					hills: 2.949,
					stairs: 3.225,
					boulders: 4.176
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 7.393,
					bumpy: 5.704,
					rough: 3.569,
					hills: 3.998,
					stairs: 4.295,
					boulders: 4.89
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 5.368,
					bumpy: 3.416,
					rough: 2.656,
					hills: 2.329,
					stairs: 2.562,
					boulders: 4.092
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 4.948,
					bumpy: 2.729,
					rough: 2.407,
					hills: 2.217,
					stairs: 2.054,
					boulders: 4.039
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 4.735,
					bumpy: 2.63,
					rough: 1.963,
					hills: 2.267,
					stairs: 2.219,
					boulders: 3.679
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 3.669,
					bumpy: 2.638,
					rough: 2.306,
					hills: 2.441,
					stairs: 2.388,
					boulders: 3.616
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 5.323,
					bumpy: 1.834,
					rough: .639,
					hills: 2.687,
					stairs: .98,
					boulders: 4.269
				}
			},
			{
				body: "crawler",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 4.515,
					bumpy: 3.002,
					rough: 2.434,
					hills: 1.603,
					stairs: 2.149,
					boulders: 3.538
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 10,
				scores: {
					flat: 6.106,
					bumpy: 5.227,
					rough: 3.563,
					hills: 2.811,
					stairs: 2.924,
					boulders: 4.696
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 8.373,
					bumpy: 10.397,
					rough: 5.105,
					hills: 2.503,
					stairs: 4.449,
					boulders: 5.181
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 17.518,
					bumpy: 9.418,
					rough: 4.205,
					hills: 2.231,
					stairs: .338,
					boulders: 9.135
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 8.428,
					bumpy: 7.132,
					rough: 5.202,
					hills: 4.686,
					stairs: 5.188,
					boulders: 6.869
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 8.354,
					bumpy: 8.005,
					rough: 7.121,
					hills: 3.877,
					stairs: 6.809,
					boulders: 7.108
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 7.821,
					bumpy: 7.081,
					rough: 3.639,
					hills: 2.304,
					stairs: 2.863,
					boulders: 6.118
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 8.288,
					bumpy: 7.974,
					rough: 6.246,
					hills: 3.708,
					stairs: 7.32,
					boulders: 6.29
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 8.516,
					bumpy: 7.429,
					rough: 6.373,
					hills: 3.122,
					stairs: 5.495,
					boulders: 8.525
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 5.568,
					bumpy: 5.69,
					rough: 6.281,
					hills: 4.777,
					stairs: 4.585,
					boulders: 4.503
				}
			},
			{
				body: "strider",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 11.251,
					bumpy: 7.854,
					rough: 3.504,
					hills: 5.761,
					stairs: 2.718,
					boulders: 5.87
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 20.394,
					bumpy: 16.015,
					rough: 3.259,
					hills: 2.028,
					stairs: 8.646,
					boulders: 14.116
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 8.375,
					bumpy: 7.79,
					rough: 2.466,
					hills: 4.983,
					stairs: 7.704,
					boulders: 4.132
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 15.351,
					bumpy: 14.033,
					rough: 11.199,
					hills: 9.947,
					stairs: 9.25,
					boulders: 12.134
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 19.083,
					bumpy: 17.395,
					rough: 13.185,
					hills: 11.237,
					stairs: 5.35,
					boulders: 8.324
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 5.909,
					bumpy: 12.681,
					rough: 4.362,
					hills: 5.336,
					stairs: 12.172,
					boulders: 5.072
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 11.045,
					bumpy: 9.739,
					rough: 11.37,
					hills: 7.97,
					stairs: 8.394,
					boulders: 7.802
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 16.387,
					bumpy: 11.619,
					rough: 6.084,
					hills: 7.372,
					stairs: 4.963,
					boulders: 11.13
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 7.781,
					bumpy: 12.716,
					rough: 11.117,
					hills: 7.968,
					stairs: 11.241,
					boulders: 6.201
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 9.023,
					bumpy: 6.564,
					rough: 4.018,
					hills: 3.773,
					stairs: 3.337,
					boulders: 8.643
				}
			},
			{
				body: "strider",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 14.675,
					bumpy: 9.903,
					rough: 7.693,
					hills: 7.954,
					stairs: 8.582,
					boulders: 9.62
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 10,
				scores: {
					flat: 12.074,
					bumpy: 9.279,
					rough: 3.568,
					hills: 2.366,
					stairs: 4.526,
					boulders: 7.53
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 11,
				scores: {
					flat: 9.029,
					bumpy: 6.457,
					rough: 6.934,
					hills: 4.906,
					stairs: 4.897,
					boulders: 8.202
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 12,
				scores: {
					flat: 7.949,
					bumpy: 7.022,
					rough: 7.056,
					hills: 6.232,
					stairs: 6.811,
					boulders: 6.01
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 13,
				scores: {
					flat: 7.41,
					bumpy: 6.739,
					rough: 6.13,
					hills: 6.322,
					stairs: 5.886,
					boulders: 5.833
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 14,
				scores: {
					flat: 12.225,
					bumpy: 10.797,
					rough: 8.871,
					hills: 5.281,
					stairs: 6.865,
					boulders: 7.92
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 15,
				scores: {
					flat: 16.196,
					bumpy: 12.757,
					rough: 9.285,
					hills: 8.729,
					stairs: 8.834,
					boulders: 11.332
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 16,
				scores: {
					flat: 7.848,
					bumpy: 8.558,
					rough: 8.698,
					hills: 6.56,
					stairs: 8.422,
					boulders: 7.818
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 17,
				scores: {
					flat: 10.081,
					bumpy: 8.324,
					rough: 8.662,
					hills: 3.685,
					stairs: 5.69,
					boulders: 6.568
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 18,
				scores: {
					flat: 11.002,
					bumpy: 8.608,
					rough: 7.211,
					hills: 4.614,
					stairs: 5.067,
					boulders: 7.813
				}
			},
			{
				body: "tripod",
				method: "cmaes",
				seed: 19,
				scores: {
					flat: 10.457,
					bumpy: 9.885,
					rough: 8.39,
					hills: 7.547,
					stairs: 8.064,
					boulders: 8.356
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 10,
				scores: {
					flat: 18.786,
					bumpy: 15.395,
					rough: 10.845,
					hills: 9.114,
					stairs: 14.204,
					boulders: 8.153
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 11,
				scores: {
					flat: 4.312,
					bumpy: 8.061,
					rough: 4.39,
					hills: 3.214,
					stairs: 3.686,
					boulders: 4.832
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 12,
				scores: {
					flat: 12.626,
					bumpy: 10.596,
					rough: 6.328,
					hills: 4.865,
					stairs: 7.261,
					boulders: 6.792
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 13,
				scores: {
					flat: 15.218,
					bumpy: 10.861,
					rough: 6.941,
					hills: 4.674,
					stairs: 5.339,
					boulders: 7.466
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 14,
				scores: {
					flat: 13.594,
					bumpy: 14.128,
					rough: 11.068,
					hills: 10.766,
					stairs: 6.938,
					boulders: 11.312
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 15,
				scores: {
					flat: 16.972,
					bumpy: 14.427,
					rough: 11.411,
					hills: 8.21,
					stairs: 11.626,
					boulders: 11.372
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 16,
				scores: {
					flat: 12.494,
					bumpy: 11.205,
					rough: 8.066,
					hills: 8.514,
					stairs: 6.288,
					boulders: 8.085
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 17,
				scores: {
					flat: 11.818,
					bumpy: 11.101,
					rough: 10.892,
					hills: 6.185,
					stairs: 7.186,
					boulders: 10.091
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 18,
				scores: {
					flat: 19.436,
					bumpy: 13.21,
					rough: 9.868,
					hills: 8.012,
					stairs: 7.527,
					boulders: 5.756
				}
			},
			{
				body: "tripod",
				method: "coevolution",
				seed: 19,
				scores: {
					flat: 13.913,
					bumpy: 13.051,
					rough: 11.748,
					hills: 10.289,
					stairs: 11.077,
					boulders: 11.934
				}
			}
		]
	}]
}, P = [
	"cmaes",
	"ga",
	"coevolution",
	"ppo"
], F = {
	cmaes: "CMA-ES",
	ga: "Genetic algorithm",
	coevolution: "Co-evolution",
	ppo: "PPO"
}, ue = [
	"strider",
	"crawler",
	"tripod"
], I = le;
function de(e) {
	return JSON.parse(new TextDecoder().decode(e));
}
// src/walkers/curves.ts
var L = "http://www.w3.org/2000/svg", R = 320, z = 170, B = {
	left: 34,
	right: 8,
	top: 8,
	bottom: 24
};
function V(e, t) {
	let n = document.createElementNS(L, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function H(e, t, n, r) {
	let i = V("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function fe(e) {
	let t = V("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${R} ${z}`,
		role: "img"
	}), n = Math.max(...e.flatMap(([, e]) => e.steps)), r = Math.ceil(Math.max(1, ...e.flatMap(([, e]) => e.q3))), i = R - B.left - B.right, a = z - B.top - B.bottom, o = (e) => B.left + e / n * i, s = (e) => B.top + a - Math.max(0, e) / r * a;
	t.append(V("line", {
		x1: B.left,
		y1: B.top + a,
		x2: R - B.right,
		y2: B.top + a,
		stroke: "var(--ag-line)"
	}), V("line", {
		x1: B.left,
		y1: B.top,
		x2: B.left,
		y2: B.top + a,
		stroke: "var(--ag-line)"
	}), H(B.left - 4, B.top + 8, `${r} m`, "end"), H(B.left - 4, B.top + a, "0", "end"), H(B.left, 164, "0", "start"), H(R - B.right, 164, `${Math.round(n / 1e6)} million steps`, "end")), e.forEach(([, e], n) => {
		let r = `var(--ag-series-${n + 1})`, i = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q3[n]).toFixed(1)}`), a = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q1[n]).toFixed(1)}`).reverse();
		t.append(V("polygon", {
			points: [...i, ...a].join(" "),
			fill: r,
			"fill-opacity": .14
		}));
	}), e.forEach(([, e], n) => {
		let r = e.steps.map((t, n) => `${n ? "L" : "M"}${o(t).toFixed(1)},${s(e.median[n]).toFixed(1)}`).join("");
		t.append(V("path", {
			d: r,
			fill: "none",
			stroke: `var(--ag-series-${n + 1})`,
			"stroke-width": 2
		}));
	});
	let c = e.map(([e, t]) => `${F[e]} ${t.median[t.median.length - 1].toFixed(1)} m`);
	return t.setAttribute("aria-label", `Learning curves, median at the end: ${c.join(", ")}`), b("div", {}, t, b("ul", { class: "wc-legend" }, ...e.map(([e], t) => b("li", {}, b("span", {
		class: "wc-swatch",
		style: `background: var(--ag-series-${t + 1})`
	}), F[e]))));
}
// src/walkers/levelchart.ts
var U = "http://www.w3.org/2000/svg", pe = 320, me = 92, W = 9, G = 8, K = 22;
function q(e, t) {
	let n = document.createElementNS(U, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function J(e, t, n, r) {
	let i = q("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function Y(e) {
	let t = [...e].sort((e, t) => e - t), n = t.length >> 1;
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function he(e, t, n) {
	let r = e.runs.filter((e) => e.body === t), i = P.filter((e) => r.some((t) => t.method === e)), a = i.length * W + G, o = e.levels.length * a + K, s = Math.max(5, Math.ceil(Math.max(...r.flatMap((e) => Object.values(e.scores))) / 5) * 5), c = (e) => me + Math.max(-1, e) / s * 202, l = q("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${pe} ${o}`,
		role: "img"
	});
	for (let e = 0; e <= s; e += 5) l.append(q("line", {
		x1: c(e),
		y1: 0,
		x2: c(e),
		y2: o - K + 4,
		stroke: "var(--ag-line)"
	}), J(c(e), o - 6, e === s ? `${e} m` : String(e), "middle"));
	let u = [];
	return e.levels.forEach((e, t) => {
		let o = t * a + G / 2;
		l.append(J(84, o + i.length * W / 2 + 4, n[e] ?? e, "end"));
		let s = [];
		i.forEach((t, n) => {
			let i = o + n * W + W / 2, a = `var(--ag-series-${P.indexOf(t) + 1})`, u = r.filter((e) => e.method === t).map((t) => t.scores[e]);
			for (let e of u) l.append(q("circle", {
				cx: c(e),
				cy: i,
				r: 2.6,
				fill: a,
				"fill-opacity": .75
			}));
			let d = Y(u);
			l.append(q("line", {
				x1: c(d),
				y1: i - 4,
				x2: c(d),
				y2: i + 4,
				stroke: a,
				"stroke-width": 2.5
			})), s.push(`${F[t]} ${d.toFixed(1)} m`);
		}), u.push(`${n[e] ?? e}: ${s.join(", ")}`);
	}), l.setAttribute("aria-label", `Median distance per level. ${u.join(". ")}.`), b("div", {}, l, b("ul", { class: "wc-legend" }, ...i.map((e) => b("li", {}, b("span", {
		class: "wc-swatch",
		style: `background: var(--ag-series-${P.indexOf(e) + 1})`
	}), F[e]))));
}
// src/walkers/levels.ts
function ge(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = Math.imul(t ^ t >>> 15, t | 1);
		return e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function _e(e, t, n) {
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
function ve(e, t) {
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
function ye(e, t) {
	let n = [0], r = [0], i = 0, a = e.flat_start;
	for (; a + t.ramp <= e.length;) n.push(a, a + t.ramp), r.push(i, i + t.rise), i += t.rise, a += t.tread;
	return {
		xs: n,
		heights: r
	};
}
function be(e, t, n) {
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
function xe(e, t, n) {
	let r = e.levels.find((e) => e.name === t);
	if (!r) throw Error(`No level called ${t}.`);
	let i = ge(n);
	switch (r.kind) {
		case "flat": return {
			xs: [0, 1],
			heights: [0, 0]
		};
		case "walk": return _e(e, r, i);
		case "hills": return ve(e, r);
		case "stairs": return ye(e, r);
		case "boulders": return be(e, r, i);
	}
}
function Se(e) {
	return e.kind === "walk" || e.kind === "boulders";
}
// src/walkers/styles.ts
var Ce = "\n.ai-game--walking-creatures .wc-race {\n  display: block; width: 100%; border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-panel);\n}\n.ai-game--walking-creatures .wc-status { min-height: 1.4em; }\n.ai-game--walking-creatures .wc-note { font-size: 13px; }\n.ai-game--walking-creatures .wc-verdicts { display: flex; flex-direction: column; gap: 6px; }\n.ai-game--walking-creatures .wc-legend {\n  display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 4px 0 0; padding: 0; list-style: none; font-size: 13px; color: var(--ag-muted);\n}\n.ai-game--walking-creatures .wc-legend li { display: flex; align-items: center; gap: 6px; }\n.ai-game--walking-creatures .wc-swatch { width: 10px; height: 10px; border-radius: 2px; }\n", X = 130, we = 24, Te = 12, Ee = 30, De = 70, Oe = 14;
function Z(e) {
	return Ee + e * Te;
}
function ke(e) {
	return Z(e) + e * X;
}
function Ae(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 2) t += e[n];
	return t / (e.length / 2);
}
function je(e, t) {
	let n = e.map((e) => Ae(e.pos)), r = Math.min(...n), i = Math.max(...n), a = Math.max(Oe, Math.min(De, t / 6, (t - 90) / (i - r + 1.6)));
	return {
		x: (r + i) / 2,
		scale: a
	};
}
function Me(e, t, n, r) {
	let i = Math.max(0, ...t.map((e) => e.distance)), a = Math.max(10, Math.ceil((i + 2) / 5) * 5), o = n - 14, s = (e) => 34 + Math.max(0, e) / a * (o - 34);
	e.fillStyle = r("--ag-muted"), e.font = `11px ${r("--ag-font")}`, e.textAlign = "center";
	for (let n = 0; n <= a; n += 5) e.fillRect(s(n) - .5, 8, 1, Z(t.length) - 24), e.fillText(`${n} m`, s(n), Z(t.length) - 4);
	t.forEach((t, n) => {
		let i = 14 + n * Te;
		e.fillStyle = r("--ag-line"), e.fillRect(34, i - .5, o - 34, 1), e.fillStyle = r(t.colour), e.fillRect(34, i - 1.5, s(t.distance) - 34, 3), e.beginPath(), e.arc(s(t.distance), i, 4.5, 0, 2 * Math.PI), e.fill();
	}), e.textAlign = "left", e.fillStyle = r("--ag-muted"), e.fillText("Start", 0, 18);
}
function Ne(e, t, n, r, i) {
	let a = window.devicePixelRatio || 1, s = e.clientWidth, c = ke(t.length);
	(e.width !== Math.round(s * a) || e.height !== Math.round(c * a)) && (e.width = Math.round(s * a), e.height = Math.round(c * a));
	let l = e.getContext("2d");
	if (!l || (l.setTransform(a, 0, 0, a, 0, 0), l.clearRect(0, 0, s, c), !t.length)) return;
	let u = (t) => o(e, t);
	Me(l, t, s, u);
	let d = je(t, s), f = i ? 1 : .12;
	n.x += (d.x - n.x) * f, n.scale += (d.scale - n.scale) * f;
	let { scale: p } = n, m = O(r, n.x), h = n.x - s / 2 / p, g = n.x + s / 2 / p, _ = p < 30 ? 5 : 1, v = Z(t.length);
	t.forEach((e, t) => {
		let i = v + t * X, a = i + X - we, o = (e) => s / 2 + (e - n.x) * p, c = (e) => a - (e - m) * p;
		l.save(), l.beginPath(), l.rect(0, i, s, X), l.clip(), l.fillStyle = u("--ag-line"), l.fillRect(0, i, s, 1);
		let d = new Path2D();
		for (let e = 0; e <= s; e += 3) {
			let t = c(O(r, h + e / p));
			e === 0 ? d.moveTo(e, t) : d.lineTo(e, t);
		}
		let f = new Path2D(d);
		f.lineTo(s, i + X), f.lineTo(0, i + X), f.closePath(), l.fillStyle = u("--ag-bg"), l.fill(f), l.strokeStyle = u("--ag-muted"), l.lineWidth = 1, l.stroke(d), l.fillStyle = u("--ag-muted"), l.font = `11px ${u("--ag-font")}`, l.textAlign = "center";
		for (let e = Math.ceil(h / _) * _; e <= g; e += _) {
			let t = c(O(r, e));
			l.fillRect(o(e) - .5, t, 1, e % 5 == 0 ? 8 : 4), e % 5 == 0 && e >= 0 && l.fillText(`${e} m`, o(e), t + 19);
		}
		let y = u(e.colour);
		l.lineCap = "round";
		for (let t of e.springs) l.strokeStyle = t.muscle ? y : u("--ag-muted"), l.lineWidth = t.muscle ? 3 : 1.5, l.beginPath(), l.moveTo(o(e.pos[2 * t.a]), c(e.pos[2 * t.a + 1])), l.lineTo(o(e.pos[2 * t.b]), c(e.pos[2 * t.b + 1])), l.stroke();
		l.fillStyle = u("--ag-ink");
		let b = Math.max(2, Math.min(3.5, p / 20));
		for (let t = 0; t < e.pos.length; t += 2) l.beginPath(), l.arc(o(e.pos[t]), c(e.pos[t + 1]), b, 0, 2 * Math.PI), l.fill();
		l.textAlign = "left", l.font = `600 13px ${u("--ag-font")}`, l.fillStyle = y, l.fillRect(10, i + 12, 10, 10), l.fillStyle = u("--ag-ink"), l.fillText(e.label, 26, i + 21), l.textAlign = "right", l.fillText(`${e.place ? `${e.place}  ` : ""}${e.distance.toFixed(2)} m`, s - 10, i + 21), l.restore();
	});
}
// src/walkers/page.ts
var Q = "walking-creatures", Pe = [
	1,
	2,
	4
], Fe = [
	"1st",
	"2nd",
	"3rd",
	"4th"
], Ie = I.levels[0]?.levels ?? ["flat"];
function Le(e, t) {
	let n = e.p < 5e-4 ? "p < 0.001" : `p = ${e.p.toFixed(3)}`;
	return `${e.challenger_median.toFixed(2)} m against ${e.baseline_median.toFixed(2)} m, one-sided ${n} with ${t} runs each. ${e.significant ? "Significant at 0.05." : "Not significant at 0.05."}`;
}
function Re(e) {
	return `${Math.max(.001, e * 1e3).toFixed(3)} mm`;
}
function $(e) {
	return e[0].toUpperCase() + e.slice(1);
}
function ze(e, t) {
	c(e.ownerDocument, Q, Ce);
	let n = ne(e, Q), r = new ee(t), i = null, a = "tripod", o = "flat", s = 1, l = 0, u = 1, d = !1, f = null, p = {
		x: 0,
		scale: 70
	}, h = !0, g = 0, _ = null, v = 0, C = b("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Body"
	}), w = ue.map((e) => {
		let t = b("button", {
			type: "button",
			class: "ag-tab",
			role: "tab"
		}, $(e));
		return t.addEventListener("click", () => {
			a = e, q();
		}), C.append(t), t;
	}), T = b("select", {
		class: "ag-select",
		"aria-label": "Level"
	});
	Ie.forEach((e, t) => T.append(b("option", { value: e }, `Level ${t + 1}: ${$(e)}`))), T.addEventListener("change", () => {
		o = T.value, U();
	});
	let E = x("New ground", () => {
		s += 1, U();
	}), D = x("Start the race", () => void pe(), { class: "ag-button ag-primary" }), O = x("Restart", () => U()), oe = x("Speed 1x", () => {
		u = Pe[(Pe.indexOf(u) + 1) % Pe.length], oe.textContent = `Speed ${u}x`;
	});
	n.top.append(C, b("div", { class: "ag-row" }, T, E), b("div", { class: "ag-row" }, D, O, oe));
	let k = b("canvas", {
		class: "wc-race",
		role: "img",
		"aria-label": "The race"
	}), A = b("p", { class: "wc-status ag-muted ag-numbers" }), j = b("p", { class: "wc-note ag-muted" });
	n.stage.append(k, A, j);
	let se = b("div", {}), M = b("div", { class: "wc-verdicts" }), N = b("div", {}), le = b("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Runs"
	}), L = I.levels.map((e, t) => {
		let n = b("button", {
			type: "button",
			class: "ag-tab",
			role: "tab"
		}, t === 0 ? "Headline runs" : "Confirmation runs");
		return n.addEventListener("click", () => {
			l = t, J();
		}), le.append(n), {
			tab: n,
			scored: e
		};
	}), R = b("div", {}), z = b("p", { class: "wc-note ag-muted" });
	n.side.append(S("Held-out distance in 10 seconds", se, M), S("Learning curves", N, b("p", { class: "wc-note ag-muted" }, "Median of 5 runs per method, with the middle half of runs shaded. Each run had the same budget of physics steps.")), ...I.levels.length ? [S("Every run on every level", le, R, z)] : []);
	function B() {
		return !i || o === "flat" ? ie : xe(i.levels, o, s);
	}
	function V() {
		let e = i?.levels.levels.find((e) => e.name === o);
		return e ? Se(e) : !1;
	}
	function H() {
		if (!i) return null;
		let e = B(), t = [], n = [], r = [];
		return P.forEach((s, c) => {
			let l = i.walkers.find((e) => e.body === a && e.method === s);
			if (!l) return;
			let u = ae(i.params, l.shape, e, o === "flat" ? l.offsets.flat() : void 0), d = new ce(u, l.brain, i.brain_settings);
			t.push(d), n.push(l.distance), r.push({
				label: F[s],
				colour: `--ag-series-${c + 1}`,
				pos: u.pos,
				springs: l.shape.springs,
				distance: 0,
				place: ""
			});
		}), {
			walkers: t,
			expected: o === "flat" ? n : null,
			lanes: r,
			terrain: e,
			steps: 0,
			done: !1
		};
	}
	function U() {
		f = H(), h = !0, d = f !== null, v = 0, K();
	}
	async function pe() {
		if (i) d = !d || (f?.done ?? !1), f?.done && U(), K();
		else {
			D.disabled = !0;
			try {
				let e = await r.entry("walkers");
				A.textContent = `Loading the walkers (${te(e.bytes)}).`, i = await r.load("walkers", de, (e, t) => {
					A.textContent = `Loading the walkers: ${te(e)} of ${te(t)}.`;
				}), U();
			} catch (e) {
				A.textContent = e instanceof Error ? e.message : "The walkers could not be loaded.", A.classList.add("ag-error");
			} finally {
				D.disabled = !1;
			}
		}
	}
	function me(e) {
		e.done = !0, d = !1;
		let t = [...e.lanes].sort((e, t) => t.distance - e.distance);
		t.forEach((e, t) => e.place = Fe[t]), n.live.textContent = `Race over. ${t.map((e) => `${e.label} ${e.distance.toFixed(2)} m`).join(", ")}.`;
	}
	function W(e) {
		g = requestAnimationFrame(W);
		let t = _ === null ? 0 : Math.min(.1, (e - _) / 1e3);
		if (_ = e, f && d && i) {
			let e = 1e3;
			for (v += t * u / i.params.dt; v >= 1 && f.steps < e;) {
				for (let e of f.walkers) e.advance();
				f.steps += 1, --v;
			}
			f.lanes.forEach((e, t) => e.distance = f.walkers[t].distance()), f.steps >= e && me(f), K();
		}
		G();
	}
	function G() {
		k.style.height = `${ke(P.length)}px`, Ne(k, f?.lanes ?? [], p, f?.terrain ?? ie, h), f && (h = !1);
	}
	function K() {
		let e = i !== null;
		if (E.hidden = !V(), O.disabled = !e, D.textContent = e ? d ? "Pause" : f?.done ? "Race again" : "Play" : "Start the race", f && i) {
			let e = (f.steps * i.params.dt).toFixed(1);
			if (A.classList.remove("ag-error"), A.textContent = `${e} s of 10 s.`, f.done && f.expected) {
				let e = Math.max(...f.walkers.map((e, t) => Math.abs(e.distance() - f.expected[t])));
				A.textContent += ` Every walker ended within ${Re(e)} of where the Python code that trained it put it.`;
			}
		} else !e && !A.textContent && (A.textContent = "The four walkers for each body load when you start the race.");
		j.textContent = o === "flat" ? "Flat ground with the first held-out start, the same episode the Python code ran. Each walker is the best of its method's 5 runs. Every lane shares one x axis, so the walker furthest right is ahead." : `${$(o)} ground${V() ? `, number ${s}` : ""}. Every walker trained on flat ground only. Every lane shares one x axis, so the walker furthest right is ahead.`;
	}
	function q() {
		w.forEach((e, t) => e.setAttribute("aria-selected", String(ue[t] === a)));
		let e = I.results.scores[a] ?? {};
		se.replaceChildren(y(P.map((t) => {
			let n = e[t]?.holdout.median ?? 0;
			return {
				label: F[t],
				value: n,
				note: `${n.toFixed(2)} m`
			};
		})), b("p", { class: "wc-note ag-muted" }, "Median over 5 runs per method, each walker scored on 20 starts it never trained on."));
		let t = I.results.verdicts[a], n = I.confirm?.verdicts[a], r = (e) => e?.scores[a]?.coevolution?.seeds ?? 0;
		M.replaceChildren(...t ? [b("p", { class: "wc-note" }, `Co-evolution, which also changes the body, against the best brain-only method (${F[t.baseline] ?? t.baseline}): ${Le(t, r(I.results))}`)] : [], ...n ? [b("p", { class: "wc-note" }, `Repeated with ${r(I.confirm)} fresh runs per method, tested the same way: ${Le(n, r(I.confirm))}`)] : []);
		let o = I.curves[a] ?? {};
		N.replaceChildren(fe(P.filter((e) => o[e]).map((e) => [e, o[e]]))), J(), i ? U() : K();
	}
	function J() {
		let e = L[l];
		if (L.forEach(({ tab: e }, t) => e.setAttribute("aria-selected", String(t === l))), !e) return;
		let t = Object.fromEntries(Ie.map((e, t) => [e, `${t + 1} ${$(e)}`]));
		R.replaceChildren(he(e.scored, a, t));
		let n = new Set(e.scored.runs.filter((e) => e.body === a).map((e) => e.seed)).size;
		z.textContent = `Each dot is the best walker of one run (${n} runs per method), scored as its mean over ${e.scored.ground_seeds.length} grounds of the level, each with its own nudged start. Ticks mark the median. A broken episode counts -1 m.`;
	}
	function Y(t) {
		!m(e) || t.altKey || t.ctrlKey || t.metaKey || (t.key === " " ? (t.preventDefault(), pe()) : (t.key === "r" || t.key === "R") && i && U());
	}
	return e.ownerDocument.addEventListener("keydown", Y), q(), g = requestAnimationFrame(W), { destroy() {
		cancelAnimationFrame(g), e.ownerDocument.removeEventListener("keydown", Y), re(e, Q);
	} };
}
// src/games/walking-creatures.ts
var Be = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Ve = d(Q, (e, t) => ze(e, t.modelBase ?? Be));
export { Ve as mount };
