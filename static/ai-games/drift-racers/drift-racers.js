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
		drift_spin: 1.1,
		yaw_torque_speed: 8,
		yaw_torque_rate: 2.5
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
			rolling: 0,
			traction: null,
			yaw_torque: 0
		},
		dirt: {
			grip: .7,
			rolling: 40,
			traction: null,
			yaw_torque: 0
		},
		grass: {
			grip: .5,
			rolling: 150,
			traction: null,
			yaw_torque: 0
		},
		ice: {
			grip: .12,
			rolling: 0,
			traction: .5,
			yaw_torque: 1e4
		},
		snow: {
			grip: .4,
			rolling: 150,
			traction: null,
			yaw_torque: 0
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
	ice: {
		width: 12,
		min_bend_radius: 12,
		tracks: [
			{
				name: "Pike Lake",
				control: [
					[0, -28],
					[36, -52],
					[72, -40],
					[86, -12],
					[66, 12],
					[38, 18],
					[20, 42],
					[-14, 55],
					[-49, 40],
					[-80, 18],
					[-80, -18],
					[-44, -48]
				]
			},
			{
				name: "Rime Hook",
				control: [
					[0, -44],
					[45, -54],
					[80, -34],
					[86, -4],
					[66, 14],
					[42, 8],
					[26.5, -.8],
					[13, .2],
					[5, 10.8],
					[6.7, 27.9],
					[10.5, 38.1],
					[9.4, 47.4],
					[1.9, 55.5],
					[-16.2, 59.3],
					[-55, 50],
					[-84, 20],
					[-70, -25],
					[-40, -52]
				]
			},
			{
				name: "Otter Bend",
				control: [
					[0, -34],
					[42, -52],
					[80, -40],
					[88, -8],
					[72, 22],
					[50, 48],
					[27.5, 48.1],
					[6, 30],
					[-14, 32],
					[-32, 49],
					[-60, 50],
					[-82, 12],
					[-74, -18],
					[-40, -44]
				]
			}
		]
	},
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
			corners: [7, 10],
			rights: [2, 4],
			left: [60, 170],
			right: [50, 130],
			most_left: 200,
			radius: [10, 24],
			most_radius: 32,
			least_arc: 22,
			gap: [2, 10],
			most_gap: 16,
			step: 3,
			most_size: [132, 96],
			least_size: [96, 64],
			straight_radius: 50,
			most_straight: 20,
			max_attempts: 2e3
		},
		bends: {
			quiet_radius: 60,
			merge: 8,
			ignore: 10,
			least_turn: 45,
			least_length: 20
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
					[16, 26],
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
					[-46.3, -26.8],
					[-40.7, -25.4],
					[-36.2, -21.8],
					[-31.4, -16.4],
					[-26.4, -13.4],
					[-20.7, -12.3],
					[-14.9, -13.2],
					[-9.8, -16],
					[-5.7, -20.5],
					[-1.6, -24.7],
					[3.5, -26.7],
					[8.9, -26.1],
					[13.4, -23],
					[16.4, -18.5],
					[20.6, -15],
					[25.8, -13.3],
					[31.3, -13.7],
					[37, -16.2],
					[42.7, -18.7],
					[48.1, -19.4],
					[53.5, -18.2],
					[58.2, -15.4],
					[61.7, -11.2],
					[63.8, -6.2],
					[64.2, -.7],
					[63, 4.6],
					[59.9, 10.2],
					[56.4, 15.6],
					[52.3, 19.5],
					[47.3, 22.2],
					[41.7, 23.5],
					[36.1, 23.2],
					[30.7, 21.5],
					[25, 18.7],
					[19.3, 16],
					[13.8, 14.2],
					[7.9, 14],
					[2.2, 15.3],
					[-2.9, 18.1],
					[-9, 23.4],
					[-13.9, 26.7],
					[-19.3, 28.9],
					[-25, 30.2],
					[-30.9, 30.3],
					[-36.6, 29.4],
					[-42.2, 27.4],
					[-47.2, 24.5],
					[-51.7, 20.7],
					[-55.3, 16.1],
					[-58.1, 11],
					[-59.9, 5.4],
					[-60.6, -.4],
					[-60.3, -7],
					[-59.9, -14.3],
					[-58.3, -19.8],
					[-54.5, -24.2],
					[-49.2, -26.5]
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
					[30, -30],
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
					[0, 50],
					[-30, 52],
					[-56, 52],
					[-64, 40],
					[-58, 30],
					[-44, 24],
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
					[37.6, -35.7],
					[43.4, -35],
					[48.9, -32.9],
					[53.8, -29.6],
					[57.7, -25.3],
					[60.5, -20.2],
					[62.4, -13.9],
					[64.4, -6.8],
					[65.1, -1],
					[64.3, 4.8],
					[61.9, 10.2],
					[58.1, 14.7],
					[53.3, 18.1],
					[47.7, 19.9],
					[41.9, 20.3],
					[36.1, 19],
					[28.4, 16.1],
					[22.7, 15.1],
					[17.2, 16.4],
					[12.5, 19.7],
					[9.3, 24.4],
					[7.7, 31.3],
					[6.1, 38],
					[3.2, 42.5],
					[-1.2, 45.7],
					[-6.4, 47],
					[-11.8, 46.3],
					[-17.9, 44.4],
					[-23.1, 41.8],
					[-27.3, 37.8],
					[-30.2, 32.7],
					[-31.4, 27.1],
					[-31, 18.5],
					[-31.6, 13],
					[-34.2, 8.2],
					[-38.4, 4.8],
					[-43.6, 3.1],
					[-51.7, 1.9],
					[-56.9, -.6],
					[-60.9, -4.7],
					[-63.4, -10],
					[-64, -15.7],
					[-62.6, -21.3],
					[-59.4, -26.2],
					[-54.7, -30.9],
					[-49.7, -33.1],
					[-44.2, -33.1],
					[-39.2, -31],
					[-35.5, -27],
					[-32.1, -21.3],
					[-28.7, -16.1],
					[-24.6, -11.8],
					[-19.6, -8.7],
					[-14, -6.7],
					[-7.8, -5.9],
					[-1.9, -5.5],
					[3.5, -6.7],
					[8.2, -9.6],
					[11.7, -13.7],
					[14.7, -20.3],
					[17.5, -25.4],
					[21.5, -29.7],
					[26.3, -33],
					[31.8, -35]
				]
			},
			{
				name: "Gull Lane",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-18.9, -45.1],
					[-13, -44.3],
					[-7.6, -42],
					[-3, -38.3],
					[.4, -33.5],
					[4, -27.1],
					[8.2, -22.9],
					[13.4, -20.1],
					[19.1, -19],
					[25, -19.7],
					[30.4, -22],
					[35.9, -25.1],
					[41.8, -26.5],
					[47.7, -25.8],
					[53.1, -23.2],
					[57.3, -19],
					[59.9, -13.6],
					[60.6, -7.7],
					[59.4, -1.9],
					[56.2, 3.2],
					[51.6, 7],
					[43.5, 10.2],
					[38.5, 12.7],
					[34.3, 16.4],
					[31, 20.9],
					[28.8, 26.1],
					[27.1, 32.2],
					[24.8, 37.5],
					[21, 42],
					[16.2, 45.1],
					[10.6, 46.8],
					[4.8, 46.8],
					[-.7, 45.2],
					[-5.6, 42],
					[-9.4, 37.6],
					[-11.7, 32.3],
					[-13.8, 25.1],
					[-16.3, 20.2],
					[-20.6, 16.6],
					[-25.9, 15],
					[-31.5, 15.6],
					[-36.9, 18.3],
					[-42.6, 21.5],
					[-48.3, 22.7],
					[-53.7, 20.5],
					[-56.8, 15.6],
					[-56.6, 9.7],
					[-53.1, 5.1],
					[-47.1, .5],
					[-43.5, -3.7],
					[-41.2, -8.7],
					[-40.2, -14.1],
					[-40.5, -22],
					[-40.1, -27.9],
					[-38.1, -33.4],
					[-34.7, -38.2],
					[-30.1, -41.9],
					[-24.7, -44.3]
				]
			},
			{
				name: "Harbour Hook",
				width: 11,
				min_bend_radius: 8,
				control: [
					[31.5, -34.3],
					[37.1, -33.4],
					[42.4, -31.1],
					[47.1, -27.7],
					[50.8, -23.3],
					[53.9, -17.1],
					[54.7, -11.7],
					[52.9, -6.5],
					[49.1, -2.6],
					[43.9, -.9],
					[36.5, -.1],
					[31.4, 1.8],
					[27.8, 5.8],
					[26.6, 11.1],
					[28, 16.4],
					[32, 23.9],
					[32.7, 29.4],
					[31.2, 34.6],
					[27.9, 38.9],
					[22.8, 42],
					[17.5, 43.7],
					[12, 43],
					[7.3, 40.2],
					[4, 35.7],
					[.9, 28.6],
					[-2.1, 22.6],
					[-6.3, 18.9],
					[-11.6, 17.3],
					[-17.2, 18],
					[-24.1, 22],
					[-29.5, 24.3],
					[-35.5, 24.7],
					[-41.2, 23.2],
					[-46.1, 19.9],
					[-50.5, 14.6],
					[-55.2, 8.3],
					[-58.1, 3.3],
					[-59.6, -2.4],
					[-59.6, -8.2],
					[-58.1, -13.8],
					[-55.3, -18.9],
					[-51.2, -23.1],
					[-46.1, -26],
					[-40.5, -27.6],
					[-34.7, -27.7],
					[-29.1, -26.3],
					[-23.9, -23.5],
					[-19.5, -19.5],
					[-14.8, -16.3],
					[-9.2, -14.8],
					[-3.5, -15.2],
					[1.7, -17.5],
					[6.2, -21.4],
					[10.7, -25.6],
					[15.2, -29.5],
					[20.2, -32.4],
					[25.7, -34]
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
		slide_throttle: .2,
		ice: {
			lookahead_time: 1,
			lookahead_min: 10,
			lookahead_max: 30,
			aim_gain: 1,
			most_angle: 1.6,
			heading_gain: 2,
			yaw_damping: .4,
			corner_accel: 1.8,
			brake_decel: 4,
			preview: 120,
			speed_gain: .5
		}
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
function oe(e, t, n) {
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
function se(e) {
	let t = Math.max(Math.abs(e.vx), D.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - D.cgToRear * e.yawRate, t));
	return C((n - D.driftStart) / (D.driftFull - D.driftStart), 0, 1) * C((D.driftSpin - n) / (D.driftSpin - D.driftHold), 0, 1);
}
function ce(e, t) {
	return -t * Math.sin(D.tyreShape * Math.atan(D.tyreStiffness * e));
}
function O(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return C(e, -r, r);
}
function le(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), D.minSlipSpeed)), r = C(t.steer, -1, 1), i = C(Math.abs(r) / D.releaseBand, 0, 1), a = D.releaseCountersteer + (D.countersteer - D.releaseCountersteer) * i, o = C(r * D.maxSteer / (1 + (e.vx / D.steerSpeed) ** 2) + a * se(e) * n, -2 * D.maxSteer, 2 * D.maxSteer), s = D.steerRate * D.dt;
	return e.steer + C(o - e.steer, -s, s);
}
function ue(e, t, n, r) {
	let i = D.cgToFront + D.cgToRear, a = D.mass * D.gravity, o = se(e), s = 1 + D.driftGrip * o, c = C(n.throttle, -1, 1), l = Math.max(-c, 0), u = D.liftShift * (1 - Math.max(c, 0)) + D.brakeShift * l, d = (1 + u) * s * r.frontGrip * D.grip * a * D.cgToRear / i, f = (1 - u) * s * r.rearGrip * D.grip * D.rearGrip * a * D.cgToFront / i, p = (1 - u) * s * r.traction * D.grip * D.rearGrip * a * D.cgToFront / i, m = Math.max(Math.abs(e.vx), D.minSlipSpeed), h = Math.atan2(e.vy + D.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Math.atan2(e.vy - D.cgToRear * e.yawRate, m), _ = C(e.vx / D.stopSpeed, -1, 1), v = C(n.handbrake, 0, 1), y = C(e.vx / D.stopSpeed, 0, 1), b = l * D.brakeForce * y, x = l * D.reverseForce * (1 - y) * C(1 + e.vx / D.reverseSpeed, 0, 1), ee = -b * (D.cgToRear / i), te = Math.max(c, 0) * D.driveForce, ne = -b * (D.cgToFront / i) - x - v * D.handbrakeForce * _, re = C(te + ne, -p, p), S = C(D.driftCoupling + D.driftHoldGain * (D.driftAngle - Math.abs(g)), 0, 1), w = D.gripCoupling + (S - D.gripCoupling) * o, T = Math.min(w * te + Math.abs(ne), f);
	return [
		O(ce(h, d), ee, d),
		O(ce(g, f), T, f),
		re + ee * Math.cos(t)
	];
}
function de(e, t, n) {
	let r = le(e, t), [i, a, o] = ue(e, r, t, n), s = D.drag * e.vx * Math.abs(e.vx) + (D.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = C(Math.hypot(e.vx, e.vy) / D.yawTorqueSpeed, 0, 1), d = C(t.steer, -1, 1) - e.yawRate / D.yawTorqueRate, f = D.cgToFront * i * Math.cos(r) - D.cgToRear * a + n.yawTorque * d * u, p = e.vx + D.dt * (c / D.mass + e.vy * e.yawRate), m = e.vy + D.dt * (l / D.mass - e.vx * e.yawRate), h = e.yawRate + D.dt * f / D.yawInertia, g = e.heading + D.dt * h, _ = Math.cos(g), v = Math.sin(g);
	return {
		x: e.x + D.dt * (p * _ - m * v),
		y: e.y + D.dt * (p * v + m * _),
		heading: g,
		vx: p,
		vy: m,
		yawRate: h,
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
function A(e, t, n = [], r = 0, i = !1) {
	let [a, o] = _e(...he(e, k.splineSamples), k.spacing), s = a.length, c = new Float64Array(s), l = new Float64Array(s), u = new Float64Array(s), d = new Float64Array(s), f = new Float64Array(s);
	for (let e = 0; e < s; e++) {
		let t = a[S(e + 1, s)] - a[S(e - 1, s)], n = o[S(e + 1, s)] - o[S(e - 1, s)], r = T(t, n);
		c[e] = t / r, l[e] = n / r, u[e] = -l[e], d[e] = c[e], e > 0 && (f[e] = f[e - 1] + T(a[e] - a[e - 1], o[e] - o[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		apron: r,
		ice: i,
		centreX: a,
		centreY: o,
		tangentX: c,
		tangentY: l,
		normalX: u,
		normalY: d,
		distance: f,
		curvature: ve(a, o, k.bendWindow),
		length: f[s - 1] + T(a[0] - a[s - 1], o[0] - o[s - 1])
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
function be(e, t, n) {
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
var M = E.generate.levels;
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
	let n = M[t], r = new me(e);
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
		track: A(e.control, M[e.level].width, e.dirt)
	}));
}
// src/race/ice.ts
var Ee = E.ice;
function De() {
	return Ee.tracks.map((e) => ({
		name: e.name,
		track: A(e.control, Ee.width, [], 0, !0)
	}));
}
// src/race/cones.ts
var N = E.cones;
function Oe(e, t, n) {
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
function ke(e, t) {
	let [n, r] = Oe(e, 1, t), [i, a] = Oe(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Ae(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= k.carLength / 2 + N.coneRadius && Math.abs(-r * o + i * a) <= k.carWidth / 2 + N.coneRadius;
}
function je(e, t, n) {
	let r = [], i = k.carLength / 2 + k.carWidth / 2 + N.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Ae(e, a, n) && r.push(a));
	return r;
}
function Me() {
	return N.lots.map(({ name: e, width: t, minBendRadius: n, control: r }) => {
		let i = A(r, t, [], N.apron), [a, o] = ke(i, N.coneGap);
		return {
			name: e,
			track: i,
			minBendRadius: n,
			conesX: a,
			conesY: o
		};
	});
}
function Ne(e, t) {
	let n = Math.sign(t);
	return [n * (Math.sin(e + t) - Math.sin(e)), n * (Math.cos(e) - Math.cos(e + t))];
}
function Pe(e, t, n, r, i) {
	let a = n.length, o = n.map((e, t) => Math.min(Math.max(e, r[t]), i[t])), s = Array(a).fill(!0), c = () => {
		let n = 0, r = 0;
		for (let i = 0; i < a; i++) n += e[i] * o[i], r += t[i] * o[i];
		return [n, r];
	};
	for (let n = 0; n < a; n++) {
		if (s.filter(Boolean).length < 2) return;
		let n = 0, l = 0, u = 0;
		for (let r = 0; r < a; r++) s[r] && (n += e[r] * e[r], l += e[r] * t[r], u += t[r] * t[r]);
		let [d, f] = c(), p = n * u - l * l, m = (u * d - l * f) / p, h = (n * f - l * d) / p;
		for (let n = 0; n < a; n++) s[n] && (o[n] = o[n] - (e[n] * m + t[n] * h));
		let g = !1;
		for (let e = 0; e < a; e++) (o[e] < r[e] - 1e-9 || o[e] > i[e] + 1e-9) && (g = !0, s[e] = !1, o[e] = Math.min(Math.max(o[e], r[e]), i[e]));
		if (!g) break;
	}
	let [l, u] = c(), d = o.every((e, t) => e >= r[t] - 1e-9 && e <= i[t] + 1e-9);
	return Math.hypot(l, u) < 1e-6 && d ? o : void 0;
}
function Fe(e, t) {
	let n = t.corners[0] + e.below(t.corners[1] - t.corners[0] + 1), r = t.rights[0] + e.below(t.rights[1] - t.rights[0] + 1), i = [];
	for (let a = 0; a < n; a++) i.push(a < r ? -e.between(t.right[0], t.right[1]) : e.between(t.left[0], t.left[1]));
	for (let t = n - 1; t > 0; t--) {
		let n = e.below(t + 1);
		[i[t], i[n]] = [i[n], i[t]];
	}
	let a = 360, o = 0;
	for (let e of i) e < 0 ? a += -e : o += e;
	let s = i.map((e) => (e > 0 ? e * a / o : e) * (Math.PI / 180)), c = i.map(() => e.between(t.radius[0], t.radius[1])), l = i.map(() => e.between(t.gap[0], t.gap[1]));
	if (Math.max(...s) * 180 / Math.PI > t.mostLeft) return;
	let u = [], d = 0;
	for (let e of s) u.push(d), d += e;
	let f = [], p = [];
	s.forEach((e, t) => {
		let [n, r] = Ne(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(Math.cos(u[t] + e)), p.push(Math.sin(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = Pe(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Ne(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Ne(i, e);
		_ += a * c, v += a * l;
		let d = Math.cos(i + e), f = Math.sin(i + e);
		s = Math.floor(o / t.step);
		for (let e = 0; e < s; e++) g.push([_ + d * o * e / s, v + f * o * e / s]);
		_ += d * o, v += f * o;
	});
	let y = 0, b = 0;
	for (let [e, t] of g) y += e, b += t;
	y /= g.length, b /= g.length;
	let x = 0, ee = 0, te = 0;
	for (let [e, t] of g) {
		let n = e - y, r = t - b;
		x += n * r, ee += n * n, te += r * r;
	}
	let ne = g.length, re = .5 * Math.atan2(2 * x / ne, ee / ne - te / ne), S = Math.cos(re), C = Math.sin(re), w = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [S * n + C * r, S * r - C * n];
	}), T = 0;
	return w.forEach(([, e], t) => {
		e < w[T][1] && (T = t);
	}), [...w.slice(T), ...w.slice(0, T)];
}
function Ie(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function Le(e, t, n, r) {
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
function Re(e, t = N.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, Le(n, r, s, c));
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
function ze(e, t = N.bends) {
	let n = e.curvature, r = n.length, i = e.distance[1], a = 1 / t.quietRadius, o = (e) => {
		let t = n[e % r];
		return t > a ? 1 : t < -a ? -1 : 0;
	}, s = 0;
	for (; s < r && o(s) !== 0;) s++;
	s === r && (s = 0);
	let c = [];
	for (let e = 0; e < r; e++) {
		let n = o(s + e);
		if (n === 0) continue;
		let r = c[c.length - 1];
		r !== void 0 && r[0] === n && (e - r[2] - 1) * i < t.merge ? r[2] = e : c.push([
			n,
			e,
			e
		]);
	}
	if (c.length > 1) {
		let e = c[0], n = c[c.length - 1];
		e[0] === n[0] && (r - n[2] - 1 + e[1]) * i < t.merge && (c.pop(), c[0] = [
			n[0],
			n[1],
			e[2] + r
		]);
	}
	let l = [];
	for (let [, e, a] of c) {
		let o = 0;
		for (let t = e; t <= a; t++) o += n[(s + t) % r];
		let c = Math.abs(o * i) * 180 / Math.PI, u = (a - e + 1) * i;
		c > t.ignore && (c < t.leastTurn || u < t.leastLength) && l.push([c, u]);
	}
	return l;
}
function Be(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || Ie(e, t.straightRadius) > t.mostStraight || ze(e).length > 0 || ye(e, t.minBendRadius).length > 0 ? !1 : Re(e) >= N.symmetry.leastGap;
}
function P(e) {
	let t = N.random, n = new me(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = Fe(n, t);
		if (i === void 0) continue;
		let a = A(i, r, [], N.apron);
		if (Be(a, t)) {
			let [n, r] = ke(a, N.coneGap);
			return {
				name: `Random lot ${e}`,
				track: a,
				minBendRadius: t.minBendRadius,
				conesX: n,
				conesY: r
			};
		}
	}
	throw Error(`No random lot from seed ${e} in ${t.maxAttempts} attempts`);
}
// src/race/driftScore.ts
var F = E.driftScore;
function Ve() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function He(e) {
	return se(e) > F.driftingShare && Math.abs(e.vx) > F.minSpeed;
}
function Ue(e) {
	return Math.min(1 + Math.floor(e * D.dt / F.stepSeconds), F.most);
}
function We(e, t) {
	return !t && e.run > 0 && e.lapse < F.switchSeconds / D.dt;
}
function Ge(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + F.rate * D.dt * Ue(t)
		};
	}
	return We(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function Ke(e, t) {
	return e - t;
}
// src/race/surface.ts
var I = E.surface, qe = [
	I.asphalt,
	I.dirt,
	I.grass,
	I.ice,
	I.snow
];
function Je(e, t) {
	let n = S(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function Ye(e, t) {
	return e.ice ? I.ice.grip : Je(e, t) ? I.dirt.grip : I.asphalt.grip;
}
function Xe(e, t) {
	let n = Math.abs(t.offset) > e.width / 2;
	return e.ice ? n ? 4 : 3 : e.apron > 0 ? 0 : n ? 2 : +!!Je(e, t.along);
}
function Ze(e, t, n, r) {
	let [i, a, o, s] = fe(t), c = qe[Xe(e, j(e, i, a, n))], l = qe[Xe(e, j(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2,
		traction: (l.traction ?? l.grip) * r,
		yawTorque: l.yawTorque
	};
}
// src/race/observe.ts
var L = E.observe, Qe = 7 + L.rayAngles.length + L.bendsAhead.length + 3;
function $e(e, t, n) {
	return S(t + w(n / e.distance[1]), e.centreX.length);
}
function et(e, t, n, r) {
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
function tt(e, t, n) {
	let { car: r } = t, i = j(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = S(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / L.speedScale,
		r.vy / L.sideSpeedScale,
		r.yawRate / L.yawRateScale,
		pe(r),
		r.steer / D.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = et(e, t, L.rayAngles, L.rayLength).map((e) => e / L.rayLength), l = L.bendsAhead.map((n) => e.curvature[$e(e, t.sample, n)] * L.bendScale), u = Ze(e, r, t.sample, n), d = Ye(e, e.distance[$e(e, t.sample, L.gripAhead)]);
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
var nt = 3;
function rt(e, t) {
	let n = [
		Qe,
		...t,
		nt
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
function it(e, t) {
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
function at(e) {
	return {
		steer: C(e[0], -1, 1),
		throttle: C(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function ot(e, t, n, r) {
	return at(it(e, tt(t, n, r)));
}
function st(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = ot(e, r, i, a)), n);
}
// src/shell/trophies.ts
var ct = 200;
function lt(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, ct)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function ut(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var dt = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = lt(n);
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
}, ft = "http://www.w3.org/2000/svg", pt = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function mt(e) {
	let t = e.createElementNS(ft, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(ft, "path");
	return n.setAttribute("d", pt), t.append(n), t;
}
// src/race/control.ts
var R = E.control, z = R.ice;
function ht(e) {
	return S(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function gt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(R.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = S(t + s, r), c = Ye(e, e.distance[a]) * n * D.grip * D.gravity * R.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * R.brakeDecel * (s * i)));
	}
	return o;
}
function _t(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(z.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = S(t + o, n), s = Math.sqrt(z.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * z.brakeDecel * (o * r)));
	}
	return a;
}
function vt(e, t) {
	let n = t.car, r = e.centreX.length, i = Math.hypot(n.vx, n.vy), a = C(z.lookaheadTime * i, z.lookaheadMin, z.lookaheadMax), o = S(t.sample + w(a / e.distance[1]), r), s = n.heading + Math.atan2(n.vy, n.vx), c = ht(Math.atan2(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = s + C(z.aimGain * c, -z.mostAngle, z.mostAngle);
	return {
		steer: C(z.headingGain * ht(l - n.heading) - z.yawDamping * n.yawRate, -1, 1),
		throttle: C(z.speedGain * (_t(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function yt(e, t, n) {
	if (e.ice) return vt(e, t);
	let r = t.car, i = e.centreX.length, a = C(R.lookaheadTime * Math.abs(r.vx), R.lookaheadMin, R.lookaheadMax), o = S(t.sample + w(a / e.distance[1]), i), s = r.heading + pe(r), c = ht(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = D.cgToFront + D.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = j(e, r.x, r.y, t.sample).offset, f = C(u / (D.maxSteer / (1 + (r.vx / D.steerSpeed) ** 2)) - R.offsetGain * d, -1, 1), p = C(R.speedGain * (gt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(pe(r)) > R.slideSlip && (p = Math.min(p, R.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function bt(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: oe(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function xt(e) {
	return e.lapSteps >= 0;
}
function St(e) {
	return !xt(e) && !e.disqualified;
}
function Ct(e, t, n) {
	return S(n - t + e.length / 2, e.length) - e.length / 2;
}
function wt(e, t, n, r, i = 1) {
	let a = de(t.car, n, Ze(e, t.car, t.sample, r)), o = j(e, a.x, a.y, t.sample), s = St(t), c = s ? t.progress + Ct(e, t.along, o.along) : t.progress, l = t.disqualified || s && be(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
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
var Tt = [
	1,
	2,
	3,
	5
], Et = .7, Dt = 1200, Ot = (() => {
	let e = k.carLength * .3, t = k.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), kt = Math.tan(Math.PI / (2 * D.tyreShape)) / D.tyreStiffness;
function At(e, t, n = yt, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: bt(e),
		ghost: bt(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: Ot.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: Ve(),
		ghostDrift: Ve()
	};
}
function B(e, t = 1) {
	return xt(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * D.dt >= 180 * t ? "out of time" : "racing";
}
function jt(e) {
	return B(e.you, e.laps) !== "racing" && B(e.ghost, e.laps) !== "racing";
}
function Mt(e) {
	return He(e.car) && St(e);
}
function Nt(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > F.minSpeed, i = Mt(e.you), a = i || We(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), D.minSlipSpeed), s = Math.atan2(n.vy + D.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > kt;
	return [
		c,
		c,
		a,
		a
	];
}
function Pt(e, t) {
	let n = B(e.you, e.laps) === "racing" ? Nt(e, t) : Ot.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = Ot[t];
			e.push({
				x: r.x + n * i - o * a,
				y: r.y + n * a + o * i,
				gap: !1
			}), e.length > Dt && e.splice(0, e.length - Dt);
			return;
		}
		let o = e[e.length - 1];
		o !== void 0 && !o.gap && e.push({
			x: o.x,
			y: o.y,
			gap: !0
		});
	});
}
function Ft(e, t) {
	Pt(e, t);
	let n = Mt(e.you) && B(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = Ge(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = Ge(e.ghostDrift, Mt(e.ghost) && B(e.ghost, e.laps) === "racing");
}
function It(e) {
	return e.reduce((e, t) => e + t, 0);
}
function Lt(e, t, n) {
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
function Rt(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - N.knock.friction * D.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * D.dt, t.y += t.vy * D.dt, t.angle += t.launch > 0 ? t.spin * n * D.dt / t.launch : 0;
	}
}
function zt(e) {
	let t = e.lot;
	if (t !== void 0) {
		Rt(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (B(n, e.laps) === "racing") for (let a of je(t, r, n.car)) r[a] = 1, i && e.flights.set(a, Lt(n, t.conesX[a], t.conesY[a]));
	}
}
function Bt(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = B(e.you, i) === "out of time" || xt(e.you) ? a : t;
	e.you = wt(n, e.you, o, r, i);
	let s = St(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = wt(n, e.ghost, s, r, i), e.steps += 1, Ft(e, o), zt(e);
}
function Vt(e) {
	return e.steps * D.dt;
}
function Ht(e) {
	return xt(e) ? e.lapSteps * D.dt : void 0;
}
function Ut(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function Wt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function Gt(e, t, n, r = 0) {
	let i = Ht(e);
	if (i !== void 0) return (n ? Ke(i, t.bonus) : i) + r * N.penalty;
}
function Kt(e, t) {
	return Gt(e.you, e.yourDrift, t, It(e.yourCones));
}
function qt(e, t) {
	return Gt(e.ghost, e.ghostDrift, t, It(e.ghostCones));
}
function Jt(e, t) {
	let n = Kt(e, t);
	if (n === void 0) return !1;
	if (B(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * D.dt + It(e.ghostCones) * N.penalty;
		return !t && n < r;
	}
	let r = qt(e, t);
	return r === void 0 || n < r;
}
function Yt(e, t, n = !1, r = yt, i = 1, a = void 0) {
	let o = At(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; B(o.ghost, i) === "racing";) Bt(o, s);
	return qt(o, n);
}
function Xt(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + S(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Zt() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Qt(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function $t(e) {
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
function V(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var en = [
	"ppo",
	"imitation",
	"rule"
], tn = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function nn(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo", "ppo-all"] : [e];
}
function rn(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of en.slice(en.indexOf(r))) {
		let r = nn(c, n), l = r.length === 0 ? [yt] : r.map((e) => i[e]), u = !1;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Yt(e, t, n, r, a, o);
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
var an = [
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
function on(e, t) {
	return an.find((n) => n.wet === e && n.drift === t);
}
function sn(e, t) {
	return t ? void 0 : e;
}
function cn(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function ln(e, t) {
	return `${e}|${t.id}|all`;
}
function un(e) {
	return `${e}|gold`;
}
function dn(e, t, n) {
	return e ? [t, ...n] : [];
}
function fn(e, t, n, r) {
	return {
		ghosts: r.filter((r) => e.award(cn(t, n, r))),
		silver: en.every((r) => e.has(cn(t, n, r))) && e.award(ln(t, n)),
		gold: an.every((n) => e.has(ln(t, n))) && e.award(un(t))
	};
}
// src/drift/impact.ts
var pn = {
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
function mn(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function hn(e, t) {
	let n = (e - 1) / (F.most - 1);
	return {
		hold: 0,
		flash: .15 + .2 * n,
		colour: t,
		shake: 1.5 + 2.5 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var H = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (F.most - 1) * F.stepSeconds,
	leastBanked: 1,
	chargeRadius: [34, 20],
	chargePulse: [2, 9],
	chargeSparks: 8,
	fizzle: .25,
	windup: 1.6,
	pullOut: .7,
	punch: .18,
	punchIn: .07,
	punchWobble: 1.3,
	punchSettle: 4.5,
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
function gn(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-H.settle * e) * Math.cos(2 * Math.PI * H.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var _n = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: H.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		if (this.hold = Math.max(0, this.hold - e), this.calm = n.calm, this.winAge !== void 0) {
			let t = this.winding();
			this.winAge = Math.min(this.winAge + e, H.windup + 10), t && !this.winding() ? this.hit(pn.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, H.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > H.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < H.ringLife), this.shakeLeft *= Math.exp(-H.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * D.dt,
			level: n.driftMode && i.run > 0 ? Ue(i.run) : 1,
			cones: It(r.yourCones),
			state: B(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = H.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= H.leastBanked ? this.hit(mn(this.charge.level, this.charge.colour), n) : this.charge.fading = H.fizzle), t.level > e.level && this.hit(hn(t.level, H.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= H.coneGap && (this.lastCone = 0, this.hit(pn.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(pn.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(pn.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(pn.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / H.fullCharge, 1), this.charge.colour = H.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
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
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / H.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < H.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	zoom() {
		if (this.calm || this.winAge === void 0) return 1;
		if (this.winding()) {
			let e = this.windup(), t = e * e * (3 - 2 * e);
			return 1 - (1 - H.pullOut) * t;
		}
		let e = this.winAge - H.windup;
		if (e < H.punchIn) {
			let t = 1 - (1 - e / H.punchIn) ** 3;
			return H.pullOut + (1 + H.punch - H.pullOut) * t;
		}
		let t = e - H.punchIn;
		return 1 + H.punch * Math.exp(-H.punchSettle * t) * Math.cos(2 * Math.PI * H.punchWobble * t);
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - H.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return gn(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / H.fizzle : 1, [c, l] = H.chargeRadius, [u, d] = H.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(H.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + H.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = pn.win.colour, e.fillStyle = pn.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
				let r = n.age / H.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = H.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / H.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: H.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function vn(e, t) {
	let n = B(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (Jt(e, t)) return "win";
	if (jt(e)) return Kt(e, t) === qt(e, t) ? "tie" : "lose";
}
var yn = {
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
}, bn = .35;
function xn(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function Sn(e, t, n, r, i = !1) {
	let { text: a, colour: o } = yn[t], s = 1 - (1 - Math.min(n / bn, 1)) ** 3, { y: c, fontSize: l } = xn(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : gn(n, .3);
	e.scale(d, f), e.lineJoin = "round", e.lineWidth = Math.max(4, u / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/medals.ts
var U = {
	delay: .45,
	swap: 1.1,
	flip: .12,
	drop: .22,
	glint: .5,
	sparkle: .6,
	radius: 22,
	goldRadius: 28,
	spacing: 124,
	fall: 70,
	gap: 22,
	spin: .15,
	looks: {
		bronze: {
			base: "#c07a43",
			light: "#f0b986",
			dark: "#7a4a24"
		},
		silver: {
			base: "#c9d3de",
			light: "#ffffff",
			dark: "#7d8794"
		},
		gold: {
			base: "#f5c842",
			light: "#fff1b0",
			dark: "#b8861b"
		}
	},
	ribbon: ["#3b6fd8", "#e4ebf3"]
};
function Cn(e) {
	let { y: t, fontSize: n } = xn(e);
	return t + n / 2 + U.gap;
}
function wn(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function Tn(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function En(e, t, n, r, i, a, o = 1) {
	let s = U.looks[t.kind], c = t.kind === "gold" ? U.goldRadius : U.radius, l = a ? n - U.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / U.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / U.drop, 1) : a ? Math.min(n / (U.drop / 2), 1) : 1, e.translate(0, -U.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * U.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : gn(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = U.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, wn(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < U.glint) {
		e.save(), e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.clip();
		let t = -c * 1.6 + c * 3.2 * l / U.glint;
		e.globalAlpha *= .7, e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(t - c * .25, -c), e.lineTo(t + c * .05, -c), e.lineTo(t - c * .35, c), e.lineTo(t - c * .65, c), e.closePath(), e.fill(), e.restore();
	}
	if (e.restore(), !i && !a && l < U.sparkle) {
		let t = l / U.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.strokeStyle = s.light, e.lineWidth = 4 * (1 - t) + 1, e.beginPath(), e.arc(0, 0, c * (1 + 1.6 * t), 0, 2 * Math.PI), e.stroke(), e.restore();
	}
	if (!i && l > 0 && l < U.sparkle) {
		let t = l / U.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.fillStyle = s.light;
		for (let n = 0; n < 8; n++) {
			let r = n * Math.PI / 4 + .3, i = c * (1.1 + .9 * t);
			Tn(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, U.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, U.goldRadius + 8), e.restore();
}
var Dn = class {
	constructor() {
		_(this, "medals", []), _(this, "age", void 0), _(this, "time", 0), _(this, "calm", !1);
	}
	show(e) {
		this.medals = [...e];
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e, this.age = n.shown ? (this.age ?? 0) + e : void 0;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.medals.length === 0) return;
		let n = this.age - U.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / U.swap), this.medals.length - 1), i = n - r * U.swap;
		if (e.save(), e.translate(t[0] / 2, Cn(t) + 2 * U.goldRadius), r === 0) En(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) En(e, this.medals[r], i, this.time, !0, !1);
		else if (i < U.flip) {
			let t = Math.cos(i / U.flip * (Math.PI / 2));
			En(e, this.medals[r - 1], U.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - U.flip) / U.flip, 1);
			En(e, this.medals[r], i - U.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
};
// src/drift/trophyBoard.ts
function On(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, mt(e), y("span", { class: "ag-sr-only" }, i));
}
function kn(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps. When a ghost cannot finish a track and an easier one races in its place, beating that one wins both cups. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Only the hand-made tracks and cone lots have trophies, since a track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = t.has(un(a));
			n.replaceChildren(On(e, s, "gold", "Gold trophy for this track"), s ? "You hold the gold trophy for this track." : "Win all four silvers on this track for its gold trophy.");
			let c = y("tr", {}, y("th", {}, ""), ...en.map((e) => y("th", {}, tn[e])), y("th", {}, "Silver")), l = an.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...en.map((r) => y("td", {}, On(e, t.has(cn(a, n, r)), "ghost", `${tn[r]}, ${n.label.toLowerCase()}`))), y("td", {}, On(e, t.has(ln(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, c), y("tbody", {}, ...l));
			let u = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = u === 0 ? "" : `You hold gold trophies on ${u} ${u === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/draw.ts
var W = {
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
	coneEdge: "#3a1a06",
	snow: "#dde6ec",
	ice: "#9fcbe3",
	iceEdge: "#6f9ab4"
}, G = {
	margin: 10,
	bayWidth: 3.6,
	bayDepth: 7,
	rowSpacing: 30,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, An = 110, jn = 5, Mn = .5, Nn = 20, Pn = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Fn = 8;
function In(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function Ln(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return r.closePath(), r;
}
function Rn(e, t, n) {
	return Math.abs(j(e, t, n).offset) > e.width / 2 + e.apron + G.clear;
}
function zn(e, t, n, r, i, a) {
	for (let o = n + G.bayWidth; o + G.bayWidth <= r - G.bayWidth; o += G.bayWidth) {
		let n = i + a * G.bayDepth;
		[
			[o, i],
			[o, n],
			[o + G.bayWidth, i],
			[o + G.bayWidth, n]
		].every(([t, n]) => Rn(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + G.bayWidth, i), t.lineTo(o + G.bayWidth, n));
	}
}
function Bn(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = Ln(e, e.width / 2 + e.apron);
	r.addPath(Ln(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	zn(e, i, t.minX, t.maxX, t.maxY, -1), zn(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + G.rowSpacing; n + G.bayDepth < t.maxY - G.bayDepth; n += G.rowSpacing) zn(e, i, t.minX, t.maxX, n, 1), zn(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function Vn(e, t = void 0) {
	let n = e.centreX.length, r = In(e, 0, n - 1);
	r.closePath();
	let i = e.distance[1], a = e.dirt.map(([t, r]) => {
		let a = Math.floor(t * e.length / i), o = Math.ceil(r * e.length / i);
		return o < a && (o += n), In(e, a, o);
	}), o = new Path2D(), s = !1;
	for (let t = 0; !e.ice && t <= n; t++) {
		let r = e.distance[t % n], i = ![
			-Pn.clear,
			0,
			Pn.clear
		].some((t) => Je(e, (r + t + e.length) % e.length));
		i && s ? o.lineTo(e.centreX[t % n], e.centreY[t % n]) : i && o.moveTo(e.centreX[t % n], e.centreY[t % n]), s = i;
	}
	let c = e.width / 2, l = [
		e.centreX[0] + c * e.normalX[0],
		e.centreY[0] + c * e.normalY[0],
		e.centreX[0] - c * e.normalX[0],
		e.centreY[0] - c * e.normalY[0]
	], u = 1e400, d = -1e400, f = 1e400, p = -1e400;
	for (let t = 0; t < n; t++) u = Math.min(u, e.centreX[t]), d = Math.max(d, e.centreX[t]), f = Math.min(f, e.centreY[t]), p = Math.max(p, e.centreY[t]);
	let m = t === void 0 ? e.width : e.width / 2 + e.apron + G.margin, h = {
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
		lot: Bn(e, h),
		dirt: a,
		line: new Path2D(),
		start: l,
		bounds: h
	};
}
function Hn(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Nn, e));
	return {
		x: n.x + a(Mn * (n.vx * r - n.vy * i)),
		y: n.y + a(Mn * (n.vx * i + n.vy * r)),
		scale: Math.max(t / An, jn)
	};
}
function Un(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Wn(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Gn(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = W.lot, e.fill(i.slab), e.strokeStyle = W.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = W.bay, e.lineWidth = Math.max(G.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = W.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = W.apron, e.lineWidth = Math.max(G.paint, r), e.setLineDash([G.dash, G.dash]), e.stroke(i.apron), e.setLineDash([]), Yn(e, n.start);
}
function Kn(e, t, n, r) {
	let i = Math.max(G.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = W.cone, e.fill(a), e.strokeStyle = W.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = W.coneBand, e.fill(o);
}
function qn(e, t, n) {
	let r = Math.max(1, 2.4 * n / G.cone), [i, a] = G.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = W.cone, e.fill(), e.strokeStyle = W.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = W.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Jn(e, t, n, r) {
	if (n.lot !== void 0) Gn(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = t.ice ? W.iceEdge : W.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = t.ice ? W.ice : W.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = W.dirt;
		for (let t of n.dirt) e.stroke(t);
		e.strokeStyle = W.line, e.lineWidth = Math.max(Pn.width, r), e.setLineDash([Pn.dash, Pn.gap]), e.stroke(n.line), e.setLineDash([]), Yn(e, n.start);
	}
}
function Yn(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / Fn;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < Fn; n++) e.fillStyle = (t + n) % 2 == 0 ? W.start : W.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Xn(e, t) {
	e.strokeStyle = W.marks, e.lineWidth = Zn.wheel[1] * 1.2, e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.stroke();
}
var Zn = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .18,
	tyre: "#111418",
	shade: "rgba(0, 0, 0, 0.28)"
};
function Qn(e, t, n, r, i, a = [1, 1]) {
	let o = t.car, s = k.carLength, c = k.carWidth;
	e.save(), e.globalAlpha = r, e.translate(o.x, o.y), e.rotate(o.heading), e.scale(a[0], a[1]), e.fillStyle = Zn.shade, e.fillRect(-s / 2 + Zn.shadow, -c / 2 - Zn.shadow, s, c);
	let [l, u] = Zn.wheel;
	e.fillStyle = Zn.tyre;
	for (let [t, n] of Ot) e.save(), e.translate(t, n), t > 0 && e.rotate(o.steer), e.fillRect(-l / 2, -u / 2, l, u), e.restore();
	let d = Math.max(-Zn.mostRoll, Math.min(Zn.mostRoll, -Zn.roll * o.vx * o.yawRate));
	e.translate(0, d);
	let f = c * .86;
	e.fillStyle = t.disqualified ? W.out : n, e.fillRect(-s / 2, -f / 2, s, f), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-s / 2, -f / 2, s, f), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(s * .08, -f * .38, s * .2, f * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-s * .22, -f * .36, s * .3, f * .72), e.restore();
}
function $n(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = W.shade, e.fillRect(a[0], a[1], i, i);
	let o = Un(t.paths, i - 8, i - 8);
	Wn(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = W.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, W.ghost], [t.you, W.you]]) e.fillStyle = n.disqualified ? W.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function er(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = t.track.ice ? W.snow : W.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Un(t.paths, n[0], n[1]) : Hn(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	Wn(e, a, r, t.shake, n), Jn(e, t.track, t.paths, 1 / a.scale), Xn(e, t.marks), t.lot !== void 0 && (qn(e, t.flights, 1 / a.scale), Kn(e, t.lot, t.knocked, 1 / a.scale));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	Qn(e, t.ghost, W.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-k.carLength / 2, -k.carWidth / 2, k.carLength, k.carWidth), e.restore()), Qn(e, t.you, W.you, 1, 1 / a.scale, t.carScale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = W.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = W.label, e.fillText(t, 14, r + 2);
	}), t.whole || $n(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = W.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = W.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), Sn(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/effects.ts
var K = {
	rate: 10,
	most: 80,
	narrow: .3,
	broad: .8,
	wide: {
		rate: 1.6,
		alpha: 1.6,
		size: 1.35
	},
	from: .35,
	carry: .15,
	drag: 1.8,
	alpha: .18,
	ghostAlpha: .1
}, tr = {
	smoke: {
		colour: "#dfe3e8",
		life: .5,
		to: 1.4,
		alpha: 1
	},
	dust: {
		colour: "#e8d8b8",
		life: .9,
		to: 2.4,
		alpha: 1.9
	},
	grass: {
		colour: "#9aa36c",
		life: .5,
		to: 1.3,
		alpha: 1.1
	},
	spray: {
		colour: "#cfe2f2",
		life: .3,
		to: 1.1,
		alpha: 1.3
	},
	mud: {
		colour: "#b89f7e",
		life: .45,
		to: 1.4,
		alpha: 1.7
	},
	frost: {
		colour: "#f4f9fc",
		life: .4,
		to: 1.2,
		alpha: 1.4
	},
	snow: {
		colour: "#ffffff",
		life: .6,
		to: 1.8,
		alpha: 1.8
	}
};
function nr(e, t) {
	return e === 1 ? t ? tr.mud : tr.dust : e === 2 ? tr.grass : e === 3 ? tr.frost : e === 4 ? tr.snow : t ? tr.spray : tr.smoke;
}
var rr = class {
	constructor() {
		_(this, "puffs", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-K.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life), [[r.you, K.alpha], [r.ghost, K.ghostAlpha]].forEach(([e, i], a) => {
			if (!Mt(e) || B(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = _r((gr(o) - K.narrow) / (K.broad - K.narrow)), c = o.x - D.cgToRear * Math.cos(o.heading), l = o.y - D.cgToRear * Math.sin(o.heading), u = nr(Xe(r.track, j(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (K.wide[e] - 1) * s;
			for (this.owed[a] += K.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > K.most && this.puffs.splice(0, this.puffs.length - K.most);
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - D.cgToRear * a - e * (k.carWidth / 2) * o + l(),
				y: i.y - D.cgToRear * o + e * (k.carWidth / 2) * a + l(),
				vx: K.carry * s + l(),
				vy: K.carry * c + l(),
				age: Math.random() * .1,
				alpha: t,
				size: n,
				kick: r
			});
		}
	}
	drawWorld(e) {
		if (this.puffs.length !== 0) {
			e.save();
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (K.from + (t.kick.to - K.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.owed = [0, 0];
	}
}, q = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, ir = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * q.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * q.slant) - i * q.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * q.slant) - t * q.slant,
			y: Math.random() * t,
			speed: vr(q.speed),
			length: vr(q.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = q.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / q.area), q.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * q.slant, t.y - t.length);
			e.strokeStyle = q.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, J = {
	life: 3,
	width: .55,
	quiet: .12,
	bright: .7,
	x1: "#ffffff",
	sparkRate: 14,
	sparkLife: .35,
	sparkSpeed: [4, 10],
	mostSparks: 140,
	mostPoints: 600
}, ar = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < J.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < J.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && B(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = Ue(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - D.cgToRear * c, d = s.y - D.cgToRear * l, f = o < 2 ? J.x1 : sr(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? J.quiet : J.bright,
			start: !this.was
		}), this.was = !0, this.points.length > J.mostPoints && this.points.splice(0, this.points.length - J.mostPoints), !(o < 2)) {
			for (this.owed += J.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = vr(J.sparkSpeed);
				this.sparks.push({
					x: u - e * (k.carWidth / 2) * l,
					y: d + e * (k.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > J.mostSparks && this.sparks.splice(0, this.sparks.length - J.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(J.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / J.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / J.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, Y = {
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
}, or = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Y.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? Ue(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: sr(a),
			size: Y.font + Y.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Y.leastEarned && this.pops.push({
				text: `-${V(e)}`,
				colour: Y.earned,
				size: Y.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		lr(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (F.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Y.pulse * this.time);
		cr(e, t, sr(this.level), Y.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function sr(e) {
	return Y.colours[Math.min(e - 2, Y.colours.length - 1)];
}
function cr(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - Y.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function lr(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / Y.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : gn(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : Y.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var ur = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, dr = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Y.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!Mt(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - D.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= ur.gap && (this.pops.push({
			text: "Switch!",
			colour: ur.colour,
			size: Y.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		lr(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= ur.pulse || cr(e, t, ur.colour, ur.glow * (1 - this.since / ur.pulse));
	}
	clear() {
		this.side = 0, this.since = 1e400, this.pops = [];
	}
}, X = {
	radius: 30,
	width: 5,
	from: 160,
	to: 20,
	most: 1.2,
	shows: .15,
	fade: .25,
	colours: {
		grip: "#7d8794",
		building: "#f5c842",
		sweet: "#4fd1a5",
		spinning: "#f06b7a"
	}
}, fr = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = B(r.you, r.laps) === "racing" && r.started;
		this.slip = gr(i);
		let o = n.driftMode && a && this.slip > X.shows ? 1 : 0, s = e / X.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				D.driftStart,
				X.colours.grip
			],
			[
				D.driftStart,
				D.driftFull,
				X.colours.building
			],
			[
				D.driftFull,
				D.driftHold,
				X.colours.sweet
			],
			[
				D.driftHold,
				D.driftSpin,
				X.colours.building
			],
			[
				D.driftSpin,
				X.most,
				X.colours.spinning
			]
		], r = (e) => (X.from - (X.from - X.to) * Math.min(e / X.most, 1)) * Math.PI / 180, i = Math.min(this.slip, X.most), [, , a] = n.find(([e, t]) => i >= e && i < t) ?? n[n.length - 1];
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt", e.globalAlpha = this.alpha, e.lineWidth = X.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, X.radius, r(0), r(X.most), !0), e.stroke(), e.lineWidth = X.width;
		for (let [t, i, a] of n) e.globalAlpha = this.alpha * .35, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, X.radius, r(t), r(i), !0), e.stroke();
		e.globalAlpha = this.alpha, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, X.radius, r(0), r(i), !0), e.stroke(), e.fillStyle = "#ffffff", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2, e.beginPath(), e.arc(X.radius * Math.cos(r(i)), X.radius * Math.sin(r(i)), 4, 0, 2 * Math.PI), e.fill(), e.stroke(), e.restore();
	}
	clear() {
		this.alpha = 0, this.slip = 0;
	}
}, pr = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, mr = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && B(r.you, r.laps) === "racing", o = e / X.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = Ue(i.run), this.share = i.run * D.dt % F.stepSeconds / F.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = F.most - 1, r = pr.from * Math.PI / 180, i = (pr.to - pr.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + pr.gap / 2, o = r + i * (t + 1) / n - pr.gap / 2, s = sr(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = X.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, X.radius, a, o), e.stroke(), e.lineWidth = X.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : pr.dim), e.beginPath(), e.arc(0, 0, X.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = pr.glow, e.beginPath(), e.arc(0, 0, X.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, Z = {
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
}, hr = class {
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
				for (let e = 0; e < Z.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < Z.last && this.untilLaunch <= 0 && (this.untilLaunch = vr(Z.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += Z.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > Z.most && this.pieces.splice(0, this.pieces.length - Z.most);
		}
	}
	colour() {
		return Z.colours[Math.floor(Math.random() * Z.colours.length)];
	}
	confetto(e, t) {
		let n = vr(Z.fall);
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
		for (let r = 0; r < Z.sparks; r++) {
			let i = 2 * Math.PI * r / Z.sparks + Math.random() * .2, a = vr(Z.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: Z.sparkLife * (.7 + .3 * Math.random()),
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
function gr(e) {
	return Math.abs(Math.atan2(e.vy - D.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), D.minSlipSpeed)));
}
function _r(e) {
	return Math.min(Math.max(e, 0), 1);
}
function vr([e, t]) {
	return e + Math.random() * (t - e);
}
var yr = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, br = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < yr.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || B(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > yr.look || Math.abs(r) > yr.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - k.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - k.carWidth / 2, 0), u = Math.hypot(c, l);
			u < yr.near ? this.close.add(e) : u > yr.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < yr.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: yr.colour,
			size: 18,
			age: 0,
			x: n.lot.conesX[e],
			y: n.lot.conesY[e]
		}));
	}
	drawWorld(e, t) {
		if (this.pops.length !== 0) {
			e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
			for (let n of this.pops) {
				let r = n.age / yr.life, [i, a] = this.calm ? [1, 1] : gn(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, xr = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, Sr = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${V(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? xr.ahead : xr.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= xr.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / xr.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : gn(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${xr.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, Q = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, Cr = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - Q.from) / (Q.full - Q.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / Q.ease, 1);
		for (let t of this.streaks) t.along -= Q.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - Q.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - Q.linesFrom) / (1 - Q.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: Q.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = Q.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: vr(Q.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
};
function wr() {
	return [
		new ar(),
		new rr(),
		new ir(),
		new br(),
		new fr(),
		new mr(),
		new or(),
		new dr(),
		new hr()
	];
}
// src/drift/countdown.ts
var $ = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, Tr = $.light * $.lights, Er = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? Tr + $.after : 0 : Math.min(this.age + e, Tr + $.after) : void 0;
	}
	holding() {
		return this.age === void 0 || this.age < Tr;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= Tr + $.after) return;
		let n = this.age, r = n >= Tr, i = r ? 1 - (n - Tr) / $.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = $.lights * 2 * 11 + ($.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = $.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < $.lights; t++) {
			let i = r || n >= t * $.light;
			e.fillStyle = r ? $.green : i ? $.red : $.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - Tr : n % $.light, u = r ? "GO!" : String($.lights - Math.floor(n / $.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : gn(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? $.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
}, Dr = "drift-racers", Or = [
	.25,
	.5,
	1,
	2,
	4
], kr = 40, Ar = 560, jr = 3, Mr = 4, Nr = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Pr = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer to swing the nose round until it points across the bend, keep the gas held so it pushes the car the new way, and steer the other way to stop the swing before the car spins. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry.", Fr = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${N.penalty} s to your result and going more than ${N.apron} m past them puts you out.`, Ir = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function Lr(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function Rr(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function zr() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(M).map((t) => ({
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
		}, ...Me().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))],
		ice: De().map(({ name: e, track: t }) => ({
			id: `ice:${e}`,
			label: e,
			track: t,
			ice: !0
		}))
	};
}
function Br() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Vr(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: we(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Hr(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: P(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function Ur(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, Dr, Ir);
	let i = ne(e, Dr);
	e.dataset.version = "66e9a70";
	let a = zr(), o = [
		...a.generated,
		...a.handmade,
		...a.lots,
		...a.ice
	], c = a.handmade[0], l = 0, u, d = !1, f = !1, m = 1, h = "ppo", g = {}, _ = !1, v, x = !1, S = 1, C = Zt(), w = At(c.track, 1), T = Vn(w.track), ie = new _n(), ae = new Er(), E = new Cr(), oe = new Sr(), se = new Dn(), ce = [
		E,
		...wr(),
		oe,
		ie,
		se,
		ae
	], O = {
		best: void 0,
		bestHalf: void 0,
		half: void 0,
		finished: !1
	}, le = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, ue, de = 0, fe = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), pe = (e, t = "best") => {
		let n = Number(fe?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, me = (e, t, n = "best") => {
		try {
			fe?.setItem(`${Dr}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, k = () => Number(fe?.getItem("drift-racers:runs") ?? 0) || 0, he = k(), ge, _e = () => {
		if (ge !== w && w.started) {
			ge = w, he = k();
			try {
				fe?.setItem(`${Dr}:runs`, String(he + 1));
			} catch {}
		}
	}, ve = () => he >= jr ? 0 : Math.min(Math.max(Mr - Vt(w), 0), 1), A = !1, ye = "", j = h, be = [], M = new dt(Dr, ut(r)), xe = kn(n, M), Se = y("p", { class: "dr-trophy" }), Ce = ee("dr-track"), we = y("select", {
		id: Ce,
		class: "ag-select"
	});
	for (let [e, t] of [
		["Made from a seed", a.generated],
		["Hand-made", a.handmade],
		["Cone lots", a.lots],
		["Ice tracks", a.ice]
	]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", {
			value: e.id,
			"data-label": e.label
		}, e.label));
		we.append(n);
	}
	we.value = c.id;
	let Te = b("New track", () => {
		l = Br(), it();
	}), Ee = y("span", { class: "ag-muted ag-numbers" }), De = y("span", { class: "ag-muted ag-numbers" }), Oe = b("Wet track", () => {
		d = !d, it(!1);
	}, { "aria-pressed": "false" }), ke = b("Drift mode", () => {
		f = !f, lt(), it(!1);
	}, { "aria-pressed": "false" }), Ae = b("Reset", () => mt(), { class: "ag-button ag-primary" }), je = ee("dr-laps"), Me = y("select", {
		id: je,
		class: "ag-select"
	});
	for (let e of Tt) Me.append(y("option", { value: String(e) }, String(e)));
	Me.value = "1";
	let Ne = ee("dr-ghost"), Pe = y("select", {
		id: Ne,
		class: "ag-select"
	});
	for (let e of en) Pe.append(y("option", {
		value: e,
		"data-label": tn[e]
	}, tn[e]));
	Pe.value = h, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: Ce,
		class: "ag-muted"
	}, "Track"), we, Te, Ee, De), y("div", { class: "ag-row" }, y("label", {
		for: Ne,
		class: "ag-muted"
	}, "Ghost"), Pe, y("label", {
		for: je,
		class: "ag-muted"
	}, "Laps"), Me, Oe, ke, Ae));
	let Fe = y("strong", {}, "None yet"), Ie = y("span", {}, "Your best on this track"), Le = y("strong", {}, ""), Re = "", ze = y("span", {}, "The ghost's lap"), Be = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, Fe, Ie), y("div", { class: "ag-stat" }, Le, ze)), P = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), F = P.getContext("2d");
	if (F === null) throw Error("This browser cannot draw on a canvas.");
	let Ve = b("Pause", () => R(!x), { "aria-pressed": "false" }), He = b("Step", () => {
		w.started = !0, Bt(w, Qt(C)), Ft(0, D.dt);
	}), We = ee("dr-speed"), Ge = y("select", {
		id: We,
		class: "ag-select"
	});
	for (let e of Or) Ge.append(y("option", { value: String(e) }, `${e}x`));
	Ge.value = "1";
	let Ke = b("Follow car", () => {
		v = !(v ?? Lt()), Ke.setAttribute("aria-pressed", String(!v)), nt();
	}, { "aria-pressed": "false" }), I = (e, t, n) => {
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
	}, qe = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, I("◀", "left", "Steer left"), I("▶", "right", "Steer right")), y("div", { class: "ag-row" }, I("Brake", "brake", "Brake"), I("Slide", "handbrake", "Handbrake"), I("Gas", "gas", "Gas"))), Je = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", Fr, " ", Pr), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Fr, " ", Pr));
	i.stage.append(Be, P, qe, y("div", { class: "ag-row" }, Ve, He, y("label", {
		for: We,
		class: "ag-muted"
	}, "Speed"), Ge, Ke), Je);
	let Ye = y("p", {
		class: "ag-status",
		role: "status"
	}), Xe = {
		you: y("tr"),
		ghost: y("tr")
	}, Ze = y("tr"), L = y("table", { class: "dr-table" }, y("thead", {}, Ze), y("tbody", {}, Xe.you, Xe.ghost)), Qe = y("p", { class: "ag-muted ag-numbers" }), $e = y("p", { class: "ag-muted ag-numbers" }), et = y("p", { class: "ag-muted" });
	i.side.append(te("Race", L, Ye, Se, Qe, $e), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), y("p", {}, "No ghost trained on ice. The learned ghosts all slide off in the first fifth of every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose up to about 30 degrees off its path, pushes on the gas and steers the other way to stop the swing. That is slow, about a minute a lap, which leaves room to beat it."), et, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), xe.element);
	function tt() {
		return `${c.id}:${l}:${d ? "wet" : "dry"}${f ? ":drift" : ""}${m > 1 ? `:laps${m}` : ""}`;
	}
	function nt() {
		P.focus({ preventScroll: !0 });
	}
	function it(e = !0, t = !0) {
		c = o.find((e) => e.id === we.value) ?? c;
		let n;
		if (c.randomLot === !0) {
			if (e || l === 0 || u === void 0) {
				let e = Hr(l === 0 ? Br() : l);
				l = e.seed, u = e.lot;
			}
			n = u.track, Ee.textContent = `Lot ${l}`;
		} else if (c.level !== void 0) {
			if (u = void 0, e || l === 0) {
				let e = Vr(c.level, l === 0 ? Br() : l);
				l = e.seed, n = e.track;
			} else n = w.track;
			Ee.textContent = `Track ${l}`;
		} else l = 0, u = c.lot, n = c.track, Ee.textContent = "";
		Te.disabled = !Lr(c), c.ice === !0 && (d = !1), Oe.disabled = c.ice === !0, Oe.setAttribute("aria-pressed", String(d)), ke.setAttribute("aria-pressed", String(f));
		let r = m > 1 ? ` over ${m} laps` : "";
		Ie.textContent = f ? `Your best drift score${r}` : m > 1 ? `Your best${r}` : "Your best on this track", ze.textContent = f ? `The ghost's drift score${r}` : m > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = d ? Et : 1, a = rn(n, i, f, h, g, m, u);
		w = At(n, i, a.driver, m, u), T = Vn(n, u), ft();
		let s = Xt(n);
		De.textContent = u === void 0 ? n.ice ? "100% ice" : s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt` : `${u.conesX.length} cones on asphalt`, Re = a.lap === void 0 ? "Does not finish" : V(a.lap), et.textContent = ct(a.name), j = a.name, be = a.offTrack, ot(), A = !1, ye = "", Se.textContent = "", t && nt();
	}
	function at() {
		return sn(c.id, Lr(c));
	}
	function ot() {
		let e = at(), t = on(d, f);
		xe.element.hidden = e === void 0, e !== void 0 && xe.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of Pe.options) {
			let i = e !== void 0 && M.has(cn(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of we.options) Lr(o.find((t) => t.id === e.value)) || (e.textContent = e.dataset.label + n(M.has(un(e.value))));
	}
	function ct(e) {
		if (e === h) return "";
		let t = `so the ${Nr[e]} races instead`;
		return _ ? `The learned ghosts could not be loaded, ${t}.` : nn(h, f).every((e) => g[e] === void 0) ? `The ${Nr[h]} is still loading, ${t} for now.` : `The ${Nr[h]} goes off on this track, ${t}.`;
	}
	function lt() {
		for (let e of en.slice(en.indexOf(h)).flatMap((e) => nn(e, f))) g[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => st(rt(e, i), r.hold ?? 1));
		}).then((t) => {
			g[e] = t, w.started || it(!1, !1);
		}).catch(() => {
			_ = !0, w.started || it(!1, !1);
		});
	}
	function ft() {
		for (let e of ce) e.clear();
		ue = void 0;
		let e = tt();
		O = {
			best: pe(e),
			bestHalf: pe(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function pt() {
		O.half === void 0 && Ut(w, w.you) >= .5 && B(w.you, w.laps) === "racing" && (O.half = w.you.steps * D.dt, O.bestHalf !== void 0 && oe.show("Halfway", O.half - O.bestHalf));
		let e = Kt(w, f);
		e === void 0 || O.finished || (O.finished = !0, O.best !== void 0 && oe.show(f ? "Drift score" : "Finish", e - O.best), O.half !== void 0 && e < (O.best ?? 1e400) && me(tt(), O.half, "split"));
	}
	function mt() {
		w = At(w.track, w.grip, w.ghostDriver, w.laps, w.lot), ft(), A = !1, ye = "", Se.textContent = "", nt();
	}
	function R(e) {
		x = e, Ve.textContent = x ? "Resume" : "Pause", Ve.setAttribute("aria-pressed", String(x)), He.disabled = !x;
	}
	we.addEventListener("change", () => {
		l = 0;
		let e = Rr(c);
		Rr(o.find((e) => e.id === we.value)) && !e && !f && (f = !0, lt()), it();
	}), Me.addEventListener("change", () => {
		m = Number(Me.value), it(!1);
	}), Pe.addEventListener("change", () => {
		h = Pe.value, lt(), it(!1);
	}), Ge.addEventListener("change", () => {
		S = Number(Ge.value), nt();
	});
	function z(e, t, n, r, i, a) {
		let o = B(r, w.laps), s = Gt(r, i, f, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : w.laps > 1 ? `Lap ${Wt(w, r)} of ${w.laps}` : `${Math.floor(100 * Ut(w, r))}%`, l = V(s === void 0 ? Math.min(r.steps * D.dt, 180 * w.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...w.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function ht() {
		let e = B(w.you, w.laps), t = B(w.ghost, w.laps), n = Kt(w, f), r = qt(w, f);
		if (e === "disqualified" && w.lot !== void 0) return `You are out because all four wheels went more than ${N.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${V(e)}.` : n > r ? `The ghost beat you by ${V(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n !== void 0 && Jt(w, f) ? "You crossed the line first, so you beat the ghost." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function gt() {
		Le.textContent = jt(w) ? Re : "Hidden", Ke.setAttribute("aria-pressed", String(!(v ?? Lt()))), Ze.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...w.lot === void 0 ? [] : [y("th", {}, "Cones")]), z(Xe.you, "You", "#e0a43a", w.you, w.yourDrift, It(w.yourCones)), z(Xe.ghost, "Ghost", "#8fb5e4", w.ghost, w.ghostDrift, It(w.ghostCones));
		let e = ht();
		Ye.textContent = e;
		let t = B(w.you, w.laps);
		Ye.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Kt(w, f), r = tt();
		n !== void 0 && !A && (pe(r) ?? 1e400) > n && (me(r, n), A = !0, i.live.textContent = `New best ${f ? "drift score" : "lap"} of ${V(n)}.`);
		let a = V(w.driftSteps * D.dt), o = V(w.longestRun * D.dt), s = It(w.yourCones);
		$e.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${V(s * N.penalty)} to your ${f ? "drift score" : "time"}.`, Qe.textContent = w.driftSteps === 0 ? "" : f ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${V(w.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${w.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = pe(r);
		Fe.textContent = c === void 0 ? "None yet" : V(c), Fe.classList.toggle("dr-new", A), e !== ye && (ye = e, e !== "" && (i.live.textContent = e)), _t(e);
	}
	function _t(e) {
		let t = at();
		if (t === void 0) return;
		let n = dn(Jt(w, f), j, be);
		if (n.length === 0) return;
		let r = on(d, f), a = fn(M, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${Nr[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), Se.textContent = s, i.live.textContent = `${e} ${s}`, se.show(vt(t, r, a)), ot();
	}
	function vt(e, t, n) {
		let r = en.filter((n) => M.has(cn(e, t, n))).length, i = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${r} of ${en.length} cups`
		}];
		if (n.silver) {
			let t = an.filter((t) => M.has(ln(e, t))).length;
			i.push({
				kind: "silver",
				count: 1,
				caption: `${t} of ${an.length} silvers`
			});
		}
		if (n.gold) {
			let e = M.countWhere((e) => e.endsWith("|gold"));
			i.push({
				kind: "gold",
				count: 1,
				caption: `${e} ${e === 1 ? "gold" : "golds"} in all`
			});
		}
		return i;
	}
	function yt() {
		let e = w.yourDrift, t = e.run > 0 ? [`Drift ${V(e.run * D.dt)}${f ? ` x${Ue(e.run)}` : ""}`] : [];
		return f && e.bonus >= .05 ? [...t, `-${V(e.bonus)}`] : t;
	}
	function bt() {
		let e = It(w.yourCones);
		return w.lot !== void 0 && e > 0 ? [`Cones ${e} +${V(e * N.penalty)}`] : [];
	}
	function xt() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return w.started ? x ? "Paused" : w.you.disqualified ? "You are out, so press Reset to race again" : jt(w) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function St() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let Ct = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !St()) return;
		let t = $t(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), mt()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), R(!x)) : (e.preventDefault(), C = {
			...C,
			[t]: !0
		}, t !== "handbrake" && (w.started = !0));
	}, wt = (e) => {
		let t = $t(e.code);
		t !== void 0 && (St() && e.preventDefault(), C = {
			...C,
			[t]: !1
		});
	}, Dt = () => {
		C = Zt();
	};
	r.addEventListener("keydown", Ct), r.addEventListener("keyup", wt), r.addEventListener("blur", Dt);
	let Ot = 0, kt, Mt = 0, Nt = 0, Pt = (e) => {
		let t = kt === void 0 ? 0 : Math.min((e - kt) / 1e3, .25);
		kt = e, de = e / 1e3, _e();
		let n = 0;
		if (!x && w.started && !ie.holding() && !ae.holding()) {
			for (Ot += t * S; Ot >= D.dt && n < kr;) Bt(w, Qt(C)), Ot -= D.dt, n += 1;
			n === kr && (Ot = 0);
		} else Ot = 0;
		Ft(x ? 0 : t, n * D.dt), Rt(), Nt += 1, Nt % 4 == 0 && gt(), Mt = r.requestAnimationFrame(Pt);
	};
	function Ft(e, t) {
		let n = vn(w, f), r = n === "win" && !ie.revealed() ? void 0 : n, i = {
			session: w,
			wet: d,
			calm: le,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: f,
			follow: !(v ?? Lt())
		};
		pt();
		for (let n of ce) n.advance(e, t, i);
		r === void 0 ? ue = void 0 : ue?.result !== r && (ue = {
			result: r,
			at: de
		});
	}
	function Lt() {
		return P.getBoundingClientRect().width >= Ar;
	}
	function Rt() {
		let e = P.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(P.width !== Math.round(n * t) || P.height !== Math.round(i * t)) && (P.width = Math.round(n * t), P.height = Math.round(i * t));
		let a = Math.round(Math.hypot(w.you.car.vx, w.you.car.vy) * 3.6);
		er(F, {
			track: w.track,
			paths: T,
			lot: w.lot,
			knocked: w.yourCones,
			flights: w.flights,
			you: w.you,
			ghost: w.ghost,
			marks: w.marks,
			whole: v ?? Lt(),
			readout: [
				`${V(Vt(w))}`,
				`${a} km/h`,
				...yt(),
				...bt()
			],
			banner: xt(),
			glow: ve(),
			effects: ce,
			verdict: ue === void 0 ? void 0 : {
				result: ue.result,
				age: de - ue.at
			},
			shake: ie.shake(),
			carScale: ie.carScale(),
			zoom: ie.zoom() * E.zoom(),
			calm: le
		}, [n, i], t);
	}
	return R(!1), it(!0, !1), lt(), gt(), Mt = r.requestAnimationFrame(Pt), { destroy() {
		r.cancelAnimationFrame(Mt), r.removeEventListener("keydown", Ct), r.removeEventListener("keyup", wt), r.removeEventListener("blur", Dt), re(e, Dr);
	} };
}
// src/games/drift-racers.ts
var Wr = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Gr = u(Dr, (e) => Ur(e, Wr));
export { Gr as mount };
