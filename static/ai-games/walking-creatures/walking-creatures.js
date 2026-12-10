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
function D(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function te(e, t) {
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
function ne(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/walkers/physics.ts
var O = 1e-9, k = {
	xs: [0, 1],
	heights: [0, 0]
};
function A(e, t) {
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
function re(e, t, n, r) {
	let i = t.nodes.length, a = new Float64Array(2 * i);
	t.nodes.forEach(([e, t], n) => {
		a[2 * n] = e, a[2 * n + 1] = t;
	});
	let o = 1e400;
	for (let e = 0; e < i; e++) o = Math.min(o, a[2 * e]);
	for (let e = 0; e < i; e++) a[2 * e] = a[2 * e] - o;
	let s = 1e400;
	for (let e = 0; e < i; e++) s = Math.min(s, a[2 * e + 1] - A(n, a[2 * e]));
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
function j(e, t) {
	let n = e.params, { pos: r, prev: i, activation: a } = e, o = e.body.springs, s = r.length / 2;
	for (let r = 0; r < e.muscles; r++) {
		let e = Math.min(1, Math.max(-1, t[r]));
		a[r] = a[r] + n.muscle_response * (e - a[r]);
	}
	let c = new Float64Array(2 * o.length), l = !1;
	for (let t = 0; t < o.length; t++) {
		let { a: s, b: u } = o[t], d = r[2 * u] - r[2 * s], f = r[2 * u + 1] - r[2 * s + 1], p = Math.sqrt(d * d + f * f), m = p > O, h = m ? d / p : 0, g = m ? f / p : 0, _ = (r[2 * s] - i[2 * s]) / n.dt, v = (r[2 * s + 1] - i[2 * s + 1]) / n.dt, y = (r[2 * u] - i[2 * u]) / n.dt, b = (r[2 * u + 1] - i[2 * u + 1]) / n.dt, x = (y - _) * h + (b - v) * g, S = e.slot[t], C = e.rest0[t] * (1 + n.muscle_amplitude * (S >= 0 ? a[S] : 0)), w = n.stiffness * (p - C) + n.damping * x;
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
		let p = r[2 * t], m = r[2 * t + 1], h = p + s, g = m + c, _ = A(e.terrain, h);
		g < _ ? (r[2 * t] = p + (h - p) * (1 - n.friction), r[2 * t + 1] = _, i[2 * t] = p, i[2 * t + 1] = _, e.contact[t] = 1) : (r[2 * t] = h, r[2 * t + 1] = g, i[2 * t] = p, i[2 * t + 1] = m, e.contact[t] = 0);
	}
	l && (e.capSteps += 1), e.steps += 1;
}
function M(e, t = e.pos) {
	let n = t.length / 2, r = 0, i = 0;
	for (let e = 0; e < n; e++) r += t[2 * e], i += t[2 * e + 1];
	return [r / n, i / n];
}
// src/walkers/brain.ts
function N(e) {
	return [e[2] - e[0], e[3] - e[1]];
}
function P(e) {
	let [t, n] = M(e);
	return n - A(e.terrain, t);
}
function F(e) {
	return {
		height: P(e),
		segment: N(e.pos)
	};
}
function I(e, t, n) {
	let r = e.steps * e.params.dt, i = [];
	for (let e of n.clock_hz) {
		let t = 2 * Math.PI * e * r;
		i.push(Math.sin(t), Math.cos(t));
	}
	let [a, o] = M(e), [s, c] = M(e, e.prev), l = N(e.pos), u = t.segment, d = Math.sqrt(l[0] * l[0] + l[1] * l[1]) * Math.sqrt(u[0] * u[0] + u[1] * u[1]) + 1e-12, f = 0;
	for (let t of e.contact) f += t;
	return i.push((a - s) / e.params.dt / n.speed_scale, (o - c) / e.params.dt / n.speed_scale, (u[0] * l[1] - u[1] * l[0]) / d, (u[0] * l[0] + u[1] * l[1]) / d, f / e.contact.length, (P(e) - t.height) / n.height_scale), i;
}
function L(e, t) {
	let n = e.b_in.map((n, r) => {
		let i = 0;
		return t.forEach((t, n) => i += t * e.w_in[n][r]), Math.tanh(i + n);
	});
	return e.w_out.map((t, r) => {
		let i = 0;
		return t.forEach((e, t) => i += n[t] * e), Math.tanh(i + e.b_out[r]);
	});
}
var ie = class {
	constructor(e, t, n) {
		E(this, "world", void 0), E(this, "brain", void 0), E(this, "settings", void 0), E(this, "reference", void 0), E(this, "command", []), E(this, "startX", void 0), this.world = e, this.brain = t, this.settings = n, this.reference = F(e), this.startX = M(e)[0];
	}
	advance() {
		this.world.steps % this.settings.control_every === 0 && (this.command = L(this.brain, I(this.world, this.reference, this.settings))), j(this.world, this.command);
	}
	distance() {
		return M(this.world)[0] - this.startX;
	}
}, R = {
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
	}
}, z = [
	"cmaes",
	"ga",
	"coevolution",
	"ppo"
], B = {
	cmaes: "CMA-ES",
	ga: "Genetic algorithm",
	coevolution: "Co-evolution",
	ppo: "PPO"
}, V = [
	"strider",
	"crawler",
	"tripod"
], H = R;
function ae(e) {
	return JSON.parse(new TextDecoder().decode(e));
}
// src/walkers/curves.ts
var U = "http://www.w3.org/2000/svg", W = 320, G = 170, K = {
	left: 34,
	right: 8,
	top: 8,
	bottom: 24
};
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
function oe(e) {
	let t = q("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${W} ${G}`,
		role: "img"
	}), n = Math.max(...e.flatMap(([, e]) => e.steps)), r = Math.ceil(Math.max(1, ...e.flatMap(([, e]) => e.q3))), i = W - K.left - K.right, a = G - K.top - K.bottom, o = (e) => K.left + e / n * i, s = (e) => K.top + a - Math.max(0, e) / r * a;
	t.append(q("line", {
		x1: K.left,
		y1: K.top + a,
		x2: W - K.right,
		y2: K.top + a,
		stroke: "var(--ag-line)"
	}), q("line", {
		x1: K.left,
		y1: K.top,
		x2: K.left,
		y2: K.top + a,
		stroke: "var(--ag-line)"
	}), J(K.left - 4, K.top + 8, `${r} m`, "end"), J(K.left - 4, K.top + a, "0", "end"), J(K.left, 164, "0", "start"), J(W - K.right, 164, `${Math.round(n / 1e6)} million steps`, "end")), e.forEach(([, e], n) => {
		let r = `var(--ag-series-${n + 1})`, i = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q3[n]).toFixed(1)}`), a = e.steps.map((t, n) => `${o(t).toFixed(1)},${s(e.q1[n]).toFixed(1)}`).reverse();
		t.append(q("polygon", {
			points: [...i, ...a].join(" "),
			fill: r,
			"fill-opacity": .14
		}));
	}), e.forEach(([, e], n) => {
		let r = e.steps.map((t, n) => `${n ? "L" : "M"}${o(t).toFixed(1)},${s(e.median[n]).toFixed(1)}`).join("");
		t.append(q("path", {
			d: r,
			fill: "none",
			stroke: `var(--ag-series-${n + 1})`,
			"stroke-width": 2
		}));
	});
	let c = e.map(([e, t]) => `${B[e]} ${t.median[t.median.length - 1].toFixed(1)} m`);
	return t.setAttribute("aria-label", `Learning curves, median at the end: ${c.join(", ")}`), b("div", {}, t, b("ul", { class: "wc-legend" }, ...e.map(([e], t) => b("li", {}, b("span", {
		class: "wc-swatch",
		style: `background: var(--ag-series-${t + 1})`
	}), B[e]))));
}
// src/walkers/styles.ts
var se = "\n.ai-game--walking-creatures .wc-race {\n  display: block; width: 100%; border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-panel);\n}\n.ai-game--walking-creatures .wc-status { min-height: 1.4em; }\n.ai-game--walking-creatures .wc-note { font-size: 13px; }\n.ai-game--walking-creatures .wc-verdicts { display: flex; flex-direction: column; gap: 6px; }\n.ai-game--walking-creatures .wc-legend {\n  display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 4px 0 0; padding: 0; list-style: none; font-size: 13px; color: var(--ag-muted);\n}\n.ai-game--walking-creatures .wc-legend li { display: flex; align-items: center; gap: 6px; }\n.ai-game--walking-creatures .wc-swatch { width: 10px; height: 10px; border-radius: 2px; }\n";
// src/walkers/terrain.ts
function ce(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function le(e, t) {
	let n = ce(t), r = [], i = [], a = 0;
	for (let t = 0; t <= e.length + e.spacing / 2; t += e.spacing) {
		let o = (2 * n() - 1) * e.roughness;
		t > e.flat_start && (a += o), r.push(t), i.push(a);
	}
	return {
		xs: r,
		heights: i
	};
}
// src/walkers/view.ts
var Y = 150, X = 26;
function ue(e) {
	return e * Y;
}
function Z(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 2) t += e[n];
	return t / (e.length / 2);
}
function de(e, t, n, r, i) {
	let a = window.devicePixelRatio || 1, s = e.clientWidth, c = ue(t.length);
	(e.width !== Math.round(s * a) || e.height !== Math.round(c * a)) && (e.width = Math.round(s * a), e.height = Math.round(c * a));
	let l = e.getContext("2d");
	if (!l) return;
	l.setTransform(a, 0, 0, a, 0, 0), l.clearRect(0, 0, s, c);
	let u = (t) => o(e, t), d = Math.min(70, s / 6);
	t.forEach((e, t) => {
		let a = t * Y, o = n[t] ?? { x: 0 };
		n[t] = o;
		let c = Z(e.pos);
		o.x = i ? c : o.x + (c - o.x) * .12;
		let f = A(r, o.x), p = a + Y - X, m = (e) => s / 2 + (e - o.x) * d, h = (e) => p - (e - f) * d;
		l.save(), l.beginPath(), l.rect(0, a, s, Y), l.clip(), t > 0 && (l.fillStyle = u("--ag-line"), l.fillRect(0, a, s, 1));
		let g = o.x - s / 2 / d, _ = o.x + s / 2 / d, v = new Path2D();
		for (let e = 0; e <= s; e += 4) {
			let t = h(A(r, g + e / d));
			e === 0 ? v.moveTo(e, t) : v.lineTo(e, t);
		}
		let y = new Path2D(v);
		y.lineTo(s, a + Y), y.lineTo(0, a + Y), y.closePath(), l.fillStyle = u("--ag-bg"), l.fill(y), l.strokeStyle = u("--ag-muted"), l.lineWidth = 1, l.stroke(v), l.fillStyle = u("--ag-muted"), l.font = `11px ${u("--ag-font")}`, l.textAlign = "center";
		for (let t = Math.ceil(g - e.startX); t <= _ - e.startX; t++) {
			let n = e.startX + t, i = h(A(r, n));
			l.fillRect(m(n) - .5, i, 1, t % 5 == 0 ? 8 : 4), t % 5 == 0 && t >= 0 && l.fillText(`${t} m`, m(n), i + 19);
		}
		let b = u(e.colour);
		l.lineCap = "round";
		for (let t of e.springs) l.strokeStyle = t.muscle ? b : u("--ag-muted"), l.lineWidth = t.muscle ? 3 : 1.5, l.beginPath(), l.moveTo(m(e.pos[2 * t.a]), h(e.pos[2 * t.a + 1])), l.lineTo(m(e.pos[2 * t.b]), h(e.pos[2 * t.b + 1])), l.stroke();
		l.fillStyle = u("--ag-ink");
		for (let t = 0; t < e.pos.length; t += 2) l.beginPath(), l.arc(m(e.pos[t]), h(e.pos[t + 1]), 3.5, 0, 2 * Math.PI), l.fill();
		l.textAlign = "left", l.font = `600 13px ${u("--ag-font")}`, l.fillStyle = b, l.fillRect(10, a + 12, 10, 10), l.fillStyle = u("--ag-ink"), l.fillText(e.label, 26, a + 21), l.textAlign = "right", l.fillText(`${e.place ? `${e.place}  ` : ""}${e.distance.toFixed(2)} m`, s - 10, a + 21), l.restore();
	});
}
// src/walkers/page.ts
var Q = "walking-creatures", $ = [
	1,
	2,
	4
], fe = [
	"1st",
	"2nd",
	"3rd",
	"4th"
];
function pe(e, t) {
	let n = e.p < 5e-4 ? "p < 0.001" : `p = ${e.p.toFixed(3)}`;
	return `${e.challenger_median.toFixed(2)} m against ${e.baseline_median.toFixed(2)} m, one-sided ${n} with ${t} runs each. ${e.significant ? "Significant at 0.05." : "Not significant at 0.05."}`;
}
function me(e) {
	return `${Math.max(.001, e * 1e3).toFixed(3)} mm`;
}
function he(e) {
	return e[0].toUpperCase() + e.slice(1);
}
function ge(e, t) {
	c(e.ownerDocument, Q, se);
	let n = te(e, Q), r = new ee(t), i = null, a = "tripod", o = "flat", s = 1, l = 1, u = !1, d = null, f = [], p = !0, h = 0, g = null, _ = 0, v = b("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Body"
	}), C = V.map((e) => {
		let t = b("button", {
			type: "button",
			class: "ag-tab",
			role: "tab"
		}, he(e));
		return t.addEventListener("click", () => {
			a = e, X();
		}), v.append(t), t;
	}), w = x("Test ground", () => R("flat")), T = x("Bumpy ground", () => R("bumpy")), E = x("New ground", () => {
		s += 1, G();
	}), O = x("Start the race", () => void K(), { class: "ag-button ag-primary" }), A = x("Restart", () => G()), j = x("Speed 1x", () => {
		l = $[($.indexOf(l) + 1) % $.length], j.textContent = `Speed ${l}x`;
	});
	n.top.append(v, b("div", { class: "ag-row" }, w, T, E), b("div", { class: "ag-row" }, O, A, j));
	let M = b("canvas", {
		class: "wc-race",
		role: "img",
		"aria-label": "The race"
	}), N = b("p", { class: "wc-status ag-muted ag-numbers" }), P = b("p", { class: "wc-note ag-muted" });
	n.stage.append(M, N, P);
	let F = b("div", {}), I = b("div", { class: "wc-verdicts" }), L = b("div", {});
	n.side.append(S("Held-out distance in 10 seconds", F, I), S("Learning curves", L, b("p", { class: "wc-note ag-muted" }, "Median of 5 runs per method, with the middle half of runs shaded. Each run had the same budget of physics steps.")));
	function R(e) {
		o = e, G();
	}
	function U() {
		return o === "flat" || !i ? k : le(i.terrain, s);
	}
	function W() {
		if (!i) return null;
		let e = U(), t = [], n = [], r = [];
		return z.forEach((s, c) => {
			let l = i.walkers.find((e) => e.body === a && e.method === s);
			if (!l) return;
			let u = re(i.params, l.shape, e, o === "flat" ? l.offsets.flat() : void 0), d = new ie(u, l.brain, i.brain_settings);
			t.push(d), n.push(l.distance), r.push({
				label: B[s],
				colour: `--ag-series-${c + 1}`,
				pos: u.pos,
				springs: l.shape.springs,
				startX: d.startX,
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
	function G() {
		d = W(), f = [], p = !0, u = d !== null, _ = 0, Y();
	}
	async function K() {
		if (i) u = !u || (d?.done ?? !1), d?.done && G(), Y();
		else {
			O.disabled = !0;
			try {
				let e = await r.entry("walkers");
				N.textContent = `Loading the walkers (${D(e.bytes)}).`, i = await r.load("walkers", ae, (e, t) => {
					N.textContent = `Loading the walkers: ${D(e)} of ${D(t)}.`;
				}), G();
			} catch (e) {
				N.textContent = e instanceof Error ? e.message : "The walkers could not be loaded.", N.classList.add("ag-error");
			} finally {
				O.disabled = !1;
			}
		}
	}
	function q(e) {
		e.done = !0, u = !1;
		let t = [...e.lanes].sort((e, t) => t.distance - e.distance);
		t.forEach((e, t) => e.place = fe[t]), n.live.textContent = `Race over. ${t.map((e) => `${e.label} ${e.distance.toFixed(2)} m`).join(", ")}.`;
	}
	function J(e) {
		h = requestAnimationFrame(J);
		let t = g === null ? 0 : Math.min(.1, (e - g) / 1e3);
		if (g = e, d && u && i) {
			let e = 1e3;
			for (_ += t * l / i.params.dt; _ >= 1 && d.steps < e;) {
				for (let e of d.walkers) e.advance();
				d.steps += 1, --_;
			}
			d.lanes.forEach((e, t) => e.distance = d.walkers[t].distance()), d.steps >= e && q(d), Y();
		}
		ce();
	}
	function ce() {
		M.style.height = `${ue(z.length)}px`, d ? (de(M, d.lanes, f, d.terrain, p), p = !1) : de(M, [], f, k, !0);
	}
	function Y() {
		let e = i !== null;
		if (w.setAttribute("aria-pressed", String(o === "flat")), T.setAttribute("aria-pressed", String(o === "bumpy")), E.hidden = o !== "bumpy", A.disabled = !e, O.textContent = e ? u ? "Pause" : d?.done ? "Race again" : "Play" : "Start the race", d && i) {
			let e = (d.steps * i.params.dt).toFixed(1);
			if (N.classList.remove("ag-error"), N.textContent = `${e} s of 10 s.`, d.done && d.expected) {
				let e = Math.max(...d.walkers.map((e, t) => Math.abs(e.distance() - d.expected[t])));
				N.textContent += ` Every walker ended within ${me(e)} of where the Python code that trained it put it.`;
			}
		} else !e && !N.textContent && (N.textContent = "The four walkers for each body load when you start the race.");
		P.textContent = o === "flat" ? "Flat ground with the first held-out start, the same episode the Python code ran. Each walker is the best of its method's 5 runs." : "New bumpy ground each time, made by the same rules as the uneven test ground but not one of its 20 grounds. Nobody trained on bumps.";
	}
	function X() {
		C.forEach((e, t) => e.setAttribute("aria-selected", String(V[t] === a)));
		let e = H.results.scores[a] ?? {};
		F.replaceChildren(y(z.map((t) => {
			let n = e[t]?.holdout.median ?? 0;
			return {
				label: B[t],
				value: n,
				note: `${n.toFixed(2)} m`
			};
		})), b("p", { class: "wc-note ag-muted" }, "Median over 5 runs per method, each walker scored on 20 starts it never trained on."));
		let t = H.results.verdicts[a], n = H.confirm?.verdicts[a], r = (e) => e?.scores[a]?.coevolution?.seeds ?? 0;
		I.replaceChildren(...t ? [b("p", { class: "wc-note" }, `Co-evolution, which also changes the body, against the best brain-only method (${B[t.baseline] ?? t.baseline}): ${pe(t, r(H.results))}`)] : [], ...n ? [b("p", { class: "wc-note" }, `Repeated with ${r(H.confirm)} fresh runs per method, tested the same way: ${pe(n, r(H.confirm))}`)] : []);
		let o = H.curves[a] ?? {};
		L.replaceChildren(oe(z.filter((e) => o[e]).map((e) => [e, o[e]]))), i ? G() : Y();
	}
	function Z(t) {
		!m(e) || t.altKey || t.ctrlKey || t.metaKey || (t.key === " " ? (t.preventDefault(), K()) : (t.key === "r" || t.key === "R") && i && G());
	}
	return e.ownerDocument.addEventListener("keydown", Z), X(), h = requestAnimationFrame(J), { destroy() {
		cancelAnimationFrame(h), e.ownerDocument.removeEventListener("keydown", Z), ne(e, Q);
	} };
}
// src/games/walking-creatures.ts
var _e = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), ve = d(Q, (e, t) => ge(e, t.modelBase ?? _e));
export { ve as mount };
