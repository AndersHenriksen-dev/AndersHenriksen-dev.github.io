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
var ee = 0;
function x(e) {
	return ee += 1, `${e}-${ee}`;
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
			name: "Knot Garden",
			level: "expert",
			control: [
				[0, -29.3],
				[22.8, -42.3],
				[45.6, -29.3],
				[39.1, -9.8],
				[32.5, -2.2],
				[32.7, 5.9],
				[42.3, 13],
				[48.8, 35.8],
				[26, 45.6],
				[9.8, 29.3],
				[-9.8, 29.3],
				[-26, 45.6],
				[-48.8, 35.8],
				[-42.3, 13],
				[-32.7, 5.9],
				[-32.5, -2.2],
				[-39.1, -9.8],
				[-45.6, -29.3],
				[-22.8, -42.3]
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
					[42, 30],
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
				name: "Bus Depot",
				width: 12,
				min_bend_radius: 9,
				control: [
					[-41.4, -30.9],
					[-35, -28.8],
					[-30, -27.4],
					[-25, -28.5],
					[-20, -32],
					[-15, -35.5],
					[-10, -36.6],
					[-5, -35.5],
					[0, -32],
					[5, -28.5],
					[10, -27.4],
					[15, -28.5],
					[20, -32],
					[25, -35.5],
					[30, -36.6],
					[35, -35.1],
					[40, -32],
					[54, -28],
					[61, -12],
					[61, 12],
					[54, 28],
					[41.4, 30.9],
					[35, 28.8],
					[30, 27.4],
					[25, 28.5],
					[20, 32],
					[15, 35.5],
					[10, 36.6],
					[5, 35.5],
					[0, 32],
					[-5, 28.5],
					[-10, 27.4],
					[-15, 28.5],
					[-20, 32],
					[-25, 35.5],
					[-30, 36.6],
					[-35, 35.1],
					[-40, 32],
					[-54, 28],
					[-61, 12],
					[-61, -12],
					[-54, -28]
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
					[-54.1, 39.4],
					[-50, 24],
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
function le(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return C(e, -r, r);
}
function O(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), D.minSlipSpeed)), r = C(t.steer, -1, 1), i = C(Math.abs(r) / D.releaseBand, 0, 1), a = D.releaseCountersteer + (D.countersteer - D.releaseCountersteer) * i, o = C(r * D.maxSteer / (1 + (e.vx / D.steerSpeed) ** 2) + a * se(e) * n, -2 * D.maxSteer, 2 * D.maxSteer), s = D.steerRate * D.dt;
	return e.steer + C(o - e.steer, -s, s);
}
function ue(e, t, n, r) {
	let i = D.cgToFront + D.cgToRear, a = D.mass * D.gravity, o = se(e), s = 1 + D.driftGrip * o, c = C(n.throttle, -1, 1), l = Math.max(-c, 0), u = D.liftShift * (1 - Math.max(c, 0)) + D.brakeShift * l, d = (1 + u) * s * r.frontGrip * D.grip * a * D.cgToRear / i, f = (1 - u) * s * r.rearGrip * D.grip * D.rearGrip * a * D.cgToFront / i, p = Math.max(Math.abs(e.vx), D.minSlipSpeed), m = Math.atan2(e.vy + D.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - D.cgToRear * e.yawRate, p), g = C(e.vx / D.stopSpeed, -1, 1), _ = C(n.handbrake, 0, 1), v = C(e.vx / D.stopSpeed, 0, 1), y = l * D.brakeForce * v, b = l * D.reverseForce * (1 - v) * C(1 + e.vx / D.reverseSpeed, 0, 1), ee = -y * (D.cgToRear / i), x = Math.max(c, 0) * D.driveForce, te = -y * (D.cgToFront / i) - b - _ * D.handbrakeForce * g, ne = C(x + te, -f, f), re = C(D.driftCoupling + D.driftHoldGain * (D.driftAngle - Math.abs(h)), 0, 1), S = D.gripCoupling + (re - D.gripCoupling) * o, w = Math.min(S * x + Math.abs(te), f);
	return [
		le(ce(m, d), ee, d),
		le(ce(h, f), w, f),
		ne + ee * Math.cos(t)
	];
}
function de(e, t, n) {
	let r = O(e, t), [i, a, o] = ue(e, r, t, n), s = D.drag * e.vx * Math.abs(e.vx) + (D.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = D.cgToFront * i * Math.cos(r) - D.cgToRear * a, d = e.vx + D.dt * (c / D.mass + e.vy * e.yawRate), f = e.vy + D.dt * (l / D.mass - e.vx * e.yawRate), p = e.yawRate + D.dt * u / D.yawInertia, m = e.heading + D.dt * p, h = Math.cos(m), g = Math.sin(m);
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
function k(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var pe = class {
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
}, A = E.layout;
function me(e, t) {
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
function j(e, t, n) {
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
function he(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + T(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(w(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [j(u, o, i), j(u, o, a)];
}
function ge(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = S(a - n, r), s = S(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = T(c, l) * T(u, d) * T(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function M(e, t, n = [], r = 0) {
	let [i, a] = he(...me(e, A.splineSamples), A.spacing), o = i.length, s = new Float64Array(o), c = new Float64Array(o), l = new Float64Array(o), u = new Float64Array(o), d = new Float64Array(o);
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
		curvature: ge(i, a, A.bendWindow),
		length: d[o - 1] + T(i[0] - i[o - 1], a[0] - a[o - 1])
	};
}
function _e(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = A.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / A.spacing);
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
function N(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -A.searchWindow; e <= A.searchWindow; e++) c(S(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function ve(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = A.carLength / 2, o = A.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = N(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron;
	});
}
// src/race/generate.ts
var ye = E.generate.levels;
function P(e, t) {
	let n = E.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function be(e, t) {
	let n = e, r = M(n, t.width);
	for (let e = 0; e < E.generate.easeRounds; e++) {
		let e = /* @__PURE__ */ new Set();
		if (r.curvature.forEach((i, a) => {
			if (Math.abs(i) <= 1 / t.minBendRadius) return;
			let o = 0, s = 1e400;
			n.forEach(([e, t], n) => {
				let i = r.centreX[a] - e, c = r.centreY[a] - t, l = i * i + c * c;
				l < s && (s = l, o = n);
			}), e.add(o);
		}), e.size === 0) break;
		let i = n.length, a = n;
		n = a.map((t, n) => {
			if (!e.has(n)) return t;
			let r = a[(n - 1 + i) % i], o = a[(n + 1) % i], s = (r[0] + o[0]) / 2, c = (r[1] + o[1]) / 2, l = E.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), r = M(n, t.width);
	}
	return r;
}
function F(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function xe(e, t) {
	let n = ye[t], r = new pe(e);
	for (let e = 0; e < E.generate.maxAttempts; e++) {
		let e = be(P(r, n), n);
		if (_e(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: F(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${E.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Se() {
	return E.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: M(e.control, ye[e.level].width, e.dirt)
	}));
}
// src/race/cones.ts
var I = E.cones;
function Ce(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + T(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(w(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [j(u, s, a), j(u, s, o)];
}
function we(e, t) {
	let [n, r] = Ce(e, 1, t), [i, a] = Ce(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Te(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= A.carLength / 2 + I.coneRadius && Math.abs(-r * o + i * a) <= A.carWidth / 2 + I.coneRadius;
}
function Ee(e, t, n) {
	let r = [], i = A.carLength / 2 + A.carWidth / 2 + I.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Te(e, a, n) && r.push(a));
	return r;
}
function L() {
	return I.lots.map(({ name: e, width: t, minBendRadius: n, control: r }) => {
		let i = M(r, t, [], I.apron), [a, o] = we(i, I.coneGap);
		return {
			name: e,
			track: i,
			minBendRadius: n,
			conesX: a,
			conesY: o
		};
	});
}
// src/race/driftScore.ts
var R = E.driftScore;
function De() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function Oe(e) {
	return se(e) > R.driftingShare && Math.abs(e.vx) > R.minSpeed;
}
function ke(e) {
	return Math.min(1 + Math.floor(e * D.dt / R.stepSeconds), R.most);
}
function Ae(e, t) {
	return !t && e.run > 0 && e.lapse < R.switchSeconds / D.dt;
}
function z(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + R.rate * D.dt * ke(t)
		};
	}
	return Ae(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function je(e, t) {
	return e - t;
}
// src/race/surface.ts
var B = E.surface, Me = [
	B.asphalt,
	B.dirt,
	B.grass
];
function Ne(e, t) {
	let n = S(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function Pe(e, t) {
	return e.apron > 0 ? 0 : Math.abs(t.offset) > e.width / 2 ? 2 : +!!Ne(e, t.along);
}
function V(e, t, n, r) {
	let [i, a, o, s] = fe(t), c = Me[Pe(e, N(e, i, a, n))], l = Me[Pe(e, N(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var H = E.observe, Fe = 7 + H.rayAngles.length + H.bendsAhead.length + 3;
function Ie(e, t, n) {
	return S(t + w(n / e.distance[1]), e.centreX.length);
}
function Le(e, t, n, r) {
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
function Re(e, t, n) {
	let { car: r } = t, i = N(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = S(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / H.speedScale,
		r.vy / H.sideSpeedScale,
		r.yawRate / H.yawRateScale,
		k(r),
		r.steer / D.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Le(e, t, H.rayAngles, H.rayLength).map((e) => e / H.rayLength), l = H.bendsAhead.map((n) => e.curvature[Ie(e, t.sample, n)] * H.bendScale), u = V(e, r, t.sample, n), d = Ne(e, e.distance[Ie(e, t.sample, H.gripAhead)]) ? B.dirt.grip : B.asphalt.grip;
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
var ze = 3;
function Be(e, t) {
	let n = [
		Fe,
		...t,
		ze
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
function Ve(e, t) {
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
function U(e) {
	return {
		steer: C(e[0], -1, 1),
		throttle: C(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function He(e, t, n, r) {
	return U(Ve(e, Re(t, n, r)));
}
function Ue(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = He(e, r, i, a)), n);
}
// src/shell/trophies.ts
var We = 200;
function Ge(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, We)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Ke(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var qe = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = Ge(n);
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
}, W = "http://www.w3.org/2000/svg", Je = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Ye(e) {
	let t = e.createElementNS(W, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(W, "path");
	return n.setAttribute("d", Je), t.append(n), t;
}
// src/race/control.ts
var G = E.control;
function Xe(e) {
	return S(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Ze(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(G.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = S(t + s, r), c = (Ne(e, e.distance[a]) ? B.dirt.grip : B.asphalt.grip) * n * D.grip * D.gravity * G.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * G.brakeDecel * (s * i)));
	}
	return o;
}
function Qe(e, t, n) {
	let r = t.car, i = e.centreX.length, a = C(G.lookaheadTime * Math.abs(r.vx), G.lookaheadMin, G.lookaheadMax), o = S(t.sample + w(a / e.distance[1]), i), s = r.heading + k(r), c = Xe(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = D.cgToFront + D.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = N(e, r.x, r.y, t.sample).offset, f = C(u / (D.maxSteer / (1 + (r.vx / D.steerSpeed) ** 2)) - G.offsetGain * d, -1, 1), p = C(G.speedGain * (Ze(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(k(r)) > G.slideSlip && (p = Math.min(p, G.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function $e(e) {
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
function et(e) {
	return e.lapSteps >= 0;
}
function tt(e) {
	return !et(e) && !e.disqualified;
}
function nt(e, t, n) {
	return S(n - t + e.length / 2, e.length) - e.length / 2;
}
function rt(e, t, n, r, i = 1) {
	let a = de(t.car, n, V(e, t.car, t.sample, r)), o = N(e, a.x, a.y, t.sample), s = tt(t), c = s ? t.progress + nt(e, t.along, o.along) : t.progress, l = t.disqualified || s && ve(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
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
var it = [
	1,
	2,
	3,
	5
], at = .7, ot = 1200;
function st(e, t, n = Qe, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: $e(e),
		ghost: $e(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		longestRun: 0,
		yourDrift: De(),
		ghostDrift: De()
	};
}
function K(e, t = 1) {
	return et(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * D.dt >= 180 * t ? "out of time" : "racing";
}
function ct(e) {
	return K(e.you, e.laps) !== "racing" && K(e.ghost, e.laps) !== "racing";
}
function lt(e) {
	return Oe(e.car) && tt(e);
}
function q(e) {
	let t = e.car;
	return {
		x: t.x - D.cgToRear * Math.cos(t.heading),
		y: t.y - D.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function ut(e) {
	let t = e.marks, n = lt(e.you) && K(e.you, e.laps) === "racing";
	if (n || Ae(e.yourDrift, n)) t.push(q(e.you)), t.length > ot && t.splice(0, t.length - ot);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = z(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = z(e.ghostDrift, lt(e.ghost) && K(e.ghost, e.laps) === "racing");
}
function J(e) {
	return e.reduce((e, t) => e + t, 0);
}
function dt(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = I.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = I.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * I.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function ft(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - I.knock.friction * D.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * D.dt, t.y += t.vy * D.dt, t.angle += t.launch > 0 ? t.spin * n * D.dt / t.launch : 0;
	}
}
function pt(e) {
	let t = e.lot;
	if (t !== void 0) {
		ft(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (K(n, e.laps) === "racing") for (let a of Ee(t, r, n.car)) r[a] = 1, i && e.flights.set(a, dt(n, t.conesX[a], t.conesY[a]));
	}
}
function mt(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = K(e.you, i) === "out of time" || et(e.you) ? a : t;
	e.you = rt(n, e.you, o, r, i);
	let s = tt(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = rt(n, e.ghost, s, r, i), e.steps += 1, ut(e), pt(e);
}
function ht(e) {
	return e.steps * D.dt;
}
function gt(e) {
	return et(e) ? e.lapSteps * D.dt : void 0;
}
function _t(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function vt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function yt(e, t, n, r = 0) {
	let i = gt(e);
	if (i !== void 0) return (n ? je(i, t.bonus) : i) + r * I.penalty;
}
function bt(e, t) {
	return yt(e.you, e.yourDrift, t, J(e.yourCones));
}
function xt(e, t) {
	return yt(e.ghost, e.ghostDrift, t, J(e.ghostCones));
}
function St(e, t) {
	let n = bt(e, t);
	if (n === void 0 || K(e.ghost, e.laps) === "racing") return !1;
	let r = xt(e, t);
	return r === void 0 || n < r;
}
function Ct(e, t, n = !1, r = Qe, i = 1, a = void 0) {
	let o = st(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; K(o.ghost, i) === "racing";) mt(o, s);
	return xt(o, n);
}
function wt(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + S(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Tt() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Et(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Dt(e) {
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
function Y(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var X = [
	"ppo",
	"imitation",
	"rule"
], Ot = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function kt(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo", "ppo-all"] : [e];
}
function At(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of X.slice(X.indexOf(r))) {
		let r = kt(c, n), l = r.length === 0 ? [Qe] : r.map((e) => i[e]), u = !1;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Ct(e, t, n, r, a, o);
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
var jt = [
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
function Mt(e, t) {
	return jt.find((n) => n.wet === e && n.drift === t);
}
function Nt(e, t) {
	return t ? void 0 : e;
}
function Pt(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function Ft(e, t) {
	return `${e}|${t.id}|all`;
}
function It(e) {
	return `${e}|gold`;
}
function Lt(e, t, n, r) {
	return {
		ghosts: r.filter((r) => e.award(Pt(t, n, r))),
		silver: X.every((r) => e.has(Pt(t, n, r))) && e.award(Ft(t, n)),
		gold: jt.every((n) => e.has(Ft(t, n))) && e.award(It(t))
	};
}
// src/drift/trophyBoard.ts
function Rt(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, Ye(e), y("span", { class: "ag-sr-only" }, i));
}
function zt(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Only the hand-made tracks and cone lots have trophies, since a track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = t.has(It(a));
			n.replaceChildren(Rt(e, s, "gold", "Gold trophy for this track"), s ? "You hold the gold trophy for this track." : "Win all four silvers on this track for its gold trophy.");
			let c = y("tr", {}, y("th", {}, ""), ...X.map((e) => y("th", {}, Ot[e])), y("th", {}, "Silver")), l = jt.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...X.map((r) => y("td", {}, Rt(e, t.has(Pt(a, n, r)), "ghost", `${Ot[r]}, ${n.label.toLowerCase()}`))), y("td", {}, Rt(e, t.has(Ft(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, c), y("tbody", {}, ...l));
			let u = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = u === 0 ? "" : `You hold gold trophies on ${u} ${u === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/draw.ts
var Z = {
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
}, Q = {
	margin: 10,
	bayWidth: 2.7,
	bayDepth: 5.2,
	rowSpacing: 24,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, Bt = 110, Vt = 5, Ht = .5, Ut = 20, Wt = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Gt = 8;
function Kt(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function qt(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return r.closePath(), r;
}
function Jt(e, t, n) {
	return Math.abs(N(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function Yt(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => Jt(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function Xt(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = qt(e, e.width / 2 + e.apron);
	r.addPath(qt(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	Yt(e, i, t.minX, t.maxX, t.maxY, -1), Yt(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) Yt(e, i, t.minX, t.maxX, n, 1), Yt(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function Zt(e, t = void 0) {
	let n = e.centreX.length, r = Kt(e, 0, n - 1);
	r.closePath();
	let i = e.distance[1], a = e.dirt.map(([t, r]) => {
		let a = Math.floor(t * e.length / i), o = Math.ceil(r * e.length / i);
		return o < a && (o += n), Kt(e, a, o);
	}), o = new Path2D(), s = !1;
	for (let t = 0; t <= n; t++) {
		let r = e.distance[t % n], i = ![
			-Wt.clear,
			0,
			Wt.clear
		].some((t) => Ne(e, (r + t + e.length) % e.length));
		i && s ? o.lineTo(e.centreX[t % n], e.centreY[t % n]) : i && o.moveTo(e.centreX[t % n], e.centreY[t % n]), s = i;
	}
	let c = e.width / 2, l = [
		e.centreX[0] + c * e.normalX[0],
		e.centreY[0] + c * e.normalY[0],
		e.centreX[0] - c * e.normalX[0],
		e.centreY[0] - c * e.normalY[0]
	], u = 1e400, d = -1e400, f = 1e400, p = -1e400;
	for (let t = 0; t < n; t++) u = Math.min(u, e.centreX[t]), d = Math.max(d, e.centreX[t]), f = Math.min(f, e.centreY[t]), p = Math.max(p, e.centreY[t]);
	let m = t === void 0 ? e.width : e.width / 2 + e.apron + Q.margin, h = {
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
		lot: Xt(e, h),
		dirt: a,
		line: new Path2D(),
		start: l,
		bounds: h
	};
}
function Qt(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Ut, e));
	return {
		x: n.x + a(Ht * (n.vx * r - n.vy * i)),
		y: n.y + a(Ht * (n.vx * i + n.vy * r)),
		scale: Math.max(t / Bt, Vt)
	};
}
function $t(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function en(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function tn(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = Z.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), on(e, n.start);
}
function nn(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function rn(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function an(e, t, n, r) {
	if (n.lot !== void 0) tn(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = Z.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = Z.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Z.dirt;
		for (let t of n.dirt) e.stroke(t);
		e.strokeStyle = Z.line, e.lineWidth = Math.max(Wt.width, r), e.setLineDash([Wt.dash, Wt.gap]), e.stroke(n.line), e.setLineDash([]), on(e, n.start);
	}
}
function on(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / Gt;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < Gt; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function sn(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = Z.marks, e.lineWidth = A.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function cn(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? Z.out : n;
	let o = A.carLength, s = A.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function ln(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = $t(t.paths, i - 8, i - 8);
	en(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, Z.you]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function un(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Z.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? $t(t.paths, n[0], n[1]) : Qt(t.you, n[0]);
	if (en(e, i, r, [0, 0], n), an(e, t.track, t.paths, 1 / i.scale), sn(e, t.marks), t.lot !== void 0 && (rn(e, t.flights, 1 / i.scale), nn(e, t.lot, t.knocked, 1 / i.scale)), cn(e, t.ghost, Z.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-A.carLength / 2, -A.carWidth / 2, A.carLength, A.carWidth), e.restore()), cn(e, t.you, Z.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || ln(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/drift/view.ts
var $ = "drift-racers", dn = [
	.25,
	.5,
	1,
	2,
	4
], fn = 40, pn = 560, mn = 3, hn = 4, gn = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, _n = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${I.penalty} s to your result and going more than ${I.apron} m past them puts you out.`, vn = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function yn() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(ye).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: Se().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		})),
		lots: L().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))
	};
}
function bn() {
	return 1 + Math.floor(Math.random() * 99999);
}
function xn(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: xe(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Sn(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, $, vn);
	let i = ne(e, $);
	e.dataset.version = "3c2161b";
	let a = yn(), o = [
		...a.generated,
		...a.handmade,
		...a.lots
	], c = a.handmade[0], l = 0, u = !1, d = !1, f = 1, m = "ppo", h = {}, g = !1, _, v = !1, ee = 1, S = Tt(), C = st(c.track, 1), w = Zt(C.track), T = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), ie = (e) => {
		let t = Number(T?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, ae = (e, t) => {
		try {
			T?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, E = () => Number(T?.getItem("drift-racers:runs") ?? 0) || 0, oe = E(), se, ce = () => {
		if (se !== C && C.started) {
			se = C, oe = E();
			try {
				T?.setItem(`${$}:runs`, String(oe + 1));
			} catch {}
		}
	}, le = () => oe >= mn ? 0 : Math.min(Math.max(hn - ht(C), 0), 1), O = !1, ue = "", de = m, fe = [], k = new qe($, Ke(r)), pe = zt(n, k), A = y("p", { class: "dr-trophy" }), me = x("dr-track"), j = y("select", {
		id: me,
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
		j.append(n);
	}
	j.value = c.id;
	let he = b("New track", () => {
		l = bn(), U();
	}), ge = y("span", { class: "ag-muted ag-numbers" }), M = y("span", { class: "ag-muted ag-numbers" }), _e = b("Wet track", () => {
		u = !u, U(!1);
	}, { "aria-pressed": "false" }), N = b("Drift mode", () => {
		d = !d, W(), U(!1);
	}, { "aria-pressed": "false" }), ve = b("Reset", () => Je(), { class: "ag-button ag-primary" }), ye = x("dr-laps"), P = y("select", {
		id: ye,
		class: "ag-select"
	});
	for (let e of it) P.append(y("option", { value: String(e) }, String(e)));
	P.value = "1";
	let be = x("dr-ghost"), F = y("select", {
		id: be,
		class: "ag-select"
	});
	for (let e of X) F.append(y("option", {
		value: e,
		"data-label": Ot[e]
	}, Ot[e]));
	F.value = m, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: me,
		class: "ag-muted"
	}, "Track"), j, he, ge, M), y("div", { class: "ag-row" }, y("label", {
		for: be,
		class: "ag-muted"
	}, "Ghost"), F, y("label", {
		for: ye,
		class: "ag-muted"
	}, "Laps"), P, _e, N, ve));
	let xe = y("strong", {}, "None yet"), Se = y("span", {}, "Your best on this track"), Ce = y("strong", {}, ""), we = "", Te = y("span", {}, "The ghost's lap"), Ee = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, xe, Se), y("div", { class: "ag-stat" }, Ce, Te)), L = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), R = L.getContext("2d");
	if (R === null) throw Error("This browser cannot draw on a canvas.");
	let De = b("Pause", () => Ye(!v), { "aria-pressed": "false" }), Oe = b("Step", () => {
		C.started = !0, mt(C, Et(S));
	}), Ae = x("dr-speed"), z = y("select", {
		id: Ae,
		class: "ag-select"
	});
	for (let e of dn) z.append(y("option", { value: String(e) }, `${e}x`));
	z.value = "1";
	let je = b("Follow car", () => {
		_ = !(_ ?? gt()), je.setAttribute("aria-pressed", String(!_)), Ve();
	}, { "aria-pressed": "false" }), B = (e, t, n) => {
		let r = y("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), S = {
				...S,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (C.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Me = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, B("◀", "left", "Steer left"), B("▶", "right", "Steer right")), y("div", { class: "ag-row" }, B("Brake", "brake", "Brake"), B("Slide", "handbrake", "Handbrake"), B("Gas", "gas", "Gas"))), Ne = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", _n), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", _n));
	i.stage.append(Ee, L, Me, y("div", { class: "ag-row" }, De, Oe, y("label", {
		for: Ae,
		class: "ag-muted"
	}, "Speed"), z, je), Ne);
	let Pe = y("p", {
		class: "ag-status",
		role: "status"
	}), V = {
		you: y("tr"),
		ghost: y("tr")
	}, H = y("tr"), Fe = y("table", { class: "dr-table" }, y("thead", {}, H), y("tbody", {}, V.you, V.ghost)), Ie = y("p", { class: "ag-muted ag-numbers" }), Le = y("p", { class: "ag-muted ag-numbers" }), Re = y("p", { class: "ag-muted" });
	i.side.append(te("Race", Fe, Pe, A, Ie, Le), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), Re, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), pe.element);
	function ze() {
		return `${c.id}:${l}:${u ? "wet" : "dry"}${d ? ":drift" : ""}${f > 1 ? `:laps${f}` : ""}`;
	}
	function Ve() {
		L.focus({ preventScroll: !0 });
	}
	function U(e = !0, t = !0) {
		c = o.find((e) => e.id === j.value) ?? c;
		let n;
		if (c.level !== void 0) {
			if (e || l === 0) {
				let e = xn(c.level, l === 0 ? bn() : l);
				l = e.seed, n = e.track;
			} else n = C.track;
			ge.textContent = `Track ${l}`;
		} else l = 0, n = c.track, ge.textContent = "";
		he.disabled = c.level === void 0, _e.setAttribute("aria-pressed", String(u)), N.setAttribute("aria-pressed", String(d));
		let r = f > 1 ? ` over ${f} laps` : "";
		Se.textContent = d ? `Your best drift score${r}` : f > 1 ? `Your best${r}` : "Your best on this track", Te.textContent = d ? `The ghost's drift score${r}` : f > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = u ? at : 1, a = At(n, i, d, m, h, f, c.lot);
		C = st(n, i, a.driver, f, c.lot), w = Zt(n, c.lot);
		let s = wt(n);
		M.textContent = c.lot === void 0 ? s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt` : `${c.lot.conesX.length} cones on asphalt`, we = a.lap === void 0 ? "Does not finish" : Y(a.lap), Re.textContent = Ge(a.name), de = a.name, fe = a.offTrack, We(), O = !1, ue = "", A.textContent = "", t && Ve();
	}
	function He() {
		return Nt(c.id, c.level !== void 0);
	}
	function We() {
		let e = He(), t = Mt(u, d);
		pe.element.hidden = e === void 0, e !== void 0 && pe.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of F.options) {
			let i = e !== void 0 && k.has(Pt(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of j.options) o.find((t) => t.id === e.value)?.level === void 0 && (e.textContent = e.dataset.label + n(k.has(It(e.value))));
	}
	function Ge(e) {
		if (e === m) return "";
		let t = `so the ${gn[e]} races instead`;
		return g ? `The learned ghosts could not be loaded, ${t}.` : kt(m, d).every((e) => h[e] === void 0) ? `The ${gn[m]} is still loading, ${t} for now.` : `The ${gn[m]} goes off on this track, ${t}.`;
	}
	function W() {
		for (let e of X.slice(X.indexOf(m)).flatMap((e) => kt(e, d))) h[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => Ue(Be(e, i), r.hold ?? 1));
		}).then((t) => {
			h[e] = t, C.started || U(!1, !1);
		}).catch(() => {
			g = !0, C.started || U(!1, !1);
		});
	}
	function Je() {
		C = st(C.track, C.grip, C.ghostDriver, C.laps, C.lot), O = !1, ue = "", A.textContent = "", Ve();
	}
	function Ye(e) {
		v = e, De.textContent = v ? "Resume" : "Pause", De.setAttribute("aria-pressed", String(v)), Oe.disabled = !v;
	}
	j.addEventListener("change", () => {
		l = 0;
		let e = c.lot !== void 0;
		o.find((e) => e.id === j.value)?.lot !== void 0 && !e && !d && (d = !0, W()), U();
	}), P.addEventListener("change", () => {
		f = Number(P.value), U(!1);
	}), F.addEventListener("change", () => {
		m = F.value, W(), U(!1);
	}), z.addEventListener("change", () => {
		ee = Number(z.value), Ve();
	});
	function G(e, t, n, r, i, a) {
		let o = K(r, C.laps), s = yt(r, i, d, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : C.laps > 1 ? `Lap ${vt(C, r)} of ${C.laps}` : `${Math.floor(100 * _t(C, r))}%`, l = Y(s === void 0 ? Math.min(r.steps * D.dt, 180 * C.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...C.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function Xe() {
		let e = K(C.you, C.laps), t = K(C.ghost, C.laps), n = bt(C, d), r = xt(C, d);
		if (e === "disqualified" && C.lot !== void 0) return `You are out because all four wheels went more than ${I.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Y(e)}.` : n > r ? `The ghost beat you by ${Y(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function Ze() {
		Ce.textContent = ct(C) ? we : "Hidden", je.setAttribute("aria-pressed", String(!(_ ?? gt()))), H.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...C.lot === void 0 ? [] : [y("th", {}, "Cones")]), G(V.you, "You", "#e0a43a", C.you, C.yourDrift, J(C.yourCones)), G(V.ghost, "Ghost", "#8fb5e4", C.ghost, C.ghostDrift, J(C.ghostCones));
		let e = Xe();
		Pe.textContent = e;
		let t = K(C.you, C.laps);
		Pe.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = bt(C, d), r = ze();
		n !== void 0 && !O && (ie(r) ?? 1e400) > n && (ae(r, n), O = !0, i.live.textContent = `New best ${d ? "drift score" : "lap"} of ${Y(n)}.`);
		let a = Y(C.driftSteps * D.dt), o = Y(C.longestRun * D.dt), s = J(C.yourCones);
		Le.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${Y(s * I.penalty)} to your ${d ? "drift score" : "time"}.`, Ie.textContent = C.driftSteps === 0 ? "" : d ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${Y(C.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${C.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = ie(r);
		xe.textContent = c === void 0 ? "None yet" : Y(c), xe.classList.toggle("dr-new", O), e !== ue && (ue = e, e !== "" && (i.live.textContent = e)), Qe(e);
	}
	function Qe(e) {
		let t = He();
		if (t === void 0) return;
		let n = [];
		if (St(C, d) && n.push(de), K(C.you, C.laps) === "finished" && n.push(...fe), n.length === 0) return;
		let r = Mt(u, d), a = Lt(k, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${gn[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), A.textContent = s, i.live.textContent = `${e} ${s}`, We();
	}
	function $e() {
		let e = C.yourDrift, t = e.run > 0 ? [`Drift ${Y(e.run * D.dt)}${d ? ` x${ke(e.run)}` : ""}`] : [];
		return d && e.bonus >= .05 ? [...t, `-${Y(e.bonus)}`] : t;
	}
	function et() {
		let e = J(C.yourCones);
		return C.lot !== void 0 && e > 0 ? [`Cones ${e} +${Y(e * I.penalty)}`] : [];
	}
	function tt() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return C.started ? v ? "Paused" : C.you.disqualified ? "You are out, so press Reset to race again" : ct(C) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function nt() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let rt = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !nt()) return;
		let t = Dt(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Je()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Ye(!v)) : (e.preventDefault(), S = {
			...S,
			[t]: !0
		}, t !== "handbrake" && (C.started = !0));
	}, ot = (e) => {
		let t = Dt(e.code);
		t !== void 0 && (nt() && e.preventDefault(), S = {
			...S,
			[t]: !1
		});
	}, lt = () => {
		S = Tt();
	};
	r.addEventListener("keydown", rt), r.addEventListener("keyup", ot), r.addEventListener("blur", lt);
	let q = 0, ut, dt = 0, ft = 0, pt = (e) => {
		let t = ut === void 0 ? 0 : Math.min((e - ut) / 1e3, .25);
		if (ut = e, ce(), !v && C.started) {
			q += t * ee;
			let e = 0;
			for (; q >= D.dt && e < fn;) mt(C, Et(S)), q -= D.dt, e += 1;
			e === fn && (q = 0);
		} else q = 0;
		Ct(), ft += 1, ft % 4 == 0 && Ze(), dt = r.requestAnimationFrame(pt);
	};
	function gt() {
		return L.getBoundingClientRect().width >= pn;
	}
	function Ct() {
		let e = L.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(L.width !== Math.round(n * t) || L.height !== Math.round(i * t)) && (L.width = Math.round(n * t), L.height = Math.round(i * t));
		let a = Math.round(Math.hypot(C.you.car.vx, C.you.car.vy) * 3.6);
		un(R, {
			track: C.track,
			paths: w,
			lot: C.lot,
			knocked: C.yourCones,
			flights: C.flights,
			you: C.you,
			ghost: C.ghost,
			marks: C.marks,
			whole: _ ?? gt(),
			readout: [
				`${Y(ht(C))}`,
				`${a} km/h`,
				...$e(),
				...et()
			],
			banner: tt(),
			glow: le()
		}, [n, i], t);
	}
	return Ye(!1), U(!0, !1), W(), Ze(), dt = r.requestAnimationFrame(pt), { destroy() {
		r.cancelAnimationFrame(dt), r.removeEventListener("keydown", rt), r.removeEventListener("keyup", ot), r.removeEventListener("blur", lt), re(e, $);
	} };
}
// src/games/drift-racers.ts
var Cn = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), wn = u($, (e) => Sn(e, Cn));
export { wn as mount };
