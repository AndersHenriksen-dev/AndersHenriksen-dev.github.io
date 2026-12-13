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
	},
	hidden: [64, 64]
};
// src/race/params.ts
function E(e) {
	return Array.isArray(e) ? e.map(E) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), E(t)]));
}
var D = E(ie), O = D.car;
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
	return C((n - O.driftStart) / (O.driftFull - O.driftStart), 0, 1) * C((O.driftSpin - n) / (O.driftSpin - O.driftHold), 0, 1);
}
function se(e, t) {
	return -t * Math.sin(O.tyreShape * Math.atan(O.tyreStiffness * e));
}
function k(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return C(e, -r, r);
}
function ce(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), O.minSlipSpeed)), r = C(t.steer, -1, 1), i = C(Math.abs(r) / O.releaseBand, 0, 1), a = O.releaseCountersteer + (O.countersteer - O.releaseCountersteer) * i, o = C(r * O.maxSteer / (1 + (e.vx / O.steerSpeed) ** 2) + a * oe(e) * n, -2 * O.maxSteer, 2 * O.maxSteer), s = O.steerRate * O.dt;
	return e.steer + C(o - e.steer, -s, s);
}
function le(e, t, n, r) {
	let i = O.cgToFront + O.cgToRear, a = O.mass * O.gravity, o = oe(e), s = 1 + O.driftGrip * o, c = C(n.throttle, -1, 1), l = Math.max(-c, 0), u = O.liftShift * (1 - Math.max(c, 0)) + O.brakeShift * l, d = (1 + u) * s * r.frontGrip * O.grip * a * O.cgToRear / i, f = (1 - u) * s * r.rearGrip * O.grip * O.rearGrip * a * O.cgToFront / i, p = Math.max(Math.abs(e.vx), O.minSlipSpeed), m = Math.atan2(e.vy + O.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - O.cgToRear * e.yawRate, p), g = C(e.vx / O.stopSpeed, -1, 1), _ = C(n.handbrake, 0, 1), v = C(e.vx / O.stopSpeed, 0, 1), y = l * O.brakeForce * v, b = l * O.reverseForce * (1 - v) * C(1 + e.vx / O.reverseSpeed, 0, 1), x = -y * (O.cgToRear / i), ee = Math.max(c, 0) * O.driveForce, te = -y * (O.cgToFront / i) - b - _ * O.handbrakeForce * g, ne = C(ee + te, -f, f), re = C(O.driftCoupling + O.driftHoldGain * (O.driftAngle - Math.abs(h)), 0, 1), S = O.gripCoupling + (re - O.gripCoupling) * o, w = Math.min(S * ee + Math.abs(te), f);
	return [
		k(se(m, d), x, d),
		k(se(h, f), w, f),
		ne + x * Math.cos(t)
	];
}
function A(e, t, n) {
	let r = ce(e, t), [i, a, o] = le(e, r, t, n), s = O.drag * e.vx * Math.abs(e.vx) + (O.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = O.cgToFront * i * Math.cos(r) - O.cgToRear * a, d = e.vx + O.dt * (c / O.mass + e.vy * e.yawRate), f = e.vy + O.dt * (l / O.mass - e.vx * e.yawRate), p = e.yawRate + O.dt * u / O.yawInertia, m = e.heading + O.dt * p, h = Math.cos(m), g = Math.sin(m);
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
function ue(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + O.cgToFront * t,
		e.y + O.cgToFront * n,
		e.x - O.cgToRear * t,
		e.y - O.cgToRear * n
	];
}
function j(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var de = class {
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
}, M = D.layout;
function fe(e, t) {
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
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + T(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(w(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [pe(u, o, i), pe(u, o, a)];
}
function N(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = S(a - n, r), s = S(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = T(c, l) * T(u, d) * T(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function P(e, t, n = []) {
	let [r, i] = me(...fe(e, M.splineSamples), M.spacing), a = r.length, o = new Float64Array(a), s = new Float64Array(a), c = new Float64Array(a), l = new Float64Array(a), u = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = r[S(e + 1, a)] - r[S(e - 1, a)], n = i[S(e + 1, a)] - i[S(e - 1, a)], d = T(t, n);
		o[e] = t / d, s[e] = n / d, c[e] = -s[e], l[e] = o[e], e > 0 && (u[e] = u[e - 1] + T(r[e] - r[e - 1], i[e] - i[e - 1]));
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
		curvature: N(r, i, M.bendWindow),
		length: u[a - 1] + T(r[0] - r[a - 1], i[0] - i[a - 1])
	};
}
function he(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = M.minGapFactor * e.width, a = Math.ceil(Math.PI * Math.max(t, i) / M.spacing);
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
function F(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -M.searchWindow; e <= M.searchWindow; e++) c(S(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function ge(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = M.carLength / 2, o = M.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = F(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2;
	});
}
// src/race/generate.ts
var _e = D.generate.levels;
function I(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function ve(e, t) {
	let n = e, r = P(n, t.width);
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
		}), r = P(n, t.width);
	}
	return r;
}
function ye(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function be(e, t) {
	let n = _e[t], r = new de(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = ve(I(r, n), n);
		if (he(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: ye(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function xe() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: P(e.control, _e[e.level].width, e.dirt)
	}));
}
// src/race/driftScore.ts
var L = D.driftScore;
function R() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function z(e) {
	return oe(e) > L.driftingShare && Math.abs(e.vx) > L.minSpeed;
}
function Se(e) {
	return Math.min(1 + Math.floor(e * O.dt / L.stepSeconds), L.most);
}
function Ce(e, t) {
	return !t && e.run > 0 && e.lapse < L.switchSeconds / O.dt;
}
function we(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + L.rate * O.dt * Se(t)
		};
	}
	return Ce(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function Te(e, t) {
	return e - t;
}
// src/race/surface.ts
var B = D.surface, Ee = [
	B.asphalt,
	B.dirt,
	B.grass
];
function V(e, t) {
	let n = S(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function De(e, t) {
	return Math.abs(t.offset) > e.width / 2 ? 2 : +!!V(e, t.along);
}
function Oe(e, t, n, r) {
	let [i, a, o, s] = ue(t), c = Ee[De(e, F(e, i, a, n))], l = Ee[De(e, F(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var H = D.observe, U = 7 + H.rayAngles.length + H.bendsAhead.length + 3;
function ke(e, t, n) {
	return S(t + w(n / e.distance[1]), e.centreX.length);
}
function Ae(e, t, n, r) {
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
function je(e, t, n) {
	let { car: r } = t, i = F(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = S(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / H.speedScale,
		r.vy / H.sideSpeedScale,
		r.yawRate / H.yawRateScale,
		j(r),
		r.steer / O.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Ae(e, t, H.rayAngles, H.rayLength).map((e) => e / H.rayLength), l = H.bendsAhead.map((n) => e.curvature[ke(e, t.sample, n)] * H.bendScale), u = Oe(e, r, t.sample, n), d = V(e, e.distance[ke(e, t.sample, H.gripAhead)]) ? B.dirt.grip : B.asphalt.grip;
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
function Ne(e, t = D.hidden) {
	let n = [
		U,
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
		steer: C(e[0], -1, 1),
		throttle: C(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Ie(e, t, n, r) {
	return Fe(Pe(e, je(t, n, r)));
}
// src/race/control.ts
var W = D.control;
function Le(e) {
	return S(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Re(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(W.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = S(t + s, r), c = (V(e, e.distance[a]) ? B.dirt.grip : B.asphalt.grip) * n * O.grip * O.gravity * W.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * W.brakeDecel * (s * i)));
	}
	return o;
}
function G(e, t, n) {
	let r = t.car, i = e.centreX.length, a = C(W.lookaheadTime * Math.abs(r.vx), W.lookaheadMin, W.lookaheadMax), o = S(t.sample + w(a / e.distance[1]), i), s = r.heading + j(r), c = Le(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = O.cgToFront + O.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = F(e, r.x, r.y, t.sample).offset, f = C(u / (O.maxSteer / (1 + (r.vx / O.steerSpeed) ** 2)) - W.offsetGain * d, -1, 1), p = C(W.speedGain * (Re(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(j(r)) > W.slideSlip && (p = Math.min(p, W.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function ze(e) {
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
function Be(e) {
	return !K(e) && !e.disqualified;
}
function q(e, t, n) {
	return S(n - t + e.length / 2, e.length) - e.length / 2;
}
function J(e, t, n, r) {
	let i = A(t.car, n, Oe(e, t.car, t.sample, r)), a = F(e, i.x, i.y, t.sample), o = Be(t), s = o ? t.progress + q(e, t.along, a.along) : t.progress, c = t.disqualified || o && ge(e, i, a.sample), l = t.steps + 1, u = o && !c && s >= e.length;
	return {
		car: i,
		sample: a.sample,
		along: a.along,
		progress: s,
		steps: l,
		disqualified: c,
		lapSteps: u ? l : t.lapSteps
	};
}
var Ve = .7, Y = 1200;
function He(e, t, n = G) {
	return {
		track: e,
		grip: t,
		you: ze(e),
		ghost: ze(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		longestRun: 0,
		yourDrift: R(),
		ghostDrift: R()
	};
}
function X(e) {
	return K(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * O.dt >= 180 ? "out of time" : "racing";
}
function Ue(e) {
	return X(e.you) !== "racing" && X(e.ghost) !== "racing";
}
function We(e) {
	return z(e.car) && X(e) === "racing";
}
function Ge(e) {
	let t = e.car;
	return {
		x: t.x - O.cgToRear * Math.cos(t.heading),
		y: t.y - O.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function Ke(e) {
	let t = e.marks, n = We(e.you);
	if (n || Ce(e.yourDrift, n)) t.push(Ge(e.you)), t.length > Y && t.splice(0, t.length - Y);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = we(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = we(e.ghostDrift, We(e.ghost));
}
function qe(e, t) {
	if (!e.started) return;
	let { track: n, grip: r } = e, i = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, a = X(e.you) === "out of time" || K(e.you) ? i : t;
	e.you = J(n, e.you, a, r);
	let o = Be(e.ghost) ? e.ghostDriver(n, e.ghost, r) : i;
	e.ghost = J(n, e.ghost, o, r), e.steps += 1, Ke(e);
}
function Je(e) {
	return e.steps * O.dt;
}
function Ye(e) {
	return K(e) ? e.lapSteps * O.dt : void 0;
}
function Xe(e, t) {
	return Math.min(Math.max(t.progress / e.track.length, 0), 1);
}
function Ze(e, t, n) {
	let r = Ye(e);
	if (r !== void 0) return n ? Te(r, t.bonus) : r;
}
function Qe(e, t, n = !1, r = G) {
	let i = He(e, t, r);
	i.started = !0;
	let a = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; X(i.ghost) === "racing";) qe(i, a);
	return Ze(i.ghost, i.ghostDrift, n);
}
function $e(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + S(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function et() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function tt(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function nt(e) {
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
function Z(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var rt = [
	"ppo",
	"imitation",
	"rule"
], it = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function at(e, t) {
	if (e !== "rule") return e === "ppo" && t ? "ppo-drift" : e;
}
function ot(e, t, n, r, i) {
	for (let a of rt.slice(rt.indexOf(r))) {
		let r = at(a, n), o = r === void 0 ? G : i[r];
		if (o === void 0) continue;
		let s = Qe(e, t, n, o);
		if (s !== void 0 || a === "rule") return {
			name: a,
			driver: o,
			lap: s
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
}, st = 110, ct = 5, lt = .5, ut = 20, dt = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, ft = 8;
function pt(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function mt(e) {
	let t = e.centreX.length, n = pt(e, 0, t - 1);
	n.closePath();
	let r = e.distance[1], i = e.dirt.map(([n, i]) => {
		let a = Math.floor(n * e.length / r), o = Math.ceil(i * e.length / r);
		return o < a && (o += t), pt(e, a, o);
	}), a = new Path2D(), o = !1;
	for (let n = 0; n <= t; n++) {
		let r = e.distance[n % t], i = ![
			-dt.clear,
			0,
			dt.clear
		].some((t) => V(e, (r + t + e.length) % e.length));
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
function ht(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(ut, e));
	return {
		x: n.x + a(lt * (n.vx * r - n.vy * i)),
		y: n.y + a(lt * (n.vx * i + n.vy * r)),
		scale: Math.max(t / st, ct)
	};
}
function gt(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function _t(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function vt(e, t, n, r) {
	e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = Q.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = Q.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Q.dirt;
	for (let t of n.dirt) e.stroke(t);
	e.strokeStyle = Q.line, e.lineWidth = Math.max(dt.width, r), e.setLineDash([dt.dash, dt.gap]), e.stroke(n.line), e.setLineDash([]), yt(e, n.start);
}
function yt(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / ft;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < ft; n++) e.fillStyle = (t + n) % 2 == 0 ? Q.start : Q.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function bt(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = Q.marks, e.lineWidth = M.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function xt(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? Q.out : n;
	let o = M.carLength, s = M.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function St(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Q.shade, e.fillRect(a[0], a[1], i, i);
	let o = gt(t.paths, i - 8, i - 8);
	_t(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Q.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Q.ghost], [t.you, Q.you]]) e.fillStyle = n.disqualified ? Q.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Ct(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Q.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? gt(t.paths, n[0], n[1]) : ht(t.you, n[0]);
	if (_t(e, i, r, [0, 0], n), vt(e, t.track, t.paths, 1 / i.scale), bt(e, t.marks), xt(e, t.ghost, Q.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-M.carLength / 2, -M.carWidth / 2, M.carLength, M.carWidth), e.restore()), xt(e, t.you, Q.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Q.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Q.label, e.fillText(t, 14, r + 2);
	}), t.whole || St(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Q.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Q.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/drift/view.ts
var $ = "drift-racers", wt = [
	.25,
	.5,
	1,
	2,
	4
], Tt = 40, Et = 560, Dt = 3, Ot = 4, kt = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, At = "\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function jt() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(_e).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: xe().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		}))
	};
}
function Mt() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Nt(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: be(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Pt(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, $, At);
	let i = ne(e, $);
	e.dataset.version = "7bc0668";
	let a = jt(), o = [...a.generated, ...a.handmade], c = a.handmade[0], l = 0, u = !1, d = !1, f = "ppo", m = {}, h = !1, g, _ = !1, v = 1, x = et(), S = He(c.track, 1), C = mt(S.track), w = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), T = (e) => {
		let t = Number(w?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, ie = (e, t) => {
		try {
			w?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, E = () => Number(w?.getItem("drift-racers:runs") ?? 0) || 0, D = E(), ae, oe = () => {
		if (ae !== S && S.started) {
			ae = S, D = E();
			try {
				w?.setItem(`${$}:runs`, String(D + 1));
			} catch {}
		}
	}, se = () => D >= Dt ? 0 : Math.min(Math.max(Ot - Je(S), 0), 1), k = !1, ce = "", le = ee("dr-track"), A = y("select", {
		id: le,
		class: "ag-select"
	});
	for (let [e, t] of [["Made from a seed", a.generated], ["Hand-made", a.handmade]]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", { value: e.id }, e.label));
		A.append(n);
	}
	A.value = c.id;
	let ue = b("New track", () => {
		l = Mt(), U();
	}), j = y("span", { class: "ag-muted ag-numbers" }), de = y("span", { class: "ag-muted ag-numbers" }), M = b("Wet track", () => {
		u = !u, U(!1);
	}, { "aria-pressed": "false" }), fe = b("Drift mode", () => {
		d = !d, Ae(), U(!1);
	}, { "aria-pressed": "false" }), pe = b("Reset", () => je(), { class: "ag-button ag-primary" }), me = ee("dr-ghost"), N = y("select", {
		id: me,
		class: "ag-select"
	});
	for (let e of rt) N.append(y("option", { value: e }, it[e]));
	N.value = f, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: le,
		class: "ag-muted"
	}, "Track"), A, ue, j, de), y("div", { class: "ag-row" }, y("label", {
		for: me,
		class: "ag-muted"
	}, "Ghost"), N, M, fe, pe));
	let P = y("strong", {}, "None yet"), he = y("span", {}, "Your best on this track"), F = y("strong", {}, ""), ge = y("span", {}, "The ghost's lap"), _e = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, P, he), y("div", { class: "ag-stat" }, F, ge)), I = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), ve = I.getContext("2d");
	if (ve === null) throw Error("This browser cannot draw on a canvas.");
	let ye = b("Pause", () => Me(!_), { "aria-pressed": "false" }), be = b("Step", () => {
		S.started = !0, qe(S, tt(x));
	}), xe = ee("dr-speed"), L = y("select", {
		id: xe,
		class: "ag-select"
	});
	for (let e of wt) L.append(y("option", { value: String(e) }, `${e}x`));
	L.value = "1";
	let R = b("Follow car", () => {
		g = !(g ?? Ke()), R.setAttribute("aria-pressed", String(!g)), H();
	}, { "aria-pressed": "false" }), z = (e, t, n) => {
		let r = y("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), x = {
				...x,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (S.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Ce = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, z("◀", "left", "Steer left"), z("▶", "right", "Steer right")), y("div", { class: "ag-row" }, z("Brake", "brake", "Brake"), z("Slide", "handbrake", "Handbrake"), z("Gas", "gas", "Gas"))), we = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause."), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth."));
	i.stage.append(_e, I, Ce, y("div", { class: "ag-row" }, ye, be, y("label", {
		for: xe,
		class: "ag-muted"
	}, "Speed"), L, R), we);
	let Te = y("p", {
		class: "ag-status",
		role: "status"
	}), B = {
		you: y("tr"),
		ghost: y("tr")
	}, Ee = y("table", { class: "dr-table" }, y("thead", {}, y("tr", {}, y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"))), y("tbody", {}, B.you, B.ghost)), V = y("p", { class: "ag-muted ag-numbers" }), De = y("p", { class: "ag-muted" });
	i.side.append(te("Race", Ee, Te, V), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. In drift mode a second network races in its place, trained on the drift score instead of the lap time. Both still go off on many tracks, and then the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), De, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you.")));
	function Oe() {
		return `${c.id}:${l}:${u ? "wet" : "dry"}${d ? ":drift" : ""}`;
	}
	function H() {
		I.focus({ preventScroll: !0 });
	}
	function U(e = !0, t = !0) {
		c = o.find((e) => e.id === A.value) ?? c;
		let n;
		if (c.level !== void 0) {
			if (e || l === 0) {
				let e = Nt(c.level, l === 0 ? Mt() : l);
				l = e.seed, n = e.track;
			} else n = S.track;
			j.textContent = `Track ${l}`;
		} else l = 0, n = c.track, j.textContent = "";
		ue.disabled = c.level === void 0, M.setAttribute("aria-pressed", String(u)), fe.setAttribute("aria-pressed", String(d)), he.textContent = d ? "Your best drift score" : "Your best on this track", ge.textContent = d ? "The ghost's drift score" : "The ghost's lap";
		let r = u ? Ve : 1, i = ot(n, r, d, f, m);
		S = He(n, r, i.driver), C = mt(n);
		let a = $e(n);
		de.textContent = a.dirt === 0 ? "100% road" : `${a.road}% road, ${a.dirt}% dirt`, F.textContent = i.lap === void 0 ? "Does not finish" : Z(i.lap), De.textContent = ke(i.name), k = !1, ce = "", t && H();
	}
	function ke(e) {
		if (e === f) return "";
		let t = `so the ${kt[e]} races instead`;
		return h ? `The learned ghosts could not be loaded, ${t}.` : m[at(f, d) ?? ""] === void 0 ? `The ${kt[f]} is still loading, ${t} for now.` : `The ${kt[f]} goes off on this track, ${t}.`;
	}
	function Ae() {
		for (let e of rt.slice(rt.indexOf(f))) {
			let n = at(e, d);
			n !== void 0 && m[n] === void 0 && t.load(n, (e) => Ne(e)).then((e) => {
				m[n] = (t, n, r) => Ie(e, t, n, r), S.started || U(!1, !1);
			}).catch(() => {
				h = !0, S.started || U(!1, !1);
			});
		}
	}
	function je() {
		S = He(S.track, S.grip, S.ghostDriver), k = !1, ce = "", H();
	}
	function Me(e) {
		_ = e, ye.textContent = _ ? "Resume" : "Pause", ye.setAttribute("aria-pressed", String(_)), be.disabled = !_;
	}
	A.addEventListener("change", () => {
		l = 0, U();
	}), N.addEventListener("change", () => {
		f = N.value, Ae(), U(!1);
	}), L.addEventListener("change", () => {
		v = Number(L.value), H();
	});
	function Pe(e, t, n, r, i) {
		let a = X(r), o = Ze(r, i, d), s = a === "finished" ? "Finished" : a === "disqualified" ? "DQ" : a === "out of time" ? "Out of time" : `${Math.floor(100 * Xe(S, r))}%`, c = Z(o === void 0 ? Math.min(r.steps * O.dt, 180) : o);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", a === "disqualified" ? { class: "dr-out" } : {}, s), y("td", {}, c));
	}
	function Fe() {
		let e = X(S.you), t = X(S.ghost), n = Ze(S.you, S.yourDrift, d), r = Ze(S.ghost, S.ghostDrift, d);
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "Three minutes are up without a full lap, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Z(e)}.` : n > r ? `The ghost beat you by ${Z(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still on its lap.";
	}
	function W() {
		R.setAttribute("aria-pressed", String(!(g ?? Ke()))), Pe(B.you, "You", "#e0a43a", S.you, S.yourDrift), Pe(B.ghost, "Ghost", "#8fb5e4", S.ghost, S.ghostDrift);
		let e = Fe();
		Te.textContent = e, Te.classList.toggle("ag-error", X(S.you) === "disqualified" || X(S.you) === "out of time");
		let t = Ze(S.you, S.yourDrift, d), n = Oe();
		t !== void 0 && !k && (T(n) ?? 1e400) > t && (ie(n, t), k = !0, i.live.textContent = `New best ${d ? "drift score" : "lap"} of ${Z(t)}.`);
		let r = Z(S.driftSteps * O.dt), a = Z(S.longestRun * O.dt);
		V.textContent = S.driftSteps === 0 ? "" : d ? `You drifted for ${r}, ${a} at most in one go, and drifting took ${Z(S.yourDrift.bonus)} off your lap.` : `You drifted for ${r} of this lap, and ${a} at most in one go.`;
		let o = T(n);
		P.textContent = o === void 0 ? "None yet" : Z(o), P.classList.toggle("dr-new", k), e !== ce && (ce = e, e !== "" && (i.live.textContent = e));
	}
	function Le() {
		let e = S.yourDrift, t = e.run > 0 ? [`Drift ${Z(e.run * O.dt)}${d ? ` x${Se(e.run)}` : ""}`] : [];
		return d && e.bonus >= .05 ? [...t, `-${Z(e.bonus)}`] : t;
	}
	function Re() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return S.started ? _ ? "Paused" : S.you.disqualified ? "You are out, so press Reset to race again" : Ue(S) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function G() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let ze = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !G()) return;
		let t = nt(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), je()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Me(!_)) : (e.preventDefault(), x = {
			...x,
			[t]: !0
		}, t !== "handbrake" && (S.started = !0));
	}, K = (e) => {
		let t = nt(e.code);
		t !== void 0 && (G() && e.preventDefault(), x = {
			...x,
			[t]: !1
		});
	}, Be = () => {
		x = et();
	};
	r.addEventListener("keydown", ze), r.addEventListener("keyup", K), r.addEventListener("blur", Be);
	let q = 0, J, Y = 0, We = 0, Ge = (e) => {
		let t = J === void 0 ? 0 : Math.min((e - J) / 1e3, .25);
		if (J = e, oe(), !_ && S.started) {
			q += t * v;
			let e = 0;
			for (; q >= O.dt && e < Tt;) qe(S, tt(x)), q -= O.dt, e += 1;
			e === Tt && (q = 0);
		} else q = 0;
		Ye(), We += 1, We % 4 == 0 && W(), Y = r.requestAnimationFrame(Ge);
	};
	function Ke() {
		return I.getBoundingClientRect().width >= Et;
	}
	function Ye() {
		let e = I.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(I.width !== Math.round(n * t) || I.height !== Math.round(i * t)) && (I.width = Math.round(n * t), I.height = Math.round(i * t));
		let a = Math.round(Math.hypot(S.you.car.vx, S.you.car.vy) * 3.6);
		Ct(ve, {
			track: S.track,
			paths: C,
			you: S.you,
			ghost: S.ghost,
			marks: S.marks,
			whole: g ?? Ke(),
			readout: [
				`${Z(Je(S))}`,
				`${a} km/h`,
				...Le()
			],
			banner: Re(),
			glow: se()
		}, [n, i], t);
	}
	return Me(!1), U(!0, !1), Ae(), W(), Y = r.requestAnimationFrame(Ge), { destroy() {
		r.cancelAnimationFrame(Y), r.removeEventListener("keydown", ze), r.removeEventListener("keyup", K), r.removeEventListener("blur", Be), re(e, $);
	} };
}
// src/games/drift-racers.ts
var Ft = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), It = u($, (e) => Pt(e, Ft));
export { It as mount };
