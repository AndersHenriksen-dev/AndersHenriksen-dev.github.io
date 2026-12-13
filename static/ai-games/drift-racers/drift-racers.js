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
// src/shell/styles.ts
var o = `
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
function s(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function c(e) {
	s(e, "base", o);
}
// src/shell/mount.ts
var l = /* @__PURE__ */ new WeakMap();
function u(e, t) {
	let r = (e, r = {}) => {
		let i = l.get(e);
		if (i) return i;
		n(), c(e.ownerDocument);
		let a;
		try {
			a = t(e, r);
		} catch (t) {
			throw d(e, t), t;
		}
		let o = { destroy: () => {
			a.destroy(), l.delete(e);
		} };
		return l.set(e, o), o;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) r(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return r;
}
function d(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function f(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function p(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (l.has(n) && f(n)) return n === e;
	return !1;
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function m(e) {
	"@babel/helpers - typeof";
	return m = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, m(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function h(e, t) {
	if (m(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (m(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function g(e) {
	var t = h(e, "string");
	return m(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function _(e, t, n) {
	return (t = g(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var v = class {
	constructor(e, t = (...e) => fetch(...e)) {
		_(this, "base", void 0), _(this, "fetcher", void 0), _(this, "manifestPromise", null), _(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
// src/shell/dom.ts
function y(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function b(e, t, n = {}) {
	let r = y("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var x = 0;
function ee(e) {
	return x += 1, `${e}-${x}`;
}
function te(e, ...t) {
	return y("section", { class: "ag-panel" }, y("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function ne(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: y("div", { class: "ag-top" }),
		stage: y("div", { class: "ag-stage" }),
		side: y("div", { class: "ag-side" }),
		wide: y("div", { class: "ag-wide" }),
		live: y("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, y("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function re(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function S(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function C(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function w(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function T(e, t) {
	return Math.sqrt(e * e + t * t);
}
var ie = {
	car: {
		dt: .016666666666666666,
		mass: 1100,
		yaw_inertia: 1400,
		cg_to_front: 1.35,
		cg_to_rear: 1.15,
		gravity: 9.81,
		grip: 2,
		rear_grip: 1.06,
		lift_shift: .1,
		brake_shift: .1,
		tyre_stiffness: 7,
		tyre_shape: 1.3,
		max_steer: .55,
		steer_rate: 3,
		drive_force: 14e3,
		brake_force: 12e3,
		handbrake_force: 12e3,
		drag: 7,
		rolling: 20,
		min_slip_speed: 2,
		stop_speed: .5,
		reverse_force: 4e3,
		reverse_speed: 6,
		countersteer: 1,
		release_countersteer: .65,
		release_band: .1,
		steer_speed: 18,
		grip_coupling: .4,
		drift_coupling: .56,
		drift_angle: .5,
		drift_hold_gain: 3,
		drift_grip: .35,
		drift_start: .2,
		drift_full: .4,
		drift_hold: .8,
		drift_spin: 1.1
	},
	layout: {
		spacing: 1,
		spline_samples: 24,
		bend_window: 4,
		min_gap_factor: 1.2,
		car_length: 4.2,
		car_width: 1.8,
		search_window: 30
	},
	surface: {
		asphalt: {
			grip: 1,
			rolling: 0
		},
		dirt: {
			grip: .7,
			rolling: 40
		},
		grass: {
			grip: .5,
			rolling: 150
		}
	},
	generate: {
		stretch: 1.5,
		max_attempts: 50,
		ease_rounds: 40,
		ease_share: .3,
		levels: {
			easy: {
				width: 11,
				min_bend_radius: 13,
				points: [6, 8],
				radius: [32, 52],
				jitter: .25,
				dirt_share: 0,
				dirt_stretches: [0, 0]
			},
			medium: {
				width: 10,
				min_bend_radius: 9,
				points: [9, 11],
				radius: [26, 52],
				jitter: .4,
				dirt_share: .15,
				dirt_stretches: [1, 2]
			},
			hard: {
				width: 9,
				min_bend_radius: 6,
				points: [14, 17],
				radius: [14, 54],
				jitter: .55,
				dirt_share: .25,
				dirt_stretches: [1, 3]
			},
			expert: {
				width: 8,
				min_bend_radius: 5,
				points: [17, 21],
				radius: [12, 54],
				jitter: .65,
				dirt_share: .35,
				dirt_stretches: [2, 3]
			}
		}
	},
	handmade: [
		{
			name: "Long Pond",
			level: "easy",
			control: [
				[0, -24.4],
				[40.6, -24.4],
				[62.3, -10.8],
				[62.3, 10.8],
				[40.6, 24.4],
				[-40.6, 24.4],
				[-62.3, 10.8],
				[-62.3, -10.8],
				[-40.6, -24.4]
			],
			dirt: []
		},
		{
			name: "Teardrop",
			level: "easy",
			control: [
				[0, -36.4],
				[36.4, -24.3],
				[51.6, 6.1],
				[33.4, 39.4],
				[0, 51.6],
				[-33.4, 39.4],
				[-51.6, 6.1],
				[-36.4, -24.3]
			],
			dirt: []
		},
		{
			name: "Kidney",
			level: "easy",
			control: [
				[0, -29.4],
				[41.1, -32.3],
				[64.6, -5.9],
				[52.9, 26.4],
				[20.3, 29.2],
				[0, 24.2],
				[-20.3, 29.2],
				[-52.9, 26.4],
				[-64.6, -5.9],
				[-41.1, -32.3]
			],
			dirt: []
		},
		{
			name: "Dogleg",
			level: "medium",
			control: [
				[0, -34.7],
				[47.7, -31.8],
				[57.1, -15.3],
				[53.8, 1.5],
				[51.3, 19],
				[27.6, 33.4],
				[-55.4, 38.1],
				[-72.7, 0],
				[-55.4, -34.7]
			],
			dirt: [[.55, .7]]
		},
		{
			name: "Lighthouse",
			level: "medium",
			control: [
				[0, -39.8],
				[27.6, -36.8],
				[35.3, -13.2],
				[26.5, 7],
				[30.8, 29.3],
				[12.2, 46],
				[-18.4, 42.9],
				[-27.6, 18.4],
				[-41.9, .8],
				[-36.8, -27.6]
			],
			dirt: [[.2, .3]]
		},
		{
			name: "Saddle",
			level: "medium",
			control: [
				[0, -17.7],
				[29.5, -35.5],
				[59.1, -26.6],
				[65, 0],
				[59.1, 26.6],
				[29.5, 35.5],
				[0, 17.7],
				[-29.5, 35.5],
				[-59.1, 26.6],
				[-65, 0],
				[-59.1, -26.6],
				[-29.5, -35.5]
			],
			dirt: [[.4, .5], [.85, .92]]
		},
		{
			name: "Switchback",
			level: "hard",
			control: [
				[0, -38.6],
				[36.1, -34.6],
				[42.5, -23.1],
				[34.7, -12.4],
				[37.1, -2.3],
				[56.1, 7],
				[56.1, 24.6],
				[19.8, 32.6],
				[3.1, 43.5],
				[-42.1, 45.6],
				[-56.1, 0],
				[-42.1, -35.1]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Crown",
			level: "hard",
			control: [
				[0, -43.2],
				[51.9, -43.2],
				[64.8, 17.3],
				[45.3, 36.7],
				[29.4, 34.2],
				[14, 39.1],
				[0, 34.3],
				[-14, 39.1],
				[-29.4, 34.2],
				[-45.3, 36.7],
				[-64.8, 17.3],
				[-51.9, -43.2]
			],
			dirt: [[.6, .75]]
		},
		{
			name: "Fishhook",
			level: "hard",
			control: [
				[0, -37.9],
				[47.4, -37.9],
				[60.1, -18.9],
				[47.4, 0],
				[18.9, 0],
				[12.6, 15.8],
				[17.3, 31.6],
				[6.3, 47.4],
				[-25.3, 44.2],
				[-44.2, 18.9],
				[-53.7, -12.6],
				[-34.8, -34.8]
			],
			dirt: [[.05, .15], [.7, .8]]
		},
		{
			name: "Paperclip",
			level: "expert",
			control: [
				[0, -33],
				[14.8, -29],
				[18.3, -24.1],
				[16.7, -18.9],
				[9, -13.7],
				[7.9, -8.4],
				[12.2, -3.1],
				[27.3, 1.7],
				[31.1, 8.3],
				[27.3, 14.8],
				[7.3, 19.4],
				[2.8, 24.9],
				[5.2, 30.4],
				[8.7, 35.8],
				[7.1, 41],
				[-.1, 46.1],
				[-35.7, 49.5],
				[-41.3, 8.3],
				[-35.7, -33]
			],
			dirt: [[.25, .35], [.6, .7]]
		},
		{
			name: "Thistle",
			level: "expert",
			control: [
				[.5, -35.2],
				[18.9, -44],
				[34.6, -31.4],
				[36.5, -18.8],
				[47.1, -9.4],
				[50.3, 9.4],
				[37.8, 18.9],
				[37.7, 34.6],
				[18.9, 44],
				[5.5, 36.3],
				[-9.4, 44],
				[-28.3, 34.6],
				[-29.2, 18.9],
				[-44, 9.4],
				[-44, -9.4],
				[-31.5, -18.9],
				[-31.4, -34.6],
				[-15.7, -44]
			],
			dirt: [
				[.15, .25],
				[.5, .6],
				[.8, .88]
			]
		},
		{
			name: "Ivy Gate",
			level: "expert",
			control: [
				[0, -38],
				[30, -40],
				[52, -30],
				[56, -12],
				[44, -4],
				[30, -10],
				[20, -2],
				[26, 10],
				[44, 16],
				[50, 32],
				[36, 42],
				[14, 36],
				[5, 27.6],
				[-6, 30],
				[-10, 44],
				[-30, 44],
				[-38, 28],
				[-32.6, 15],
				[-40, 4],
				[-56, -4],
				[-56, -24],
				[-36, -36]
			],
			dirt: [[.35, .5], [.85, .95]]
		}
	],
	cones: {
		apron: 3,
		cone_gap: 4,
		cone_radius: .25,
		penalty: .5,
		knock: {
			speed_share: .6,
			friction: 14,
			spin: 9
		},
		random: {
			widths: [
				10,
				11,
				12
			],
			min_bend_radius: 8,
			radius: [36, 42],
			stretch: [1.3, 1.42],
			squash: .92,
			waves: 2,
			lobes: [3, 7],
			size: [3, 9],
			warp: [.25, .55],
			fade: [.3, .7],
			points: 40,
			most_size: [132, 96],
			straight_radius: 50,
			most_straight: 20,
			max_attempts: 30
		},
		symmetry: {
			every: 2,
			step: 5,
			least_turn: 30,
			least_gap: 3
		},
		lots: [
			{
				name: "Loading Dock",
				width: 12,
				min_bend_radius: 10,
				control: [
					[0, -32],
					[40, -32],
					[60, -18],
					[60, 14],
					[44, 34],
					[18, 28],
					[-2.5, 13.8],
					[-14.9, 12.4],
					[-30, 24],
					[-52, 24],
					[-62, 4],
					[-54, -22],
					[-30, -32]
				]
			},
			{
				name: "Ferry Queue",
				width: 12,
				min_bend_radius: 10,
				control: [
					[0, -38],
					[40, -38],
					[56, -33],
					[60.9, -21],
					[54.3, -10.4],
					[40, -6],
					[18.9, -2.2],
					[11.8, 2.9],
					[9.4, 8.3],
					[9.9, 13.7],
					[12.8, 19.2],
					[16.5, 24.3],
					[17.7, 29.4],
					[16.9, 34.5],
					[12.9, 39.4],
					[2.3, 44],
					[-29.9, 46.7],
					[-51.9, 38.6],
					[-60.7, 24.7],
					[-61.1, -17.4],
					[-54.5, -33.1],
					[-40, -38]
				]
			},
			{
				name: "Laundry Row",
				width: 12,
				min_bend_radius: 9,
				control: [
					[-26.3, -36.1],
					[-16.5, -35.6],
					[-5.6, -24.7],
					[-.4, -21.3],
					[4.9, -20.7],
					[10.5, -22.8],
					[21.2, -29.2],
					[32.5, -31.4],
					[41.2, -28.9],
					[46.1, -23.5],
					[47.9, -17.1],
					[48.5, -11.1],
					[49.7, -5.5],
					[51.7, 0],
					[54.1, 6],
					[55.2, 12.6],
					[53.2, 19],
					[47.1, 24],
					[37.5, 26.4],
					[27.1, 26.2],
					[18.6, 25.6],
					[12.7, 27.4],
					[7.2, 31.9],
					[-0, 33.9],
					[-7.3, 32.4],
					[-14.6, 30.9],
					[-23.7, 32.7],
					[-32.4, 31.3],
					[-37, 26.6],
					[-39.1, 19.9],
					[-39.9, 14.4],
					[-40.5, 9.7],
					[-39.7, 5],
					[-39.7, -.2],
					[-41.7, -5.7],
					[-46.5, -12.4],
					[-47.1, -18.2],
					[-44.8, -23.3],
					[-39.4, -27.4],
					[-32.9, -31.8]
				]
			},
			{
				name: "Market Square",
				width: 12,
				min_bend_radius: 8,
				control: [
					[0, -36],
					[30, -36],
					[50, -30],
					[60, -14],
					[52, 2],
					[30, 6],
					[22.5, 14.3],
					[24.4, 22.9],
					[34, 30],
					[37.5, 36.3],
					[36.2, 43],
					[28.7, 49.7],
					[0, 54],
					[-40, 52],
					[-50, 40],
					[-48, 26],
					[-30, 16],
					[-25, 2],
					[-34, -12],
					[-38.3, -19.7],
					[-36.3, -27.1],
					[-27.8, -33.7]
				]
			},
			{
				name: "Switchback Yard",
				width: 10,
				min_bend_radius: 8,
				control: [
					[0, -40],
					[45, -40],
					[60, -34],
					[62, -20],
					[58, -6],
					[54, 20],
					[48, 34],
					[40, 38],
					[32, 34],
					[28, 20],
					[26, 0],
					[20, -12],
					[10, -14],
					[2, -6],
					[0, 20],
					[-4, 34],
					[-12, 38],
					[-20, 34],
					[-24, 20],
					[-26, 0],
					[-34, -14],
					[-50, -18],
					[-57.3, -28.2],
					[-52, -39],
					[-30, -40]
				]
			},
			{
				name: "Tram Turn",
				width: 10,
				min_bend_radius: 8,
				control: [
					[0, -30],
					[30, -26],
					[46, -30],
					[58, -24],
					[62, -10],
					[56, 0],
					[44, 2],
					[30, 8],
					[23.9, 19.6],
					[26.7, 29],
					[32.2, 34.2],
					[34, 37.8],
					[34.2, 41.2],
					[33.3, 44.3],
					[30.8, 47.3],
					[24, 49.5],
					[0, 46],
					[-30, 52],
					[-56, 52],
					[-64, 40],
					[-58, 30],
					[-44, 26],
					[-26, 16],
					[-22, 0],
					[-34, -10],
					[-54, -12],
					[-62, -24],
					[-54, -34],
					[-30, -34]
				]
			},
			{
				name: "Bramble Court",
				width: 11,
				min_bend_radius: 8,
				control: [
					[28.7, -37],
					[34.7, -32.4],
					[36.7, -24.9],
					[42.3, -19.8],
					[51.8, -17],
					[56.1, -11.9],
					[56.6, -6],
					[54.3, -.1],
					[53.8, 5.6],
					[52.6, 11.2],
					[49.1, 16.4],
					[47.9, 22.8],
					[44.3, 29.1],
					[36.5, 32.9],
					[22.6, 29],
					[13.4, 26.9],
					[7.2, 29.8],
					[0, 39.3],
					[-11.4, 47],
					[-23.7, 47.8],
					[-32.4, 41.7],
					[-35.5, 32.1],
					[-34.7, 22.7],
					[-33.4, 16.1],
					[-34.6, 11.6],
					[-37.7, 8],
					[-45, 4.7],
					[-53.4, 0],
					[-60, -6.2],
					[-62.2, -13.2],
					[-58.8, -19.6],
					[-51, -24.3],
					[-41.9, -27.5],
					[-34, -30.7],
					[-27.1, -34.9],
					[-18.8, -37.9],
					[-8.7, -35.9],
					[-0, -30.4],
					[7.7, -30.7],
					[18.4, -37.1]
				]
			},
			{
				name: "Gull Lane",
				width: 11,
				min_bend_radius: 8,
				control: [
					[36.4, -50.1],
					[47.1, -45.5],
					[52.6, -36.9],
					[51.6, -26.3],
					[45.3, -16.2],
					[40.9, -9.9],
					[40.3, -4.6],
					[43.1, .4],
					[50.5, 5.6],
					[53.7, 12.6],
					[51.9, 18.5],
					[45.7, 23.3],
					[38.9, 27.3],
					[33.4, 32.3],
					[24.2, 33.3],
					[14.9, 32],
					[7.9, 35.2],
					[-.3, 41.1],
					[-8.5, 39.8],
					[-14.9, 33],
					[-21.9, 29.8],
					[-33.8, 32.7],
					[-41.2, 29.1],
					[-44, 22.4],
					[-45.8, 16.4],
					[-50, 11.4],
					[-52.3, 5.8],
					[-51.8, 0],
					[-53.5, -5.9],
					[-58.2, -13.3],
					[-56.9, -20.3],
					[-49.3, -25.1],
					[-35.3, -24.7],
					[-22.7, -21.9],
					[-15.5, -21.2],
					[-10.8, -23.8],
					[-6.7, -29.6],
					[-0, -37.9],
					[10.3, -45.4],
					[23.1, -50]
				]
			},
			{
				name: "Harbour Hook",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-11.1, -48.4],
					[-0, -46.1],
					[9, -39],
					[14.4, -30.5],
					[17.3, -23.4],
					[20.6, -19.6],
					[25.6, -17.6],
					[34, -17],
					[44.3, -15.6],
					[54.1, -12.1],
					[59.2, -6.4],
					[59.8, -.1],
					[55.5, 6.1],
					[47, 10.5],
					[38.6, 13.5],
					[33.6, 16.8],
					[31, 21.4],
					[30.1, 28.6],
					[26.6, 36],
					[18.7, 39.6],
					[8.5, 36.8],
					[0, 29.9],
					[-6.2, 27.2],
					[-13.2, 28],
					[-25.6, 34.6],
					[-33.7, 32.3],
					[-37.5, 26.9],
					[-36.9, 18.4],
					[-37.7, 13.2],
					[-40.8, 8.6],
					[-47.6, 4.6],
					[-50.4, -.3],
					[-50, -5.1],
					[-46.6, -9.7],
					[-37.3, -13.1],
					[-29.7, -14.5],
					[-25.6, -17.8],
					[-24.1, -23.4],
					[-25.1, -34],
					[-20.7, -44]
				]
			}
		]
	},
	control: {
		lookahead_time: .6,
		lookahead_min: 6,
		lookahead_max: 30,
		offset_gain: 0,
		corner_margin: .85,
		brake_decel: 7,
		preview: 150,
		speed_gain: .5,
		slide_slip: .15,
		slide_throttle: .2
	},
	driftScore: {
		drifting_share: .5,
		min_speed: 3,
		switch_seconds: .5,
		rate: .1,
		step_seconds: 2,
		most: 4
	},
	observe: {
		ray_angles: [
			-1.5708,
			-1.0472,
			-.6981,
			-.4363,
			-.2182,
			0,
			.2182,
			.4363,
			.6981,
			1.0472,
			1.5708
		],
		ray_length: 80,
		bends_ahead: [
			5,
			10,
			20,
			30,
			45,
			60,
			80
		],
		grip_ahead: 20,
		speed_scale: 20,
		side_speed_scale: 5,
		yaw_rate_scale: 2,
		bend_scale: 10
	}
};
// src/race/params.ts
function ae(e) {
	return Array.isArray(e) ? e.map(ae) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), ae(t)]));
}
var E = ae(ie), D = E.car;
function O(e, t, n) {
	return {
		x: e,
		y: t,
		heading: n,
		vx: 0,
		vy: 0,
		yawRate: 0,
		steer: 0
	};
}
function oe(e) {
	let t = Math.max(Math.abs(e.vx), D.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - D.cgToRear * e.yawRate, t));
	return C((n - D.driftStart) / (D.driftFull - D.driftStart), 0, 1) * C((D.driftSpin - n) / (D.driftSpin - D.driftHold), 0, 1);
}
function se(e, t) {
	return -t * Math.sin(D.tyreShape * Math.atan(D.tyreStiffness * e));
}
function ce(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return C(e, -r, r);
}
function le(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), D.minSlipSpeed)), r = C(t.steer, -1, 1), i = C(Math.abs(r) / D.releaseBand, 0, 1), a = D.releaseCountersteer + (D.countersteer - D.releaseCountersteer) * i, o = C(r * D.maxSteer / (1 + (e.vx / D.steerSpeed) ** 2) + a * oe(e) * n, -2 * D.maxSteer, 2 * D.maxSteer), s = D.steerRate * D.dt;
	return e.steer + C(o - e.steer, -s, s);
}
function ue(e, t, n, r) {
	let i = D.cgToFront + D.cgToRear, a = D.mass * D.gravity, o = oe(e), s = 1 + D.driftGrip * o, c = C(n.throttle, -1, 1), l = Math.max(-c, 0), u = D.liftShift * (1 - Math.max(c, 0)) + D.brakeShift * l, d = (1 + u) * s * r.frontGrip * D.grip * a * D.cgToRear / i, f = (1 - u) * s * r.rearGrip * D.grip * D.rearGrip * a * D.cgToFront / i, p = Math.max(Math.abs(e.vx), D.minSlipSpeed), m = Math.atan2(e.vy + D.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - D.cgToRear * e.yawRate, p), g = C(e.vx / D.stopSpeed, -1, 1), _ = C(n.handbrake, 0, 1), v = C(e.vx / D.stopSpeed, 0, 1), y = l * D.brakeForce * v, b = l * D.reverseForce * (1 - v) * C(1 + e.vx / D.reverseSpeed, 0, 1), x = -y * (D.cgToRear / i), ee = Math.max(c, 0) * D.driveForce, te = -y * (D.cgToFront / i) - b - _ * D.handbrakeForce * g, ne = C(ee + te, -f, f), re = C(D.driftCoupling + D.driftHoldGain * (D.driftAngle - Math.abs(h)), 0, 1), S = D.gripCoupling + (re - D.gripCoupling) * o, w = Math.min(S * ee + Math.abs(te), f);
	return [
		ce(se(m, d), x, d),
		ce(se(h, f), w, f),
		ne + x * Math.cos(t)
	];
}
function de(e, t, n) {
	let r = le(e, t), [i, a, o] = ue(e, r, t, n), s = D.drag * e.vx * Math.abs(e.vx) + (D.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = D.cgToFront * i * Math.cos(r) - D.cgToRear * a, d = e.vx + D.dt * (c / D.mass + e.vy * e.yawRate), f = e.vy + D.dt * (l / D.mass - e.vx * e.yawRate), p = e.yawRate + D.dt * u / D.yawInertia, m = e.heading + D.dt * p, h = Math.cos(m), g = Math.sin(m);
	return {
		x: e.x + D.dt * (d * h - f * g),
		y: e.y + D.dt * (d * g + f * h),
		heading: m,
		vx: d,
		vy: f,
		yawRate: p,
		steer: r
	};
}
function fe(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + D.cgToFront * t,
		e.y + D.cgToFront * n,
		e.x - D.cgToRear * t,
		e.y - D.cgToRear * n
	];
}
function pe(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var me = class {
	constructor(e) {
		_(this, "state", void 0), this.state = e >>> 0;
	}
	nextFloat() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state, t = Math.imul(e ^ e >>> 15, 1 | e);
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) >>> 0 ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	between(e, t) {
		return e + (t - e) * this.nextFloat();
	}
	below(e) {
		return Math.floor(this.nextFloat() * e);
	}
}, k = E.layout;
function he(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[S(t, n)];
	for (let e = 0; e < n; e++) {
		let n = a(e - 1), o = a(e), s = a(e + 1), c = a(e + 2);
		for (let a = 0; a < 2; a++) {
			let l = n[a], u = o[a], d = s[a], f = c[a], p = d - l, m = 2 * l - 5 * u + 4 * d - f, h = 3 * u - l - 3 * d + f, g = a === 0 ? r : i;
			for (let n = 0; n < t; n++) {
				let r = n / t, i = r * r, a = r * r * r;
				g[e * t + n] = .5 * (2 * u + p * r + m * i + h * a);
			}
		}
	}
	return [r, i];
}
function ge(e, t, n) {
	let r = new Float64Array(e.length), i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		for (; i + 1 < t.length && t[i + 1] <= o;) i++;
		if (i === t.length - 1 || t[i] === o) r[a] = n[i];
		else {
			let e = (n[i + 1] - n[i]) / (t[i + 1] - t[i]);
			r[a] = e * (o - t[i]) + n[i];
		}
	}
	return r;
}
function _e(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + T(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(w(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [ge(u, o, i), ge(u, o, a)];
}
function ve(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = S(a - n, r), s = S(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = T(c, l) * T(u, d) * T(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function A(e, t, n = [], r = 0) {
	let [i, a] = _e(...he(e, k.splineSamples), k.spacing), o = i.length, s = new Float64Array(o), c = new Float64Array(o), l = new Float64Array(o), u = new Float64Array(o), d = new Float64Array(o);
	for (let e = 0; e < o; e++) {
		let t = i[S(e + 1, o)] - i[S(e - 1, o)], n = a[S(e + 1, o)] - a[S(e - 1, o)], r = T(t, n);
		s[e] = t / r, c[e] = n / r, l[e] = -c[e], u[e] = s[e], e > 0 && (d[e] = d[e - 1] + T(i[e] - i[e - 1], a[e] - a[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		apron: r,
		centreX: i,
		centreY: a,
		tangentX: s,
		tangentY: c,
		normalX: l,
		normalY: u,
		distance: d,
		curvature: ve(i, a, k.bendWindow),
		length: d[o - 1] + T(i[0] - i[o - 1], a[0] - a[o - 1])
	};
}
function ye(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = k.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / k.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && T(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function j(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -k.searchWindow; e <= k.searchWindow; e++) c(S(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function M(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = k.carLength / 2, o = k.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = j(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron;
	});
}
// src/race/generate.ts
var be = E.generate.levels;
function xe(e, t) {
	let n = E.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function Se(e, t, n) {
	let r = e, i = A(r, t);
	for (let e = 0; e < E.generate.easeRounds; e++) {
		let e = /* @__PURE__ */ new Set();
		if (i.curvature.forEach((t, a) => {
			if (Math.abs(t) <= 1 / n) return;
			let o = 0, s = 1e400;
			r.forEach(([e, t], n) => {
				let r = i.centreX[a] - e, c = i.centreY[a] - t, l = r * r + c * c;
				l < s && (s = l, o = n);
			}), e.add(o);
		}), e.size === 0) break;
		let a = r.length, o = r;
		r = o.map((t, n) => {
			if (!e.has(n)) return t;
			let r = o[(n - 1 + a) % a], i = o[(n + 1) % a], s = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2, l = E.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), i = A(r, t);
	}
	return i;
}
function Ce(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function we(e, t) {
	let n = be[t], r = new me(e);
	for (let e = 0; e < E.generate.maxAttempts; e++) {
		let e = Se(xe(r, n), n.width, n.minBendRadius);
		if (ye(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: Ce(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${E.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Te() {
	return E.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: A(e.control, be[e.level].width, e.dirt)
	}));
}
// src/race/cones.ts
var N = E.cones;
function Ee(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + T(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(w(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [ge(u, s, a), ge(u, s, o)];
}
function De(e, t) {
	let [n, r] = Ee(e, 1, t), [i, a] = Ee(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Oe(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= k.carLength / 2 + N.coneRadius && Math.abs(-r * o + i * a) <= k.carWidth / 2 + N.coneRadius;
}
function P(e, t, n) {
	let r = [], i = k.carLength / 2 + k.carWidth / 2 + N.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Oe(e, a, n) && r.push(a));
	return r;
}
function ke() {
	return N.lots.map(({ name: e, width: t, minBendRadius: n, control: r }) => {
		let i = A(r, t, [], N.apron), [a, o] = De(i, N.coneGap);
		return {
			name: e,
			track: i,
			minBendRadius: n,
			conesX: a,
			conesY: o
		};
	});
}
function Ae(e, t) {
	let n = e.between(t.radius[0], t.radius[1]), r = e.between(t.stretch[0], t.stretch[1]), i = e.between(t.warp[0], t.warp[1]), a = e.between(0, 2 * Math.PI), o = e.between(t.fade[0], t.fade[1]), s = e.between(0, 2 * Math.PI), c = [];
	for (let n = 0; n < t.waves; n++) {
		let n = t.lobes[0] + e.below(t.lobes[1] - t.lobes[0] + 1);
		c.push([
			n,
			e.between(t.size[0], t.size[1]),
			e.between(0, 2 * Math.PI)
		]);
	}
	let l = [];
	for (let e = 0; e < t.points; e++) {
		let u = 2 * Math.PI * e / t.points, d = u + i * Math.sin(u + a), f = 1 + o * Math.sin(u + s), p = 0;
		for (let [e, t, n] of c) p += t * Math.sin(e * d + n);
		let m = n + f * p;
		l.push([r * m * Math.cos(u), t.squash * m * Math.sin(u)]);
	}
	let u = 0;
	return l.forEach(([, e], t) => {
		e < l[u][1] && (u = t);
	}), [...l.slice(u), ...l.slice(0, u)];
}
function je(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function Me(e, t, n, r) {
	let i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = 1e400;
		for (let i = 0; i < n.length; i++) {
			let s = e[a] - n[i], c = t[a] - r[i], l = s * s + c * c;
			l < o && (o = l);
		}
		i += Math.sqrt(o);
	}
	return i / e.length;
}
function Ne(e, t = N.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, Me(n, r, s, c));
	};
	for (let e = t.leastTurn; e <= 360 - t.leastTurn + 1e-9; e += t.step) {
		let t = e * Math.PI / 180;
		s(Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t));
	}
	for (let e = 0; e < 180; e += t.step) {
		let t = 2 * e * Math.PI / 180;
		s(Math.cos(t), Math.sin(t), Math.sin(t), -Math.cos(t));
	}
	return o;
}
function Pe(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || je(e, t.straightRadius) > t.mostStraight || ye(e, t.minBendRadius).length > 0 ? !1 : Ne(e) >= N.symmetry.leastGap;
}
function F(e) {
	let t = N.random, n = new me(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = A(Se(Ae(n, t), r, t.minBendRadius).control, r, [], N.apron);
		if (Pe(i, t)) {
			let [n, r] = De(i, N.coneGap);
			return {
				name: `Random lot ${e}`,
				track: i,
				minBendRadius: t.minBendRadius,
				conesX: n,
				conesY: r
			};
		}
	}
	throw Error(`No random lot from seed ${e} in ${t.maxAttempts} attempts`);
}
// src/race/driftScore.ts
var I = E.driftScore;
function Fe() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function Ie(e) {
	return oe(e) > I.driftingShare && Math.abs(e.vx) > I.minSpeed;
}
function Le(e) {
	return Math.min(1 + Math.floor(e * D.dt / I.stepSeconds), I.most);
}
function Re(e, t) {
	return !t && e.run > 0 && e.lapse < I.switchSeconds / D.dt;
}
function L(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + I.rate * D.dt * Le(t)
		};
	}
	return Re(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function ze(e, t) {
	return e - t;
}
// src/race/surface.ts
var R = E.surface, Be = [
	R.asphalt,
	R.dirt,
	R.grass
];
function Ve(e, t) {
	let n = S(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function He(e, t) {
	return e.apron > 0 ? 0 : Math.abs(t.offset) > e.width / 2 ? 2 : +!!Ve(e, t.along);
}
function Ue(e, t, n, r) {
	let [i, a, o, s] = fe(t), c = Be[He(e, j(e, i, a, n))], l = Be[He(e, j(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var z = E.observe, We = 7 + z.rayAngles.length + z.bendsAhead.length + 3;
function Ge(e, t, n) {
	return S(t + w(n / e.distance[1]), e.centreX.length);
}
function Ke(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = S(t.sample + n, a);
		for (let [t, n] of [[0, 1], [1, -1]]) c[t].push(e.centreX[r] + n * s * e.normalX[r]), l[t].push(e.centreY[r] + n * s * e.normalY[r]);
	}
	return n.map((e) => {
		let t = Math.cos(i.heading + e), n = Math.sin(i.heading + e), a = 1e400;
		for (let e = 0; e < 2; e++) {
			let r = c[e], o = l[e];
			for (let e = 0; e + 1 < r.length; e++) {
				let s = r[e + 1] - r[e], c = o[e + 1] - o[e], l = t * c - n * s;
				if (l === 0) continue;
				let u = r[e] - i.x, d = o[e] - i.y, f = (u * c - d * s) / l, p = (u * n - d * t) / l;
				f >= 0 && p >= 0 && p <= 1 && (a = Math.min(a, f));
			}
		}
		return Math.min(r, a);
	});
}
function qe(e, t, n) {
	let { car: r } = t, i = j(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = S(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / z.speedScale,
		r.vy / z.sideSpeedScale,
		r.yawRate / z.yawRateScale,
		pe(r),
		r.steer / D.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Ke(e, t, z.rayAngles, z.rayLength).map((e) => e / z.rayLength), l = z.bendsAhead.map((n) => e.curvature[Ge(e, t.sample, n)] * z.bendScale), u = Ue(e, r, t.sample, n), d = Ve(e, e.distance[Ge(e, t.sample, z.gripAhead)]) ? R.dirt.grip : R.asphalt.grip;
	return Float64Array.from([
		...s,
		...c,
		...l,
		u.frontGrip,
		u.rearGrip,
		n * d
	]);
}
// src/race/network.ts
var Je = 3;
function Ye(e, t) {
	let n = [
		We,
		...t,
		Je
	], r = new DataView(e), i = n.slice(1).reduce((e, t, r) => e + n[r] * t + t, 0);
	if (e.byteLength !== 4 * i) throw Error(`A driver of sizes ${n.join(", ")} needs ${4 * i} bytes, not ${e.byteLength}.`);
	let a = 0, o = (e) => {
		let t = new Float64Array(e);
		for (let n = 0; n < e; n++, a += 4) t[n] = r.getFloat32(a, !0);
		return t;
	};
	return { layers: n.slice(1).map((e, t) => {
		let r = n[t];
		return {
			inputs: r,
			outputs: e,
			weights: o(r * e),
			biases: o(e)
		};
	}) };
}
function Xe(e, t) {
	let n = t;
	return e.layers.forEach((t, r) => {
		let i = new Float64Array(t.outputs);
		for (let a = 0; a < t.outputs; a++) {
			let o = 0, s = a * t.inputs;
			for (let e = 0; e < t.inputs; e++) o += t.weights[s + e] * n[e];
			o += t.biases[a], i[a] = r < e.layers.length - 1 ? Math.tanh(o) : o;
		}
		n = i;
	}), n;
}
function B(e) {
	return {
		steer: C(e[0], -1, 1),
		throttle: C(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Ze(e, t, n, r) {
	return B(Xe(e, qe(t, n, r)));
}
function Qe(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = Ze(e, r, i, a)), n);
}
// src/shell/trophies.ts
var $e = 200;
function et(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, $e)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function tt(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var nt = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = et(n);
	}
	has(e) {
		return this.won.has(e);
	}
	countWhere(e) {
		return [...this.won].filter(e).length;
	}
	count(e) {
		return e.filter((e) => this.won.has(e.id)).length;
	}
	award(e) {
		if (this.won.has(e)) return !1;
		this.won.add(e);
		try {
			this.storage?.setItem(this.key, JSON.stringify([...this.won]));
		} catch {}
		return !0;
	}
}, rt = "http://www.w3.org/2000/svg", it = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function at(e) {
	let t = e.createElementNS(rt, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(rt, "path");
	return n.setAttribute("d", it), t.append(n), t;
}
// src/race/control.ts
var V = E.control;
function ot(e) {
	return S(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function st(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(V.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = S(t + s, r), c = (Ve(e, e.distance[a]) ? R.dirt.grip : R.asphalt.grip) * n * D.grip * D.gravity * V.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * V.brakeDecel * (s * i)));
	}
	return o;
}
function ct(e, t, n) {
	let r = t.car, i = e.centreX.length, a = C(V.lookaheadTime * Math.abs(r.vx), V.lookaheadMin, V.lookaheadMax), o = S(t.sample + w(a / e.distance[1]), i), s = r.heading + pe(r), c = ot(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = D.cgToFront + D.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = j(e, r.x, r.y, t.sample).offset, f = C(u / (D.maxSteer / (1 + (r.vx / D.steerSpeed) ** 2)) - V.offsetGain * d, -1, 1), p = C(V.speedGain * (st(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(pe(r)) > V.slideSlip && (p = Math.min(p, V.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function lt(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: O(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function ut(e) {
	return e.lapSteps >= 0;
}
function dt(e) {
	return !ut(e) && !e.disqualified;
}
function ft(e, t, n) {
	return S(n - t + e.length / 2, e.length) - e.length / 2;
}
function pt(e, t, n, r, i = 1) {
	let a = de(t.car, n, Ue(e, t.car, t.sample, r)), o = j(e, a.x, a.y, t.sample), s = dt(t), c = s ? t.progress + ft(e, t.along, o.along) : t.progress, l = t.disqualified || s && M(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
	return {
		car: a,
		sample: o.sample,
		along: o.along,
		progress: c,
		steps: u,
		disqualified: l,
		lapSteps: d ? u : t.lapSteps
	};
}
var mt = [
	1,
	2,
	3,
	5
], ht = .7, gt = 1200;
function _t(e, t, n = ct, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: lt(e),
		ghost: lt(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		longestRun: 0,
		yourDrift: Fe(),
		ghostDrift: Fe()
	};
}
function H(e, t = 1) {
	return ut(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * D.dt >= 180 * t ? "out of time" : "racing";
}
function vt(e) {
	return H(e.you, e.laps) !== "racing" && H(e.ghost, e.laps) !== "racing";
}
function yt(e) {
	return Ie(e.car) && dt(e);
}
function bt(e) {
	let t = e.car;
	return {
		x: t.x - D.cgToRear * Math.cos(t.heading),
		y: t.y - D.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function xt(e) {
	let t = e.marks, n = yt(e.you) && H(e.you, e.laps) === "racing";
	if (n || Re(e.yourDrift, n)) t.push(bt(e.you)), t.length > gt && t.splice(0, t.length - gt);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = L(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = L(e.ghostDrift, yt(e.ghost) && H(e.ghost, e.laps) === "racing");
}
function U(e) {
	return e.reduce((e, t) => e + t, 0);
}
function St(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = N.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = N.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * N.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function Ct(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - N.knock.friction * D.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * D.dt, t.y += t.vy * D.dt, t.angle += t.launch > 0 ? t.spin * n * D.dt / t.launch : 0;
	}
}
function wt(e) {
	let t = e.lot;
	if (t !== void 0) {
		Ct(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (H(n, e.laps) === "racing") for (let a of P(t, r, n.car)) r[a] = 1, i && e.flights.set(a, St(n, t.conesX[a], t.conesY[a]));
	}
}
function Tt(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = H(e.you, i) === "out of time" || ut(e.you) ? a : t;
	e.you = pt(n, e.you, o, r, i);
	let s = dt(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = pt(n, e.ghost, s, r, i), e.steps += 1, xt(e), wt(e);
}
function Et(e) {
	return e.steps * D.dt;
}
function Dt(e) {
	return ut(e) ? e.lapSteps * D.dt : void 0;
}
function Ot(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function kt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function At(e, t, n, r = 0) {
	let i = Dt(e);
	if (i !== void 0) return (n ? ze(i, t.bonus) : i) + r * N.penalty;
}
function jt(e, t) {
	return At(e.you, e.yourDrift, t, U(e.yourCones));
}
function Mt(e, t) {
	return At(e.ghost, e.ghostDrift, t, U(e.ghostCones));
}
function Nt(e, t) {
	let n = jt(e, t);
	if (n === void 0 || H(e.ghost, e.laps) === "racing") return !1;
	let r = Mt(e, t);
	return r === void 0 || n < r;
}
function Pt(e, t, n = !1, r = ct, i = 1, a = void 0) {
	let o = _t(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; H(o.ghost, i) === "racing";) Tt(o, s);
	return Mt(o, n);
}
function Ft(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + S(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function It() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Lt(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Rt(e) {
	switch (e) {
		case "ArrowLeft":
		case "KeyA": return "left";
		case "ArrowRight":
		case "KeyD": return "right";
		case "ArrowUp":
		case "KeyW": return "gas";
		case "ArrowDown":
		case "KeyS": return "brake";
		case "Space": return "handbrake";
		default: return;
	}
}
function W(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var G = [
	"ppo",
	"imitation",
	"rule"
], zt = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Bt(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo", "ppo-all"] : [e];
}
function Vt(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of G.slice(G.indexOf(r))) {
		let r = Bt(c, n), l = r.length === 0 ? [ct] : r.map((e) => i[e]), u = !1;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Pt(e, t, n, r, a, o);
			if (i !== void 0 || c === "rule") return {
				name: c,
				driver: r,
				lap: i,
				offTrack: s
			};
		}
		u && l.every((e) => e !== void 0) && s.push(c);
	}
	throw Error("The rule driver is always last, so a ghost is always picked.");
}
// src/drift/trophies.ts
var Ht = [
	{
		id: "dry",
		label: "Dry",
		wet: !1,
		drift: !1
	},
	{
		id: "wet",
		label: "Wet",
		wet: !0,
		drift: !1
	},
	{
		id: "drift",
		label: "Drift mode",
		wet: !1,
		drift: !0
	},
	{
		id: "drift-wet",
		label: "Drift mode, wet",
		wet: !0,
		drift: !0
	}
];
function Ut(e, t) {
	return Ht.find((n) => n.wet === e && n.drift === t);
}
function Wt(e, t) {
	return t ? void 0 : e;
}
function Gt(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function Kt(e, t) {
	return `${e}|${t.id}|all`;
}
function qt(e) {
	return `${e}|gold`;
}
function Jt(e, t, n) {
	return e ? [t, ...n] : [];
}
function Yt(e, t, n, r) {
	return {
		ghosts: r.filter((r) => e.award(Gt(t, n, r))),
		silver: G.every((r) => e.has(Gt(t, n, r))) && e.award(Kt(t, n)),
		gold: Ht.every((n) => e.has(Kt(t, n))) && e.award(qt(t))
	};
}
// src/drift/trophyBoard.ts
function Xt(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, at(e), y("span", { class: "ag-sr-only" }, i));
}
function Zt(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps. When a ghost cannot finish a track and an easier one races in its place, beating that one wins both cups. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Only the hand-made tracks and cone lots have trophies, since a track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = t.has(qt(a));
			n.replaceChildren(Xt(e, s, "gold", "Gold trophy for this track"), s ? "You hold the gold trophy for this track." : "Win all four silvers on this track for its gold trophy.");
			let c = y("tr", {}, y("th", {}, ""), ...G.map((e) => y("th", {}, zt[e])), y("th", {}, "Silver")), l = Ht.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...G.map((r) => y("td", {}, Xt(e, t.has(Gt(a, n, r)), "ghost", `${zt[r]}, ${n.label.toLowerCase()}`))), y("td", {}, Xt(e, t.has(Kt(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, c), y("tbody", {}, ...l));
			let u = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = u === 0 ? "" : `You hold gold trophies on ${u} ${u === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/impact.ts
var K = {
	cone: {
		hold: 0,
		flash: 0,
		colour: "#f26b1d",
		shake: 1.5,
		ring: 0,
		squash: -.07
	},
	finish: {
		hold: .12,
		flash: .45,
		colour: "#ffffff",
		shake: 10,
		ring: 150,
		squash: .3
	},
	out: {
		hold: .14,
		flash: .35,
		colour: "#f06b7a",
		shake: 16,
		ring: 120,
		squash: -.32
	},
	win: {
		hold: .3,
		flash: .55,
		colour: "#4fd1a5",
		shake: 22,
		ring: 340,
		squash: .45
	},
	lose: {
		hold: 0,
		flash: .18,
		colour: "#f06b7a",
		shake: 5,
		ring: 0,
		squash: 0
	}
};
function Qt(e, t) {
	return {
		hold: .05 + .1 * e,
		flash: .15 + .3 * e,
		colour: t,
		shake: 5 + 13 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function $t(e, t) {
	let n = (e - 1) / (I.most - 1);
	return {
		hold: .05 + .05 * n,
		flash: .15 + .2 * n,
		colour: t,
		shake: 5 + 9 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var q = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (I.most - 1) * I.stepSeconds,
	leastBanked: 1,
	chargeRadius: [34, 20],
	chargePulse: [2, 9],
	chargeSparks: 8,
	fizzle: .25,
	windup: 2.5,
	dim: .5,
	crouch: .3,
	rumble: 5,
	gather: 320,
	multiplierColours: [
		"#f5c842",
		"#f0903a",
		"#f06b7a",
		"#c27bd6"
	]
};
function en(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-q.settle * e) * Math.cos(2 * Math.PI * q.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var tn = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: q.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0);
	}
	advance(e, t, n) {
		this.hold = Math.max(0, this.hold - e), this.winAge !== void 0 && this.winAge < q.windup && (this.winAge += e, this.winAge >= q.windup ? this.hit(K.win, n) : this.shakeLeft = Math.max(this.shakeLeft, q.rumble * this.windup() ** 2)), this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > q.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < q.ringLife), this.shakeLeft *= Math.exp(-q.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * D.dt,
			level: n.driftMode && i.run > 0 ? Le(i.run) : 1,
			cones: U(r.yourCones),
			state: H(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = q.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= q.leastBanked ? this.hit(Qt(this.charge.level, this.charge.colour), n) : this.charge.fading = q.fizzle), t.level > e.level && this.hit($t(t.level, q.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= q.coneGap && (this.lastCone = 0, this.hit(K.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(K.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(K.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(K.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / q.fullCharge, 1), this.charge.colour = q.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
	}
	hit(e, t) {
		this.hold = Math.max(this.hold, e.hold), e.flash > 0 && (this.flash === void 0 || e.flash >= this.flash.strength) && (this.flash = {
			colour: e.colour,
			strength: e.flash,
			age: 0
		}), this.shakeLeft = Math.max(this.shakeLeft, e.shake), e.squash !== 0 && (this.squash = {
			strength: e.squash,
			age: 0
		});
		let n = t.session.you.car;
		e.ring > 0 && this.rings.push({
			x: n.x,
			y: n.y,
			radius: e.ring,
			colour: e.colour,
			age: 0
		});
	}
	windup() {
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / q.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < q.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - q.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return en(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / q.fizzle : 1, [c, l] = q.chargeRadius, [u, d] = q.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(q.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + q.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = K.win.colour, e.fillStyle = K.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
		let o = 6 + Math.round(18 * n);
		for (let s = 0; s < o; s++) {
			let c = this.time * (1 + 6 * n) + 2 * Math.PI * s / o, l = a * (.6 + .4 * ((s * .37 + this.time) % 1));
			e.beginPath(), e.arc(r + l * Math.cos(c), i + l * Math.sin(c), (1.5 + 2 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawWorld(e, t) {
		if (this.drawCharge(e, t), this.drawGather(e, t), this.rings.length !== 0) {
			e.save();
			for (let n of this.rings) {
				let r = n.age / q.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = q.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / q.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: q.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function nn(e, t) {
	let n = H(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (vt(e)) return Nt(e, t) ? "win" : jt(e, t) === Mt(e, t) ? "tie" : "lose";
}
var rn = {
	win: {
		text: "You win",
		colour: "#4fd1a5"
	},
	lose: {
		text: "You lose",
		colour: "#f06b7a"
	},
	tie: {
		text: "A tie",
		colour: "#e4ebf3"
	}
}, an = .35;
function on(e, t, n, r, i = !1) {
	let { text: a, colour: o } = rn[t], s = 1 - (1 - Math.min(n / an, 1)) ** 3, c = Math.round(Math.min(Math.max(r[0] / 9, 30), 72) * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${c}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, r[1] * .34);
	let [l, u] = i ? [1, 1] : en(n, .3);
	e.scale(l, u), e.lineJoin = "round", e.lineWidth = Math.max(4, c / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/draw.ts
var J = {
	grass: "#2c4a2f",
	edge: "#d6dbe1",
	asphalt: "#3b4149",
	dirt: "#7d6141",
	start: "#f4f6f8",
	line: "rgba(236, 240, 244, 0.7)",
	check: "#14181d",
	marks: "rgba(15, 18, 22, 0.55)",
	you: "#e0a43a",
	ghost: "#8fb5e4",
	out: "#6b7480",
	label: "#e4ebf3",
	shade: "rgba(11, 17, 24, 0.78)",
	lot: "#474c53",
	lotEdge: "#8a9098",
	rubber: "rgba(20, 23, 27, 0.28)",
	bay: "rgba(232, 236, 240, 0.4)",
	apron: "rgba(236, 196, 74, 0.8)",
	cone: "#f26b1d",
	coneBand: "#f8f4ee",
	coneEdge: "#3a1a06"
}, Y = {
	margin: 10,
	bayWidth: 3.6,
	bayDepth: 7,
	rowSpacing: 30,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, sn = 110, cn = 5, ln = .5, un = 20, dn = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, fn = 8;
function pn(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function mn(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return r.closePath(), r;
}
function hn(e, t, n) {
	return Math.abs(j(e, t, n).offset) > e.width / 2 + e.apron + Y.clear;
}
function gn(e, t, n, r, i, a) {
	for (let o = n + Y.bayWidth; o + Y.bayWidth <= r - Y.bayWidth; o += Y.bayWidth) {
		let n = i + a * Y.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Y.bayWidth, i],
			[o + Y.bayWidth, n]
		].every(([t, n]) => hn(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Y.bayWidth, i), t.lineTo(o + Y.bayWidth, n));
	}
}
function _n(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = mn(e, e.width / 2 + e.apron);
	r.addPath(mn(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	gn(e, i, t.minX, t.maxX, t.maxY, -1), gn(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Y.rowSpacing; n + Y.bayDepth < t.maxY - Y.bayDepth; n += Y.rowSpacing) gn(e, i, t.minX, t.maxX, n, 1), gn(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function vn(e, t = void 0) {
	let n = e.centreX.length, r = pn(e, 0, n - 1);
	r.closePath();
	let i = e.distance[1], a = e.dirt.map(([t, r]) => {
		let a = Math.floor(t * e.length / i), o = Math.ceil(r * e.length / i);
		return o < a && (o += n), pn(e, a, o);
	}), o = new Path2D(), s = !1;
	for (let t = 0; t <= n; t++) {
		let r = e.distance[t % n], i = ![
			-dn.clear,
			0,
			dn.clear
		].some((t) => Ve(e, (r + t + e.length) % e.length));
		i && s ? o.lineTo(e.centreX[t % n], e.centreY[t % n]) : i && o.moveTo(e.centreX[t % n], e.centreY[t % n]), s = i;
	}
	let c = e.width / 2, l = [
		e.centreX[0] + c * e.normalX[0],
		e.centreY[0] + c * e.normalY[0],
		e.centreX[0] - c * e.normalX[0],
		e.centreY[0] - c * e.normalY[0]
	], u = 1e400, d = -1e400, f = 1e400, p = -1e400;
	for (let t = 0; t < n; t++) u = Math.min(u, e.centreX[t]), d = Math.max(d, e.centreX[t]), f = Math.min(f, e.centreY[t]), p = Math.max(p, e.centreY[t]);
	let m = t === void 0 ? e.width : e.width / 2 + e.apron + Y.margin, h = {
		minX: u - m,
		maxX: d + m,
		minY: f - m,
		maxY: p + m
	};
	return t === void 0 ? {
		road: r,
		lot: void 0,
		dirt: a,
		line: o,
		start: l,
		bounds: h
	} : {
		road: r,
		lot: _n(e, h),
		dirt: a,
		line: new Path2D(),
		start: l,
		bounds: h
	};
}
function yn(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(un, e));
	return {
		x: n.x + a(ln * (n.vx * r - n.vy * i)),
		y: n.y + a(ln * (n.vx * i + n.vy * r)),
		scale: Math.max(t / sn, cn)
	};
}
function bn(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function xn(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Sn(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = J.lot, e.fill(i.slab), e.strokeStyle = J.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = J.bay, e.lineWidth = Math.max(Y.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = J.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = J.apron, e.lineWidth = Math.max(Y.paint, r), e.setLineDash([Y.dash, Y.dash]), e.stroke(i.apron), e.setLineDash([]), En(e, n.start);
}
function Cn(e, t, n, r) {
	let i = Math.max(Y.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = J.cone, e.fill(a), e.strokeStyle = J.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = J.coneBand, e.fill(o);
}
function wn(e, t, n) {
	let r = Math.max(1, 2.4 * n / Y.cone), [i, a] = Y.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = J.cone, e.fill(), e.strokeStyle = J.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = J.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Tn(e, t, n, r) {
	if (n.lot !== void 0) Sn(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = J.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = J.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = J.dirt;
		for (let t of n.dirt) e.stroke(t);
		e.strokeStyle = J.line, e.lineWidth = Math.max(dn.width, r), e.setLineDash([dn.dash, dn.gap]), e.stroke(n.line), e.setLineDash([]), En(e, n.start);
	}
}
function En(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / fn;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < fn; n++) e.fillStyle = (t + n) % 2 == 0 ? J.start : J.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Dn(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = J.marks, e.lineWidth = k.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function On(e, t, n, r, i, a = [1, 1]) {
	let o = t.car;
	e.save(), e.globalAlpha = r, e.translate(o.x, o.y), e.rotate(o.heading), e.scale(a[0], a[1]), e.fillStyle = t.disqualified ? J.out : n;
	let s = k.carLength, c = k.carWidth;
	e.fillRect(-s / 2, -c / 2, s, c), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-s / 2, -c / 2, s, c), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(s * .08, -c * .38, s * .2, c * .76), e.restore();
}
function kn(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = J.shade, e.fillRect(a[0], a[1], i, i);
	let o = bn(t.paths, i - 8, i - 8);
	xn(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = J.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, J.ghost], [t.you, J.you]]) e.fillStyle = n.disqualified ? J.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function An(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = J.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? bn(t.paths, n[0], n[1]) : yn(t.you, n[0]);
	xn(e, i, r, t.shake, n), Tn(e, t.track, t.paths, 1 / i.scale), Dn(e, t.marks), t.lot !== void 0 && (wn(e, t.flights, 1 / i.scale), Cn(e, t.lot, t.knocked, 1 / i.scale));
	for (let n of t.effects) n.drawWorld?.(e, 1 / i.scale);
	On(e, t.ghost, J.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-k.carLength / 2, -k.carWidth / 2, k.carLength, k.carWidth), e.restore()), On(e, t.you, J.you, 1, 1 / i.scale, t.carScale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = J.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = J.label, e.fillText(t, 14, r + 2);
	}), t.whole || kn(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = J.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = J.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), on(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/effects.ts
var X = {
	rate: 10,
	most: 80,
	life: .5,
	from: .35,
	to: 1.4,
	carry: .15,
	drag: 1.8,
	alpha: .18,
	ghostAlpha: .1,
	colour: "#dfe3e8"
}, jn = class {
	constructor() {
		_(this, "puffs", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-X.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < X.life), [[r.you, X.alpha], [r.ghost, X.ghostAlpha]].forEach(([e, n], i) => {
			if (!yt(e) || H(e, r.laps) !== "racing") this.owed[i] = 0;
			else for (this.owed[i] += X.rate * t; this.owed[i] >= 1;) --this.owed[i], this.puffFrom(e, n);
		}), this.puffs.length > X.most && this.puffs.splice(0, this.puffs.length - X.most);
	}
	puffFrom(e, t) {
		let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = n.vx * r - n.vy * i, o = n.vx * i + n.vy * r;
		for (let e of [-1, 1]) {
			let s = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: n.x - D.cgToRear * r - e * (k.carWidth / 2) * i + s(),
				y: n.y - D.cgToRear * i + e * (k.carWidth / 2) * r + s(),
				vx: X.carry * a + s(),
				vy: X.carry * o + s(),
				age: Math.random() * .1,
				alpha: t
			});
		}
	}
	drawWorld(e) {
		if (this.puffs.length !== 0) {
			e.save(), e.fillStyle = X.colour;
			for (let t of this.puffs) {
				let n = t.age / X.life;
				e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, X.from + (X.to - X.from) * Math.sqrt(n), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.owed = [0, 0];
	}
}, Z = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, Mn = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * Z.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * Z.slant) - i * Z.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * Z.slant) - t * Z.slant,
			y: Math.random() * t,
			speed: In(Z.speed),
			length: In(Z.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = Z.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / Z.area), Z.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * Z.slant, t.y - t.length);
			e.strokeStyle = Z.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, Q = {
	colours: [
		"#f5c842",
		"#f0903a",
		"#f06b7a",
		"#c27bd6"
	],
	popLife: 1.1,
	rise: 46,
	font: 26,
	fontStep: 6,
	glow: .6,
	reach: .5,
	pulse: 2.4,
	leastEarned: .1,
	earned: "#4fd1a5"
}, Nn = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Q.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? Le(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: Pn(a),
			size: Q.font + Q.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Q.leastEarned && this.pops.push({
				text: `-${W(e)}`,
				colour: Q.earned,
				size: Q.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		if (this.pops.length !== 0) {
			e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
			for (let n of this.pops) {
				let r = n.age / Q.popLife, i = 1 + .8 * Math.max(0, 1 - r / .08), [a, o] = this.calm ? [1, 1] : en(n.age, .35);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -28 - (this.calm ? 0 : Q.rise * r)), e.scale(i * a, i * o), e.globalAlpha = r < .6 ? 1 : 1 - (r - .6) / .4, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let [n, r] = t, i = (this.level - 1) / (I.most - 1), a = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Q.pulse * this.time), o = Math.hypot(n, r) / 2, s = e.createRadialGradient(n / 2, r / 2, o * (1 - Q.reach), n / 2, r / 2, o);
		s.addColorStop(0, "rgba(0, 0, 0, 0)"), s.addColorStop(1, Pn(this.level)), e.save(), e.globalAlpha = Q.glow * i * a, e.fillStyle = s, e.fillRect(0, 0, n, r), e.restore();
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function Pn(e) {
	return Q.colours[Math.min(e - 2, Q.colours.length - 1)];
}
var $ = {
	last: 3.5,
	every: [.3, .6],
	sparks: 48,
	speed: [90, 210],
	sparkLife: 1.2,
	confetti: 160,
	fall: [70, 150],
	gravity: 140,
	most: 420,
	colours: [
		"#4fd1a5",
		"#f5c842",
		"#e0a43a",
		"#8fb5e4",
		"#f06b7a",
		"#c27bd6",
		"#ffffff"
	]
}, Fn = class {
	constructor() {
		_(this, "pieces", []), _(this, "since", void 0), _(this, "untilLaunch", 0), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (!n.won || !n.shown || n.calm) {
			this.clear();
			return;
		}
		let [r, i] = this.size;
		if (r !== 0) {
			if (this.since === void 0) {
				this.since = 0;
				for (let e = 0; e < $.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < $.last && this.untilLaunch <= 0 && (this.untilLaunch = In($.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += $.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > $.most && this.pieces.splice(0, this.pieces.length - $.most);
		}
	}
	colour() {
		return $.colours[Math.floor(Math.random() * $.colours.length)];
	}
	confetto(e, t) {
		let n = In($.fall);
		this.pieces.push({
			x: Math.random() * e,
			y: -Math.random() * t * .6,
			vx: (Math.random() - .5) * 40,
			vy: n,
			age: 0,
			life: t * 1.6 / n,
			colour: this.colour(),
			spin: 3 + Math.random() * 5,
			turn: Math.random() * Math.PI
		});
	}
	burst(e, t) {
		let n = this.colour();
		for (let r = 0; r < $.sparks; r++) {
			let i = 2 * Math.PI * r / $.sparks + Math.random() * .2, a = In($.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: $.sparkLife * (.7 + .3 * Math.random()),
				colour: n,
				spin: 0,
				turn: 0
			});
		}
	}
	drawScreen(e, t) {
		if (this.size = t, this.pieces.length !== 0) {
			e.save();
			for (let t of this.pieces) {
				let n = 1 - t.age / t.life;
				if (e.fillStyle = t.colour, t.spin === 0) e.globalAlpha = n, e.fillRect(t.x - 2, t.y - 2, 4, 4);
				else {
					e.globalAlpha = Math.min(1, n * 3);
					let r = 7 * Math.abs(Math.cos(t.turn)) + 1;
					e.fillRect(t.x - r / 2, t.y - 2.5, r, 5);
				}
			}
			e.restore();
		}
	}
	clear() {
		this.pieces = [], this.since = void 0, this.untilLaunch = 0;
	}
};
function In([e, t]) {
	return e + Math.random() * (t - e);
}
function Ln() {
	return [
		new jn(),
		new Mn(),
		new Nn(),
		new Fn()
	];
}
// src/drift/view.ts
var Rn = "drift-racers", zn = [
	.25,
	.5,
	1,
	2,
	4
], Bn = 40, Vn = 560, Hn = 3, Un = 4, Wn = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Gn = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${N.penalty} s to your result and going more than ${N.apron} m past them puts you out.`, Kn = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function qn(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function Jn(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function Yn() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(be).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: Te().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		})),
		lots: [{
			id: "lot:random",
			label: "Random lot",
			randomLot: !0
		}, ...ke().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))]
	};
}
function Xn() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Zn(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: we(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Qn(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: F(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function $n(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, Rn, Kn);
	let i = ne(e, Rn);
	e.dataset.version = "f5ae527";
	let a = Yn(), o = [
		...a.generated,
		...a.handmade,
		...a.lots
	], c = a.handmade[0], l = 0, u, d = !1, f = !1, m = 1, h = "ppo", g = {}, _ = !1, v, x = !1, S = 1, C = It(), w = _t(c.track, 1), T = vn(w.track), ie = new tn(), ae = [...Ln(), ie], E = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, O, oe = 0, se = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), ce = (e) => {
		let t = Number(se?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, le = (e, t) => {
		try {
			se?.setItem(`${Rn}:best:${e}`, t.toFixed(3));
		} catch {}
	}, ue = () => Number(se?.getItem("drift-racers:runs") ?? 0) || 0, de = ue(), fe, pe = () => {
		if (fe !== w && w.started) {
			fe = w, de = ue();
			try {
				se?.setItem(`${Rn}:runs`, String(de + 1));
			} catch {}
		}
	}, me = () => de >= Hn ? 0 : Math.min(Math.max(Un - Et(w), 0), 1), k = !1, he = "", ge = h, _e = [], ve = new nt(Rn, tt(r)), A = Zt(n, ve), ye = y("p", { class: "dr-trophy" }), j = ee("dr-track"), M = y("select", {
		id: j,
		class: "ag-select"
	});
	for (let [e, t] of [
		["Made from a seed", a.generated],
		["Hand-made", a.handmade],
		["Cone lots", a.lots]
	]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", {
			value: e.id,
			"data-label": e.label
		}, e.label));
		M.append(n);
	}
	M.value = c.id;
	let be = b("New track", () => {
		l = Xn(), B();
	}), xe = y("span", { class: "ag-muted ag-numbers" }), Se = y("span", { class: "ag-muted ag-numbers" }), Ce = b("Wet track", () => {
		d = !d, B(!1);
	}, { "aria-pressed": "false" }), we = b("Drift mode", () => {
		f = !f, rt(), B(!1);
	}, { "aria-pressed": "false" }), Te = b("Reset", () => at(), { class: "ag-button ag-primary" }), Ee = ee("dr-laps"), De = y("select", {
		id: Ee,
		class: "ag-select"
	});
	for (let e of mt) De.append(y("option", { value: String(e) }, String(e)));
	De.value = "1";
	let Oe = ee("dr-ghost"), P = y("select", {
		id: Oe,
		class: "ag-select"
	});
	for (let e of G) P.append(y("option", {
		value: e,
		"data-label": zt[e]
	}, zt[e]));
	P.value = h, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: j,
		class: "ag-muted"
	}, "Track"), M, be, xe, Se), y("div", { class: "ag-row" }, y("label", {
		for: Oe,
		class: "ag-muted"
	}, "Ghost"), P, y("label", {
		for: Ee,
		class: "ag-muted"
	}, "Laps"), De, Ce, we, Te));
	let ke = y("strong", {}, "None yet"), Ae = y("span", {}, "Your best on this track"), je = y("strong", {}, ""), Me = "", Ne = y("span", {}, "The ghost's lap"), Pe = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, ke, Ae), y("div", { class: "ag-stat" }, je, Ne)), F = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), I = F.getContext("2d");
	if (I === null) throw Error("This browser cannot draw on a canvas.");
	let Fe = b("Pause", () => V(!x), { "aria-pressed": "false" }), Ie = b("Step", () => {
		w.started = !0, Tt(w, Lt(C)), Pt(0, D.dt);
	}), Re = ee("dr-speed"), L = y("select", {
		id: Re,
		class: "ag-select"
	});
	for (let e of zn) L.append(y("option", { value: String(e) }, `${e}x`));
	L.value = "1";
	let ze = b("Follow car", () => {
		v = !(v ?? Ht()), ze.setAttribute("aria-pressed", String(!v)), Xe();
	}, { "aria-pressed": "false" }), R = (e, t, n) => {
		let r = y("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), C = {
				...C,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (w.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Be = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, R("◀", "left", "Steer left"), R("▶", "right", "Steer right")), y("div", { class: "ag-row" }, R("Brake", "brake", "Brake"), R("Slide", "handbrake", "Handbrake"), R("Gas", "gas", "Gas"))), Ve = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", Gn), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Gn));
	i.stage.append(Pe, F, Be, y("div", { class: "ag-row" }, Fe, Ie, y("label", {
		for: Re,
		class: "ag-muted"
	}, "Speed"), L, ze), Ve);
	let He = y("p", {
		class: "ag-status",
		role: "status"
	}), Ue = {
		you: y("tr"),
		ghost: y("tr")
	}, z = y("tr"), We = y("table", { class: "dr-table" }, y("thead", {}, z), y("tbody", {}, Ue.you, Ue.ghost)), Ge = y("p", { class: "ag-muted ag-numbers" }), Ke = y("p", { class: "ag-muted ag-numbers" }), qe = y("p", { class: "ag-muted" });
	i.side.append(te("Race", We, He, ye, Ge, Ke), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), qe, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), A.element);
	function Je() {
		return `${c.id}:${l}:${d ? "wet" : "dry"}${f ? ":drift" : ""}${m > 1 ? `:laps${m}` : ""}`;
	}
	function Xe() {
		F.focus({ preventScroll: !0 });
	}
	function B(e = !0, t = !0) {
		c = o.find((e) => e.id === M.value) ?? c;
		let n;
		if (c.randomLot === !0) {
			if (e || l === 0 || u === void 0) {
				let e = Qn(l === 0 ? Xn() : l);
				l = e.seed, u = e.lot;
			}
			n = u.track, xe.textContent = `Lot ${l}`;
		} else if (c.level !== void 0) {
			if (u = void 0, e || l === 0) {
				let e = Zn(c.level, l === 0 ? Xn() : l);
				l = e.seed, n = e.track;
			} else n = w.track;
			xe.textContent = `Track ${l}`;
		} else l = 0, u = c.lot, n = c.track, xe.textContent = "";
		be.disabled = !qn(c), Ce.setAttribute("aria-pressed", String(d)), we.setAttribute("aria-pressed", String(f));
		let r = m > 1 ? ` over ${m} laps` : "";
		Ae.textContent = f ? `Your best drift score${r}` : m > 1 ? `Your best${r}` : "Your best on this track", Ne.textContent = f ? `The ghost's drift score${r}` : m > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = d ? ht : 1, a = Vt(n, i, f, h, g, m, u);
		w = _t(n, i, a.driver, m, u), T = vn(n, u), it();
		let s = Ft(n);
		Se.textContent = u === void 0 ? s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt` : `${u.conesX.length} cones on asphalt`, Me = a.lap === void 0 ? "Does not finish" : W(a.lap), qe.textContent = et(a.name), ge = a.name, _e = a.offTrack, $e(), k = !1, he = "", ye.textContent = "", t && Xe();
	}
	function Ze() {
		return Wt(c.id, qn(c));
	}
	function $e() {
		let e = Ze(), t = Ut(d, f);
		A.element.hidden = e === void 0, e !== void 0 && A.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of P.options) {
			let i = e !== void 0 && ve.has(Gt(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of M.options) qn(o.find((t) => t.id === e.value)) || (e.textContent = e.dataset.label + n(ve.has(qt(e.value))));
	}
	function et(e) {
		if (e === h) return "";
		let t = `so the ${Wn[e]} races instead`;
		return _ ? `The learned ghosts could not be loaded, ${t}.` : Bt(h, f).every((e) => g[e] === void 0) ? `The ${Wn[h]} is still loading, ${t} for now.` : `The ${Wn[h]} goes off on this track, ${t}.`;
	}
	function rt() {
		for (let e of G.slice(G.indexOf(h)).flatMap((e) => Bt(e, f))) g[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => Qe(Ye(e, i), r.hold ?? 1));
		}).then((t) => {
			g[e] = t, w.started || B(!1, !1);
		}).catch(() => {
			_ = !0, w.started || B(!1, !1);
		});
	}
	function it() {
		for (let e of ae) e.clear();
		O = void 0;
	}
	function at() {
		w = _t(w.track, w.grip, w.ghostDriver, w.laps, w.lot), it(), k = !1, he = "", ye.textContent = "", Xe();
	}
	function V(e) {
		x = e, Fe.textContent = x ? "Resume" : "Pause", Fe.setAttribute("aria-pressed", String(x)), Ie.disabled = !x;
	}
	M.addEventListener("change", () => {
		l = 0;
		let e = Jn(c);
		Jn(o.find((e) => e.id === M.value)) && !e && !f && (f = !0, rt()), B();
	}), De.addEventListener("change", () => {
		m = Number(De.value), B(!1);
	}), P.addEventListener("change", () => {
		h = P.value, rt(), B(!1);
	}), L.addEventListener("change", () => {
		S = Number(L.value), Xe();
	});
	function ot(e, t, n, r, i, a) {
		let o = H(r, w.laps), s = At(r, i, f, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : w.laps > 1 ? `Lap ${kt(w, r)} of ${w.laps}` : `${Math.floor(100 * Ot(w, r))}%`, l = W(s === void 0 ? Math.min(r.steps * D.dt, 180 * w.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...w.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function st() {
		let e = H(w.you, w.laps), t = H(w.ghost, w.laps), n = jt(w, f), r = Mt(w, f);
		if (e === "disqualified" && w.lot !== void 0) return `You are out because all four wheels went more than ${N.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${W(e)}.` : n > r ? `The ghost beat you by ${W(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function ct() {
		je.textContent = vt(w) ? Me : "Hidden", ze.setAttribute("aria-pressed", String(!(v ?? Ht()))), z.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...w.lot === void 0 ? [] : [y("th", {}, "Cones")]), ot(Ue.you, "You", "#e0a43a", w.you, w.yourDrift, U(w.yourCones)), ot(Ue.ghost, "Ghost", "#8fb5e4", w.ghost, w.ghostDrift, U(w.ghostCones));
		let e = st();
		He.textContent = e;
		let t = H(w.you, w.laps);
		He.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = jt(w, f), r = Je();
		n !== void 0 && !k && (ce(r) ?? 1e400) > n && (le(r, n), k = !0, i.live.textContent = `New best ${f ? "drift score" : "lap"} of ${W(n)}.`);
		let a = W(w.driftSteps * D.dt), o = W(w.longestRun * D.dt), s = U(w.yourCones);
		Ke.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${W(s * N.penalty)} to your ${f ? "drift score" : "time"}.`, Ge.textContent = w.driftSteps === 0 ? "" : f ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${W(w.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${w.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = ce(r);
		ke.textContent = c === void 0 ? "None yet" : W(c), ke.classList.toggle("dr-new", k), e !== he && (he = e, e !== "" && (i.live.textContent = e)), lt(e);
	}
	function lt(e) {
		let t = Ze();
		if (t === void 0) return;
		let n = Jt(Nt(w, f), ge, _e);
		if (n.length === 0) return;
		let r = Ut(d, f), a = Yt(ve, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${Wn[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), ye.textContent = s, i.live.textContent = `${e} ${s}`, $e();
	}
	function ut() {
		let e = w.yourDrift, t = e.run > 0 ? [`Drift ${W(e.run * D.dt)}${f ? ` x${Le(e.run)}` : ""}`] : [];
		return f && e.bonus >= .05 ? [...t, `-${W(e.bonus)}`] : t;
	}
	function dt() {
		let e = U(w.yourCones);
		return w.lot !== void 0 && e > 0 ? [`Cones ${e} +${W(e * N.penalty)}`] : [];
	}
	function ft() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return w.started ? x ? "Paused" : w.you.disqualified ? "You are out, so press Reset to race again" : vt(w) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function pt() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let gt = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !pt()) return;
		let t = Rt(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), at()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), V(!x)) : (e.preventDefault(), C = {
			...C,
			[t]: !0
		}, t !== "handbrake" && (w.started = !0));
	}, yt = (e) => {
		let t = Rt(e.code);
		t !== void 0 && (pt() && e.preventDefault(), C = {
			...C,
			[t]: !1
		});
	}, bt = () => {
		C = It();
	};
	r.addEventListener("keydown", gt), r.addEventListener("keyup", yt), r.addEventListener("blur", bt);
	let xt = 0, St, Ct = 0, wt = 0, Dt = (e) => {
		let t = St === void 0 ? 0 : Math.min((e - St) / 1e3, .25);
		St = e, oe = e / 1e3, pe();
		let n = 0;
		if (!x && w.started && !ie.holding()) {
			for (xt += t * S; xt >= D.dt && n < Bn;) Tt(w, Lt(C)), xt -= D.dt, n += 1;
			n === Bn && (xt = 0);
		} else xt = 0;
		Pt(x ? 0 : t, n * D.dt), Kt(), wt += 1, wt % 4 == 0 && ct(), Ct = r.requestAnimationFrame(Dt);
	};
	function Pt(e, t) {
		let n = nn(w, f), r = n === "win" && !ie.revealed() ? void 0 : n, i = {
			session: w,
			wet: d,
			calm: E,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: f
		};
		for (let n of ae) n.advance(e, t, i);
		r === void 0 ? O = void 0 : O?.result !== r && (O = {
			result: r,
			at: oe
		});
	}
	function Ht() {
		return F.getBoundingClientRect().width >= Vn;
	}
	function Kt() {
		let e = F.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(F.width !== Math.round(n * t) || F.height !== Math.round(i * t)) && (F.width = Math.round(n * t), F.height = Math.round(i * t));
		let a = Math.round(Math.hypot(w.you.car.vx, w.you.car.vy) * 3.6);
		An(I, {
			track: w.track,
			paths: T,
			lot: w.lot,
			knocked: w.yourCones,
			flights: w.flights,
			you: w.you,
			ghost: w.ghost,
			marks: w.marks,
			whole: v ?? Ht(),
			readout: [
				`${W(Et(w))}`,
				`${a} km/h`,
				...ut(),
				...dt()
			],
			banner: ft(),
			glow: me(),
			effects: ae,
			verdict: O === void 0 ? void 0 : {
				result: O.result,
				age: oe - O.at
			},
			shake: ie.shake(),
			carScale: ie.carScale(),
			calm: E
		}, [n, i], t);
	}
	return V(!1), B(!0, !1), rt(), ct(), Ct = r.requestAnimationFrame(Dt), { destroy() {
		r.cancelAnimationFrame(Ct), r.removeEventListener("keydown", gt), r.removeEventListener("keyup", yt), r.removeEventListener("blur", bt), re(e, Rn);
	} };
}
// src/games/drift-racers.ts
var er = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), tr = u(Rn, (e) => $n(e, er));
export { tr as mount };
