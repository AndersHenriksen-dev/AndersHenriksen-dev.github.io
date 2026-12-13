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
function S(e) {
	return x += 1, `${e}-${x}`;
}
function ee(e, ...t) {
	return y("section", { class: "ag-panel" }, y("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function te(e, t) {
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
function ne(e, t) {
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
		steer: 0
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
function k(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), O.minSlipSpeed)), r = w(t.steer, -1, 1), i = w(Math.abs(r) / O.releaseBand, 0, 1), a = O.releaseCountersteer + (O.countersteer - O.releaseCountersteer) * i, o = w(r * O.maxSteer / (1 + (e.vx / O.steerSpeed) ** 2) + a * oe(e) * n, -2 * O.maxSteer, 2 * O.maxSteer), s = O.steerRate * O.dt;
	return e.steer + w(o - e.steer, -s, s);
}
function le(e, t, n, r) {
	let i = O.cgToFront + O.cgToRear, a = O.mass * O.gravity, o = oe(e), s = 1 + O.driftGrip * o, c = w(n.throttle, -1, 1), l = Math.max(-c, 0), u = O.liftShift * (1 - Math.max(c, 0)) + O.brakeShift * l, d = (1 + u) * s * r.frontGrip * O.grip * a * O.cgToRear / i, f = (1 - u) * s * r.rearGrip * O.grip * O.rearGrip * a * O.cgToFront / i, p = Math.max(Math.abs(e.vx), O.minSlipSpeed), m = Math.atan2(e.vy + O.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - O.cgToRear * e.yawRate, p), g = w(e.vx / O.stopSpeed, -1, 1), _ = w(n.handbrake, 0, 1), v = w(e.vx / O.stopSpeed, 0, 1), y = l * O.brakeForce * v, b = l * O.reverseForce * (1 - v) * w(1 + e.vx / O.reverseSpeed, 0, 1), x = -y * (O.cgToRear / i), S = Math.max(c, 0) * O.driveForce, ee = -y * (O.cgToFront / i) - b - _ * O.handbrakeForce * g, te = w(S + ee, -f, f), ne = w(O.driftCoupling + O.driftHoldGain * (O.driftAngle - Math.abs(h)), 0, 1), C = O.gripCoupling + (ne - O.gripCoupling) * o, T = Math.min(C * S + Math.abs(ee), f);
	return [
		ce(se(m, d), x, d),
		ce(se(h, f), T, f),
		te + x * Math.cos(t)
	];
}
function ue(e, t, n) {
	let r = k(e, t), [i, a, o] = le(e, r, t, n), s = O.drag * e.vx * Math.abs(e.vx) + (O.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = O.cgToFront * i * Math.cos(r) - O.cgToRear * a, d = e.vx + O.dt * (c / O.mass + e.vy * e.yawRate), f = e.vy + O.dt * (l / O.mass - e.vx * e.yawRate), p = e.yawRate + O.dt * u / O.yawInertia, m = e.heading + O.dt * p, h = Math.cos(m), g = Math.sin(m);
	return {
		x: e.x + O.dt * (d * h - f * g),
		y: e.y + O.dt * (d * g + f * h),
		heading: m,
		vx: d,
		vy: f,
		yawRate: p,
		steer: r
	};
}
function de(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + O.cgToFront * t,
		e.y + O.cgToFront * n,
		e.x - O.cgToRear * t,
		e.y - O.cgToRear * n
	];
}
function fe(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var A = class {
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
}, j = D.layout;
function M(e, t) {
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
function pe(e, t, n) {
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
function me(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(T(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [pe(u, o, i), pe(u, o, a)];
}
function he(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = C(a - n, r), s = C(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function ge(e, t, n = []) {
	let [r, i] = me(...M(e, j.splineSamples), j.spacing), a = r.length, o = new Float64Array(a), s = new Float64Array(a), c = new Float64Array(a), l = new Float64Array(a), u = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = r[C(e + 1, a)] - r[C(e - 1, a)], n = i[C(e + 1, a)] - i[C(e - 1, a)], d = E(t, n);
		o[e] = t / d, s[e] = n / d, c[e] = -s[e], l[e] = o[e], e > 0 && (u[e] = u[e - 1] + E(r[e] - r[e - 1], i[e] - i[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		centreX: r,
		centreY: i,
		tangentX: o,
		tangentY: s,
		normalX: c,
		normalY: l,
		distance: u,
		curvature: he(r, i, j.bendWindow),
		length: u[a - 1] + E(r[0] - r[a - 1], i[0] - i[a - 1])
	};
}
function _e(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = j.minGapFactor * e.width, a = Math.ceil(Math.PI * Math.max(t, i) / j.spacing);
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
function N(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -j.searchWindow; e <= j.searchWindow; e++) c(C(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function ve(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = j.carLength / 2, o = j.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = N(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2;
	});
}
// src/race/generate.ts
var P = D.generate.levels;
function ye(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function F(e, t) {
	let n = e, r = ge(n, t.width);
	for (let e = 0; e < D.generate.easeRounds; e++) {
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
			let r = a[(n - 1 + i) % i], o = a[(n + 1) % i], s = (r[0] + o[0]) / 2, c = (r[1] + o[1]) / 2, l = D.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), r = ge(n, t.width);
	}
	return r;
}
function be(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function xe(e, t) {
	let n = P[t], r = new A(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = F(ye(r, n), n);
		if (_e(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: be(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Se() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: ge(e.control, P[e.level].width, e.dirt)
	}));
}
// src/race/driftScore.ts
var I = D.driftScore;
function Ce() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function L(e) {
	return oe(e) > I.driftingShare && Math.abs(e.vx) > I.minSpeed;
}
function we(e) {
	return Math.min(1 + Math.floor(e * O.dt / I.stepSeconds), I.most);
}
function Te(e, t) {
	return !t && e.run > 0 && e.lapse < I.switchSeconds / O.dt;
}
function Ee(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + I.rate * O.dt * we(t)
		};
	}
	return Te(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function De(e, t) {
	return e - t;
}
// src/race/surface.ts
var R = D.surface, z = [
	R.asphalt,
	R.dirt,
	R.grass
];
function B(e, t) {
	let n = C(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function V(e, t) {
	return Math.abs(t.offset) > e.width / 2 ? 2 : +!!B(e, t.along);
}
function Oe(e, t, n, r) {
	let [i, a, o, s] = de(t), c = z[V(e, N(e, i, a, n))], l = z[V(e, N(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var H = D.observe, ke = 7 + H.rayAngles.length + H.bendsAhead.length + 3;
function U(e, t, n) {
	return C(t + T(n / e.distance[1]), e.centreX.length);
}
function Ae(e, t, n, r) {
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
function je(e, t, n) {
	let { car: r } = t, i = N(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = C(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / H.speedScale,
		r.vy / H.sideSpeedScale,
		r.yawRate / H.yawRateScale,
		fe(r),
		r.steer / O.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Ae(e, t, H.rayAngles, H.rayLength).map((e) => e / H.rayLength), l = H.bendsAhead.map((n) => e.curvature[U(e, t.sample, n)] * H.bendScale), u = Oe(e, r, t.sample, n), d = B(e, e.distance[U(e, t.sample, H.gripAhead)]) ? R.dirt.grip : R.asphalt.grip;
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
var Me = 3;
function Ne(e, t) {
	let n = [
		ke,
		...t,
		Me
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
function Pe(e, t) {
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
function Fe(e) {
	return {
		steer: w(e[0], -1, 1),
		throttle: w(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function W(e, t, n, r) {
	return Fe(Pe(e, je(t, n, r)));
}
function Ie(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = W(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Le = 200;
function Re(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Le)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function ze(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var Be = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = Re(n);
	}
	has(e) {
		return this.won.has(e);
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
}, Ve = "http://www.w3.org/2000/svg", He = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Ue(e) {
	let t = e.createElementNS(Ve, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(Ve, "path");
	return n.setAttribute("d", He), t.append(n), t;
}
var We = "\n.ai-game .ag-trophies { list-style: none; margin: 6px 0 8px; padding: 0; display: flex; flex-direction: column; gap: 4px; }\n.ai-game .ag-trophy { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ag-muted); }\n.ai-game .ag-trophy-cup { width: 20px; height: 20px; flex: none; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game .ag-trophy.ag-won { color: var(--ag-ink); }\n.ai-game .ag-trophy.ag-won .ag-trophy-cup { fill: var(--ag-warn); stroke: var(--ag-warn); }\n";
function Ge(e) {
	e.getElementById("ag-trophy-css") || e.head.append(y("style", { id: "ag-trophy-css" }, We));
}
function Ke(e, t, n, r) {
	Ge(e);
	let i = y("p", { class: "ag-muted" }), a = y("ul", { class: "ag-trophies" }), o = n.map((t) => {
		let n = y("span", { class: "ag-sr-only" }), r = y("li", { class: "ag-trophy" }, Ue(e), y("span", {}, t.label), n);
		return a.append(r), {
			o: t,
			item: r,
			state: n
		};
	}), s = () => {
		for (let { o: e, item: n, state: r } of o) {
			let i = t.has(e.id);
			n.classList.toggle("ag-won", i), n.title = i ? "Beaten" : "Not beaten yet", r.textContent = i ? ", beaten" : ", not beaten yet";
		}
		i.textContent = `${t.count(n)} of ${n.length} beaten`;
	};
	return s(), {
		element: ee("Trophies", i, a, y("p", { class: "ag-muted" }, `${r} Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.`)),
		refresh: s
	};
}
// src/race/control.ts
var G = D.control;
function qe(e) {
	return C(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Je(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(G.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = C(t + s, r), c = (B(e, e.distance[a]) ? R.dirt.grip : R.asphalt.grip) * n * O.grip * O.gravity * G.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * G.brakeDecel * (s * i)));
	}
	return o;
}
function Ye(e, t, n) {
	let r = t.car, i = e.centreX.length, a = w(G.lookaheadTime * Math.abs(r.vx), G.lookaheadMin, G.lookaheadMax), o = C(t.sample + T(a / e.distance[1]), i), s = r.heading + fe(r), c = qe(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = O.cgToFront + O.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = N(e, r.x, r.y, t.sample).offset, f = w(u / (O.maxSteer / (1 + (r.vx / O.steerSpeed) ** 2)) - G.offsetGain * d, -1, 1), p = w(G.speedGain * (Je(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(fe(r)) > G.slideSlip && (p = Math.min(p, G.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Xe(e) {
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
function K(e) {
	return e.lapSteps >= 0;
}
function q(e) {
	return !K(e) && !e.disqualified;
}
function Ze(e, t, n) {
	return C(n - t + e.length / 2, e.length) - e.length / 2;
}
function Qe(e, t, n, r, i = 1) {
	let a = ue(t.car, n, Oe(e, t.car, t.sample, r)), o = N(e, a.x, a.y, t.sample), s = q(t), c = s ? t.progress + Ze(e, t.along, o.along) : t.progress, l = t.disqualified || s && ve(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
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
var $e = [
	1,
	2,
	3,
	5
], et = .7, tt = 1200;
function nt(e, t, n = Ye, r = 1) {
	return {
		track: e,
		grip: t,
		laps: r,
		you: Xe(e),
		ghost: Xe(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		longestRun: 0,
		yourDrift: Ce(),
		ghostDrift: Ce()
	};
}
function J(e, t = 1) {
	return K(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * O.dt >= 180 * t ? "out of time" : "racing";
}
function rt(e) {
	return J(e.you, e.laps) !== "racing" && J(e.ghost, e.laps) !== "racing";
}
function it(e) {
	return L(e.car) && q(e);
}
function at(e) {
	let t = e.car;
	return {
		x: t.x - O.cgToRear * Math.cos(t.heading),
		y: t.y - O.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function ot(e) {
	let t = e.marks, n = it(e.you) && J(e.you, e.laps) === "racing";
	if (n || Te(e.yourDrift, n)) t.push(at(e.you)), t.length > tt && t.splice(0, t.length - tt);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = Ee(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = Ee(e.ghostDrift, it(e.ghost) && J(e.ghost, e.laps) === "racing");
}
function st(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = J(e.you, i) === "out of time" || K(e.you) ? a : t;
	e.you = Qe(n, e.you, o, r, i);
	let s = q(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Qe(n, e.ghost, s, r, i), e.steps += 1, ot(e);
}
function ct(e) {
	return e.steps * O.dt;
}
function lt(e) {
	return K(e) ? e.lapSteps * O.dt : void 0;
}
function ut(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function dt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function Y(e, t, n) {
	let r = lt(e);
	if (r !== void 0) return n ? De(r, t.bonus) : r;
}
function ft(e, t) {
	let n = Y(e.you, e.yourDrift, t);
	if (n === void 0 || J(e.ghost, e.laps) === "racing") return !1;
	let r = Y(e.ghost, e.ghostDrift, t);
	return r === void 0 || n < r;
}
function pt(e, t, n = !1, r = Ye, i = 1) {
	let a = nt(e, t, r, i);
	a.started = !0;
	let o = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; J(a.ghost, i) === "racing";) st(a, o);
	return Y(a.ghost, a.ghostDrift, n);
}
function mt(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + C(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function ht() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function gt(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function _t(e) {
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
function X(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var Z = [
	"ppo",
	"imitation",
	"rule"
], vt = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function yt(e, t) {
	return t ? `${e}:drift` : e;
}
var bt = [!1, !0].flatMap((e) => Z.map((t) => ({
	id: yt(t, e),
	label: e ? `${vt[t]}, drift mode` : vt[t]
})));
function xt(e, t) {
	if (e !== "rule") return e === "ppo" && t ? "ppo-drift" : e;
}
function St(e, t, n, r, i, a = 1) {
	for (let o of Z.slice(Z.indexOf(r))) {
		let r = xt(o, n), s = r === void 0 ? Ye : i[r];
		if (s === void 0) continue;
		let c = pt(e, t, n, s, a);
		if (c !== void 0 || o === "rule") return {
			name: o,
			driver: s,
			lap: c
		};
	}
	throw Error("The rule driver is always last, so a ghost is always picked.");
}
// src/drift/draw.ts
var Q = {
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
	shade: "rgba(11, 17, 24, 0.78)"
}, Ct = 110, wt = 5, Tt = .5, Et = 20, Dt = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Ot = 8;
function kt(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function At(e) {
	let t = e.centreX.length, n = kt(e, 0, t - 1);
	n.closePath();
	let r = e.distance[1], i = e.dirt.map(([n, i]) => {
		let a = Math.floor(n * e.length / r), o = Math.ceil(i * e.length / r);
		return o < a && (o += t), kt(e, a, o);
	}), a = new Path2D(), o = !1;
	for (let n = 0; n <= t; n++) {
		let r = e.distance[n % t], i = ![
			-Dt.clear,
			0,
			Dt.clear
		].some((t) => B(e, (r + t + e.length) % e.length));
		i && o ? a.lineTo(e.centreX[n % t], e.centreY[n % t]) : i && a.moveTo(e.centreX[n % t], e.centreY[n % t]), o = i;
	}
	let s = e.width / 2, c = [
		e.centreX[0] + s * e.normalX[0],
		e.centreY[0] + s * e.normalY[0],
		e.centreX[0] - s * e.normalX[0],
		e.centreY[0] - s * e.normalY[0]
	], l = 1e400, u = -1e400, d = 1e400, f = -1e400;
	for (let n = 0; n < t; n++) l = Math.min(l, e.centreX[n]), u = Math.max(u, e.centreX[n]), d = Math.min(d, e.centreY[n]), f = Math.max(f, e.centreY[n]);
	let p = e.width;
	return {
		road: n,
		dirt: i,
		line: a,
		start: c,
		bounds: {
			minX: l - p,
			maxX: u + p,
			minY: d - p,
			maxY: f + p
		}
	};
}
function jt(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Et, e));
	return {
		x: n.x + a(Tt * (n.vx * r - n.vy * i)),
		y: n.y + a(Tt * (n.vx * i + n.vy * r)),
		scale: Math.max(t / Ct, wt)
	};
}
function Mt(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Nt(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Pt(e, t, n, r) {
	e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = Q.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = Q.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Q.dirt;
	for (let t of n.dirt) e.stroke(t);
	e.strokeStyle = Q.line, e.lineWidth = Math.max(Dt.width, r), e.setLineDash([Dt.dash, Dt.gap]), e.stroke(n.line), e.setLineDash([]), Ft(e, n.start);
}
function Ft(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / Ot;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < Ot; n++) e.fillStyle = (t + n) % 2 == 0 ? Q.start : Q.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function It(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = Q.marks, e.lineWidth = j.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function Lt(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? Q.out : n;
	let o = j.carLength, s = j.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function Rt(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Q.shade, e.fillRect(a[0], a[1], i, i);
	let o = Mt(t.paths, i - 8, i - 8);
	Nt(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Q.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Q.ghost], [t.you, Q.you]]) e.fillStyle = n.disqualified ? Q.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function zt(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Q.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Mt(t.paths, n[0], n[1]) : jt(t.you, n[0]);
	if (Nt(e, i, r, [0, 0], n), Pt(e, t.track, t.paths, 1 / i.scale), It(e, t.marks), Lt(e, t.ghost, Q.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-j.carLength / 2, -j.carWidth / 2, j.carLength, j.carWidth), e.restore()), Lt(e, t.you, Q.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Q.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Q.label, e.fillText(t, 14, r + 2);
	}), t.whole || Rt(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Q.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Q.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/drift/view.ts
var $ = "drift-racers", Bt = [
	.25,
	.5,
	1,
	2,
	4
], Vt = 40, Ht = 560, Ut = 3, Wt = 4, Gt = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Kt = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function qt() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(P).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: Se().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		}))
	};
}
function Jt() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Yt(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: xe(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Xt(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, $, Kt);
	let i = te(e, $);
	e.dataset.version = "0c48e34";
	let a = qt(), o = [...a.generated, ...a.handmade], c = a.handmade[0], l = 0, u = !1, d = !1, f = 1, m = "ppo", h = {}, g = !1, _, v = !1, x = 1, C = ht(), w = nt(c.track, 1), T = At(w.track), E = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), re = (e) => {
		let t = Number(E?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, ie = (e, t) => {
		try {
			E?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, D = () => Number(E?.getItem("drift-racers:runs") ?? 0) || 0, ae = D(), oe, se = () => {
		if (oe !== w && w.started) {
			oe = w, ae = D();
			try {
				E?.setItem(`${$}:runs`, String(ae + 1));
			} catch {}
		}
	}, ce = () => ae >= Ut ? 0 : Math.min(Math.max(Wt - ct(w), 0), 1), k = !1, le = "", ue = m, de = new Be($, ze(r)), fe = Ke(n, de, bt, "You win a ghost's trophy by finishing ahead of it, or by finishing when it goes off the track, and drift mode has its own trophies scored on the drift score."), A = y("p", { class: "dr-trophy" }), j = S("dr-track"), M = y("select", {
		id: j,
		class: "ag-select"
	});
	for (let [e, t] of [["Made from a seed", a.generated], ["Hand-made", a.handmade]]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", { value: e.id }, e.label));
		M.append(n);
	}
	M.value = c.id;
	let pe = b("New track", () => {
		l = Jt(), W();
	}), me = y("span", { class: "ag-muted ag-numbers" }), he = y("span", { class: "ag-muted ag-numbers" }), ge = b("Wet track", () => {
		u = !u, W(!1);
	}, { "aria-pressed": "false" }), _e = b("Drift mode", () => {
		d = !d, Re(), W(!1);
	}, { "aria-pressed": "false" }), N = b("Reset", () => Ve(), { class: "ag-button ag-primary" }), ve = S("dr-laps"), P = y("select", {
		id: ve,
		class: "ag-select"
	});
	for (let e of $e) P.append(y("option", { value: String(e) }, String(e)));
	P.value = "1";
	let ye = S("dr-ghost"), F = y("select", {
		id: ye,
		class: "ag-select"
	});
	for (let e of Z) F.append(y("option", { value: e }, vt[e]));
	F.value = m, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: j,
		class: "ag-muted"
	}, "Track"), M, pe, me, he), y("div", { class: "ag-row" }, y("label", {
		for: ye,
		class: "ag-muted"
	}, "Ghost"), F, y("label", {
		for: ve,
		class: "ag-muted"
	}, "Laps"), P, ge, _e, N));
	let be = y("strong", {}, "None yet"), xe = y("span", {}, "Your best on this track"), Se = y("strong", {}, ""), I = y("span", {}, "The ghost's lap"), Ce = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, be, xe), y("div", { class: "ag-stat" }, Se, I)), L = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), Te = L.getContext("2d");
	if (Te === null) throw Error("This browser cannot draw on a canvas.");
	let Ee = b("Pause", () => He(!v), { "aria-pressed": "false" }), De = b("Step", () => {
		w.started = !0, st(w, gt(C));
	}), R = S("dr-speed"), z = y("select", {
		id: R,
		class: "ag-select"
	});
	for (let e of Bt) z.append(y("option", { value: String(e) }, `${e}x`));
	z.value = "1";
	let B = b("Follow car", () => {
		_ = !(_ ?? at()), B.setAttribute("aria-pressed", String(!_)), Fe();
	}, { "aria-pressed": "false" }), V = (e, t, n) => {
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
	}, Oe = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, V("◀", "left", "Steer left"), V("▶", "right", "Steer right")), y("div", { class: "ag-row" }, V("Brake", "brake", "Brake"), V("Slide", "handbrake", "Handbrake"), V("Gas", "gas", "Gas"))), H = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause."), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth."));
	i.stage.append(Ce, L, Oe, y("div", { class: "ag-row" }, Ee, De, y("label", {
		for: R,
		class: "ag-muted"
	}, "Speed"), z, B), H);
	let ke = y("p", {
		class: "ag-status",
		role: "status"
	}), U = {
		you: y("tr"),
		ghost: y("tr")
	}, Ae = y("table", { class: "dr-table" }, y("thead", {}, y("tr", {}, y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"))), y("tbody", {}, U.you, U.ghost)), je = y("p", { class: "ag-muted ag-numbers" }), Me = y("p", { class: "ag-muted" });
	i.side.append(ee("Race", Ae, ke, A, je), ee("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. In drift mode a second network races in its place, trained on the drift score instead of the lap time. Both still go off on many tracks, and then the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), Me, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you.")), fe.element);
	function Pe() {
		return `${c.id}:${l}:${u ? "wet" : "dry"}${d ? ":drift" : ""}${f > 1 ? `:laps${f}` : ""}`;
	}
	function Fe() {
		L.focus({ preventScroll: !0 });
	}
	function W(e = !0, t = !0) {
		c = o.find((e) => e.id === M.value) ?? c;
		let n;
		if (c.level !== void 0) {
			if (e || l === 0) {
				let e = Yt(c.level, l === 0 ? Jt() : l);
				l = e.seed, n = e.track;
			} else n = w.track;
			me.textContent = `Track ${l}`;
		} else l = 0, n = c.track, me.textContent = "";
		pe.disabled = c.level === void 0, ge.setAttribute("aria-pressed", String(u)), _e.setAttribute("aria-pressed", String(d));
		let r = f > 1 ? ` over ${f} laps` : "";
		xe.textContent = d ? `Your best drift score${r}` : f > 1 ? `Your best${r}` : "Your best on this track", I.textContent = d ? `The ghost's drift score${r}` : f > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = u ? et : 1, a = St(n, i, d, m, h, f);
		w = nt(n, i, a.driver, f), T = At(n);
		let s = mt(n);
		he.textContent = s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt`, Se.textContent = a.lap === void 0 ? "Does not finish" : X(a.lap), Me.textContent = Le(a.name), ue = a.name, k = !1, le = "", A.textContent = "", t && Fe();
	}
	function Le(e) {
		if (e === m) return "";
		let t = `so the ${Gt[e]} races instead`;
		return g ? `The learned ghosts could not be loaded, ${t}.` : h[xt(m, d) ?? ""] === void 0 ? `The ${Gt[m]} is still loading, ${t} for now.` : `The ${Gt[m]} goes off on this track, ${t}.`;
	}
	function Re() {
		for (let e of Z.slice(Z.indexOf(m))) {
			let n = xt(e, d);
			n !== void 0 && h[n] === void 0 && t.entry(n).then((e) => {
				let r = e.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
				return t.load(n, (e) => Ie(Ne(e, i), r.hold ?? 1));
			}).then((e) => {
				h[n] = e, w.started || W(!1, !1);
			}).catch(() => {
				g = !0, w.started || W(!1, !1);
			});
		}
	}
	function Ve() {
		w = nt(w.track, w.grip, w.ghostDriver, w.laps), k = !1, le = "", A.textContent = "", Fe();
	}
	function He(e) {
		v = e, Ee.textContent = v ? "Resume" : "Pause", Ee.setAttribute("aria-pressed", String(v)), De.disabled = !v;
	}
	M.addEventListener("change", () => {
		l = 0, W();
	}), P.addEventListener("change", () => {
		f = Number(P.value), W(!1);
	}), F.addEventListener("change", () => {
		m = F.value, Re(), W(!1);
	}), z.addEventListener("change", () => {
		x = Number(z.value), Fe();
	});
	function Ue(e, t, n, r, i) {
		let a = J(r, w.laps), o = Y(r, i, d), s = a === "finished" ? "Finished" : a === "disqualified" ? "DQ" : a === "out of time" ? "Out of time" : w.laps > 1 ? `Lap ${dt(w, r)} of ${w.laps}` : `${Math.floor(100 * ut(w, r))}%`, c = X(o === void 0 ? Math.min(r.steps * O.dt, 180 * w.laps) : o);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", a === "disqualified" ? { class: "dr-out" } : {}, s), y("td", {}, c));
	}
	function We() {
		let e = J(w.you, w.laps), t = J(w.ghost, w.laps), n = Y(w.you, w.yourDrift, d), r = Y(w.ghost, w.ghostDrift, d);
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${X(e)}.` : n > r ? `The ghost beat you by ${X(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function Ge() {
		B.setAttribute("aria-pressed", String(!(_ ?? at()))), Ue(U.you, "You", "#e0a43a", w.you, w.yourDrift), Ue(U.ghost, "Ghost", "#8fb5e4", w.ghost, w.ghostDrift);
		let e = We();
		ke.textContent = e;
		let t = J(w.you, w.laps);
		ke.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Y(w.you, w.yourDrift, d), r = Pe();
		n !== void 0 && !k && (re(r) ?? 1e400) > n && (ie(r, n), k = !0, i.live.textContent = `New best ${d ? "drift score" : "lap"} of ${X(n)}.`);
		let a = X(w.driftSteps * O.dt), o = X(w.longestRun * O.dt);
		je.textContent = w.driftSteps === 0 ? "" : d ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${X(w.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${w.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let s = re(r);
		be.textContent = s === void 0 ? "None yet" : X(s), be.classList.toggle("dr-new", k), e !== le && (le = e, e !== "" && (i.live.textContent = e)), ft(w, d) && de.award(yt(ue, d)) && (fe.refresh(), A.textContent = `New trophy for beating the ${Gt[ue]}${d ? " in drift mode" : ""}.`, i.live.textContent = `${e} ${A.textContent}`);
	}
	function G() {
		let e = w.yourDrift, t = e.run > 0 ? [`Drift ${X(e.run * O.dt)}${d ? ` x${we(e.run)}` : ""}`] : [];
		return d && e.bonus >= .05 ? [...t, `-${X(e.bonus)}`] : t;
	}
	function qe() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return w.started ? v ? "Paused" : w.you.disqualified ? "You are out, so press Reset to race again" : rt(w) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function Je() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let Ye = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !Je()) return;
		let t = _t(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Ve()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), He(!v)) : (e.preventDefault(), C = {
			...C,
			[t]: !0
		}, t !== "handbrake" && (w.started = !0));
	}, Xe = (e) => {
		let t = _t(e.code);
		t !== void 0 && (Je() && e.preventDefault(), C = {
			...C,
			[t]: !1
		});
	}, K = () => {
		C = ht();
	};
	r.addEventListener("keydown", Ye), r.addEventListener("keyup", Xe), r.addEventListener("blur", K);
	let q = 0, Ze, Qe = 0, tt = 0, it = (e) => {
		let t = Ze === void 0 ? 0 : Math.min((e - Ze) / 1e3, .25);
		if (Ze = e, se(), !v && w.started) {
			q += t * x;
			let e = 0;
			for (; q >= O.dt && e < Vt;) st(w, gt(C)), q -= O.dt, e += 1;
			e === Vt && (q = 0);
		} else q = 0;
		ot(), tt += 1, tt % 4 == 0 && Ge(), Qe = r.requestAnimationFrame(it);
	};
	function at() {
		return L.getBoundingClientRect().width >= Ht;
	}
	function ot() {
		let e = L.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(L.width !== Math.round(n * t) || L.height !== Math.round(i * t)) && (L.width = Math.round(n * t), L.height = Math.round(i * t));
		let a = Math.round(Math.hypot(w.you.car.vx, w.you.car.vy) * 3.6);
		zt(Te, {
			track: w.track,
			paths: T,
			you: w.you,
			ghost: w.ghost,
			marks: w.marks,
			whole: _ ?? at(),
			readout: [
				`${X(ct(w))}`,
				`${a} km/h`,
				...G()
			],
			banner: qe(),
			glow: ce()
		}, [n, i], t);
	}
	return He(!1), W(!0, !1), Re(), Ge(), Qe = r.requestAnimationFrame(it), { destroy() {
		r.cancelAnimationFrame(Qe), r.removeEventListener("keydown", Ye), r.removeEventListener("keyup", Xe), r.removeEventListener("blur", K), ne(e, $);
	} };
}
// src/games/drift-racers.ts
var Zt = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Qt = u($, (e) => Xt(e, Zt));
export { Qt as mount };
