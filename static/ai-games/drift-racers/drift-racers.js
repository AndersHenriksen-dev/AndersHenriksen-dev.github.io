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
function S(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function C(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function w(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function T(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function E(e, t) {
	return Math.sqrt(e * e + t * t);
}
var re = {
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
		ice_lock: .79,
		ice_band: .1,
		ice_hold: .4,
		ice_full: .8,
		ice_ramp: 2.5,
		ice_forget: .3,
		ice_across_low: 3,
		ice_across_high: 10,
		ice_boost: 6,
		ice_slip_speed: 1,
		ice_scrub: .2,
		ice_glide: .6,
		ice_spin: .5,
		ice_steer_rate: 8,
		ice_swing: 2.5,
		ice_turn_in: .3,
		ice_catch: .15,
		ice_settle: 2.5,
		ice_hold_angle: 1.1,
		ice_release: 1,
		ice_release_most: .8,
		ice_grace: .3,
		ice_straight: .15,
		ice_speed: 8,
		ice_yaw_time: .1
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
			ice: !1
		},
		dirt: {
			grip: .7,
			rolling: 40,
			traction: null,
			ice: !1
		},
		grass: {
			grip: .5,
			rolling: 150,
			traction: null,
			ice: !1
		},
		ice: {
			grip: .2,
			rolling: 0,
			traction: 1,
			ice: !0
		},
		snow: {
			grip: .4,
			rolling: 150,
			traction: null,
			ice: !1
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
			},
			{
				name: "Loon Bay",
				control: [
					[7.7, -49.1],
					[47.5, -54.1],
					[73.3, -36.3],
					[80.3, -11.7],
					[71.3, 12.9],
					[63.7, 43.1],
					[43.2, 53],
					[6.8, 38.9],
					[-23, 54.1],
					[-56.7, 37.2],
					[-80.2, 14.3],
					[-62.9, -26.3],
					[-52.9, -41.8],
					[-33.2, -53.4]
				]
			}
		],
		courses: [
			{
				name: "Glide School",
				straight: 60,
				bends: [{
					turn: 90,
					radius: 40,
					then: 0
				}],
				after: 25,
				run_out: 30,
				width: 20
			},
			{
				name: "Hairpin School",
				straight: 60,
				bends: [{
					turn: 180,
					radius: 30,
					then: 40
				}, {
					turn: -90,
					radius: 40,
					then: 0
				}],
				after: 25,
				run_out: 30,
				width: 24
			},
			{
				name: "Switchback School",
				straight: 60,
				bends: [
					{
						turn: 90,
						radius: 30,
						then: 30
					},
					{
						turn: -90,
						radius: 30,
						then: 30
					},
					{
						turn: 90,
						radius: 30,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 20
			},
			{
				name: "Chicane School",
				straight: 50,
				bends: [
					{
						turn: -60,
						radius: 28,
						then: 0
					},
					{
						turn: 120,
						radius: 25,
						then: 10
					},
					{
						turn: -120,
						radius: 25,
						then: 0
					},
					{
						turn: 60,
						radius: 28,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 17
			},
			{
				name: "Corkscrew School",
				straight: 50,
				bends: [
					{
						turn: 180,
						radius: 20,
						then: 20
					},
					{
						turn: -180,
						radius: 20,
						then: 20
					},
					{
						turn: 90,
						radius: 18,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 15
			},
			{
				name: "Final Exam",
				straight: 45,
				bends: [
					{
						turn: -90,
						radius: 16,
						then: 15
					},
					{
						turn: 135,
						radius: 15,
						then: 10
					},
					{
						turn: -45,
						radius: 20,
						then: 20
					},
					{
						turn: -135,
						radius: 15,
						then: 10
					},
					{
						turn: 90,
						radius: 14,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 13
			}
		]
	},
	circuits: [
		{
			name: "Larkfield",
			level: "easy",
			kind: "circuit",
			control: [
				[-21.4, -40.8],
				[14.3, -32.9],
				[34.6, -30.5],
				[51.5, -15.1],
				[56.3, 1.2],
				[56.7, 3.6],
				[61, 28.7],
				[51.4, 40.7],
				[34.5, 39.7],
				[15, 16.3],
				[-1.7, 15.7],
				[-14.9, 28.4],
				[-29.1, 38.4],
				[-50.4, 34.5],
				[-61, 16.2],
				[-53.2, -5.3],
				[-44.8, -30.9]
			],
			dirt: []
		},
		{
			name: "Kestrel Ring",
			level: "medium",
			kind: "circuit",
			control: [
				[-16.5, -41.7],
				[-51.5, -34.9],
				[-57.1, -19.3],
				[-46.3, -9.3],
				[-23.2, -11.1],
				[-12.9, -.6],
				[-17.4, 11.7],
				[-35.7, 18.6],
				[-39.3, 31.4],
				[-27.4, 41.6],
				[-1.8, 34.4],
				[18.4, 32.8],
				[36.7, 30.3],
				[55.9, 9.3],
				[57.1, -26.8],
				[39.5, -37.4],
				[13.7, -37.4]
			],
			dirt: []
		},
		{
			name: "Hollin Ridge",
			level: "hard",
			kind: "circuit",
			control: [
				[1.4, -32],
				[24.2, -39.5],
				[45.7, -31.2],
				[55.4, -15],
				[46.2, -6.6],
				[31.7, -11.9],
				[23.4, -5.5],
				[26.1, 7],
				[45.9, 12.9],
				[55.2, 20.2],
				[56.1, 29.3],
				[46.7, 35.4],
				[20.3, 39.5],
				[0, 33.6],
				[-9.9, 23.9],
				[-31.1, 24],
				[-43.4, 32.3],
				[-56.1, 26],
				[-50.8, -7.9],
				[-35.5, -25.1]
			],
			dirt: []
		},
		{
			name: "Saltmarsh",
			level: "expert",
			kind: "circuit",
			control: [
				[10.4, -35.8],
				[-20.3, -40.9],
				[-40.5, -23.9],
				[-38.3, -11],
				[-41.2, 4.8],
				[-56.1, 24.3],
				[-36.8, 40.9],
				[-19.4, 39.2],
				[-10.8, 32.3],
				[-4.7, 16.2],
				[3.8, 6.7],
				[11.2, 7.8],
				[21.1, 16.9],
				[25.7, 30.9],
				[44.1, 40.4],
				[53.4, 33.3],
				[40.2, 4.5],
				[56.2, -13],
				[54.4, -22.6],
				[36.1, -34.8]
			],
			dirt: []
		},
		{
			name: "Haybarn",
			level: "easy",
			kind: "dirt",
			control: [
				[-6.3, -35.7],
				[21.3, -39],
				[50.6, -32.8],
				[60.1, -18.8],
				[58, 1.9],
				[57.1, 29.1],
				[42.6, 39],
				[19.7, 29.8],
				[-1.5, 12.4],
				[-16.6, 12.1],
				[-34, 20.7],
				[-50.3, 15.8],
				[-60, -9.3],
				[-40.8, -35]
			],
			dirt: []
		},
		{
			name: "Clay Pits",
			level: "medium",
			kind: "dirt",
			control: [
				[-15.2, -38.4],
				[-31.7, -28.6],
				[-40.6, -11.6],
				[-49, 12.8],
				[-43.6, 30],
				[-22.1, 33.6],
				[10.6, 41.5],
				[47.8, 35.9],
				[48.9, 17.9],
				[9.5, 8.5],
				[3.7, -5.5],
				[14.4, -14.2],
				[41.2, -13.6],
				[47.6, -26.4],
				[32.7, -41.5],
				[6.8, -39.1]
			],
			dirt: []
		},
		{
			name: "Mudlark Woods",
			level: "hard",
			kind: "dirt",
			control: [
				[13.9, -36.2],
				[-10.4, -41.1],
				[-29, -35.4],
				[-32.1, -4.6],
				[-56.6, 8.2],
				[-54.3, 20.6],
				[-38.8, 23.7],
				[-23, 20.5],
				[-9.2, 21.6],
				[2.3, 34.3],
				[23.7, 41],
				[48.7, 37.1],
				[53.5, 28.5],
				[48.7, 20.9],
				[33.9, 14.4],
				[22, .3],
				[27.4, -10.3],
				[50.7, -7.7],
				[56.6, -19.5],
				[39.3, -33.6]
			],
			dirt: []
		},
		{
			name: "Badger Sett",
			level: "expert",
			kind: "dirt",
			control: [
				[-7.2, -38.9],
				[15.8, -37.3],
				[24.9, -22.9],
				[15.4, -11.9],
				[21.2, -2.9],
				[40.6, -7.1],
				[59.8, 4],
				[54.9, 16.5],
				[35.3, 14.8],
				[28.2, 22.7],
				[28.5, 37.2],
				[11.8, 41.6],
				[-13.6, 25.5],
				[-38.2, 35.5],
				[-51.1, 28.8],
				[-59.7, 11.9],
				[-39.6, -6.9],
				[-46.7, -36.7],
				[-30.1, -41.7]
			],
			dirt: []
		},
		{
			name: "Marrow Point",
			level: "easy",
			kind: "circuit",
			control: [
				[-31.6, -38.1],
				[2.6, -37.7],
				[34.1, -42.2],
				[53.9, -25.5],
				[55.4, -8.8],
				[52.8, 5.6],
				[51.2, 27.1],
				[43.5, 39.1],
				[25.9, 42.3],
				[-4.7, 29.7],
				[-29.5, 40.3],
				[-45.7, 36.1],
				[-55.4, 17.9],
				[-50.1, -10.9],
				[-46.4, -27.3]
			],
			dirt: []
		},
		{
			name: "Copper Vale",
			level: "medium",
			kind: "circuit",
			control: [
				[-23.3, -42.2],
				[-47.4, -31.4],
				[-60.9, -9.7],
				[-52.8, 3],
				[-30.7, 1.1],
				[-21.9, 9.6],
				[-23.2, 28.4],
				[-10.3, 39.5],
				[15.2, 30.7],
				[42.4, 42.3],
				[60.9, 25.8],
				[54.3, 8.9],
				[35.9, 3.4],
				[29.8, -8.8],
				[36.5, -24.9],
				[28.3, -38.6],
				[-1.6, -39.5]
			],
			dirt: []
		},
		{
			name: "Tallow Bend",
			level: "hard",
			kind: "circuit",
			control: [
				[-8.2, -40.7],
				[18.8, -34.1],
				[49.1, -30.5],
				[58.2, -18.9],
				[44.5, -1.5],
				[51.4, 18.3],
				[49.4, 28],
				[34.1, 35.6],
				[15.7, 40.2],
				[.8, 39.2],
				[-6.2, 31.1],
				[-20, 23.7],
				[-41.2, 40.8],
				[-55.1, 32.1],
				[-56.9, 19],
				[-58.2, 2.4],
				[-48.3, -14.7],
				[-30.1, -25.6]
			],
			dirt: []
		},
		{
			name: "Glasswick",
			level: "expert",
			kind: "circuit",
			control: [
				[9.3, -38.6],
				[-16, -23.2],
				[-49.3, -30.3],
				[-58.9, -12.6],
				[-50.2, -2.9],
				[-44.5, 9.7],
				[-44.4, 31.2],
				[-32.9, 38.6],
				[-24.3, 36.5],
				[-16.6, 27.6],
				[-3.3, 7],
				[8, 3.2],
				[13, 9.2],
				[10.6, 20.7],
				[13.2, 27.2],
				[24.7, 29.5],
				[34.5, 26.8],
				[58.5, 14.5],
				[58.8, 3.7],
				[34.3, -2.1],
				[38.4, -29.2],
				[31.9, -37.4]
			],
			dirt: []
		},
		{
			name: "Stubble Field",
			level: "easy",
			kind: "dirt",
			control: [
				[.9, -39.2],
				[36.4, -41.9],
				[59, -23.2],
				[59.5, -2.7],
				[54.2, 8.7],
				[36.2, 26.9],
				[23.2, 31.4],
				[1.4, 26.7],
				[-27.2, 42],
				[-55.6, 33.1],
				[-59.6, 8.9],
				[-43.9, -19.9],
				[-37.9, -30.9],
				[-25.1, -40.4]
			],
			dirt: []
		},
		{
			name: "Peat Moss",
			level: "medium",
			kind: "dirt",
			control: [
				[-25.7, -42.4],
				[-45, -27.8],
				[-50.1, -17.3],
				[-52.5, -4.2],
				[-49.7, 11.5],
				[-40.5, 29.8],
				[-14.1, 32.3],
				[27.4, 42.3],
				[52.5, 32.2],
				[48.7, 16.1],
				[13.8, 14.2],
				[6.6, 1.8],
				[15.8, -7.6],
				[37.2, -5.3],
				[45, -15.8],
				[35.8, -35],
				[6.4, -37.3]
			],
			dirt: []
		},
		{
			name: "Hogback",
			level: "hard",
			kind: "dirt",
			control: [
				[-19, -40.2],
				[-.5, -27.8],
				[22.9, -23.9],
				[50, -30.8],
				[57.3, -18.1],
				[48, -3.4],
				[46.8, 10.8],
				[53.6, 31.5],
				[41, 40.3],
				[16.3, 24.8],
				[-7.3, 39],
				[-18.8, 29.7],
				[-15.1, 14.6],
				[-26.4, 5.4],
				[-44.9, 16.7],
				[-57.4, 4.6],
				[-56.8, -25.2],
				[-38.2, -39.4]
			],
			dirt: []
		},
		{
			name: "Bracken Gully",
			level: "expert",
			kind: "dirt",
			control: [
				[6.9, -36.1],
				[20.6, -37.7],
				[25, -24.2],
				[29.1, -13.9],
				[37, -4.7],
				[53.8, -10.7],
				[61.4, -1.2],
				[53.1, 23.5],
				[42.4, 34.2],
				[26, 38.2],
				[15.8, 30.7],
				[-.8, 31.3],
				[-13.2, 35.7],
				[-27.5, 29.3],
				[-31.5, 16.3],
				[-43.2, 14.9],
				[-56.8, 20.8],
				[-61.5, 12.4],
				[-42.5, -7.4],
				[-52.4, -31],
				[-41.6, -38.1],
				[-17.1, -21.1]
			],
			dirt: []
		},
		{
			name: "Fern Hollow",
			level: "easy",
			kind: "road",
			control: [
				[-16, -41.6],
				[9.4, -40.4],
				[29.3, -23.7],
				[49.8, -9.1],
				[58.9, 7.6],
				[49.4, 28.9],
				[35.2, 40.3],
				[8.1, 38.4],
				[-11.1, 40.2],
				[-34.4, 41.6],
				[-48.6, 34],
				[-57.1, 10.5],
				[-58.9, -13.2],
				[-45.9, -26.3]
			],
			dirt: []
		},
		{
			name: "Pebble Cove",
			level: "medium",
			kind: "road",
			control: [
				[-4.6, -41.1],
				[30.5, -37.2],
				[44.3, -25.1],
				[35.9, 3.8],
				[52.5, 25.5],
				[47.6, 39],
				[27.2, 38.8],
				[14.9, 25.2],
				[1.8, 24.8],
				[-11.9, 40.7],
				[-32.3, 41],
				[-51.8, 24.9],
				[-52.5, 9.6],
				[-34, -1.9],
				[-27.7, -13.7],
				[-22.8, -31.1]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Rook Hill",
			level: "hard",
			kind: "road",
			control: [
				[-6.3, -39.5],
				[-36.8, -29.9],
				[-43.3, -18.2],
				[-33.6, 5.8],
				[-58.3, 21.8],
				[-59.4, 33.7],
				[-43.5, 38.2],
				[-30.2, 29.6],
				[-14.2, 23.2],
				[.4, 36.2],
				[11.5, 39.4],
				[26.4, 37.8],
				[52.4, 32.5],
				[59.3, 15.2],
				[51.1, 3.7],
				[28.9, 4.1],
				[20.6, -3.1],
				[17.8, -14.6],
				[12.4, -27.6]
			],
			dirt: [[.12, .25], [.55, .67]]
		},
		{
			name: "Wren Quarry",
			level: "expert",
			kind: "road",
			control: [
				[-3, -35.3],
				[17.5, -40.6],
				[25, -30.7],
				[24.8, -12.8],
				[35, -5.4],
				[49.6, -6.2],
				[57.7, -.4],
				[54.1, 21.6],
				[51.8, 36.9],
				[43.2, 40.5],
				[26.7, 26.3],
				[7.6, 33.9],
				[-3, 29.7],
				[-9.4, 14.8],
				[-17.2, 11.4],
				[-29.3, 20.7],
				[-35.4, 28.6],
				[-47.1, 33.9],
				[-57.6, 27.3],
				[-55.6, -5.9],
				[-54.3, -17.2],
				[-46, -23.6],
				[-25.3, -18.1],
				[-13.3, -24.8]
			],
			dirt: [
				[.08, .2],
				[.38, .5],
				[.68, .79]
			]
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
			},
			{
				name: "Bus Depot",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-2.4, -29.4],
					[10.4, -40.9],
					[26.8, -37.3],
					[32.9, -19.1],
					[44.6, -12.8],
					[53.2, -9.6],
					[60.7, -1.3],
					[63.2, 14.2],
					[51.1, 32.4],
					[31, 41],
					[17.6, 33.9],
					[1.3, 31.1],
					[-21.6, 37.8],
					[-31.4, 27.7],
					[-23.4, 5.8],
					[-31.8, -4.1],
					[-54.6, 1.9],
					[-63.3, -9.5],
					[-48.4, -32.4],
					[-21, -25.5]
				]
			},
			{
				name: "Fish Market",
				width: 10,
				min_bend_radius: 8,
				control: [
					[0, -41.6],
					[12.9, -42],
					[28.3, -22.5],
					[52.8, -21.9],
					[61.8, -13.2],
					[62.6, 9.5],
					[52, 29.7],
					[41, 34.7],
					[19.9, 28.7],
					[1.1, 42.1],
					[-10.3, 35.7],
					[-10.3, 10.1],
					[-25.4, 5.4],
					[-42.8, 28.7],
					[-62.5, 23.5],
					[-62.5, -1.2],
					[-50.9, -19.7],
					[-43.1, -26.8],
					[-35, -30.1],
					[-14.5, -26.5]
				]
			},
			{
				name: "Car Wash",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-20.1, -41.2],
					[-3.3, -24.8],
					[11.4, -25.3],
					[32.5, -34.5],
					[56.1, -29.8],
					[58.8, -14.4],
					[43, .1],
					[42, 12.1],
					[55, 26],
					[50.4, 37.8],
					[25.9, 39.7],
					[.8, 26.8],
					[-22.2, 41.6],
					[-34.6, 43.2],
					[-40.3, 33.4],
					[-32.2, 11.3],
					[-50.4, -8.4],
					[-58.9, -26.3],
					[-45.3, -43.2]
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
			release_band: .3,
			straight: .15,
			corner_accel: 4,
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
function ie(e) {
	return Array.isArray(e) ? e.map(ie) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), ie(t)]));
}
var D = ie(re), O = D.car;
function ae(e, t, n) {
	return {
		x: e,
		y: t,
		heading: n,
		vx: 0,
		vy: 0,
		yawRate: 0,
		steer: 0,
		iceSide: 0,
		iceClock: 0,
		iceIdle: 0,
		iceBoost: 1
	};
}
function oe(e) {
	let t = Math.max(Math.abs(e.vx), O.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - O.cgToRear * e.yawRate, t));
	return w((n - O.driftStart) / (O.driftFull - O.driftStart), 0, 1) * w((O.driftSpin - n) / (O.driftSpin - O.driftHold), 0, 1);
}
function se(e, t) {
	return -t * Math.sin(O.tyreShape * Math.atan(O.tyreStiffness * e));
}
function ce(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return w(e, -r, r);
}
function le(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), O.minSlipSpeed)), r = w(t.steer, -1, 1), i = w(Math.abs(r) / O.releaseBand, 0, 1), a = O.releaseCountersteer + (O.countersteer - O.releaseCountersteer) * i, o = w(r * O.maxSteer / (1 + (e.vx / O.steerSpeed) ** 2) + a * oe(e) * n, -2 * O.maxSteer, 2 * O.maxSteer), s = O.steerRate * O.dt;
	return e.steer + w(o - e.steer, -s, s);
}
function ue(e, t, n, r) {
	let i = O.cgToFront + O.cgToRear, a = O.mass * O.gravity, o = oe(e), s = 1 + O.driftGrip * o, c = w(n.throttle, -1, 1), l = Math.max(-c, 0), u = O.liftShift * (1 - Math.max(c, 0)) + O.brakeShift * l, d = (1 + u) * s * r.frontGrip * O.grip * a * O.cgToRear / i, f = (1 - u) * s * r.rearGrip * O.grip * O.rearGrip * a * O.cgToFront / i, p = (1 - u) * s * r.traction * O.grip * O.rearGrip * a * O.cgToFront / i, m = Math.max(Math.abs(e.vx), O.minSlipSpeed), h = Math.atan2(e.vy + O.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Math.atan2(e.vy - O.cgToRear * e.yawRate, m), _ = w(e.vx / O.stopSpeed, -1, 1), v = w(n.handbrake, 0, 1), y = w(e.vx / O.stopSpeed, 0, 1), b = l * O.brakeForce * y, x = l * O.reverseForce * (1 - y) * w(1 + e.vx / O.reverseSpeed, 0, 1), ee = -b * (O.cgToRear / i), te = Math.max(c, 0) * O.driveForce, ne = -b * (O.cgToFront / i) - x - v * O.handbrakeForce * _, S = w(te + ne, -p, p), C = w(O.driftCoupling + O.driftHoldGain * (O.driftAngle - Math.abs(g)), 0, 1), T = O.gripCoupling + (C - O.gripCoupling) * o, E = Math.min(T * te + Math.abs(ne), f);
	return [
		ce(se(h, d), ee, d),
		ce(se(g, f), E, f),
		S + ee * Math.cos(t)
	];
}
function de(e, t, n, r, i) {
	if (Math.abs(e) > O.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > O.iceStraight)) return O.iceSwing * w(n / O.iceTurnIn, 0, 1) * e;
		let r = O.iceHoldAngle - O.iceStraight;
		return i === 0 ? O.iceSettle * e : (O.iceCatch + (O.iceSettle - O.iceCatch) * w((O.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > O.iceGrace ? w(-O.iceRelease * t, -O.iceReleaseMost, O.iceReleaseMost) : 0;
}
function fe(e, t, n) {
	let r = O.iceSteerRate * O.dt, i = e.steer + w(w(t.steer, -1, 1) * O.iceLock - e.steer, -r, r), a = i / O.iceLock, o = Math.abs(a) > O.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + O.dt, l = o === 0 ? e.iceIdle + O.dt : 0, u = o === 0 ? l > O.iceForget ? 0 : e.iceSide : o, d = O.cgToFront + O.cgToRear, f = O.mass * O.gravity, p = n.frontGrip * O.grip * f * O.cgToRear / d, m = n.rearGrip * O.grip * O.rearGrip * f * O.cgToFront / d, h = n.traction * O.grip * O.rearGrip * f * O.cgToFront / d, g = (e.vy + O.cgToFront * e.yawRate) * Math.cos(i) - e.vx * Math.sin(i), _ = e.vy - O.cgToRear * e.yawRate, v = w(Math.abs(i) / O.iceLock, 0, 1), y = v > O.iceBand ? v : 0, b = w((Math.abs(g) - O.iceAcrossLow) / (O.iceAcrossHigh - O.iceAcrossLow), 0, 1), x = w(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + O.iceBoost * b * y ** 1.5, ee = s ? 1 : e.iceBoost, te = Math.min(ee + O.iceRamp * O.dt, x), ne = Math.min(c < O.iceHold ? 1 : c < O.iceFull ? te : x, x), S = -p * ne * w(g / O.iceSlipSpeed, -1, 1), C = -m * w(_ / O.iceSlipSpeed, -1, 1), T = w(t.throttle, -1, 1), E = Math.max(-T, 0), re = w(e.vx / O.stopSpeed, -1, 1), ie = Math.max(Math.hypot(e.vx, e.vy), O.minSlipSpeed), D = e.vx / ie, ae = e.vy / ie, oe = w(ie / O.stopSpeed, 0, 1), se = Math.min(E * O.brakeForce * oe, h), ce = E * O.reverseForce * (1 - oe) * w(1 + e.vx / O.reverseSpeed, 0, 1), le = w(Math.max(T, 0) * O.driveForce - ce - w(t.handbrake, 0, 1) * O.handbrakeForce * re, -h, h), ue = T > 0 ? le : 0, fe = ue * (O.iceSpin + (1 - O.iceSpin) * Math.abs(ae)), pe = fe - S * Math.sin(i), me = S * Math.cos(i) + C, he = Math.min(pe * D + me * ae, 0) * (1 - O.iceScrub), ge = Math.max(O.iceGlide * fe * Math.abs(ae) - Math.max(fe * D, 0), 0);
	pe += (ge - he) * D, me += (ge - he) * ae;
	let k = O.drag * ie * ie + (O.rolling + n.rolling) * ie, _e = pe + (le - ue) - (se + k) * D, ve = me - (se + k) * ae, ye = -Math.atan2(e.vy, e.vx), be = (e.vx * ve - e.vy * _e) / (O.mass * ie * ie), xe = de(w(i / O.iceLock, -1, 1), ye, c, l, T), Se = w(ie / O.iceSpeed, 0, 1), A = e.vx * Math.tan(i) / (O.cgToFront + O.cgToRear), Ce = (be + xe) * Se + A * (1 - Se);
	return {
		steer: i,
		forceX: _e,
		forceY: ve,
		torque: O.yawInertia * (Ce - e.yawRate) / O.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: ne
	};
}
function pe(e, t, n) {
	let r = le(e, t), [i, a, o] = ue(e, r, t, n), s = O.drag * e.vx * Math.abs(e.vx) + (O.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = O.cgToFront * i * Math.cos(r) - O.cgToRear * a, d = 0, f = 0, p = 0, m = 1;
	if (n.ice > .5) {
		let i = fe(e, t, n);
		({steer: r, forceX: c, forceY: l, torque: u} = i), d = i.side, f = i.clock, p = i.idle, m = i.boost;
	}
	let h = e.vx + O.dt * (c / O.mass + e.vy * e.yawRate), g = e.vy + O.dt * (l / O.mass - e.vx * e.yawRate), _ = e.yawRate + O.dt * u / O.yawInertia, v = e.heading + O.dt * _, y = Math.cos(v), b = Math.sin(v);
	return {
		x: e.x + O.dt * (h * y - g * b),
		y: e.y + O.dt * (h * b + g * y),
		heading: v,
		vx: h,
		vy: g,
		yawRate: _,
		steer: r,
		iceSide: d,
		iceClock: f,
		iceIdle: p,
		iceBoost: m
	};
}
function me(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + O.cgToFront * t,
		e.y + O.cgToFront * n,
		e.x - O.cgToRear * t,
		e.y - O.cgToRear * n
	];
}
function he(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var ge = class {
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
}, k = D.layout;
function _e(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[C(t, n)];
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
function ve(e, t, n) {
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
function ye(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(T(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [ve(u, o, i), ve(u, o, a)];
}
function be(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = C(a - n, r), s = C(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function xe(e, t, n = [], r = 0, i = !1) {
	let [a, o] = ye(..._e(e, k.splineSamples), k.spacing), s = a.length, c = new Float64Array(s), l = new Float64Array(s), u = new Float64Array(s), d = new Float64Array(s), f = new Float64Array(s);
	for (let e = 0; e < s; e++) {
		let t = a[C(e + 1, s)] - a[C(e - 1, s)], n = o[C(e + 1, s)] - o[C(e - 1, s)], r = E(t, n);
		c[e] = t / r, l[e] = n / r, u[e] = -l[e], d[e] = c[e], e > 0 && (f[e] = f[e - 1] + E(a[e] - a[e - 1], o[e] - o[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		apron: r,
		ice: i,
		finish: 0,
		centreX: a,
		centreY: o,
		tangentX: c,
		tangentY: l,
		normalX: u,
		normalY: d,
		distance: f,
		curvature: be(a, o, k.bendWindow),
		length: f[s - 1] + E(a[0] - a[s - 1], o[0] - o[s - 1])
	};
}
function Se(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = k.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / k.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && E(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function A(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -k.searchWindow; e <= k.searchWindow; e++) c(C(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function Ce(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = k.carLength / 2, o = k.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = A(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron || we(e, s.along);
	});
}
function we(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function Te(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function Ee(e, t, n) {
	return t === 0 ? [e * Math.cos(n), e * Math.sin(n)] : [(Math.sin(n + t * e) - Math.sin(n)) / t, (Math.cos(n) - Math.cos(n + t * e)) / t];
}
function De(e, t, n, r, i) {
	let a = [e], o = [0];
	for (let [e, n, r] of t) a.push(Math.abs(e) * n, r), o.push(Math.sign(e) / n, 0);
	a.push(n + r), o.push(0);
	let s = [], c = [], l = [], u = [], d = 0, f = 0, p = 0, m = 0;
	for (let e = 0; e < a.length; e++) {
		s.push(d), c.push(f), l.push(p), u.push(m);
		let [t, n] = Ee(a[e], o[e], f);
		p += t, m += n, d += a[e], f += a[e] * o[e];
	}
	let h = s[s.length - 1] + n, g = Math.ceil(d / k.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), x = new Float64Array(g), ee = new Float64Array(g), te = new Float64Array(g), ne = new Float64Array(g), S = 0;
	for (let e = 0; e < g; e++) {
		let t = e * k.spacing;
		for (; S + 1 < s.length && s[S + 1] <= t;) S++;
		let n = t - s[S], [r, i] = Ee(n, o[S], c[S]), a = c[S] + n * o[S];
		_[e] = l[S] + r, v[e] = u[S] + i, y[e] = Math.cos(a), b[e] = Math.sin(a), x[e] = -b[e], ee[e] = y[e], te[e] = t, ne[e] = o[S];
	}
	return {
		control: [],
		width: i,
		dirt: [],
		apron: 0,
		ice: !0,
		finish: h,
		centreX: _,
		centreY: v,
		tangentX: y,
		tangentY: b,
		normalX: x,
		normalY: ee,
		distance: te,
		curvature: ne,
		length: te[g - 1] + te[1]
	};
}
// src/race/generate.ts
var Oe = D.generate.levels;
function ke(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function Ae(e, t, n) {
	let r = e, i = xe(r, t);
	for (let e = 0; e < D.generate.easeRounds; e++) {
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
			let r = o[(n - 1 + a) % a], i = o[(n + 1) % a], s = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2, l = D.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), i = xe(r, t);
	}
	return i;
}
function je(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function Me(e, t) {
	let n = Oe[t], r = new ge(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = Ae(ke(r, n), n.width, n.minBendRadius);
		if (Se(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: je(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Ne() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: xe(e.control, Oe[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var Pe = [[0, 1]];
function Fe(e) {
	return e.kind === "dirt" ? Pe : e.kind === "road" ? e.dirt : [];
}
function Ie() {
	return D.circuits.map((e) => ({
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: xe(e.control, Oe[e.level].width, Fe(e))
	}));
}
// src/race/ice.ts
var Le = D.ice;
function Re() {
	return Le.tracks.map((e) => ({
		name: e.name,
		track: xe(e.control, Le.width, [], 0, !0)
	}));
}
function ze() {
	return Le.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: De(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var j = D.cones;
function Be(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + E(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(T(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [ve(u, s, a), ve(u, s, o)];
}
function Ve(e, t) {
	let [n, r] = Be(e, 1, t), [i, a] = Be(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function He(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= k.carLength / 2 + j.coneRadius && Math.abs(-r * o + i * a) <= k.carWidth / 2 + j.coneRadius;
}
function Ue(e, t, n) {
	let r = [], i = k.carLength / 2 + k.carWidth / 2 + j.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || He(e, a, n) && r.push(a));
	return r;
}
function We() {
	return j.lots.map(({ name: e, width: t, minBendRadius: n, control: r }) => {
		let i = xe(r, t, [], j.apron), [a, o] = Ve(i, j.coneGap);
		return {
			name: e,
			track: i,
			minBendRadius: n,
			conesX: a,
			conesY: o
		};
	});
}
function Ge(e, t) {
	let n = Math.sign(t);
	return [n * (Math.sin(e + t) - Math.sin(e)), n * (Math.cos(e) - Math.cos(e + t))];
}
function Ke(e, t, n, r, i) {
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
function qe(e, t) {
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
		let [n, r] = Ge(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(Math.cos(u[t] + e)), p.push(Math.sin(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = Ke(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Ge(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Ge(i, e);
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
	let ne = g.length, S = .5 * Math.atan2(2 * x / ne, ee / ne - te / ne), C = Math.cos(S), w = Math.sin(S), T = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [C * n + w * r, C * r - w * n];
	}), E = 0;
	return T.forEach(([, e], t) => {
		e < T[E][1] && (E = t);
	}), [...T.slice(E), ...T.slice(0, E)];
}
function Je(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function Ye(e, t, n, r) {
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
function Xe(e, t = j.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, Ye(n, r, s, c));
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
function Ze(e, t = j.bends) {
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
function Qe(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || Je(e, t.straightRadius) > t.mostStraight || Ze(e).length > 0 || Se(e, t.minBendRadius).length > 0 ? !1 : Xe(e) >= j.symmetry.leastGap;
}
function $e(e) {
	let t = j.random, n = new ge(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = qe(n, t);
		if (i === void 0) continue;
		let a = xe(i, r, [], j.apron);
		if (Qe(a, t)) {
			let [n, r] = Ve(a, j.coneGap);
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
var M = D.driftScore;
function et() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function tt(e) {
	return oe(e) > M.driftingShare && Math.abs(e.vx) > M.minSpeed;
}
function nt(e) {
	return Math.min(1 + Math.floor(e * O.dt / M.stepSeconds), M.most);
}
function rt(e, t) {
	return !t && e.run > 0 && e.lapse < M.switchSeconds / O.dt;
}
function it(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + M.rate * O.dt * nt(t)
		};
	}
	return rt(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function at(e, t) {
	return e - t;
}
// src/race/surface.ts
var ot = D.surface, st = [
	ot.asphalt,
	ot.dirt,
	ot.grass,
	ot.ice,
	ot.snow
];
function ct(e, t) {
	let n = C(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function lt(e, t) {
	return e.ice ? ot.ice.grip : ct(e, t) ? ot.dirt.grip : ot.asphalt.grip;
}
function ut(e, t) {
	let n = Math.abs(t.offset) > e.width / 2 || we(e, t.along);
	return e.ice ? n ? 4 : 3 : e.apron > 0 ? 0 : n ? 2 : +!!ct(e, t.along);
}
function dt(e, t, n, r) {
	let [i, a, o, s] = me(t), c = st[ut(e, A(e, i, a, n))], l = st[ut(e, A(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2,
		traction: (l.traction ?? l.grip) * r,
		ice: +!!l.ice
	};
}
// src/race/observe.ts
var ft = D.observe, pt = 7 + ft.rayAngles.length + ft.bendsAhead.length + 3;
function mt(e, t, n) {
	return C(t + T(n / e.distance[1]), e.centreX.length);
}
function ht(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = C(t.sample + n, a);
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
function gt(e, t, n) {
	let { car: r } = t, i = A(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = C(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / ft.speedScale,
		r.vy / ft.sideSpeedScale,
		r.yawRate / ft.yawRateScale,
		he(r),
		r.steer / O.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = ht(e, t, ft.rayAngles, ft.rayLength).map((e) => e / ft.rayLength), l = ft.bendsAhead.map((n) => e.curvature[mt(e, t.sample, n)] * ft.bendScale), u = dt(e, r, t.sample, n), d = lt(e, e.distance[mt(e, t.sample, ft.gripAhead)]);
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
var _t = 3;
function vt(e, t) {
	let n = [
		pt,
		...t,
		_t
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
function yt(e, t) {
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
function bt(e) {
	return {
		steer: w(e[0], -1, 1),
		throttle: w(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function xt(e, t, n, r) {
	return bt(yt(e, gt(t, n, r)));
}
function St(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = xt(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Ct = 200;
function wt(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Ct)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Tt(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var Et = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = wt(n);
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
}, Dt = "http://www.w3.org/2000/svg", Ot = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function kt(e) {
	let t = e.createElementNS(Dt, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(Dt, "path");
	return n.setAttribute("d", Ot), t.append(n), t;
}
// src/race/control.ts
var At = D.control, jt = At.ice;
function Mt(e) {
	return C(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Nt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(At.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = C(t + s, r), c = lt(e, e.distance[a]) * n * O.grip * O.gravity * At.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * At.brakeDecel * (s * i)));
	}
	return o;
}
function Pt(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(jt.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = C(t + o, n), s = Math.sqrt(jt.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * jt.brakeDecel * (o * r)));
	}
	return a;
}
function Ft(e, t) {
	let n = t.car, r = e.centreX.length, i = Math.hypot(n.vx, n.vy), a = w(jt.lookaheadTime * i, jt.lookaheadMin, jt.lookaheadMax), o = C(t.sample + T(a / e.distance[1]), r), s = n.heading + Math.atan2(n.vy, n.vx), c = Mt(Math.atan2(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = w(jt.aimGain * c, -jt.mostAngle, jt.mostAngle), u = Mt(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < jt.straight, p = Math.abs(d) > jt.releaseBand || Math.abs(u) < jt.straight;
	return {
		steer: f ? w(jt.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: w(jt.speedGain * (Pt(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function It(e, t, n) {
	if (e.ice) return Ft(e, t);
	let r = t.car, i = e.centreX.length, a = w(At.lookaheadTime * Math.abs(r.vx), At.lookaheadMin, At.lookaheadMax), o = C(t.sample + T(a / e.distance[1]), i), s = r.heading + he(r), c = Mt(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = O.cgToFront + O.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = A(e, r.x, r.y, t.sample).offset, f = w(u / (O.maxSteer / (1 + (r.vx / O.steerSpeed) ** 2)) - At.offsetGain * d, -1, 1), p = w(At.speedGain * (Nt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(he(r)) > At.slideSlip && (p = Math.min(p, At.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Lt(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: ae(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Rt(e) {
	return e.lapSteps >= 0;
}
function zt(e) {
	return !Rt(e) && !e.disqualified;
}
function Bt(e, t, n) {
	return C(n - t + e.length / 2, e.length) - e.length / 2;
}
function Vt(e, t, n, r, i = 1) {
	let a = pe(t.car, n, dt(e, t.car, t.sample, r)), o = A(e, a.x, a.y, t.sample), s = zt(t), c = s ? t.progress + Bt(e, t.along, o.along) : t.progress, l = t.disqualified || s && Ce(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= Te(e, i);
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
var Ht = [
	1,
	2,
	3,
	5
], Ut = .7, Wt = .5, Gt = 8e3, Kt = (() => {
	let e = k.carLength * .3, t = k.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), qt = Math.tan(Math.PI / (2 * O.tyreShape)) / O.tyreStiffness;
function Jt(e, t, n = It, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: Lt(e),
		ghost: Lt(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: Kt.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: et(),
		ghostDrift: et()
	};
}
function N(e, t = 1) {
	return Rt(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * O.dt >= 180 * t ? "out of time" : "racing";
}
function Yt(e) {
	return N(e.you, e.laps) !== "racing" && N(e.ghost, e.laps) !== "racing";
}
function Xt(e) {
	return tt(e.car) && zt(e);
}
function Zt(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > M.minSpeed, i = Xt(e.you), a = i || rt(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), O.minSlipSpeed), s = Math.atan2(n.vy + O.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > qt;
	return [
		c,
		c,
		a,
		a
	];
}
function Qt(e, t) {
	let n = N(e.you, e.laps) === "racing" ? Zt(e, t) : Kt.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = Kt[t], s = r.x + n * i - o * a, c = r.y + n * a + o * i, l = e[e.length - 1];
			if (l !== void 0 && !l.gap && Math.hypot(s - l.x, c - l.y) < Wt) return;
			e.push({
				x: s,
				y: c,
				gap: !1
			}), e.length > Gt && e.splice(0, e.length - Gt);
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
function $t(e, t) {
	Qt(e, t);
	let n = Xt(e.you) && N(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = it(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = it(e.ghostDrift, Xt(e.ghost) && N(e.ghost, e.laps) === "racing");
}
function en(e) {
	return e.reduce((e, t) => e + t, 0);
}
function tn(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = j.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = j.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * j.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function nn(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - j.knock.friction * O.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * O.dt, t.y += t.vy * O.dt, t.angle += t.launch > 0 ? t.spin * n * O.dt / t.launch : 0;
	}
}
function rn(e) {
	let t = e.lot;
	if (t !== void 0) {
		nn(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (N(n, e.laps) === "racing") for (let a of Ue(t, r, n.car)) r[a] = 1, i && e.flights.set(a, tn(n, t.conesX[a], t.conesY[a]));
	}
}
function an(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = N(e.you, i) === "out of time" || Rt(e.you) ? a : t;
	e.you = Vt(n, e.you, o, r, i);
	let s = zt(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Vt(n, e.ghost, s, r, i), e.steps += 1, $t(e, o), rn(e);
}
function on(e) {
	return e.steps * O.dt;
}
function sn(e) {
	return Rt(e) ? e.lapSteps * O.dt : void 0;
}
function cn(e, t) {
	return Math.min(Math.max(t.progress / Te(e.track, e.laps), 0), 1);
}
function ln(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function un(e, t, n, r = 0) {
	let i = sn(e);
	if (i !== void 0) return (n ? at(i, t.bonus) : i) + r * j.penalty;
}
function dn(e, t) {
	return un(e.you, e.yourDrift, t, en(e.yourCones));
}
function fn(e, t) {
	return un(e.ghost, e.ghostDrift, t, en(e.ghostCones));
}
function pn(e, t) {
	let n = dn(e, t);
	if (n === void 0) return !1;
	if (N(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * O.dt + en(e.ghostCones) * j.penalty;
		return !t && n < r;
	}
	let r = fn(e, t);
	return r === void 0 || n < r;
}
function mn(e, t, n = !1, r = It, i = 1, a = void 0) {
	let o = Jt(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; N(o.ghost, i) === "racing";) an(o, s);
	return fn(o, n);
}
function hn(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + C(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function gn() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function _n(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function vn(e) {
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
function yn(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var bn = [
	"ppo",
	"imitation",
	"rule"
], xn = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Sn(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo-race", "ppo-all"] : [e];
}
function Cn(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of bn.slice(bn.indexOf(r))) {
		let r = Sn(c, n), l = r.length === 0 ? [It] : r.map((e) => i[e]), u = !1, d;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = mn(e, t, n, r, a, o);
			if (c === "rule") return {
				name: c,
				driver: r,
				lap: i,
				offTrack: s
			};
			i !== void 0 && (d === void 0 || !n && d.lap !== void 0 && i < d.lap) && (d = {
				name: c,
				driver: r,
				lap: i,
				offTrack: s
			});
		}
		if (d !== void 0) return d;
		u && l.every((e) => e !== void 0) && s.push(c);
	}
	throw Error("The rule driver is always last, so a ghost is always picked.");
}
// src/drift/trophies.ts
var wn = [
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
function Tn(e) {
	return e.startsWith("ice:") ? wn.slice(0, 1) : wn;
}
function En(e, t) {
	return wn.find((n) => n.wet === e && n.drift === t);
}
function Dn(e, t) {
	return t ? void 0 : e;
}
function On(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function kn(e, t) {
	return `${e}|${t.id}|all`;
}
function An(e) {
	return `${e}|gold`;
}
function jn(e, t, n) {
	return e ? [t, ...n] : [];
}
function Mn(e, t, n, r) {
	return {
		ghosts: r.filter((r) => e.award(On(t, n, r))),
		silver: bn.every((r) => e.has(On(t, n, r))) && e.award(kn(t, n)),
		gold: Tn(t).every((n) => e.has(kn(t, n))) && e.award(An(t))
	};
}
// src/drift/impact.ts
var Nn = {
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
function Pn(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function Fn(e, t) {
	let n = (e - 1) / (M.most - 1);
	return {
		hold: 0,
		flash: .15 + .2 * n,
		colour: t,
		shake: 1.5 + 2.5 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var P = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (M.most - 1) * M.stepSeconds,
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
function In(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-P.settle * e) * Math.cos(2 * Math.PI * P.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var Ln = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: P.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		if (this.hold = Math.max(0, this.hold - e), this.calm = n.calm, this.winAge !== void 0) {
			let t = this.winding();
			this.winAge = Math.min(this.winAge + e, P.windup + 10), t && !this.winding() ? this.hit(Nn.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, P.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > P.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < P.ringLife), this.shakeLeft *= Math.exp(-P.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * O.dt,
			level: n.driftMode && i.run > 0 ? nt(i.run) : 1,
			cones: en(r.yourCones),
			state: N(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = P.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= P.leastBanked ? this.hit(Pn(this.charge.level, this.charge.colour), n) : this.charge.fading = P.fizzle), t.level > e.level && this.hit(Fn(t.level, P.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= P.coneGap && (this.lastCone = 0, this.hit(Nn.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(Nn.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(Nn.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(Nn.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / P.fullCharge, 1), this.charge.colour = P.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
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
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / P.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < P.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	zoom() {
		if (this.calm || this.winAge === void 0) return 1;
		if (this.winding()) {
			let e = this.windup(), t = e * e * (3 - 2 * e);
			return 1 - (1 - P.pullOut) * t;
		}
		let e = this.winAge - P.windup;
		if (e < P.punchIn) {
			let t = 1 - (1 - e / P.punchIn) ** 3;
			return P.pullOut + (1 + P.punch - P.pullOut) * t;
		}
		let t = e - P.punchIn;
		return 1 + P.punch * Math.exp(-P.punchSettle * t) * Math.cos(2 * Math.PI * P.punchWobble * t);
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - P.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return In(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / P.fizzle : 1, [c, l] = P.chargeRadius, [u, d] = P.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(P.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + P.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = Nn.win.colour, e.fillStyle = Nn.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
				let r = n.age / P.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = P.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / P.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: P.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function Rn(e, t) {
	let n = N(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (pn(e, t)) return "win";
	if (Yt(e)) return dn(e, t) === fn(e, t) ? "tie" : "lose";
}
var zn = {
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
}, Bn = .35;
function Vn(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function Hn(e, t, n, r, i = !1) {
	let { text: a, colour: o } = zn[t], s = 1 - (1 - Math.min(n / Bn, 1)) ** 3, { y: c, fontSize: l } = Vn(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : In(n, .3);
	e.scale(d, f), e.lineJoin = "round", e.lineWidth = Math.max(4, u / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/medals.ts
var F = {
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
function Un(e) {
	let { y: t, fontSize: n } = Vn(e);
	return t + n / 2 + F.gap;
}
function Wn(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function Gn(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function Kn(e, t, n, r, i, a, o = 1) {
	let s = F.looks[t.kind], c = t.kind === "gold" ? F.goldRadius : F.radius, l = a ? n - F.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / F.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / F.drop, 1) : a ? Math.min(n / (F.drop / 2), 1) : 1, e.translate(0, -F.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * F.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : In(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = F.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, Wn(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < F.glint) {
		e.save(), e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.clip();
		let t = -c * 1.6 + c * 3.2 * l / F.glint;
		e.globalAlpha *= .7, e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(t - c * .25, -c), e.lineTo(t + c * .05, -c), e.lineTo(t - c * .35, c), e.lineTo(t - c * .65, c), e.closePath(), e.fill(), e.restore();
	}
	if (e.restore(), !i && !a && l < F.sparkle) {
		let t = l / F.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.strokeStyle = s.light, e.lineWidth = 4 * (1 - t) + 1, e.beginPath(), e.arc(0, 0, c * (1 + 1.6 * t), 0, 2 * Math.PI), e.stroke(), e.restore();
	}
	if (!i && l > 0 && l < F.sparkle) {
		let t = l / F.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.fillStyle = s.light;
		for (let n = 0; n < 8; n++) {
			let r = n * Math.PI / 4 + .3, i = c * (1.1 + .9 * t);
			Gn(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, F.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, F.goldRadius + 8), e.restore());
}
var qn = class {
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
		let n = this.age - F.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / F.swap), this.medals.length - 1), i = n - r * F.swap;
		if (e.save(), e.translate(t[0] / 2, Un(t) + 2 * F.goldRadius), r === 0) Kn(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) Kn(e, this.medals[r], i, this.time, !0, !1);
		else if (i < F.flip) {
			let t = Math.cos(i / F.flip * (Math.PI / 2));
			Kn(e, this.medals[r - 1], F.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - F.flip) / F.flip, 1);
			Kn(e, this.medals[r], i - F.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
};
// src/drift/trophyBoard.ts
function Jn(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, kt(e), y("span", { class: "ag-sr-only" }, i));
}
function Yn(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps. When a ghost cannot finish a track and an easier one races in its place, beating that one wins both cups. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots and ice tracks. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = Tn(a), c = t.has(An(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(Jn(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = y("tr", {}, y("th", {}, ""), ...bn.map((e) => y("th", {}, xn[e])), y("th", {}, "Silver")), d = s.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...bn.map((r) => y("td", {}, Jn(e, t.has(On(a, n, r)), "ghost", `${xn[r]}, ${n.label.toLowerCase()}`))), y("td", {}, Jn(e, t.has(kn(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, u), y("tbody", {}, ...d));
			let f = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = f === 0 ? "" : `You hold gold trophies on ${f} ${f === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/place.ts
function Xn(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function I(e, t) {
	return new ge(Xn(e, t));
}
function L(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Zn(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function Qn(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function $n(e, t, n) {
	if (e.finish === 0) return Qn(e, n, Qn(e, t));
	let r = e.centreX.length, i = new Path2D();
	for (let a = 0; a < 2 * r; a++) {
		let o = a < r ? a : 2 * r - 1 - a, s = a < r ? t : n, c = e.centreX[o] + s * e.normalX[o], l = e.centreY[o] + s * e.normalY[o];
		a === 0 ? i.moveTo(c, l) : i.lineTo(c, l);
	}
	return i.closePath(), i;
}
// src/drift/ice/banks.ts
var R = {
	out: .55,
	spacing: 1.1,
	radius: [.6, 1.25],
	shadow: .45,
	body: "#f7fafc",
	shade: "rgba(84, 116, 140, 0.3)",
	cap: .55,
	capShift: .2,
	capColour: "rgba(255, 255, 255, 0.9)",
	driftEvery: 6,
	driftLength: [6, 18],
	driftWidth: [1.5, 4],
	driftOut: [3, 34],
	drift: "rgba(120, 150, 175, 0.06)",
	ridge: 1.3
};
function er(e) {
	let t = I(e, 5), n = e.width / 2 + R.out, r = [];
	for (let i of [-1, 1]) for (let a = 0; a < e.length; a += R.spacing) {
		let [o, s] = L(e, a + t.between(-.3, .3), i * (n + t.between(-.15, .25)));
		r.push({
			x: o,
			y: s,
			r: t.between(R.radius[0], R.radius[1])
		});
	}
	return r;
}
function tr(e) {
	let t = I(e, 6), n = t.between(0, Math.PI), r = Math.round(e.length / R.driftEvery);
	return Array.from({ length: r }, () => {
		let r = t.nextFloat() < .5 ? -1 : 1, i = e.width / 2 + t.between(R.driftOut[0], R.driftOut[1]), [a, o] = L(e, t.between(0, e.length), r * i);
		return {
			x: a,
			y: o,
			rx: t.between(R.driftLength[0], R.driftLength[1]),
			ry: t.between(R.driftWidth[0], R.driftWidth[1]),
			angle: n + t.between(-.2, .2)
		};
	});
}
function nr(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function rr(e) {
	let t = er(e), n = new Path2D();
	for (let t of tr(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + R.out;
	return {
		ridge: Qn(e, -r, Qn(e, r)),
		body: nr(t, 1, 0),
		cap: nr(t, R.cap, R.capShift),
		drifts: n
	};
}
function ir(e, t) {
	e.fillStyle = R.drift, e.fill(t.drifts);
}
function ar(e, t) {
	e.save(), e.translate(R.shadow, -R.shadow), e.fillStyle = R.shade, e.strokeStyle = R.shade, e.lineWidth = R.ridge, e.stroke(t.ridge), e.fill(t.body), e.restore(), e.fillStyle = R.body, e.strokeStyle = R.body, e.lineWidth = R.ridge, e.stroke(t.ridge), e.fill(t.body), e.fillStyle = R.capColour, e.fill(t.cap);
}
// src/drift/ice/cracks.ts
var z = {
	every: 9,
	legs: [3, 7],
	leg: [.6, 1.8],
	turn: .7,
	branch: .3,
	scratchEvery: 7,
	scratchLength: [5, 16],
	wander: 1.2,
	colour: "rgba(250, 253, 255, 0.75)",
	shadow: "rgba(70, 120, 150, 0.3)",
	scratch: "rgba(255, 255, 255, 0.32)",
	width: .07,
	scratchWidth: .05,
	least: .8
};
function or(e, t, n) {
	let r = [t], i = [r], a = Math.round(e.between(z.legs[0], z.legs[1])), [o, s] = t;
	for (let t = 0; t < a; t++) {
		n += e.between(-z.turn, z.turn);
		let t = e.between(z.leg[0], z.leg[1]);
		if (o += t * Math.cos(n), s += t * Math.sin(n), r.push([o, s]), e.nextFloat() < z.branch) {
			let t = e.nextFloat() < .5 ? -1 : 1, r = [[o, s]], a = n + t * e.between(.5, 1.2), c = e.between(z.leg[0], z.leg[1]);
			r.push([o + c * Math.cos(a), s + c * Math.sin(a)]), i.push(r);
		}
	}
	return i;
}
function sr(e) {
	let t = I(e, 3), n = e.width / 2, r = Math.round(e.length / z.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = L(e, r, t.between(-n, n) * .9);
		return or(t, i, Zn(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function cr(e) {
	let t = I(e, 4), n = e.width / 2, r = Math.round(e.length / z.scratchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(z.scratchLength[0], z.scratchLength[1]), a = t.between(-n, n) * .8, o = t.between(-z.wander, z.wander), s = [];
		for (let t = 0; t <= i; t += 1) {
			let n = t / i;
			s.push(L(e, r + t, a + o * n * n));
		}
		return s;
	});
}
function lr(e) {
	let t = new Path2D();
	for (let n of e) n.forEach(([e, n], r) => r === 0 ? t.moveTo(e, n) : t.lineTo(e, n));
	return t;
}
function ur(e) {
	return {
		road: $n(e, -e.width / 2, e.width / 2),
		cracks: lr(sr(e).flat()),
		scratches: lr(cr(e))
	};
}
function dr(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = z.scratch, e.lineWidth = Math.max(z.scratchWidth, z.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(z.width, z.least * n);
	e.translate(r, -r), e.strokeStyle = z.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = z.colour, e.stroke(t.cracks), e.restore();
}
// src/drift/ice/glints.ts
var fr = {
	shift: .55,
	layers: [1.08, 1.3],
	alpha: .13,
	every: 1.6,
	bankEvery: 6,
	reach: 16,
	arm: [.5, 1.3],
	rate: [1.2, 3],
	brightest: .95,
	colour: "#ffffff"
};
function pr(e, t, n, r, i) {
	let a = n.car;
	if (ut(t, A(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - fr.shift, a.y + fr.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = fr.alpha * i;
		for (let t of fr.layers) {
			let [n, r] = [k.carLength * t, k.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function mr(e) {
	let t = I(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = L(e, n, r);
		return {
			x: i,
			y: a,
			arm: t.between(fr.arm[0], fr.arm[1]),
			rate: t.between(fr.rate[0], fr.rate[1]),
			phase: t.between(0, 2 * Math.PI)
		};
	}, i = [];
	for (let a = 0; a < Math.round(e.length / fr.every); a++) i.push(r(t.between(0, e.length), t.between(-n, n) * .9));
	for (let a of [-1, 1]) for (let o = 0; o < Math.round(e.length / fr.bankEvery); o++) i.push(r(t.between(0, e.length), a * (n + .6)));
	return i;
}
function hr(e, t, n, r) {
	let i = 1 - Math.hypot(e.x - t, e.y - n) / fr.reach;
	if (i <= 0) return 0;
	let a = Math.sin(e.phase + 2 * Math.PI * e.rate * r);
	return Math.sqrt(i) * Math.max(0, a);
}
var gr = class {
	constructor() {
		_(this, "track", void 0), _(this, "all", []), _(this, "time", 0), _(this, "car", [0, 0]), _(this, "on", !1);
	}
	advance(e, t, n) {
		let { track: r, you: i } = n.session;
		this.on = r.ice && !n.calm, this.on && (r !== this.track && (this.track = r, this.all = mr(r)), this.time += e, this.car = [i.car.x, i.car.y]);
	}
	drawWorld(e, t) {
		if (this.on) {
			e.save(), e.strokeStyle = fr.colour, e.fillStyle = fr.colour, e.lineCap = "round", e.lineWidth = Math.max(.07, 1.5 * t);
			for (let n of this.all) {
				let r = hr(n, this.car[0], this.car[1], this.time);
				if (r < .04) continue;
				let i = n.arm * (.5 + .5 * r), a = i * .45;
				e.globalAlpha = fr.brightest * r, e.beginPath(), e.moveTo(n.x - i, n.y), e.lineTo(n.x + i, n.y), e.moveTo(n.x, n.y - i), e.lineTo(n.x, n.y + i), e.moveTo(n.x - a, n.y - a), e.lineTo(n.x + a, n.y + a), e.moveTo(n.x - a, n.y + a), e.lineTo(n.x + a, n.y - a), e.stroke(), e.beginPath(), e.arc(n.x, n.y, Math.max(.08, 1.5 * t), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {}
}, _r = {
	radius: 45,
	least: 6,
	out: 2.3,
	size: .25,
	leastPixels: 3.4,
	shadow: 1.8,
	pole: "#f26b1d",
	edge: "#3a1a06",
	band: "#f8f4ee",
	shade: "rgba(52, 72, 88, 0.35)",
	flag: [1.5, .95],
	flagPixels: 14,
	cloth: "#e2402a",
	stripe: "#fff3e6"
};
function vr(e) {
	let t = e.centreX.length, n = (n) => Math.abs(e.curvature[(n % t + t) % t]) > 1 / _r.radius, r = 0;
	for (; r < t && n(r);) r++;
	if (r === t) return [];
	let i = [], a = Math.ceil(_r.least / (e.length / t));
	for (let o = 0; o < t; o++) {
		let s = r + o;
		if (!n(s) || n(s - 1)) continue;
		let c = s, l = s;
		for (; n(c + 1) && c + 1 < r + t && (c++, Math.abs(e.curvature[c % t]) > Math.abs(e.curvature[l % t]) && (l = c), Math.sign(e.curvature[c % t]) === Math.sign(e.curvature[s % t])););
		c - s + 1 >= a && i.push([
			s % t,
			l % t,
			c % t
		]);
	}
	return i;
}
function yr(e) {
	let t = e.width / 2 + _r.out, n = (n, r, i) => ({
		x: e.centreX[n] + r * t * e.normalX[n],
		y: e.centreY[n] + r * t * e.normalY[n],
		apex: i,
		sample: n,
		side: r
	});
	return vr(e).flatMap(([t, r, i]) => {
		let a = Math.sign(e.curvature[r]);
		return [
			n(t, -a, !1),
			n(r, a, !0),
			n(i, -a, !1)
		];
	});
}
function br(e) {
	return {
		poles: yr(e),
		wind: I(e, 12).between(0, 2 * Math.PI)
	};
}
function xr(e, t, n) {
	let r = Math.max(_r.size, _r.leastPixels * n), i = Math.max(1, _r.flagPixels * n / _r.flag[0]), [a, o] = [_r.flag[0] * i, _r.flag[1] * i];
	e.save(), e.lineCap = "round", e.strokeStyle = _r.shade, e.lineWidth = r * 1.4, e.beginPath();
	for (let n of t.poles) e.moveTo(n.x, n.y), e.lineTo(n.x + _r.shadow * Math.SQRT1_2, n.y - _r.shadow * Math.SQRT1_2);
	e.stroke();
	let [s, c] = [Math.cos(t.wind), Math.sin(t.wind)];
	for (let n of t.poles) {
		if (!n.apex) continue;
		let t = n.x + a * s, r = n.y + a * c, [i, l] = [-c * (o / 2), o / 2 * s];
		e.fillStyle = _r.cloth, e.beginPath(), e.moveTo(n.x + i, n.y + l), e.lineTo(t, r), e.lineTo(n.x - i, n.y - l), e.closePath(), e.fill(), e.fillStyle = _r.stripe, e.beginPath(), e.moveTo(n.x + .45 * a * s + .55 * i, n.y + .45 * a * c + .55 * l), e.lineTo(n.x + .6 * a * s + .4 * i, n.y + .6 * a * c + .4 * l), e.lineTo(n.x + .6 * a * s - .4 * i, n.y + .6 * a * c - .4 * l), e.lineTo(n.x + .45 * a * s - .55 * i, n.y + .45 * a * c - .55 * l), e.closePath(), e.fill();
	}
	let l = new Path2D(), u = new Path2D();
	for (let e of t.poles) l.moveTo(e.x + r, e.y), l.arc(e.x, e.y, r, 0, 2 * Math.PI), u.moveTo(e.x + r * .45, e.y), u.arc(e.x, e.y, r * .45, 0, 2 * Math.PI);
	e.fillStyle = _r.pole, e.fill(l), e.strokeStyle = _r.edge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(l), e.fillStyle = _r.band, e.fill(u), e.restore();
}
// src/drift/ice/shore.ts
var B = {
	bins: 120,
	smooth: 6,
	margin: 14,
	past: 4,
	extra: 10,
	land: "#eef3f6",
	line: "rgba(92, 106, 116, 0.45)",
	lineWidth: .7,
	treeEvery: 1.5,
	treeOut: [2, 60],
	treeRadius: [1.4, 3.2],
	needles: ["#22402f", "#2f5a3f"],
	treeSnow: "rgba(250, 252, 255, 0.85)",
	shadow: "rgba(52, 72, 88, 0.22)",
	fall: .8,
	rockEvery: 22,
	rockSpread: 3,
	rockRadius: [.6, 1.8],
	rock: "#7f8a93",
	rockSnow: "rgba(250, 252, 255, 0.9)",
	jettyWidth: 2,
	jettyReach: 12,
	plank: "#8a6743",
	plankLine: "rgba(52, 36, 22, 0.55)",
	huts: 2,
	hutSize: [2.6, 3.4],
	hutClear: 9,
	hutApart: 25,
	roof: ["#a8473a", "#83352b"],
	hole: "#4a7593"
};
function Sr(e) {
	let t = I(e, 7), n = e.centreX.length, r = 0, i = 0;
	for (let t = 0; t < n; t++) r += e.centreX[t] / n, i += e.centreY[t] / n;
	let a = B.bins, o = Array(a).fill(0), s = e.width / 2 + B.margin;
	for (let t = 0; t < n; t++) for (let n of [
		-1,
		0,
		1
	]) {
		let c = e.centreX[t] + n * s * e.normalX[t] - r, l = e.centreY[t] + n * s * e.normalY[t] - i, u = Math.floor((Math.atan2(l, c) + Math.PI) / (2 * Math.PI) * a) % a;
		for (let e of [
			-1,
			0,
			1
		]) o[(u + e + a) % a] = Math.max(o[(u + e + a) % a], Math.hypot(c, l));
	}
	let c = o.map((e) => e + B.past), l = c.map((e) => e + t.between(0, B.extra));
	for (let e = 0; e < B.smooth; e++) l = l.map((e, t) => {
		let n = (l[(t - 1 + a) % a] + l[t] + l[(t + 1) % a]) / 3;
		return Math.max(n, c[t]);
	});
	let u = l.map((e, t) => {
		let n = (t + .5) / a * 2 * Math.PI - Math.PI;
		return [r + e * Math.cos(n), i + e * Math.sin(n)];
	});
	return {
		cx: r,
		cy: i,
		points: u
	};
}
function Cr(e, t, n) {
	let r = !1, i = e.points;
	for (let e = 0, a = i.length - 1; e < i.length; a = e++) {
		let [o, s] = i[e], [c, l] = i[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function wr(e, t, n) {
	let r = e.points, i = (t % 1 + 1) % 1 * r.length, [a, o] = r[Math.floor(i) % r.length], [s, c] = r[(Math.floor(i) + 1) % r.length], l = i - Math.floor(i), u = a + (s - a) * l, d = o + (c - o) * l, f = Math.hypot(u - e.cx, d - e.cy);
	return [u + (u - e.cx) / f * n, d + (d - e.cy) / f * n];
}
function Tr(e) {
	return e.points.reduce((t, [n, r], i) => {
		let [a, o] = e.points[(i + 1) % e.points.length];
		return t + Math.hypot(a - n, o - r);
	}, 0);
}
function Er(e, t) {
	let n = I(e, 8), r = Math.round(Tr(t) / B.treeEvery), [i, a] = B.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = wr(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(B.treeRadius[0], B.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function Dr(e, t) {
	let n = I(e, 9), r = Math.round(Tr(t) / B.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = wr(t, r + n.between(-.004, .004), n.between(-B.rockSpread, B.rockSpread));
			Math.abs(A(e, a, o).offset) < e.width / 2 + B.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(B.rockRadius[0], B.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function Or(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(A(e, i, a).offset) - e.width / 2 - B.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(B.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function kr(e, t) {
	let n = I(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < B.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		Cr(t, o, s) && (Math.abs(A(e, o, s).offset) < e.width / 2 + B.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < B.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(B.hutSize[0], B.hutSize[1]),
			angle: n.between(0, Math.PI)
		}));
	}
	return a;
}
function Ar(e, t, n, r, i, a) {
	for (let o = 0; o <= 2 * a; o++) {
		let s = i + o * Math.PI / a, c = o % 2 == 0 ? r : r * .62;
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function jr(e, t, n, r, i, a) {
	for (let o = 0; o <= a; o++) {
		let s = i + o * 2 * Math.PI / a, c = r * (.75 + .25 * Math.sin(3 * s + i * 5));
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function Mr(e) {
	let t = Sr(e), n = new Path2D();
	t.points.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t)), n.closePath();
	let r = new Path2D(), i = 5e3;
	r.rect(t.cx - i, t.cy - i, 2 * i, 2 * i), r.addPath(n);
	let a = new Path2D(), o = [new Path2D(), new Path2D()], s = new Path2D();
	for (let n of Er(e, t).sort((e, t) => t.y - e.y)) {
		let e = B.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), Ar(o[0], n.x, n.y, n.r, n.angle, 9), Ar(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), Ar(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of Dr(e, t)) {
		let e = B.fall * n.r * .6;
		a.moveTo(n.x + e + n.r, n.y - e), a.arc(n.x + e, n.y - e, n.r, 0, 2 * Math.PI), jr(c, n.x, n.y, n.r, n.angle, 7), jr(l, n.x - .22 * n.r, n.y + .22 * n.r, n.r * .55, n.angle, 6);
	}
	return {
		land: r,
		line: n,
		shadows: a,
		needles: o,
		treeSnow: s,
		rocks: c,
		rockSnow: l,
		jetty: Or(e, t),
		huts: kr(e, t)
	};
}
function Nr(e, t, n) {
	let r = B.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = B.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = B.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = B.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function Pr(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = B.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = B.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = B.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = B.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = B.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function Fr(e, t, n) {
	e.fillStyle = B.land, e.fill(t.land, "evenodd"), e.strokeStyle = B.line, e.lineWidth = Math.max(B.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = B.shadow, e.fill(t.shadows), e.fillStyle = B.rock, e.fill(t.rocks), e.fillStyle = B.rockSnow, e.fill(t.rockSnow), e.fillStyle = B.needles[0], e.fill(t.needles[0]), e.fillStyle = B.needles[1], e.fill(t.needles[1]), e.fillStyle = B.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && Nr(e, t.jetty, n);
	for (let n of t.huts) Pr(e, n);
}
// src/drift/ice/depth.ts
var Ir = {
	stops: [
		[0, "rgba(24, 76, 120, 0.45)"],
		[.55, "rgba(40, 96, 140, 0.22)"],
		[.82, "rgba(255, 255, 255, 0)"],
		[1, "rgba(255, 255, 255, 0.28)"]
	],
	margin: 10
};
function Lr(e) {
	let t = e.centreX.length, n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e.centreX[i] / t, r += e.centreY[i] / t;
	let i = 0;
	for (let a = 0; a < t; a++) i = Math.max(i, Math.hypot(e.centreX[a] - n, e.centreY[a] - r));
	return {
		cx: n,
		cy: r,
		reach: i + e.width / 2 + Ir.margin
	};
}
function Rr(e) {
	return {
		...Lr(e),
		road: $n(e, -e.width / 2, e.width / 2)
	};
}
function zr(e, t) {
	let n = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.reach);
	for (let [e, t] of Ir.stops) n.addColorStop(e, t);
	e.save(), e.fillStyle = n, e.fill(t.road, "evenodd"), e.restore();
}
// src/drift/ice/lake.ts
var Br = {
	colour: "#c3e0ee",
	patch: "rgba(96, 150, 186, 0.055)",
	sheen: "rgba(255, 255, 255, 0.22)",
	patchEvery: 14,
	patchLength: [3, 9],
	patchWidth: [1.5, 4],
	rings: [
		1,
		.86,
		.72,
		.58,
		.44,
		.3
	],
	lobes: 3,
	sheenEvery: 45,
	sheenLength: [18, 50],
	sheenWidth: [.4, 1.4]
};
function Vr(e) {
	let t = I(e, 1), n = e.width / 2, r = Math.round(e.length / Br.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(Br.patchLength[0], Br.patchLength[1]), o = t.between(Br.patchWidth[0], Br.patchWidth[1]);
		return Array.from({ length: Br.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = L(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: Zn(e, r + n)
			};
		});
	}).flat();
}
function Hr(e) {
	let t = I(e, 2), n = e.width / 2, r = Math.round(e.length / Br.sheenEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(Br.sheenWidth[0], Br.sheenWidth[1]);
		return {
			from: r,
			to: r + t.between(Br.sheenLength[0], Br.sheenLength[1]),
			offset: t.between(-(n - i), n - i),
			width: i
		};
	});
}
function Ur(e) {
	let t = $n(e, -e.width / 2, e.width / 2), n = Vr(e);
	return {
		road: t,
		rings: Br.rings.map((e) => {
			let t = new Path2D();
			for (let r of n) {
				let [n, i] = [r.rx * e, r.ry * e];
				t.moveTo(r.x + n * Math.cos(r.angle), r.y + n * Math.sin(r.angle)), t.ellipse(r.x, r.y, n, i, r.angle, 0, 2 * Math.PI);
			}
			return t;
		}),
		sheen: Hr(e).map((t) => {
			let n = new Path2D();
			for (let r = t.from; r <= t.to; r += 2) {
				let [i, a] = L(e, r, t.offset);
				r === t.from ? n.moveTo(i, a) : n.lineTo(i, a);
			}
			return {
				path: n,
				width: t.width
			};
		})
	};
}
function Wr(e, t) {
	e.save(), e.fillStyle = Br.colour, e.fill(t.road, "evenodd"), e.clip(t.road, "evenodd"), e.fillStyle = Br.patch;
	for (let n of t.rings) e.fill(n);
	e.strokeStyle = Br.sheen, e.lineCap = "round", e.lineJoin = "round";
	for (let { path: n, width: r } of t.sheen) e.lineWidth = r, e.stroke(n);
	e.restore();
}
// src/drift/road/asphalt.ts
var V = {
	gain: 90,
	edge: 1.6,
	smooth: [6, 8],
	width: 2.4,
	rubber: "rgba(8, 10, 12, 0.16)",
	patchEvery: 45,
	patchLength: [3, 8],
	patchWidth: [1.5, 3.5],
	patch: "rgba(255, 255, 255, 0.035)",
	seamEvery: 32,
	seam: .08,
	seamColour: "rgba(10, 12, 14, 0.22)",
	slots: 4,
	slotGap: 7,
	slotWidth: 2.6,
	slotDepth: 1.4,
	paint: .18,
	paintColour: "rgba(236, 240, 244, 0.8)"
};
function Gr(e, t) {
	let n = e.length, r = Math.ceil(3 * t), i = Array.from({ length: 2 * r + 1 }, (e, n) => Math.exp(-((n - r) ** 2) / (2 * t * t))), a = i.reduce((e, t) => e + t, 0), o = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let s = 0;
		for (let a = -r; a <= r; a++) s += i[a + r] * e[((t + a) % n + n) % n];
		o[t] = s / a;
	}
	return o;
}
function Kr(e) {
	let t = e.length / e.centreX.length, n = Gr(e.curvature, V.smooth[0] / t), r = e.width / 2 - V.edge;
	return Gr(n.map((e) => Math.max(-r, Math.min(r, V.gain * e))), V.smooth[1] / t);
}
function qr(e, t, n, r, i) {
	let [a, o] = L(e, t, n), s = e.centreX.length, c = (Math.round(t / e.length * s) % s + s) % s, [l, u, d, f] = [
		e.tangentX[c],
		e.tangentY[c],
		e.normalX[c],
		e.normalY[c]
	], [p, m] = [r / 2, i / 2];
	return [
		[a - p * l - m * d, o - p * u - m * f],
		[a + p * l - m * d, o + p * u - m * f],
		[a + p * l + m * d, o + p * u + m * f],
		[a - p * l + m * d, o - p * u + m * f]
	];
}
function Jr(e) {
	let t = I(e, 30), n = [];
	for (let r = t.between(0, V.patchEvery); r < e.length; r += V.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(V.patchLength[0], V.patchLength[1]), o = t.between(V.patchWidth[0], V.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(qr(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function Yr(e, t = !1) {
	let n = [];
	for (let r = 0; r < V.slots; r++) {
		let i = e.length - (r + 1) * V.slotGap;
		(t || !ct(e, i) && !ct(e, i - V.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
	}
	return n;
}
function Xr(e) {
	let t = e.centreX.length, n = Kr(e), r = new Path2D();
	for (let i = 0; i <= t; i++) {
		let a = i % t, o = e.centreX[a] + n[a] * e.normalX[a], s = e.centreY[a] + n[a] * e.normalY[a];
		i === 0 ? r.moveTo(o, s) : r.lineTo(o, s);
	}
	let i = new Path2D();
	for (let t of Jr(e)) {
		i.moveTo(...t[0]);
		for (let e of t.slice(1)) i.lineTo(...e);
		i.closePath();
	}
	let a = new Path2D(), o = e.width / 2, s = I(e, 31);
	for (let t = s.between(0, V.seamEvery); t < e.length; t += V.seamEvery) {
		let n = t + s.between(-6, 6);
		a.moveTo(...L(e, n, o)), a.lineTo(...L(e, n, -o));
	}
	let c = new Path2D();
	for (let [t, n] of Yr(e)) {
		let r = t - V.slotDepth, [i, a] = [n + V.slotWidth / 2, n - V.slotWidth / 2];
		c.moveTo(...L(e, r, i)), c.lineTo(...L(e, t, i)), c.lineTo(...L(e, t, a)), c.lineTo(...L(e, r, a));
	}
	return {
		line: r,
		patches: i,
		seams: a,
		grid: c
	};
}
function Zr(e, t, n) {
	e.save(), e.fillStyle = V.patch, e.fill(t.patches), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = V.rubber, e.lineWidth = V.width, e.stroke(t.line), e.lineCap = "butt", e.strokeStyle = V.seamColour, e.lineWidth = Math.max(V.seam, .6 * n), e.stroke(t.seams), e.lineJoin = "miter", e.strokeStyle = V.paintColour, e.lineWidth = Math.max(V.paint, n), e.stroke(t.grid), e.restore();
}
// src/drift/road/dirt.ts
var H = {
	rutApart: .8,
	rut: .4,
	rutColour: "rgba(58, 42, 26, 0.35)",
	blotchArea: 14,
	blotchRadius: [.6, 2.2],
	light: "rgba(176, 142, 98, 0.16)",
	dark: "rgba(62, 44, 26, 0.14)",
	stoneArea: 2.2,
	stoneRadius: [.06, .16],
	stone: "rgba(196, 184, 166, 0.75)",
	stoneDark: "rgba(66, 54, 42, 0.7)",
	fade: 6,
	fadeSteps: 10,
	fadeColour: [
		125,
		97,
		65
	],
	clods: 28,
	clodReach: 12,
	clodRadius: [.08, .3]
};
function Qr(e) {
	let t = e.centreX.length;
	return e.dirt.map(([e, n]) => {
		let r = Math.floor(e * t), i = Math.ceil(n * t);
		i < r && (i += t);
		let a = Math.min(t, i - r);
		return {
			first: r % t,
			count: a,
			open: a < t
		};
	});
}
function $r(e) {
	return Qr(e).some((e) => !e.open);
}
function ei(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function ti(e) {
	let t = I(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of Qr(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / H.blotchArea; n++) {
			let r = t.between(H.blotchRadius[0], H.blotchRadius[1]), [a, o] = ei(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / H.stoneArea; n++) {
			let r = t.between(H.stoneRadius[0], H.stoneRadius[1]), [i, o] = ei(e, t, s, c, .3);
			a[n % 2].push({
				x: i,
				y: o,
				r
			});
		}
		if (l) for (let [i, a, l] of [[
			s + c,
			1,
			1
		], [
			s,
			-1,
			.35
		]]) for (let s = 0; s < H.clods * l; s++) {
			let s = H.clodReach * t.nextFloat() ** 2, c = ((i + a * Math.round(s / n)) % r + r) % r, l = t.between(-(e.width / 2 - .4), e.width / 2 - .4);
			o.push({
				x: e.centreX[c] + l * e.normalX[c],
				y: e.centreY[c] + l * e.normalY[c],
				r: t.between(H.clodRadius[0], H.clodRadius[1])
			});
		}
	}
	return {
		blotches: i,
		stones: a,
		clods: o
	};
}
function ni(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function ri(e) {
	let t = e.centreX.length, n = e.length / t, r = Kr(e), i = new Path2D(), a = Array.from({ length: H.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of Qr(e)) {
		for (let n of [-1, 1]) for (let a = 0; a <= c; a++) {
			let o = (s + a) % t, c = r[o] + n * H.rutApart, l = [e.centreX[o] + c * e.normalX[o], e.centreY[o] + c * e.normalY[o]];
			a === 0 ? i.moveTo(...l) : i.lineTo(...l);
		}
		if (!l) continue;
		let u = Math.max(1, Math.round(H.fade / H.fadeSteps / n));
		for (let e = 0; e < H.fadeSteps; e++) for (let [n, r] of [[s + c, 1], [s + t, -1]]) {
			a[e].moveTo(...o(n - r));
			for (let t = 0; t <= (e + 1) * u; t++) a[e].lineTo(...o(n + r * t));
		}
	}
	let { blotches: s, stones: c, clods: l } = ti(e);
	return {
		ruts: i,
		blotches: [ni(s[0]), ni(s[1])],
		stones: [ni(c[0]), ni(c[1])],
		clods: ni(l),
		fades: a
	};
}
function ii(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = H.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = H.light, e.fill(n.blotches[0]), e.fillStyle = H.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = H.rutColour, e.lineWidth = H.rut, e.stroke(n.ruts), e.fillStyle = H.stone, e.fill(n.stones[0]), e.fillStyle = H.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var U = {
	margin: 80,
	stripe: 7,
	light: "rgba(150, 200, 120, 0.07)",
	patchArea: 450,
	patchRadius: [2.5, 7],
	patch: "rgba(12, 30, 14, 0.08)",
	wear: [.5, 2.2],
	wearRun: 10,
	worn: "rgba(122, 96, 60, 0.62)"
};
function ai(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - U.margin,
		maxX: n + U.margin,
		minY: r - U.margin,
		maxY: i + U.margin
	};
}
function oi(e) {
	let t = I(e, 21), n = ai(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / U.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(U.patchRadius[0], U.patchRadius[1])
	}));
}
function si(e) {
	let t = e.centreX.length, n = e.length / t, r = I(e, 22);
	return vr(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(U.wearRun / n), u = r.between(U.wear[0], U.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
		for (let e = c; e <= l; e++) {
			let r = (e - c) / Math.max(1, l - c), i = 1 + .25 * Math.sin(d + e * n * .9);
			f.push([
				e % t,
				s,
				u * Math.sin(Math.PI * r) * i
			]);
		}
		return f;
	});
}
function ci(e) {
	let t = ai(e), n = new Path2D(), r = I(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !$r(e) && t < c; t += 2 * U.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + U.stripe) * -a + c * i, s + (t + U.stripe) * i + c * a],
			[o + (t + U.stripe) * -a - c * i, s + (t + U.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of si(e)) {
		let n = ([t, n, r]) => [e.centreX[t] + n * (u + r) * e.normalX[t], e.centreY[t] + n * (u + r) * e.normalY[t]], [r, i] = t[0];
		l.moveTo(e.centreX[r] + i * u * e.normalX[r], e.centreY[r] + i * u * e.normalY[r]);
		for (let e of t) l.lineTo(...n(e));
		for (let n = t.length - 1; n >= 0; n--) {
			let [r, i] = t[n];
			l.lineTo(e.centreX[r] + i * (u - .3) * e.normalX[r], e.centreY[r] + i * (u - .3) * e.normalY[r]);
		}
		l.closePath();
	}
	return {
		stripes: n,
		patches: oi(e),
		worn: l,
		box: t
	};
}
function li(e, t) {
	e.fillStyle = U.light, e.fill(t.stripes), e.fillStyle = U.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = U.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var ui = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function di(e, t, n, r = !1) {
	e.fillStyle = ui.colour;
	for (let [i, a] of ui.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * ui.dir[0], s + t * ui.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function fi(e, t, n) {
	e.fillStyle = ui.colour;
	for (let [r, i] of ui.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * ui.dir[0], o + i * n * ui.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
			[
				[-p, -m],
				[p, -m],
				[p, m],
				[-p, m]
			].forEach(([n, r], i) => {
				let a = [t + n * d - r * f, u + n * f + r * d];
				i === 0 ? e.moveTo(...a) : e.lineTo(...a);
			}), e.closePath();
		}
		e.fill();
	}
}
// src/drift/road/farm.ts
var W = {
	wall: "#8e2f24",
	roof: ["#a3463a", "#6f2219"],
	ridge: "rgba(30, 12, 8, 0.6)",
	door: "#4a2a1a",
	tractor: [3.4, 1.9],
	tractorGap: 3,
	body: "#3f7a3a",
	cab: "#d9dee3",
	wheel: "#15181b",
	fenceOut: 7.5,
	postEvery: 2.4,
	fenceClear: 6,
	bendClear: 8,
	post: .28,
	rail: .12,
	wood: "#7a5a38",
	shade: {
		barn: 3,
		tractor: .9,
		fence: .35
	}
};
function pi(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(W.bendClear / n);
	for (let [n, , a] of vr(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(W.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = Ti(e, n, a * (e.width / 2 + W.fenceOut));
		n < t && r[n % t] === 0 && wi(e, i, W.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function mi(e, t) {
	let n;
	if (t !== void 0) {
		let [r, i] = [Math.cos(t.angle), Math.sin(t.angle)], a = t.length / 2 + W.tractorGap + W.tractor[0] / 2, o = {
			x: t.x - a * r,
			y: t.y - a * i,
			length: W.tractor[0],
			depth: W.tractor[1],
			angle: t.angle,
			facing: t.facing
		};
		[...ki(o), [o.x, o.y]].every((t) => wi(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: pi(e)
	};
}
function hi(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function gi(e, t) {
	t.barn !== void 0 && fi(e, [hi(t.barn)], W.shade.barn), t.tractor !== void 0 && fi(e, [hi(t.tractor)], W.shade.tractor), fi(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: W.post,
		width: W.post
	})), W.shade.fence);
}
function _i(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function vi(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = W.wood, e.lineWidth = Math.max(W.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = W.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - W.post / 2, r - W.post / 2, W.post, W.post);
	let r = t.barn;
	r !== void 0 && _i(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = W.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = W.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = W.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = W.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && _i(e, i, () => {
		let [t, n] = [i.length / 2, i.depth / 2];
		e.fillStyle = W.wheel, e.fillRect(-t, -n, 1.2, .45), e.fillRect(-t, n - .45, 1.2, .45), e.fillRect(t - .8, -n + .15, .7, .35), e.fillRect(t - .8, n - .5, .7, .35), e.fillStyle = W.body, e.fillRect(-t + .2, -n * .55, i.length - .3, n * 1.1), e.fillStyle = W.cab, e.fillRect(-t + .3, -n * .5, 1.1, n);
	}), e.restore();
}
// src/drift/road/spectators.ts
var G = {
	personEvery: 1.1,
	person: .32,
	coats: [
		"#c0392b",
		"#2e6da4",
		"#e0b040",
		"#4c8a3f",
		"#7d4a9a",
		"#e8e2d4",
		"#3a3f46"
	],
	head: "#e9c9a6",
	hedgeAt: 2.2,
	hedge: 1.1,
	leaves: "#26462a",
	leafLight: "rgba(150, 200, 110, 0.25)",
	car: [4.2, 1.8],
	carGap: .9,
	paint: [
		"#9aa3ad",
		"#b33a2e",
		"#2f5e8f",
		"#e5e0d4",
		"#2b2f33",
		"#6e8a3a"
	],
	glass: "rgba(20, 28, 36, 0.55)",
	hut: [3, 2.4],
	hutOut: 4,
	hutAt: [
		-5,
		8,
		-12,
		14
	],
	hutRoof: "#5d4a36",
	hutTrim: "#efe6d0",
	shade: {
		hedge: .9,
		car: .6,
		person: .5,
		hut: 1.6
	}
};
function yi(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function bi(e, t, n = []) {
	let r = I(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += G.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = yi(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(G.coats.length)
		});
	}
	let a = [], [o, s] = G.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + G.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = yi(t, e, G.hedgeAt + G.hedge + .5 + o / 2);
		a.push({
			x: n,
			y: i,
			angle: t.angle + Math.PI / 2 + r.between(-.12, .12),
			paint: r.below(G.paint.length)
		});
	}
	let c = e.centreX.length, l;
	for (let [r, i] of G.hutAt.flatMap((e) => [[e, t.facing], [e, -t.facing]])) {
		if (l !== void 0) break;
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = Ti(e, a, i * (e.width / 2 + G.hutOut + G.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: G.hut[0],
			depth: G.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [...ki(u), [o, s]], f = d.every((t) => wi(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => Oi(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function xi(e, t) {
	let [n, r] = yi(t.area, 0, G.hedgeAt + G.hedge / 2);
	fi(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: G.hedge
	}], G.shade.hedge);
	let [i, a] = G.car;
	if (fi(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), G.shade.car), di(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: G.person
	})), G.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		fi(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], G.shade.hut);
	}
}
function Si(e, t, n) {
	e.save();
	let [r, i] = G.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = G.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = G.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + G.hedge / 2; e <= t.area.length / 2 - G.hedge / 2; e += G.hedge * .6) {
		let [n, r] = yi(t.area, e, G.hedgeAt + G.hedge / 2);
		a.moveTo(n + G.hedge * .6, r), a.arc(n, r, G.hedge * .6, 0, 2 * Math.PI), o.moveTo(n - .15 + G.hedge * .3, r + .15), o.arc(n - .15, r + .15, G.hedge * .3, 0, 2 * Math.PI);
	}
	e.fillStyle = G.leaves, e.fill(a), e.fillStyle = G.leafLight, e.fill(o);
	let s = Math.max(G.person, 1.6 * n);
	G.coats.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.people) n.coat === r && (e.moveTo(n.x + s, n.y), e.arc(n.x, n.y, s, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = G.head, e.beginPath();
	for (let n of t.people) e.moveTo(n.x + s * .5, n.y), e.arc(n.x, n.y, s * .5, 0, 2 * Math.PI);
	if (e.fill(), t.hut !== void 0) {
		let r = t.hut;
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.fillStyle = G.hutRoof, e.fillRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.strokeStyle = G.hutTrim, e.lineWidth = Math.max(.12, n), e.strokeRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.beginPath(), e.moveTo(-r.length / 2, 0), e.lineTo(r.length / 2, 0), e.stroke(), e.restore();
	}
	e.restore();
}
// src/drift/road/scenery.ts
var K = {
	tight: 22,
	wallOut: 5,
	wallEvery: .95,
	tyre: .45,
	rubber: "#1b1e22",
	tyreInner: "#3a3f46",
	baleOut: 4.2,
	bale: [1.8, .9],
	baleGap: .25,
	straw: "#d4b25e",
	strawLine: "rgba(120, 92, 36, 0.55)",
	treeArea: 160,
	woodArea: 30,
	treeClear: 9,
	treeRadius: [1.6, 3.6],
	leaves: [
		"#1f3d22",
		"#2a4f2c",
		"#36603a"
	],
	leafLight: "rgba(160, 210, 120, 0.22)",
	margin: 50,
	buildingOut: 6,
	stand: [26, 8],
	pits: [22, 7],
	roof: "#5f6b78",
	roofLine: "rgba(20, 26, 32, 0.45)",
	seats: ["#2f6fb2", "#d8dde3"],
	pitRoof: "#b9c0c7",
	door: "#2c3138",
	shade: {
		tyre: .35,
		bale: .45,
		stand: 3,
		pits: 2.2,
		tree: .7
	},
	clear: 3.5
};
function Ci(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function wi(e, [t, n], r) {
	return Ci(e, t, n) >= e.width / 2 + r;
}
function Ti(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Ei(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of vr(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / K.tight, f = e.width / 2 + (d ? K.wallOut : K.baleOut), p = d ? K.wallEvery : K.bale[0] + K.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = Ti(e, s, l * f);
			if (!wi(e, [c, u], K.clear)) continue;
			let h = s % n, g = Math.atan2(e.tangentY[h], e.tangentX[h]);
			if (!d) {
				a.push({
					x: c,
					y: u,
					angle: g
				});
				continue;
			}
			if (t) {
				let [t, n] = Ti(e, s, l * (f + K.bale[1] + K.baleGap));
				o % (2 * p) < p && a.push({
					x: c,
					y: u,
					angle: g
				}, {
					x: t,
					y: n,
					angle: g
				});
				continue;
			}
			let [_, v] = Ti(e, s, l * (f + K.tyre * 1.75)), [y, b] = [e.tangentX[h] * K.wallEvery * .5, e.tangentY[h] * K.wallEvery * .5];
			i.push({
				x: c,
				y: u,
				angle: g
			}, {
				x: _ + y,
				y: v + b,
				angle: g
			});
		}
	}
	return {
		tyres: i,
		bales: a
	};
}
function Di(e, t, n = K.treeArea) {
	let r = I(e, 50), [i, a, o, s] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) i = Math.min(i, e.centreX[t]), a = Math.max(a, e.centreX[t]), o = Math.min(o, e.centreY[t]), s = Math.max(s, e.centreY[t]);
	[i, a, o, s] = [
		i - K.margin,
		a + K.margin,
		o - K.margin,
		s + K.margin
	];
	let c = Math.round((a - i) * (s - o) / n), l = [];
	for (let n = 0; n < c; n++) {
		let n = l[l.length - 1], c = n !== void 0 && r.nextFloat() < .5, u = r.between(K.treeRadius[0], K.treeRadius[1]), d = c ? n.x + r.between(-1, 1) * 2.2 * u : r.between(i, a), f = c ? n.y + r.between(-1, 1) * 2.2 * u : r.between(o, s), p = r.below(K.leaves.length);
		wi(e, [d, f], K.treeClear + u) && (t.some((e) => Oi(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function Oi(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function ki(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function Ai(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = Ti(e, c, s * (e.width / 2 + K.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [...ki(p), [u, d]].every((t) => wi(e, t, K.clear)), h = o === void 0 || !ki(p).some(([e, t]) => Oi(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(K.stand, K.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(K.pits, -K.pits[0] / 2 - 4, a)
	};
}
function ji(e, t = !1) {
	let n = $r(e), { tyres: r, bales: i } = Ei(e, n), { stand: a, pits: o } = Ai(e), s = n ? mi(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? bi(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: Di(e, [
			a,
			o,
			s?.tractor,
			l?.hut
		].filter((e) => e !== void 0), t ? K.woodArea : K.treeArea),
		stand: n ? void 0 : a,
		pits: n ? void 0 : o,
		farm: s,
		crowd: l
	};
}
function Mi(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Ni(e, t) {
	Mi(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = K.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = K.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = K.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function Pi(e, t) {
	Mi(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = K.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = K.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Fi(e, t, n) {
	e.save();
	let [r, i] = K.bale;
	di(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: K.tyre
	})), K.shade.tyre, !0), fi(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), K.shade.bale);
	for (let [n, r] of [[t.stand, K.shade.stand], [t.pits, K.shade.pits]]) n !== void 0 && fi(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && gi(e, t.farm), t.crowd !== void 0 && xi(e, t.crowd), di(e, t.trees, K.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + K.tyre, n), a.arc(e, n, K.tyre, 0, 2 * Math.PI), o.moveTo(e + K.tyre * .45, n), o.arc(e, n, K.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = K.rubber, e.fill(a), e.fillStyle = K.tyreInner, e.fill(o);
	let [s, c] = K.bale;
	e.fillStyle = K.straw, e.strokeStyle = K.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && Ni(e, t.stand), t.pits !== void 0 && Pi(e, t.pits), t.farm !== void 0 && vi(e, t.farm, n), t.crowd !== void 0 && Si(e, t.crowd, n), K.leaves.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.trees) n.shade === r && (e.moveTo(n.x + n.r, n.y), e.arc(n.x, n.y, n.r, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = K.leafLight, e.beginPath();
	for (let n of t.trees) {
		let t = n.r * .55;
		e.moveTo(n.x - n.r * .25 + t, n.y + n.r * .25), e.arc(n.x - n.r * .25, n.y + n.r * .25, t, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
// src/drift/road/runoff.ts
var Ii = {
	radius: [22, 45],
	gap: .8,
	reach: 3,
	run: 12,
	gravel: "#b9ab92",
	rim: "rgba(92, 80, 60, 0.45)",
	pebbleArea: .9,
	pebble: [.05, .12],
	pebbles: ["rgba(240, 232, 216, 0.7)", "rgba(110, 98, 80, 0.55)"]
};
function Li(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of vr(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < Ii.radius[0] || s > Ii.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Ii.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, Ii.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function Ri(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function zi(e) {
	if ($r(e)) return;
	let t = I(e, 60), n = e.width / 2 + Ii.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of Li(e)) {
		o.forEach(([t, i], o) => {
			let s = Ri(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...Ri(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / Ii.pebbleArea; o++) {
			let [o, l] = Ri(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between(Ii.pebble[0], Ii.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function Bi(e, t, n) {
	e.fillStyle = Ii.gravel, e.fill(t.gravel), e.strokeStyle = Ii.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = Ii.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = Ii.pebbles[1], e.fill(t.pebbles[1]);
}
// src/drift/road/gantry.ts
var q = {
	ahead: 4,
	beam: .7,
	post: 1.2,
	postSize: .8,
	steel: "#4b5560",
	steelEdge: "rgba(12, 16, 20, 0.6)",
	lights: 5,
	light: .22,
	waiting: "#e5372b",
	going: "#3ccf5a",
	tight: 22,
	run: 40,
	at: [
		30,
		20,
		10
	],
	out: 2.4,
	board: [1.6, .55],
	leastPixels: 12,
	face: "#f4f6f8",
	bar: "#1b2026",
	timber: "#7b5a36",
	grain: "rgba(40, 26, 14, 0.45)",
	log: .45,
	banner: 1.1,
	cloth: "#efe4c8",
	stripe: "#b8332a",
	plank: "#8a6a44",
	paint: "#f1ead8",
	shade: 2.6,
	boardShade: .5
};
function Vi(e) {
	let t = e.centreX.length, n = e.length / t, r = vr(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / q.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < q.run) return;
		let l = -Math.sign(e.curvature[o]);
		q.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + q.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			Ci(e, u, d) < e.width / 2 + q.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: q.at.length - o
			});
		});
	}), i;
}
function Hi(e) {
	let t = Math.round(q.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + q.post
	};
}
function Ui(e) {
	return {
		gantry: Hi(e),
		boards: Vi(e),
		country: $r(e)
	};
}
function Wi(e, t, n) {
	let r = Math.max(1, q.leastPixels * n / q.board[0]), [i, a] = [q.board[0] * r, q.board[1] * r];
	e.save(), fi(e, t.boards.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle + Math.PI / 2,
		length: i,
		width: a
	})), q.boardShade);
	let { x: o, y: s, angle: c, half: l } = t.gantry, [u, d] = [Math.cos(c), Math.sin(c)], f = [-1, 1].map((e) => ({
		x: o - e * l * d,
		y: s + e * l * u,
		angle: c,
		length: q.postSize,
		width: q.postSize
	}));
	fi(e, [{
		x: o,
		y: s,
		angle: c,
		length: q.beam,
		width: 2 * l
	}, ...f], q.shade);
	for (let r of t.boards) {
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle + Math.PI / 2), e.fillStyle = t.country ? q.plank : q.face, e.fillRect(-i / 2, -a / 2, i, a), e.fillStyle = t.country ? q.paint : q.bar;
		let o = i / (2 * r.bars + 1);
		for (let t = 0; t < r.bars; t++) e.fillRect(-i / 2 + (2 * t + 1) * o, -a / 2, o, a);
		e.strokeStyle = q.bar, e.lineWidth = Math.max(.05, n), e.strokeRect(-i / 2, -a / 2, i, a), e.restore();
	}
	e.restore();
}
function Gi(e, t, n, r) {
	if (t.country) {
		Ki(e, t.gantry, n);
		return;
	}
	let { x: i, y: a, angle: o, half: s } = t.gantry;
	e.save(), e.translate(i, a), e.rotate(o), e.fillStyle = q.steel, e.strokeStyle = q.steelEdge, e.lineWidth = Math.max(.05, n), e.fillRect(-q.beam / 2, -s, q.beam, 2 * s), e.strokeRect(-q.beam / 2, -s, q.beam, 2 * s);
	for (let t of [-1, 1]) {
		let n = q.postSize;
		e.fillRect(-n / 2, t * s - n / 2, n, n), e.strokeRect(-n / 2, t * s - n / 2, n, n);
	}
	e.fillStyle = r ? q.going : q.waiting, e.beginPath();
	let c = Math.max(q.light, 1.2 * n);
	for (let t = 0; t < q.lights; t++) {
		let n = (t - (q.lights - 1) / 2) * (s * .7) / ((q.lights - 1) / 2);
		e.moveTo(c, n), e.arc(0, n, c, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
function Ki(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = q.cloth, e.fillRect(-q.beam / 2 - q.banner, -i * .75, q.banner, 1.5 * i), e.fillStyle = q.stripe, e.fillRect(-q.beam / 2 - q.banner * .65, -i * .75, q.banner * .3, 1.5 * i), e.fillStyle = q.timber, e.fillRect(-q.beam / 2, -i, q.beam, 2 * i), e.strokeStyle = q.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * q.beam, -i), e.lineTo(t * q.beam, i);
	e.stroke(), e.fillStyle = q.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, q.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var qi = {
	every: 16,
	length: [2, 6],
	width: [1, 2.8],
	nearEdge: .7,
	countryEvery: 10,
	dryShare: 4,
	gloss: "rgba(214, 224, 236, 0.07)",
	damp: "rgba(4, 8, 14, 0.22)",
	water: "rgba(62, 80, 102, 0.6)",
	mud: "rgba(70, 52, 32, 0.62)",
	sheen: "rgba(190, 210, 230, 0.3)",
	rim: "rgba(210, 225, 240, 0.35)"
};
function Ji(e, t = qi.every) {
	let n = I(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(qi.length[0], qi.length[1]) / 2, o = n.between(qi.width[0], qi.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = L(e, t, n.nextFloat() < qi.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: ct(e, t)
		});
	}
	return r;
}
function Yi(e) {
	let t = new Path2D(), n = new Path2D(), r = new Path2D();
	for (let i of e) {
		let e = i.dirt ? n : t;
		e.moveTo(i.x + i.rx * Math.cos(i.angle), i.y + i.rx * Math.sin(i.angle)), e.ellipse(i.x, i.y, i.rx, i.ry, i.angle, 0, 2 * Math.PI);
		let [a, o] = [i.x - .25 * i.ry, i.y + .25 * i.ry];
		r.moveTo(a + .6 * i.rx * Math.cos(i.angle), o + .6 * i.rx * Math.sin(i.angle)), r.ellipse(a, o, .6 * i.rx, .45 * i.ry, i.angle, 0, 2 * Math.PI);
	}
	return {
		water: t,
		mud: n,
		sheen: r
	};
}
function Xi(e) {
	return $r(e) ? Ji(e, qi.countryEvery).filter((e, t) => t % qi.dryShare === 0) : [];
}
function Zi(e) {
	let t = $r(e);
	return {
		wet: Yi(Ji(e, t ? qi.countryEvery : qi.every)),
		dry: t ? Yi(Xi(e)) : void 0,
		gloss: t
	};
}
function Qi(e, t, n) {
	e.fillStyle = qi.water, e.fill(t.water), e.fillStyle = qi.mud, e.fill(t.mud), e.fillStyle = qi.sheen, e.fill(t.sheen), e.strokeStyle = qi.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function $i(e, t, n, r, i, a) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = qi.damp, e.lineWidth = n, e.stroke(t), r.gloss && (e.strokeStyle = qi.gloss, e.lineWidth = n * .55, e.stroke(t)), Qi(e, r.wet, i)) : r.dry !== void 0 && Qi(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var ea = {
	reach: 1.3,
	fringe: .7,
	earth: "#5a4630",
	fringeColour: "rgba(90, 70, 48, 0.4)",
	lip: .16,
	lipPixels: 1.3,
	lipColour: "rgba(232, 214, 176, 0.9)",
	clodEvery: .9,
	clodRadius: [.12, .32],
	clod: "rgba(48, 36, 24, 0.55)"
};
function ta(e) {
	let t = I(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += ea.clodEvery) {
		let a = t.between(ea.clodRadius[0], ea.clodRadius[1]), o = e.width / 2 + t.between(.25, ea.reach - .1), [s, c] = L(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function na(e) {
	if (!$r(e)) return;
	let t = Qn(e, e.width / 2, Qn(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of ta(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function ra(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = ea.fringeColour, e.lineWidth = n + 2 * (ea.reach + ea.fringe), e.stroke(t), e.strokeStyle = ea.earth, e.lineWidth = n + 2 * ea.reach, e.stroke(t), e.fillStyle = ea.clod, e.fill(r.clods), e.restore();
}
function ia(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = ea.lipColour, e.lineWidth = Math.max(ea.lip, ea.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var aa = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function oa(e) {
	let t = e.centreX.length, n = e.length / t;
	return vr(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(aa.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, aa.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function sa(e) {
	if (!$r(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + aa.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of oa(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * aa.light[0] + e.normalY[c] * aa.light[1]);
			for (let [e, r] of [[[0, .5], -f], [[.5, 1], f]]) {
				let s = r > 0 ? t : n, f = [
					a(c, o * (i + e[0] * l)),
					a(u, o * (i + e[0] * d)),
					a(u, o * (i + e[1] * d)),
					a(c, o * (i + e[1] * l))
				];
				s.moveTo(...f[0]);
				for (let e of f.slice(1)) s.lineTo(...e);
				s.closePath();
			}
		}
		s.forEach(([e, t], n) => {
			let s = a(e, o * (i + t / 2));
			n === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
	}
	return {
		lit: t,
		shade: n,
		crest: r
	};
}
function ca(e, t, n) {
	e.save(), e.fillStyle = aa.lit, e.fill(t.lit), e.fillStyle = aa.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = aa.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var la = {
	apart: .8,
	fan: 3,
	spread: .55,
	run: 10,
	tight: 22,
	brake: 18,
	brakeOffsets: [
		-1.25,
		-.45,
		.45,
		1.25
	],
	edge: .4,
	fanColour: "rgba(58, 42, 26, 0.22)",
	brakeColour: "rgba(46, 32, 20, 0.3)",
	width: .3
};
function ua(e, t) {
	let n = [], r = [];
	for (let i of t) ct(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function da(e) {
	let t = e.centreX.length, n = e.length / t, r = Kr(e), i = e.width / 2 - la.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of vr(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(la.run / n);
		for (let n = 1; n <= la.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * la.apart + u * n * la.spread * Math.max(0, c))]);
			}
			o.push(...ua(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / la.tight) continue;
		let p = i - Math.round(la.brake / n);
		for (let n of la.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...ua(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function fa(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function pa(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = da(e);
	return {
		fans: fa(e, t),
		brakes: fa(e, n)
	};
}
function ma(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = la.width, e.strokeStyle = la.fanColour, e.stroke(t.fans), e.strokeStyle = la.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var ha = {
	line: .7,
	slotWidth: 2.6,
	slotDepth: 1.4,
	width: .22,
	colour: "rgba(244, 242, 232, 0.88)",
	specksPerMetre: 6,
	scatter: .35,
	speck: .05,
	speckColour: "rgba(244, 242, 232, 0.6)"
};
function ga(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of Yr(e, !0)) {
		let i = t - ha.slotDepth, [a, o] = [r + ha.slotWidth / 2, r - ha.slotWidth / 2];
		n.push([
			L(e, i, a),
			L(e, t, a),
			L(e, t, o),
			L(e, i, o)
		]);
	}
	return n.push([L(e, 0, t), L(e, 0, -t)]), n;
}
function _a(e) {
	if (!$r(e)) return;
	let t = I(e, 90), n = new Path2D(), r = new Path2D(), i = ga(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * ha.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * ha.scatter, a + e * (s - a) + t.between(-1, 1) * ha.scatter];
				r.moveTo(n + ha.speck, c), r.arc(n, c, ha.speck, 0, 2 * Math.PI);
			}
		}
	}
	let [[a, o], [s, c]] = i[i.length - 1], l = new Path2D();
	return l.moveTo(a, o), l.lineTo(s, c), {
		marks: n,
		line: l,
		specks: r
	};
}
function va(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = ha.colour, e.lineWidth = ha.line, e.stroke(t.line), e.lineWidth = Math.max(ha.width, n), e.stroke(t.marks), e.fillStyle = ha.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var ya = {
	margin: 80,
	tuftArea: 28,
	blade: [.35, .75],
	tufts: ["rgba(26, 50, 24, 0.55)", "rgba(120, 156, 82, 0.45)"],
	longArea: 260,
	longRadius: [3, 9],
	long: "rgba(170, 182, 100, 0.08)",
	specks: 120,
	spatter: [3, 11],
	speck: [.06, .2],
	dirt: "rgba(110, 82, 52, 0.7)"
};
function ba(e) {
	let t = I(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - ya.margin,
		r + ya.margin,
		i - ya.margin,
		a + ya.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / ya.tuftArea) }, () => s(ya.blade)), l = Array.from({ length: Math.round(o / ya.longArea) }, () => s(ya.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of vr(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < ya.specks; n++) {
			let n = ya.spatter[0] + (ya.spatter[1] - ya.spatter[0]) * t.nextFloat() ** 2, [r, i] = L(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(ya.speck[0], ya.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function xa(e) {
	if (!$r(e)) return;
	let { tufts: t, long: n, spatter: r } = ba(e), i = [new Path2D(), new Path2D()];
	t.forEach(({ x: e, y: t, r: n }, r) => {
		let a = i[r % 2];
		for (let r of [
			-.5,
			.05,
			.6
		]) a.moveTo(e, t), a.lineTo(e + n * Math.sin(r), t + n * Math.cos(r));
	});
	let a = (e) => {
		let t = new Path2D();
		for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
		return t;
	};
	return {
		tufts: i,
		long: a(n),
		spatter: a(r)
	};
}
function Sa(e, t, n) {
	e.save(), e.fillStyle = ya.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = ya.tufts[n], e.stroke(t);
	}), e.fillStyle = ya.dirt, e.fill(t.spatter), e.restore();
}
// src/drift/road/rocks.ts
var J = {
	every: 9,
	out: [2.5, 14],
	radius: [.35, 1.1],
	corners: 7,
	stone: "#8a8c86",
	lit: "rgba(226, 228, 220, 0.4)",
	edge: "rgba(40, 42, 40, 0.5)",
	shadow: .5,
	roots: 4,
	reach: [.6, 1.6],
	root: .16,
	rootColour: "rgba(84, 62, 40, 0.7)",
	oldRuts: 5,
	gauge: 1.6,
	oldLength: [30, 70],
	oldColour: "rgba(40, 58, 30, 0.35)"
};
function Ca(e) {
	let t = I(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += J.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + J.out[0] + (J.out[1] - J.out[0]) * t.nextFloat() ** 1.5, c = t.between(J.radius[0], J.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: J.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / J.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		Ci(e, l, u) - c * 1.15 < e.width / 2 + J.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function wa(e, t) {
	let n = I(e, 111);
	return t.flatMap((e) => Array.from({ length: J.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(J.reach[0], J.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function Ta(e, t) {
	if (!$r(e)) return;
	let n = Ca(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of wa(e, t)) a.moveTo(n, r), a.lineTo(i, o);
	let o = I(e, 112), s = new Path2D(), [c, l, u, d] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) c = Math.min(c, e.centreX[t]), l = Math.max(l, e.centreX[t]), u = Math.min(u, e.centreY[t]), d = Math.max(d, e.centreY[t]);
	for (let t = 0; t < J.oldRuts; t++) {
		let [t, n] = [o.between(c - 40, l + 40), o.between(u - 40, d + 40)], r = o.between(0, 2 * Math.PI), i = o.between(J.oldLength[0], J.oldLength[1]), a = o.between(-.012, .012);
		for (let o of [-J.gauge / 2, J.gauge / 2]) {
			let c = !1;
			for (let l = 0; l <= i; l += 2) {
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = Ci(e, u, d) > e.width / 2 + 3;
				f && c ? s.lineTo(u, d) : f && s.moveTo(u, d), c = f;
			}
		}
	}
	return {
		rocks: n,
		stones: r,
		lit: i,
		roots: a,
		oldRuts: s
	};
}
function Ea(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = J.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = J.rootColour, e.lineWidth = Math.max(J.root, .8 * n), e.stroke(t.roots), di(e, t.rocks, J.shadow), e.fillStyle = J.stone, e.fill(t.stones), e.strokeStyle = J.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = J.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var Da = {
	width: .9,
	block: 2,
	exitRun: 6,
	red: "#c8332b",
	white: "#eef1f3"
};
function Oa(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !ct(e, e.distance[n % t]), i = [], a = (e, n, a) => {
		let o = -1;
		for (let s = e; s <= n + 1; s++) {
			let e = s <= n && r(s);
			e && o < 0 && (o = s), !e && o >= 0 && (s - o > 1 && i.push({
				first: o % t,
				count: s - o,
				side: a
			}), o = -1);
		}
	};
	for (let [r, i, o] of vr(e)) {
		let s = Math.sign(e.curvature[i]), c = o < r ? o + t : o, l = i < r ? i + t : i;
		a(r, c, s), a(l, c + Math.round(Da.exitRun / n), -s);
	}
	return i;
}
function ka(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(Da.block / n)), i = e.width / 2, a = i - Da.width, o = new Path2D(), s = new Path2D(), c = (n, r) => [e.centreX[n % t] + r * e.normalX[n % t], e.centreY[n % t] + r * e.normalY[n % t]];
	for (let t of Oa(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
		let l = Math.min(e + r, t.count - 1), u = n % 2 == 0 ? o : s, d = [];
		for (let n = e; n <= l; n++) d.push(c(t.first + n, t.side * i));
		for (let n = l; n >= e; n--) d.push(c(t.first + n, t.side * a));
		u.moveTo(d[0][0], d[0][1]);
		for (let [e, t] of d.slice(1)) u.lineTo(e, t);
		u.closePath();
	}
	return {
		red: o,
		white: s
	};
}
function Aa(e, t) {
	e.fillStyle = Da.red, e.fill(t.red), e.fillStyle = Da.white, e.fill(t.white);
}
// src/drift/draw.ts
var Y = {
	grass: "#2c4a2f",
	edge: "#d6dbe1",
	asphalt: "#3b4149",
	dirt: "#7d6141",
	start: "#f4f6f8",
	line: "rgba(236, 240, 244, 0.7)",
	check: "#14181d",
	marks: "rgba(15, 18, 22, 0.55)",
	carved: "rgba(255, 255, 255, 0.55)",
	groove: "rgba(96, 138, 166, 0.35)",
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
	iceEdge: "#6f9ab4"
}, X = {
	margin: 10,
	bayWidth: 3.6,
	bayDepth: 7,
	rowSpacing: 30,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, ja = 110, Ma = 5, Na = .5, Pa = 20, Fa = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Ia = /* @__PURE__ */ new Set(["Mudlark Woods"]), La = 8;
function Ra(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function za(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function Ba(e, t, n) {
	return Math.abs(A(e, t, n).offset) > e.width / 2 + e.apron + X.clear;
}
function Va(e, t, n, r, i, a) {
	for (let o = n + X.bayWidth; o + X.bayWidth <= r - X.bayWidth; o += X.bayWidth) {
		let n = i + a * X.bayDepth;
		[
			[o, i],
			[o, n],
			[o + X.bayWidth, i],
			[o + X.bayWidth, n]
		].every(([t, n]) => Ba(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + X.bayWidth, i), t.lineTo(o + X.bayWidth, n));
	}
}
function Ha(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = za(e, e.width / 2 + e.apron);
	r.addPath(za(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	Va(e, i, t.minX, t.maxX, t.maxY, -1), Va(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + X.rowSpacing; n + X.bayDepth < t.maxY - X.bayDepth; n += X.rowSpacing) Va(e, i, t.minX, t.maxX, n, 1), Va(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function Ua(e, t = void 0, n = "") {
	let r = e.centreX.length, i = Ra(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = e.dirt.map(([t, n]) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), Ra(e, i, o);
	}), s = new Path2D(), c = !1;
	for (let t = 0; !e.ice && t <= r; t++) {
		let n = e.distance[t % r], i = ![
			-Fa.clear,
			0,
			Fa.clear
		].some((t) => ct(e, (n + t + e.length) % e.length));
		i && c ? s.lineTo(e.centreX[t % r], e.centreY[t % r]) : i && s.moveTo(e.centreX[t % r], e.centreY[t % r]), c = i;
	}
	let l = e.width / 2, u = [
		e.centreX[0] + l * e.normalX[0],
		e.centreY[0] + l * e.normalY[0],
		e.centreX[0] - l * e.normalX[0],
		e.centreY[0] - l * e.normalY[0]
	], d = e.finish > 0 ? ((t) => [
		e.centreX[t] + l * e.normalX[t],
		e.centreY[t] + l * e.normalY[t],
		e.centreX[t] - l * e.normalX[t],
		e.centreY[t] - l * e.normalY[t]
	])(Math.round(e.finish / a)) : void 0, f = 1e400, p = -1e400, m = 1e400, h = -1e400;
	for (let t = 0; t < r; t++) f = Math.min(f, e.centreX[t]), p = Math.max(p, e.centreX[t]), m = Math.min(m, e.centreY[t]), h = Math.max(h, e.centreY[t]);
	let g = t === void 0 ? e.width : e.width / 2 + e.apron + X.margin, _ = {
		minX: f - g,
		maxX: p + g,
		minY: m - g,
		maxY: h + g
	};
	if (t !== void 0) return {
		road: i,
		lot: Ha(e, _),
		dirt: o,
		line: new Path2D(),
		start: u,
		bounds: _,
		lake: void 0,
		cracks: void 0,
		banks: void 0,
		shore: void 0,
		poles: void 0,
		depth: void 0,
		curbs: void 0,
		grass: void 0,
		asphalt: void 0,
		dirtLook: void 0,
		scenery: void 0,
		runoff: void 0,
		gantry: void 0,
		puddles: void 0,
		berm: void 0,
		banking: void 0,
		ruts: void 0,
		chalk: void 0,
		rough: void 0,
		rocks: void 0
	};
	let v = e.ice ? void 0 : ji(e, Ia.has(n));
	return {
		road: i,
		lot: void 0,
		dirt: o,
		line: s,
		start: u,
		finish: d,
		bounds: _,
		lake: e.ice ? Ur(e) : void 0,
		cracks: e.ice ? ur(e) : void 0,
		banks: e.ice ? rr(e) : void 0,
		shore: e.ice ? Mr(e) : void 0,
		poles: e.ice ? br(e) : void 0,
		depth: e.ice ? Rr(e) : void 0,
		curbs: e.ice ? void 0 : ka(e),
		grass: e.ice ? void 0 : ci(e),
		asphalt: e.ice ? void 0 : Xr(e),
		dirtLook: e.ice ? void 0 : ri(e),
		scenery: v,
		runoff: e.ice ? void 0 : zi(e),
		gantry: e.ice ? void 0 : Ui(e),
		puddles: e.ice ? void 0 : Zi(e),
		berm: e.ice ? void 0 : na(e),
		banking: e.ice ? void 0 : sa(e),
		ruts: e.ice ? void 0 : pa(e),
		chalk: e.ice ? void 0 : _a(e),
		rough: e.ice ? void 0 : xa(e),
		rocks: v === void 0 ? void 0 : Ta(e, v.trees)
	};
}
function Wa(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Pa, e));
	return {
		x: n.x + a(Na * (n.vx * r - n.vy * i)),
		y: n.y + a(Na * (n.vx * i + n.vy * r)),
		scale: Math.max(t / ja, Ma)
	};
}
function Ga(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Ka(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function qa(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = Y.lot, e.fill(i.slab), e.strokeStyle = Y.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = Y.bay, e.lineWidth = Math.max(X.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = Y.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Y.apron, e.lineWidth = Math.max(X.paint, r), e.setLineDash([X.dash, X.dash]), e.stroke(i.apron), e.setLineDash([]), Za(e, n.start);
}
function Ja(e, t, n, r) {
	let i = Math.max(X.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Y.cone, e.fill(a), e.strokeStyle = Y.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Y.coneBand, e.fill(o);
}
function Ya(e, t, n) {
	let r = Math.max(1, 2.4 * n / X.cone), [i, a] = X.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Y.cone, e.fill(), e.strokeStyle = Y.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Y.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Xa(e, t, n, r, i) {
	if (n.lot !== void 0) qa(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && Fr(e, n.shore, r), n.grass !== void 0 && li(e, n.grass), n.rough !== void 0 && Sa(e, n.rough, r), n.rocks !== void 0 && Ea(e, n.rocks, r), n.runoff !== void 0 && Bi(e, n.runoff, r), n.banking !== void 0 && ca(e, n.banking, r), n.scenery !== void 0 && Fi(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Y.iceEdge : Y.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road)) : ra(e, n.road, t.width, n.berm) : ir(e, n.banks), n.lake === void 0 ? (e.strokeStyle = Y.asphalt, e.lineWidth = t.width, e.stroke(n.road)) : Wr(e, n.lake), n.depth !== void 0 && zr(e, n.depth), n.asphalt !== void 0 && Zr(e, n.asphalt, r), n.curbs !== void 0 && Aa(e, n.curbs), n.cracks !== void 0 && dr(e, n.cracks, r), n.banks !== void 0 && ar(e, n.banks), n.poles !== void 0 && xr(e, n.poles, r), e.strokeStyle = Y.dirt;
		for (let t of n.dirt) e.stroke(t);
		n.dirtLook !== void 0 && ii(e, t, n.dirtLook), n.ruts !== void 0 && ma(e, n.ruts), n.berm !== void 0 && ia(e, n.berm, r), n.puddles !== void 0 && $i(e, n.road, t.width, n.puddles, r, i), e.strokeStyle = Y.line, e.lineWidth = Math.max(Fa.width, r), e.setLineDash([Fa.dash, Fa.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? Za(e, n.start) : va(e, n.chalk, r), n.finish !== void 0 && Za(e, n.finish), n.gantry !== void 0 && Wi(e, n.gantry, r);
	}
}
function Za(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / La;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < La; n++) e.fillStyle = (t + n) % 2 == 0 ? Y.start : Y.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Qa(e, t, n) {
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = n ? Y.carved : Y.marks, e.lineWidth = $a.wheel[1] * 1.2, e.stroke(), n && (e.strokeStyle = Y.groove, e.lineWidth = $a.wheel[1] * .35, e.stroke());
}
var $a = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function eo(e, t, n, r, i, a = [1, 1]) {
	let o = t.car, s = k.carLength, c = k.carWidth;
	e.save(), e.globalAlpha = r, fi(e, [{
		x: o.x,
		y: o.y,
		angle: o.heading,
		length: s * a[0],
		width: c * a[1]
	}], $a.shadow), e.translate(o.x, o.y), e.rotate(o.heading), e.scale(a[0], a[1]);
	let [l, u] = $a.wheel;
	e.fillStyle = $a.tyre;
	for (let [t, n] of Kt) e.save(), e.translate(t, n), t > 0 && e.rotate(o.steer), e.fillRect(-l / 2, -u / 2, l, u), e.restore();
	let d = Math.max(-$a.mostRoll, Math.min($a.mostRoll, -$a.roll * o.vx * o.yawRate));
	e.translate(0, d);
	let f = c * .86;
	e.fillStyle = t.disqualified ? Y.out : n, e.fillRect(-s / 2, -f / 2, s, f), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-s / 2, -f / 2, s, f), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(s * .08, -f * .38, s * .2, f * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-s * .22, -f * .36, s * .3, f * .72), e.restore();
}
function to(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Y.shade, e.fillRect(a[0], a[1], i, i);
	let o = Ga(t.paths, i - 8, i - 8);
	Ka(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Y.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Y.ghost], [t.you, Y.you]]) e.fillStyle = n.disqualified ? Y.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function no(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = t.track.ice ? Y.snow : Y.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Ga(t.paths, n[0], n[1]) : Wa(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	Ka(e, a, r, t.shake, n), Xa(e, t.track, t.paths, 1 / a.scale, t.wet), Qa(e, t.marks, t.track.ice), t.lot !== void 0 && (Ya(e, t.flights, 1 / a.scale), Ja(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (pr(e, t.track, t.ghost, Y.ghost, .6), pr(e, t.track, t.you, Y.you, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	eo(e, t.ghost, Y.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-k.carLength / 2, -k.carWidth / 2, k.carLength, k.carWidth), e.restore()), eo(e, t.you, Y.you, 1, 1 / a.scale, t.carScale), t.paths.gantry !== void 0 && Gi(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Y.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Y.label, e.fillText(t, 14, r + 2);
	}), t.whole || to(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Y.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Y.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), Hn(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/ice/snowfall.ts
var ro = {
	area: 5200,
	most: 170,
	radius: [.8, 2.6],
	speed: [22, 70],
	alpha: [.45, .9],
	sway: [6, 18],
	rate: [.15, .45],
	wind: 9,
	colour: "#ffffff"
};
function io([e, t], n) {
	return e + (t - e) * n;
}
var ao = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += io(ro.speed, t.depth) * e, t.x += ro.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / ro.area), ro.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: io(ro.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = ro.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + io(ro.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = io(ro.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = io(ro.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, oo = {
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
}, so = {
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
		alpha: 1.4,
		spray: !0
	},
	snow: {
		colour: "#ffffff",
		life: .6,
		to: 1.8,
		alpha: 1.8,
		spray: !0
	}
}, co = {
	per: 7,
	most: 240,
	carry: .35,
	throw: [2.5, 6],
	back: [.5, 2.5],
	spread: .5,
	drag: 4,
	life: [.25, .55],
	radius: [.1, .26],
	least: 1.1,
	alpha: .85
};
function lo(e, t) {
	return e === 1 ? t ? so.mud : so.dust : e === 2 ? so.grass : e === 3 ? so.frost : e === 4 ? so.snow : t ? so.spray : so.smoke;
}
var uo = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-oo.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-co.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, oo.alpha], [r.ghost, oo.ghostAlpha]].forEach(([e, i], a) => {
			if (!Xt(e) || N(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = ko((Oo(o) - oo.narrow) / (oo.broad - oo.narrow)), c = o.x - O.cgToRear * Math.cos(o.heading), l = o.y - O.cgToRear * Math.sin(o.heading), u = lo(ut(r.track, A(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (oo.wide[e] - 1) * s;
			for (this.owed[a] += oo.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / oo.alpha * co.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > oo.most && this.puffs.splice(0, this.puffs.length - oo.most), this.specks.length > co.most && this.specks.splice(0, this.specks.length - co.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - O.cgToRear * i + e * (k.carWidth / 2) * c, f = r.y - O.cgToRear * a + e * (k.carWidth / 2) * l;
			for (let e = 0; e < co.per; e++) {
				let e = Ao(co.throw) * n, r = Ao(co.back), p = (Math.random() - .5) * 2 * co.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: co.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: co.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: Ao(co.life),
					r: Ao(co.radius)
				});
			}
		}
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - O.cgToRear * a - e * (k.carWidth / 2) * o + l(),
				y: i.y - O.cgToRear * o + e * (k.carWidth / 2) * a + l(),
				vx: oo.carry * s + l(),
				vy: oo.carry * c + l(),
				age: Math.random() * .1,
				alpha: t,
				size: n,
				kick: r
			});
		}
	}
	drawWorld(e, t) {
		if (this.puffs.length !== 0 || this.specks.length !== 0) {
			e.save(), e.fillStyle = "#ffffff";
			for (let n of this.specks) {
				let r = n.age / n.life;
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, co.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (oo.from + (t.kick.to - oo.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, fo = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, po = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * fo.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * fo.slant) - i * fo.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * fo.slant) - t * fo.slant,
			y: Math.random() * t,
			speed: Ao(fo.speed),
			length: Ao(fo.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = fo.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / fo.area), fo.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * fo.slant, t.y - t.length);
			e.strokeStyle = fo.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, mo = {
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
}, ho = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < mo.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < mo.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && N(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = nt(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - O.cgToRear * c, d = s.y - O.cgToRear * l, f = o < 2 ? mo.x1 : vo(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? mo.quiet : mo.bright,
			start: !this.was
		}), this.was = !0, this.points.length > mo.mostPoints && this.points.splice(0, this.points.length - mo.mostPoints), !(o < 2)) {
			for (this.owed += mo.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = Ao(mo.sparkSpeed);
				this.sparks.push({
					x: u - e * (k.carWidth / 2) * l,
					y: d + e * (k.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > mo.mostSparks && this.sparks.splice(0, this.sparks.length - mo.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(mo.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / mo.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / mo.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, go = {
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
}, _o = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < go.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? nt(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: vo(a),
			size: go.font + go.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= go.leastEarned && this.pops.push({
				text: `-${yn(e)}`,
				colour: go.earned,
				size: go.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		bo(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (M.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * go.pulse * this.time);
		yo(e, t, vo(this.level), go.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function vo(e) {
	return go.colours[Math.min(e - 2, go.colours.length - 1)];
}
function yo(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - go.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function bo(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / go.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : In(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : go.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var xo = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, So = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < go.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!Xt(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - O.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= xo.gap && (this.pops.push({
			text: "Switch!",
			colour: xo.colour,
			size: go.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		bo(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= xo.pulse || yo(e, t, xo.colour, xo.glow * (1 - this.since / xo.pulse));
	}
	clear() {
		this.side = 0, this.since = 1e400, this.pops = [];
	}
}, Z = {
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
}, Co = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = N(r.you, r.laps) === "racing" && r.started;
		this.slip = Oo(i);
		let o = n.driftMode && a && this.slip > Z.shows ? 1 : 0, s = e / Z.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				O.driftStart,
				Z.colours.grip
			],
			[
				O.driftStart,
				O.driftFull,
				Z.colours.building
			],
			[
				O.driftFull,
				O.driftHold,
				Z.colours.sweet
			],
			[
				O.driftHold,
				O.driftSpin,
				Z.colours.building
			],
			[
				O.driftSpin,
				Z.most,
				Z.colours.spinning
			]
		], r = (e) => (Z.from - (Z.from - Z.to) * Math.min(e / Z.most, 1)) * Math.PI / 180, i = Math.min(this.slip, Z.most), [, , a] = n.find(([e, t]) => i >= e && i < t) ?? n[n.length - 1];
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt", e.globalAlpha = this.alpha, e.lineWidth = Z.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, Z.radius, r(0), r(Z.most), !0), e.stroke(), e.lineWidth = Z.width;
		for (let [t, i, a] of n) e.globalAlpha = this.alpha * .35, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, Z.radius, r(t), r(i), !0), e.stroke();
		e.globalAlpha = this.alpha, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, Z.radius, r(0), r(i), !0), e.stroke(), e.fillStyle = "#ffffff", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2, e.beginPath(), e.arc(Z.radius * Math.cos(r(i)), Z.radius * Math.sin(r(i)), 4, 0, 2 * Math.PI), e.fill(), e.stroke(), e.restore();
	}
	clear() {
		this.alpha = 0, this.slip = 0;
	}
}, wo = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, To = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && N(r.you, r.laps) === "racing", o = e / Z.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = nt(i.run), this.share = i.run * O.dt % M.stepSeconds / M.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = M.most - 1, r = wo.from * Math.PI / 180, i = (wo.to - wo.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + wo.gap / 2, o = r + i * (t + 1) / n - wo.gap / 2, s = vo(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = Z.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, Z.radius, a, o), e.stroke(), e.lineWidth = Z.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : wo.dim), e.beginPath(), e.arc(0, 0, Z.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = wo.glow, e.beginPath(), e.arc(0, 0, Z.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, Eo = {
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
}, Do = class {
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
				for (let e = 0; e < Eo.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < Eo.last && this.untilLaunch <= 0 && (this.untilLaunch = Ao(Eo.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += Eo.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > Eo.most && this.pieces.splice(0, this.pieces.length - Eo.most);
		}
	}
	colour() {
		return Eo.colours[Math.floor(Math.random() * Eo.colours.length)];
	}
	confetto(e, t) {
		let n = Ao(Eo.fall);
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
		for (let r = 0; r < Eo.sparks; r++) {
			let i = 2 * Math.PI * r / Eo.sparks + Math.random() * .2, a = Ao(Eo.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: Eo.sparkLife * (.7 + .3 * Math.random()),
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
function Oo(e) {
	return Math.abs(Math.atan2(e.vy - O.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), O.minSlipSpeed)));
}
function ko(e) {
	return Math.min(Math.max(e, 0), 1);
}
function Ao([e, t]) {
	return e + Math.random() * (t - e);
}
var jo = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, Mo = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < jo.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || N(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > jo.look || Math.abs(r) > jo.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - k.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - k.carWidth / 2, 0), u = Math.hypot(c, l);
			u < jo.near ? this.close.add(e) : u > jo.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < jo.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: jo.colour,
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
				let r = n.age / jo.life, [i, a] = this.calm ? [1, 1] : In(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, No = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, Po = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${yn(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? No.ahead : No.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= No.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / No.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : In(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${No.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, Fo = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, Io = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - Fo.from) / (Fo.full - Fo.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / Fo.ease, 1);
		for (let t of this.streaks) t.along -= Fo.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - Fo.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - Fo.linesFrom) / (1 - Fo.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: Fo.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = Fo.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: Ao(Fo.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, Q = {
	mean: 12,
	least: 1.5,
	again: .25,
	soon: [.4, 1.6],
	life: .45,
	flicker: .12,
	flash: .16,
	bolt: .9,
	steps: 14,
	swing: .05,
	colour: "#e9f1ff"
}, Lo = class {
	constructor() {
		_(this, "wait", Ro()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= Q.life && (this.age = void 0)), !n.wet || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < Q.again ? Ao(Q.soon) : Ro(), this.age = 0, this.bolts = zo()));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / Q.life, i = this.age < Q.flicker ? 1 : this.age < 2 * Q.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = Q.flash * i, e.fillStyle = Q.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = Q.colour, e.shadowColor = Q.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = Q.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = Ro();
	}
};
function Ro() {
	return Q.least + -Math.log(1 - Math.random()) * (Q.mean - Q.least);
}
function zo() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= Q.steps; r++) e.push([t, n * r / Q.steps]), t += (Math.random() - .5) * 2 * Q.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * (Q.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * Q.swing, i += n / Q.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function Bo() {
	return [
		new ho(),
		new gr(),
		new uo(),
		new po(),
		new Lo(),
		new ao(),
		new Mo(),
		new Co(),
		new To(),
		new _o(),
		new So(),
		new Do()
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
}, Vo = $.light * $.lights, Ho = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? Vo + $.after : 0 : Math.min(this.age + e, Vo + $.after) : void 0;
	}
	holding() {
		return this.age === void 0 || this.age < Vo;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= Vo + $.after) return;
		let n = this.age, r = n >= Vo, i = r ? 1 - (n - Vo) / $.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = $.lights * 2 * 11 + ($.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = $.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < $.lights; t++) {
			let i = r || n >= t * $.light;
			e.fillStyle = r ? $.green : i ? $.red : $.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - Vo : n % $.light, u = r ? "GO!" : String($.lights - Math.floor(n / $.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : In(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? $.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
}, Uo = "drift-racers", Wo = [
	.25,
	.5,
	1,
	2,
	4
], Go = 40, Ko = 560, qo = 3, Jo = 4, Yo = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Xo = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Glide School is one straight into one bend to practise on: get up to speed, start the swing about 15 m before the bend, hold the countersteer round it and cross the finish line after it. Hairpin School adds a second bend: a turn all the way back on itself to the left, then a quarter turn to the right, so you catch one slide and swing into the next. The practice courses after it get a little narrower and tighter each time, with more bends and quicker switches of side, up to Final Exam, which is nearly as tight as the full ice tracks.", Zo = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${j.penalty} s to your result and going more than ${j.apron} m past them puts you out.`, Qo = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function $o(e) {
	return !es(e) && e?.course !== !0;
}
function es(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function ts(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function ns() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, t = Ie(), n = (n) => t.filter((e) => e.kind === n).map(({ name: t, level: r, track: i }) => ({
		id: `${n}:${t}`,
		label: `${t} (${e[r].toLowerCase()})`,
		track: i
	}));
	return {
		generated: Object.keys(Oe).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: [...Ne().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		})), ...n("road")],
		circuits: n("circuit"),
		dirt: n("dirt"),
		lots: [{
			id: "lot:random",
			label: "Random lot",
			randomLot: !0
		}, ...We().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))],
		ice: [...ze().map(({ name: e, track: t }) => ({
			id: `course:${e}`,
			label: `${e} (practice)`,
			track: t,
			ice: !0,
			course: !0
		})), ...Re().map(({ name: e, track: t }) => ({
			id: `ice:${e}`,
			label: e,
			track: t,
			ice: !0
		}))]
	};
}
function rs() {
	return 1 + Math.floor(Math.random() * 99999);
}
function is(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: Me(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function as(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: $e(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function os(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, Uo, Qo);
	let i = ne(e, Uo);
	e.dataset.version = "6ff8b2e";
	let a = ns(), o = [
		...a.generated,
		...a.handmade,
		...a.circuits,
		...a.dirt,
		...a.lots,
		...a.ice
	], c = a.handmade[0], l = 0, u, d = !1, f = !1, m = 1, h = "ppo", g = {}, _ = !1, v, x = !1, C = 1, w = gn(), T = Jt(c.track, 1), E = Ua(T.track), re = new Ln(), ie = new Ho(), D = new Io(), ae = new Po(), oe = new qn(), se = [
		D,
		...Bo(),
		ae,
		re,
		oe,
		ie
	], ce = {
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
			fe?.setItem(`${Uo}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, he = () => Number(fe?.getItem("drift-racers:runs") ?? 0) || 0, ge = he(), k, _e = () => {
		if (k !== T && T.started) {
			k = T, ge = he();
			try {
				fe?.setItem(`${Uo}:runs`, String(ge + 1));
			} catch {}
		}
	}, ve = () => ge >= qo ? 0 : Math.min(Math.max(Jo - on(T), 0), 1), ye = !1, be = "", xe = h, Se = [], A = new Et(Uo, Tt(r)), Ce = Yn(n, A), we = y("p", { class: "dr-trophy" }), Te = ee("dr-track"), Ee = y("select", {
		id: Te,
		class: "ag-select"
	});
	for (let [e, t] of [
		["Made from a seed", a.generated],
		["Hand-made", a.handmade],
		["Race circuits", a.circuits],
		["Dirt tracks", a.dirt],
		["Cone lots", a.lots],
		["Ice tracks", a.ice]
	]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", {
			value: e.id,
			"data-label": e.label
		}, e.label));
		Ee.append(n);
	}
	Ee.value = c.id;
	let De = b("New track", () => {
		l = rs(), ct();
	}), Oe = y("span", { class: "ag-muted ag-numbers" }), ke = y("span", { class: "ag-muted ag-numbers" }), Ae = b("Wet track", () => {
		d = !d, ct(!1);
	}, { "aria-pressed": "false" }), je = b("Drift mode", () => {
		f = !f, ft(), ct(!1);
	}, { "aria-pressed": "false" }), Me = b("Reset", () => ht(), { class: "ag-button ag-primary" }), Ne = ee("dr-laps"), Pe = y("select", {
		id: Ne,
		class: "ag-select"
	});
	for (let e of Ht) Pe.append(y("option", { value: String(e) }, String(e)));
	Pe.value = "1";
	let Fe = ee("dr-ghost"), Ie = y("select", {
		id: Fe,
		class: "ag-select"
	});
	for (let e of bn) Ie.append(y("option", {
		value: e,
		"data-label": xn[e]
	}, xn[e]));
	Ie.value = h, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: Te,
		class: "ag-muted"
	}, "Track"), Ee, De, Oe, ke), y("div", { class: "ag-row" }, y("label", {
		for: Fe,
		class: "ag-muted"
	}, "Ghost"), Ie, y("label", {
		for: Ne,
		class: "ag-muted"
	}, "Laps"), Pe, Ae, je, Me));
	let Le = y("strong", {}, "None yet"), Re = y("span", {}, "Your best on this track"), ze = y("strong", {}, ""), Be = "", Ve = y("span", {}, "The ghost's lap"), He = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, Le, Re), y("div", { class: "ag-stat" }, ze, Ve)), Ue = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), We = Ue.getContext("2d");
	if (We === null) throw Error("This browser cannot draw on a canvas.");
	let Ge = b("Pause", () => gt(!x), { "aria-pressed": "false" }), Ke = b("Step", () => {
		T.started = !0, an(T, _n(w)), Rt(0, O.dt);
	}), qe = ee("dr-speed"), Je = y("select", {
		id: qe,
		class: "ag-select"
	});
	for (let e of Wo) Je.append(y("option", { value: String(e) }, `${e}x`));
	Je.value = "1";
	let Ye = b("Follow car", () => {
		v = !(v ?? zt()), Ye.setAttribute("aria-pressed", String(!v)), st();
	}, { "aria-pressed": "false" }), Xe = (e, t, n) => {
		let r = y("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), w = {
				...w,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (T.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Ze = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, Xe("◀", "left", "Steer left"), Xe("▶", "right", "Steer right")), y("div", { class: "ag-row" }, Xe("Brake", "brake", "Brake"), Xe("Slide", "handbrake", "Handbrake"), Xe("Gas", "gas", "Gas"))), Qe = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", Zo, " ", Xo), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Zo, " ", Xo));
	i.stage.append(He, Ue, Ze, y("div", { class: "ag-row" }, Ge, Ke, y("label", {
		for: qe,
		class: "ag-muted"
	}, "Speed"), Je, Ye), Qe);
	let $e = y("p", {
		class: "ag-status",
		role: "status"
	}), M = {
		you: y("tr"),
		ghost: y("tr")
	}, et = y("tr"), tt = y("table", { class: "dr-table" }, y("thead", {}, et), y("tbody", {}, M.you, M.ghost)), rt = y("p", { class: "ag-muted ag-numbers" }), it = y("p", { class: "ag-muted ag-numbers" }), at = y("p", { class: "ag-muted" });
	i.side.append(te("Race", tt, $e, we, rt, it), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), y("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), at, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), Ce.element);
	function ot() {
		return `${c.id}:${l}:${d ? "wet" : "dry"}${f ? ":drift" : ""}${m > 1 ? `:laps${m}` : ""}`;
	}
	function st() {
		Ue.focus({ preventScroll: !0 });
	}
	function ct(e = !0, t = !0) {
		c = o.find((e) => e.id === Ee.value) ?? c;
		let n;
		if (c.randomLot === !0) {
			if (e || l === 0 || u === void 0) {
				let e = as(l === 0 ? rs() : l);
				l = e.seed, u = e.lot;
			}
			n = u.track, Oe.textContent = `Lot ${l}`;
		} else if (c.level !== void 0) {
			if (u = void 0, e || l === 0) {
				let e = is(c.level, l === 0 ? rs() : l);
				l = e.seed, n = e.track;
			} else n = T.track;
			Oe.textContent = `Track ${l}`;
		} else l = 0, u = c.lot, n = c.track, Oe.textContent = "";
		De.disabled = !es(c), c.ice === !0 && (d = !1, f && (f = !1, ft())), Ae.disabled = c.ice === !0, je.disabled = c.ice === !0, Ae.setAttribute("aria-pressed", String(d)), je.setAttribute("aria-pressed", String(f)), Pe.disabled = c.course === !0, c.course === !0 && (m = 1, Pe.value = "1");
		let r = m > 1 ? ` over ${m} laps` : "";
		Re.textContent = f ? `Your best drift score${r}` : m > 1 ? `Your best${r}` : "Your best on this track", Ve.textContent = f ? `The ghost's drift score${r}` : m > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = d ? Ut : 1, a = Cn(n, i, f, h, g, m, u);
		T = Jt(n, i, a.driver, m, u), E = Ua(n, u, c.id.split(":")[1] ?? ""), pt();
		let s = hn(n);
		ke.textContent = u === void 0 ? n.ice ? "100% ice" : s.dirt === 0 ? "100% road" : s.road === 0 ? "100% dirt" : `${s.road}% road, ${s.dirt}% dirt` : `${u.conesX.length} cones on asphalt`, Be = a.lap === void 0 ? "Does not finish" : yn(a.lap), at.textContent = dt(a.name), xe = a.name, Se = a.offTrack, ut(), ye = !1, be = "", we.textContent = "", t && st();
	}
	function lt() {
		return Dn(c.id, !$o(c));
	}
	function ut() {
		let e = lt(), t = En(d, f);
		Ce.element.hidden = e === void 0, e !== void 0 && Ce.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of Ie.options) {
			let i = e !== void 0 && A.has(On(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of Ee.options) $o(o.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(A.has(An(e.value))));
	}
	function dt(e) {
		if (e === h) return "";
		let t = `so the ${Yo[e]} races instead`;
		return _ ? `The learned ghosts could not be loaded, ${t}.` : Sn(h, f).every((e) => g[e] === void 0) ? `The ${Yo[h]} is still loading, ${t} for now.` : `The ${Yo[h]} goes off on this track, ${t}.`;
	}
	function ft() {
		for (let e of bn.slice(bn.indexOf(h)).flatMap((e) => Sn(e, f))) g[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => St(vt(e, i), r.hold ?? 1));
		}).then((t) => {
			g[e] = t, T.started || ct(!1, !1);
		}).catch(() => {
			_ = !0, T.started || ct(!1, !1);
		});
	}
	function pt() {
		for (let e of se) e.clear();
		ue = void 0;
		let e = ot();
		ce = {
			best: pe(e),
			bestHalf: pe(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function mt() {
		ce.half === void 0 && cn(T, T.you) >= .5 && N(T.you, T.laps) === "racing" && (ce.half = T.you.steps * O.dt, ce.bestHalf !== void 0 && ae.show("Halfway", ce.half - ce.bestHalf));
		let e = dn(T, f);
		e === void 0 || ce.finished || (ce.finished = !0, ce.best !== void 0 && ae.show(f ? "Drift score" : "Finish", e - ce.best), ce.half !== void 0 && e < (ce.best ?? 1e400) && me(ot(), ce.half, "split"));
	}
	function ht() {
		T = Jt(T.track, T.grip, T.ghostDriver, T.laps, T.lot), pt(), ye = !1, be = "", we.textContent = "", st();
	}
	function gt(e) {
		x = e, Ge.textContent = x ? "Resume" : "Pause", Ge.setAttribute("aria-pressed", String(x)), Ke.disabled = !x;
	}
	Ee.addEventListener("change", () => {
		l = 0;
		let e = ts(c);
		ts(o.find((e) => e.id === Ee.value)) && !e && !f && (f = !0, ft()), ct();
	}), Pe.addEventListener("change", () => {
		m = Number(Pe.value), ct(!1);
	}), Ie.addEventListener("change", () => {
		h = Ie.value, ft(), ct(!1);
	}), Je.addEventListener("change", () => {
		C = Number(Je.value), st();
	});
	function _t(e, t, n, r, i, a) {
		let o = N(r, T.laps), s = un(r, i, f, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : T.laps > 1 ? `Lap ${ln(T, r)} of ${T.laps}` : `${Math.floor(100 * cn(T, r))}%`, l = yn(s === void 0 ? Math.min(r.steps * O.dt, 180 * T.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...T.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function yt() {
		let e = N(T.you, T.laps), t = N(T.ghost, T.laps), n = dn(T, f), r = fn(T, f);
		if (e === "disqualified" && T.lot !== void 0) return `You are out because all four wheels went more than ${j.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${yn(e)}.` : n > r ? `The ghost beat you by ${yn(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n !== void 0 && pn(T, f) ? "You crossed the line first, so you beat the ghost." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function bt() {
		ze.textContent = Yt(T) ? Be : "Hidden", Ye.setAttribute("aria-pressed", String(!(v ?? zt()))), et.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...T.lot === void 0 ? [] : [y("th", {}, "Cones")]), _t(M.you, "You", "#e0a43a", T.you, T.yourDrift, en(T.yourCones)), _t(M.ghost, "Ghost", "#8fb5e4", T.ghost, T.ghostDrift, en(T.ghostCones));
		let e = yt();
		$e.textContent = e;
		let t = N(T.you, T.laps);
		$e.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = dn(T, f), r = ot();
		n !== void 0 && !ye && (pe(r) ?? 1e400) > n && (me(r, n), ye = !0, i.live.textContent = `New best ${f ? "drift score" : "lap"} of ${yn(n)}.`);
		let a = yn(T.driftSteps * O.dt), o = yn(T.longestRun * O.dt), s = en(T.yourCones);
		it.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${yn(s * j.penalty)} to your ${f ? "drift score" : "time"}.`, rt.textContent = T.driftSteps === 0 ? "" : f ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${yn(T.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${T.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = pe(r);
		Le.textContent = c === void 0 ? "None yet" : yn(c), Le.classList.toggle("dr-new", ye), e !== be && (be = e, e !== "" && (i.live.textContent = e)), xt(e);
	}
	function xt(e) {
		let t = lt();
		if (t === void 0) return;
		let n = jn(pn(T, f), xe, Se);
		if (n.length === 0) return;
		let r = En(d, f), a = Mn(A, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${Yo[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), we.textContent = s, i.live.textContent = `${e} ${s}`, oe.show(Ct(t, r, a)), ut();
	}
	function Ct(e, t, n) {
		let r = bn.filter((n) => A.has(On(e, t, n))).length, i = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${r} of ${bn.length} cups`
		}];
		if (n.silver) {
			let t = wn.filter((t) => A.has(kn(e, t))).length;
			i.push({
				kind: "silver",
				count: 1,
				caption: `${t} of ${wn.length} silvers`
			});
		}
		return n.gold && i.push({
			kind: "gold",
			count: 1,
			caption: ""
		}), i;
	}
	function wt() {
		let e = T.yourDrift, t = e.run > 0 ? [`Drift ${yn(e.run * O.dt)}${f ? ` x${nt(e.run)}` : ""}`] : [];
		return f && e.bonus >= .05 ? [...t, `-${yn(e.bonus)}`] : t;
	}
	function Dt() {
		let e = en(T.yourCones);
		return T.lot !== void 0 && e > 0 ? [`Cones ${e} +${yn(e * j.penalty)}`] : [];
	}
	function Ot() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return T.started ? x ? "Paused" : T.you.disqualified ? "You are out, so press Reset to race again" : Yt(T) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function kt() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let At = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !kt()) return;
		let t = vn(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), ht()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), gt(!x)) : (e.preventDefault(), w = {
			...w,
			[t]: !0
		}, t !== "handbrake" && (T.started = !0));
	}, jt = (e) => {
		let t = vn(e.code);
		t !== void 0 && (kt() && e.preventDefault(), w = {
			...w,
			[t]: !1
		});
	}, Mt = () => {
		w = gn();
	};
	r.addEventListener("keydown", At), r.addEventListener("keyup", jt), r.addEventListener("blur", Mt);
	let Nt = 0, Pt, Ft = 0, It = 0, Lt = (e) => {
		let t = Pt === void 0 ? 0 : Math.min((e - Pt) / 1e3, .25);
		Pt = e, de = e / 1e3, _e();
		let n = 0;
		if (!x && T.started && !re.holding() && !ie.holding()) {
			for (Nt += t * C; Nt >= O.dt && n < Go;) an(T, _n(w)), Nt -= O.dt, n += 1;
			n === Go && (Nt = 0);
		} else Nt = 0;
		Rt(x ? 0 : t, n * O.dt), Bt(), It += 1, It % 4 == 0 && bt(), Ft = r.requestAnimationFrame(Lt);
	};
	function Rt(e, t) {
		let n = Rn(T, f), r = n === "win" && !re.revealed() ? void 0 : n, i = {
			session: T,
			wet: d,
			calm: le,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: f,
			follow: !(v ?? zt())
		};
		mt();
		for (let n of se) n.advance(e, t, i);
		r === void 0 ? ue = void 0 : ue?.result !== r && (ue = {
			result: r,
			at: de
		});
	}
	function zt() {
		return Ue.getBoundingClientRect().width >= Ko;
	}
	function Bt() {
		let e = Ue.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(Ue.width !== Math.round(n * t) || Ue.height !== Math.round(i * t)) && (Ue.width = Math.round(n * t), Ue.height = Math.round(i * t));
		let a = Math.round(Math.hypot(T.you.car.vx, T.you.car.vy) * 3.6);
		no(We, {
			track: T.track,
			paths: E,
			lot: T.lot,
			knocked: T.yourCones,
			flights: T.flights,
			you: T.you,
			ghost: T.ghost,
			marks: T.marks,
			whole: v ?? zt(),
			readout: [
				`${yn(on(T))}`,
				`${a} km/h`,
				...wt(),
				...Dt()
			],
			banner: Ot(),
			glow: ve(),
			effects: se,
			verdict: ue === void 0 ? void 0 : {
				result: ue.result,
				age: de - ue.at
			},
			shake: re.shake(),
			carScale: re.carScale(),
			zoom: re.zoom() * D.zoom(),
			wet: d,
			calm: le
		}, [n, i], t);
	}
	return gt(!1), ct(!0, !1), ft(), bt(), Ft = r.requestAnimationFrame(Lt), { destroy() {
		r.cancelAnimationFrame(Ft), r.removeEventListener("keydown", At), r.removeEventListener("keyup", jt), r.removeEventListener("blur", Mt), S(e, Uo);
	} };
}
// src/games/drift-racers.ts
var ss = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), cs = u(Uo, (e) => os(e, ss));
export { cs as mount };
