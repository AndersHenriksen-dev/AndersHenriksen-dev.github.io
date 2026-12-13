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
function te(e) {
	return ee += 1, `${e}-${ee}`;
}
function ne(e, ...t) {
	return y("section", { class: "ag-panel" }, y("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function re(e, t) {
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
function ie(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function x(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function S(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function C(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function w(e, t) {
	return Math.sqrt(e * e + t * t);
}
var ae = {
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
		width: 12,
		apron: 3,
		min_bend_radius: 10,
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
				name: "Gasworks",
				control: [
					[0, -36],
					[40, -36],
					[58, -30],
					[62, -16],
					[50, 0],
					[30, 22],
					[12, 38],
					[-4, 40],
					[-16, 32],
					[-23.2, 20.9],
					[-36, 14],
					[-50, 4],
					[-62, -14],
					[-58, -30],
					[-40, -36]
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
function oe(e) {
	return Array.isArray(e) ? e.map(oe) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), oe(t)]));
}
var T = oe(ae), E = T.car;
function se(e, t, n) {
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
function ce(e) {
	let t = Math.max(Math.abs(e.vx), E.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - E.cgToRear * e.yawRate, t));
	return S((n - E.driftStart) / (E.driftFull - E.driftStart), 0, 1) * S((E.driftSpin - n) / (E.driftSpin - E.driftHold), 0, 1);
}
function le(e, t) {
	return -t * Math.sin(E.tyreShape * Math.atan(E.tyreStiffness * e));
}
function ue(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return S(e, -r, r);
}
function D(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), E.minSlipSpeed)), r = S(t.steer, -1, 1), i = S(Math.abs(r) / E.releaseBand, 0, 1), a = E.releaseCountersteer + (E.countersteer - E.releaseCountersteer) * i, o = S(r * E.maxSteer / (1 + (e.vx / E.steerSpeed) ** 2) + a * ce(e) * n, -2 * E.maxSteer, 2 * E.maxSteer), s = E.steerRate * E.dt;
	return e.steer + S(o - e.steer, -s, s);
}
function de(e, t, n, r) {
	let i = E.cgToFront + E.cgToRear, a = E.mass * E.gravity, o = ce(e), s = 1 + E.driftGrip * o, c = S(n.throttle, -1, 1), l = Math.max(-c, 0), u = E.liftShift * (1 - Math.max(c, 0)) + E.brakeShift * l, d = (1 + u) * s * r.frontGrip * E.grip * a * E.cgToRear / i, f = (1 - u) * s * r.rearGrip * E.grip * E.rearGrip * a * E.cgToFront / i, p = Math.max(Math.abs(e.vx), E.minSlipSpeed), m = Math.atan2(e.vy + E.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - E.cgToRear * e.yawRate, p), g = S(e.vx / E.stopSpeed, -1, 1), _ = S(n.handbrake, 0, 1), v = S(e.vx / E.stopSpeed, 0, 1), y = l * E.brakeForce * v, b = l * E.reverseForce * (1 - v) * S(1 + e.vx / E.reverseSpeed, 0, 1), ee = -y * (E.cgToRear / i), te = Math.max(c, 0) * E.driveForce, ne = -y * (E.cgToFront / i) - b - _ * E.handbrakeForce * g, re = S(te + ne, -f, f), ie = S(E.driftCoupling + E.driftHoldGain * (E.driftAngle - Math.abs(h)), 0, 1), x = E.gripCoupling + (ie - E.gripCoupling) * o, C = Math.min(x * te + Math.abs(ne), f);
	return [
		ue(le(m, d), ee, d),
		ue(le(h, f), C, f),
		re + ee * Math.cos(t)
	];
}
function fe(e, t, n) {
	let r = D(e, t), [i, a, o] = de(e, r, t, n), s = E.drag * e.vx * Math.abs(e.vx) + (E.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = E.cgToFront * i * Math.cos(r) - E.cgToRear * a, d = e.vx + E.dt * (c / E.mass + e.vy * e.yawRate), f = e.vy + E.dt * (l / E.mass - e.vx * e.yawRate), p = e.yawRate + E.dt * u / E.yawInertia, m = e.heading + E.dt * p, h = Math.cos(m), g = Math.sin(m);
	return {
		x: e.x + E.dt * (d * h - f * g),
		y: e.y + E.dt * (d * g + f * h),
		heading: m,
		vx: d,
		vy: f,
		yawRate: p,
		steer: r
	};
}
function pe(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + E.cgToFront * t,
		e.y + E.cgToFront * n,
		e.x - E.cgToRear * t,
		e.y - E.cgToRear * n
	];
}
function me(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var O = class {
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
}, k = T.layout;
function A(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[x(t, n)];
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
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + w(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(C(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [j(u, o, i), j(u, o, a)];
}
function ge(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = x(a - n, r), s = x(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = w(c, l) * w(u, d) * w(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function M(e, t, n = [], r = 0) {
	let [i, a] = he(...A(e, k.splineSamples), k.spacing), o = i.length, s = new Float64Array(o), c = new Float64Array(o), l = new Float64Array(o), u = new Float64Array(o), d = new Float64Array(o);
	for (let e = 0; e < o; e++) {
		let t = i[x(e + 1, o)] - i[x(e - 1, o)], n = a[x(e + 1, o)] - a[x(e - 1, o)], r = w(t, n);
		s[e] = t / r, c[e] = n / r, l[e] = -c[e], u[e] = s[e], e > 0 && (d[e] = d[e - 1] + w(i[e] - i[e - 1], a[e] - a[e - 1]));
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
		curvature: ge(i, a, k.bendWindow),
		length: d[o - 1] + w(i[0] - i[o - 1], a[0] - a[o - 1])
	};
}
function _e(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = k.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / k.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && w(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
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
	else for (let e = -k.searchWindow; e <= k.searchWindow; e++) c(x(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function ve(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = k.carLength / 2, o = k.carWidth / 2;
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
var P = T.generate.levels;
function ye(e, t) {
	let n = T.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function F(e, t) {
	let n = e, r = M(n, t.width);
	for (let e = 0; e < T.generate.easeRounds; e++) {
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
			let r = a[(n - 1 + i) % i], o = a[(n + 1) % i], s = (r[0] + o[0]) / 2, c = (r[1] + o[1]) / 2, l = T.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), r = M(n, t.width);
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
	let n = P[t], r = new O(e);
	for (let e = 0; e < T.generate.maxAttempts; e++) {
		let e = F(ye(r, n), n);
		if (_e(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: be(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${T.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Se() {
	return T.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: M(e.control, P[e.level].width, e.dirt)
	}));
}
// src/race/cones.ts
var I = T.cones;
function Ce(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + w(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(C(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [j(u, s, a), j(u, s, o)];
}
function we(e, t) {
	let [n, r] = Ce(e, 1, t), [i, a] = Ce(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function L(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= k.carLength / 2 + I.coneRadius && Math.abs(-r * o + i * a) <= k.carWidth / 2 + I.coneRadius;
}
function Te(e, t, n) {
	let r = [], i = k.carLength / 2 + k.carWidth / 2 + I.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || L(e, a, n) && r.push(a));
	return r;
}
function Ee() {
	return I.lots.map(({ name: e, control: t }) => {
		let n = M(t, I.width, [], I.apron), [r, i] = we(n, I.coneGap);
		return {
			name: e,
			track: n,
			conesX: r,
			conesY: i
		};
	});
}
// src/race/driftScore.ts
var R = T.driftScore;
function De() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function Oe(e) {
	return ce(e) > R.driftingShare && Math.abs(e.vx) > R.minSpeed;
}
function ke(e) {
	return Math.min(1 + Math.floor(e * E.dt / R.stepSeconds), R.most);
}
function Ae(e, t) {
	return !t && e.run > 0 && e.lapse < R.switchSeconds / E.dt;
}
function z(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + R.rate * E.dt * ke(t)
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
var B = T.surface, Me = [
	B.asphalt,
	B.dirt,
	B.grass
];
function V(e, t) {
	let n = x(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function Ne(e, t) {
	return e.apron > 0 ? 0 : Math.abs(t.offset) > e.width / 2 ? 2 : +!!V(e, t.along);
}
function Pe(e, t, n, r) {
	let [i, a, o, s] = pe(t), c = Me[Ne(e, N(e, i, a, n))], l = Me[Ne(e, N(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var H = T.observe, Fe = 7 + H.rayAngles.length + H.bendsAhead.length + 3;
function Ie(e, t, n) {
	return x(t + C(n / e.distance[1]), e.centreX.length);
}
function Le(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = x(t.sample + n, a);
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
	let { car: r } = t, i = N(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = x(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / H.speedScale,
		r.vy / H.sideSpeedScale,
		r.yawRate / H.yawRateScale,
		me(r),
		r.steer / E.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Le(e, t, H.rayAngles, H.rayLength).map((e) => e / H.rayLength), l = H.bendsAhead.map((n) => e.curvature[Ie(e, t.sample, n)] * H.bendScale), u = Pe(e, r, t.sample, n), d = V(e, e.distance[Ie(e, t.sample, H.gripAhead)]) ? B.dirt.grip : B.asphalt.grip;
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
var U = 3;
function ze(e, t) {
	let n = [
		Fe,
		...t,
		U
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
function Be(e, t) {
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
function Ve(e) {
	return {
		steer: S(e[0], -1, 1),
		throttle: S(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function He(e, t, n, r) {
	return Ve(Be(e, Re(t, n, r)));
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
}, Je = "http://www.w3.org/2000/svg", Ye = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Xe(e) {
	let t = e.createElementNS(Je, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(Je, "path");
	return n.setAttribute("d", Ye), t.append(n), t;
}
var Ze = "\n.ai-game .ag-trophies { list-style: none; margin: 6px 0 8px; padding: 0; display: flex; flex-direction: column; gap: 4px; }\n.ai-game .ag-trophy { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ag-muted); }\n.ai-game .ag-trophy-cup { width: 20px; height: 20px; flex: none; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game .ag-trophy.ag-won { color: var(--ag-ink); }\n.ai-game .ag-trophy.ag-won .ag-trophy-cup { fill: var(--ag-warn); stroke: var(--ag-warn); }\n";
function Qe(e) {
	e.getElementById("ag-trophy-css") || e.head.append(y("style", { id: "ag-trophy-css" }, Ze));
}
function $e(e, t, n, r) {
	Qe(e);
	let i = y("p", { class: "ag-muted" }), a = y("ul", { class: "ag-trophies" }), o = n.map((t) => {
		let n = y("span", { class: "ag-sr-only" }), r = y("li", { class: "ag-trophy" }, Xe(e), y("span", {}, t.label), n);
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
		element: ne("Trophies", i, a, y("p", { class: "ag-muted" }, `${r} Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.`)),
		refresh: s
	};
}
// src/race/control.ts
var W = T.control;
function et(e) {
	return x(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function tt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(W.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = x(t + s, r), c = (V(e, e.distance[a]) ? B.dirt.grip : B.asphalt.grip) * n * E.grip * E.gravity * W.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * W.brakeDecel * (s * i)));
	}
	return o;
}
function nt(e, t, n) {
	let r = t.car, i = e.centreX.length, a = S(W.lookaheadTime * Math.abs(r.vx), W.lookaheadMin, W.lookaheadMax), o = x(t.sample + C(a / e.distance[1]), i), s = r.heading + me(r), c = et(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = E.cgToFront + E.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = N(e, r.x, r.y, t.sample).offset, f = S(u / (E.maxSteer / (1 + (r.vx / E.steerSpeed) ** 2)) - W.offsetGain * d, -1, 1), p = S(W.speedGain * (tt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(me(r)) > W.slideSlip && (p = Math.min(p, W.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function G(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: se(e.centreX[0], e.centreY[0], t),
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
function rt(e, t, n) {
	return x(n - t + e.length / 2, e.length) - e.length / 2;
}
function it(e, t, n, r, i = 1) {
	let a = fe(t.car, n, Pe(e, t.car, t.sample, r)), o = N(e, a.x, a.y, t.sample), s = q(t), c = s ? t.progress + rt(e, t.along, o.along) : t.progress, l = t.disqualified || s && ve(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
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
var at = [
	1,
	2,
	3,
	5
], ot = .7, st = 1200;
function ct(e, t, n = nt, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: G(e),
		ghost: G(e),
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
function J(e, t = 1) {
	return K(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * E.dt >= 180 * t ? "out of time" : "racing";
}
function lt(e) {
	return J(e.you, e.laps) !== "racing" && J(e.ghost, e.laps) !== "racing";
}
function ut(e) {
	return Oe(e.car) && q(e);
}
function dt(e) {
	let t = e.car;
	return {
		x: t.x - E.cgToRear * Math.cos(t.heading),
		y: t.y - E.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function ft(e) {
	let t = e.marks, n = ut(e.you) && J(e.you, e.laps) === "racing";
	if (n || Ae(e.yourDrift, n)) t.push(dt(e.you)), t.length > st && t.splice(0, t.length - st);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = z(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = z(e.ghostDrift, ut(e.ghost) && J(e.ghost, e.laps) === "racing");
}
function Y(e) {
	return e.reduce((e, t) => e + t, 0);
}
function pt(e, t, n) {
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
function mt(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - I.knock.friction * E.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * E.dt, t.y += t.vy * E.dt, t.angle += t.launch > 0 ? t.spin * n * E.dt / t.launch : 0;
	}
}
function ht(e) {
	let t = e.lot;
	if (t !== void 0) {
		mt(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (J(n, e.laps) === "racing") for (let a of Te(t, r, n.car)) r[a] = 1, i && e.flights.set(a, pt(n, t.conesX[a], t.conesY[a]));
	}
}
function gt(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = J(e.you, i) === "out of time" || K(e.you) ? a : t;
	e.you = it(n, e.you, o, r, i);
	let s = q(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = it(n, e.ghost, s, r, i), e.steps += 1, ft(e), ht(e);
}
function _t(e) {
	return e.steps * E.dt;
}
function vt(e) {
	return K(e) ? e.lapSteps * E.dt : void 0;
}
function yt(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function bt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function xt(e, t, n, r = 0) {
	let i = vt(e);
	if (i !== void 0) return (n ? je(i, t.bonus) : i) + r * I.penalty;
}
function St(e, t) {
	return xt(e.you, e.yourDrift, t, Y(e.yourCones));
}
function Ct(e, t) {
	return xt(e.ghost, e.ghostDrift, t, Y(e.ghostCones));
}
function wt(e, t) {
	let n = St(e, t);
	if (n === void 0 || J(e.ghost, e.laps) === "racing") return !1;
	let r = Ct(e, t);
	return r === void 0 || n < r;
}
function Tt(e, t, n = !1, r = nt, i = 1, a = void 0) {
	let o = ct(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; J(o.ghost, i) === "racing";) gt(o, s);
	return Ct(o, n);
}
function Et(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + x(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Dt() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Ot(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function kt(e) {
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
var At = [
	"ppo",
	"imitation",
	"rule"
], jt = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Mt(e, t) {
	return t ? `${e}:drift` : e;
}
var Nt = [!1, !0].flatMap((e) => At.map((t) => ({
	id: Mt(t, e),
	label: e ? `${jt[t]}, drift mode` : jt[t]
})));
function Pt(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo", "ppo-all"] : [e];
}
function Ft(e, t, n, r, i, a = 1, o = void 0) {
	for (let s of At.slice(At.indexOf(r))) {
		let r = Pt(s, n), c = r.length === 0 ? [nt] : r.map((e) => i[e]);
		for (let r of c) {
			if (r === void 0) continue;
			let i = Tt(e, t, n, r, a, o);
			if (i !== void 0 || s === "rule") return {
				name: s,
				driver: r,
				lap: i
			};
		}
	}
	throw Error("The rule driver is always last, so a ghost is always picked.");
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
}, It = 110, Lt = 5, Rt = .5, zt = 20, Bt = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Vt = 8;
function Ht(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function Ut(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return r.closePath(), r;
}
function Wt(e, t, n) {
	return Math.abs(N(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function Gt(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => Wt(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function Kt(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = Ut(e, e.width / 2 + e.apron);
	r.addPath(Ut(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	Gt(e, i, t.minX, t.maxX, t.maxY, -1), Gt(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) Gt(e, i, t.minX, t.maxX, n, 1), Gt(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function qt(e, t = void 0) {
	let n = e.centreX.length, r = Ht(e, 0, n - 1);
	r.closePath();
	let i = e.distance[1], a = e.dirt.map(([t, r]) => {
		let a = Math.floor(t * e.length / i), o = Math.ceil(r * e.length / i);
		return o < a && (o += n), Ht(e, a, o);
	}), o = new Path2D(), s = !1;
	for (let t = 0; t <= n; t++) {
		let r = e.distance[t % n], i = ![
			-Bt.clear,
			0,
			Bt.clear
		].some((t) => V(e, (r + t + e.length) % e.length));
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
		lot: Kt(e, h),
		dirt: a,
		line: new Path2D(),
		start: l,
		bounds: h
	};
}
function Jt(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(zt, e));
	return {
		x: n.x + a(Rt * (n.vx * r - n.vy * i)),
		y: n.y + a(Rt * (n.vx * i + n.vy * r)),
		scale: Math.max(t / It, Lt)
	};
}
function Yt(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Xt(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Zt(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = Z.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), tn(e, n.start);
}
function Qt(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function $t(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function en(e, t, n, r) {
	if (n.lot !== void 0) Zt(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = Z.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = Z.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = Z.dirt;
		for (let t of n.dirt) e.stroke(t);
		e.strokeStyle = Z.line, e.lineWidth = Math.max(Bt.width, r), e.setLineDash([Bt.dash, Bt.gap]), e.stroke(n.line), e.setLineDash([]), tn(e, n.start);
	}
}
function tn(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / Vt;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < Vt; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function nn(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = Z.marks, e.lineWidth = k.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function rn(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? Z.out : n;
	let o = k.carLength, s = k.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function an(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = Yt(t.paths, i - 8, i - 8);
	Xt(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, Z.you]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function on(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Z.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Yt(t.paths, n[0], n[1]) : Jt(t.you, n[0]);
	if (Xt(e, i, r, [0, 0], n), en(e, t.track, t.paths, 1 / i.scale), nn(e, t.marks), t.lot !== void 0 && ($t(e, t.flights, 1 / i.scale), Qt(e, t.lot, t.knocked, 1 / i.scale)), rn(e, t.ghost, Z.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-k.carLength / 2, -k.carWidth / 2, k.carLength, k.carWidth), e.restore()), rn(e, t.you, Z.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || an(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/drift/view.ts
var $ = "drift-racers", sn = [
	.25,
	.5,
	1,
	2,
	4
], cn = 40, ln = 560, un = 3, dn = 4, fn = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, pn = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${I.penalty} s to your result and going more than ${I.apron} m past them puts you out.`, mn = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function hn() {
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
		})),
		lots: Ee().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))
	};
}
function gn() {
	return 1 + Math.floor(Math.random() * 99999);
}
function _n(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: xe(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function vn(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, $, mn);
	let i = re(e, $);
	e.dataset.version = "2c5dab6";
	let a = hn(), o = [
		...a.generated,
		...a.handmade,
		...a.lots
	], c = a.handmade[0], l = 0, u = !1, d = !1, f = 1, m = "ppo", h = {}, g = !1, _, v = !1, ee = 1, x = Dt(), S = ct(c.track, 1), C = qt(S.track), w = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), ae = (e) => {
		let t = Number(w?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, oe = (e, t) => {
		try {
			w?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, T = () => Number(w?.getItem("drift-racers:runs") ?? 0) || 0, se = T(), ce, le = () => {
		if (ce !== S && S.started) {
			ce = S, se = T();
			try {
				w?.setItem(`${$}:runs`, String(se + 1));
			} catch {}
		}
	}, ue = () => se >= un ? 0 : Math.min(Math.max(dn - _t(S), 0), 1), D = !1, de = "", fe = m, pe = new qe($, Ke(r)), me = $e(n, pe, Nt, "You win a ghost's trophy by finishing ahead of it, or by finishing when it goes off the track, and drift mode has its own trophies scored on the drift score."), O = y("p", { class: "dr-trophy" }), k = te("dr-track"), A = y("select", {
		id: k,
		class: "ag-select"
	});
	for (let [e, t] of [
		["Made from a seed", a.generated],
		["Hand-made", a.handmade],
		["Cone lots", a.lots]
	]) {
		let n = y("optgroup", { label: e });
		for (let e of t) n.append(y("option", { value: e.id }, e.label));
		A.append(n);
	}
	A.value = c.id;
	let j = b("New track", () => {
		l = gn(), U();
	}), he = y("span", { class: "ag-muted ag-numbers" }), ge = y("span", { class: "ag-muted ag-numbers" }), M = b("Wet track", () => {
		u = !u, U(!1);
	}, { "aria-pressed": "false" }), _e = b("Drift mode", () => {
		d = !d, Ve(), U(!1);
	}, { "aria-pressed": "false" }), N = b("Reset", () => He(), { class: "ag-button ag-primary" }), ve = te("dr-laps"), P = y("select", {
		id: ve,
		class: "ag-select"
	});
	for (let e of at) P.append(y("option", { value: String(e) }, String(e)));
	P.value = "1";
	let ye = te("dr-ghost"), F = y("select", {
		id: ye,
		class: "ag-select"
	});
	for (let e of At) F.append(y("option", { value: e }, jt[e]));
	F.value = m, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: k,
		class: "ag-muted"
	}, "Track"), A, j, he, ge), y("div", { class: "ag-row" }, y("label", {
		for: ye,
		class: "ag-muted"
	}, "Ghost"), F, y("label", {
		for: ve,
		class: "ag-muted"
	}, "Laps"), P, M, _e, N));
	let be = y("strong", {}, "None yet"), xe = y("span", {}, "Your best on this track"), Se = y("strong", {}, ""), Ce = y("span", {}, "The ghost's lap"), we = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, be, xe), y("div", { class: "ag-stat" }, Se, Ce)), L = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), Te = L.getContext("2d");
	if (Te === null) throw Error("This browser cannot draw on a canvas.");
	let Ee = b("Pause", () => We(!v), { "aria-pressed": "false" }), R = b("Step", () => {
		S.started = !0, gt(S, Ot(x));
	}), De = te("dr-speed"), Oe = y("select", {
		id: De,
		class: "ag-select"
	});
	for (let e of sn) Oe.append(y("option", { value: String(e) }, `${e}x`));
	Oe.value = "1";
	let Ae = b("Follow car", () => {
		_ = !(_ ?? st()), Ae.setAttribute("aria-pressed", String(!_)), Re();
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
	}, je = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, z("◀", "left", "Steer left"), z("▶", "right", "Steer right")), y("div", { class: "ag-row" }, z("Brake", "brake", "Brake"), z("Slide", "handbrake", "Handbrake"), z("Gas", "gas", "Gas"))), B = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", pn), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", pn));
	i.stage.append(we, L, je, y("div", { class: "ag-row" }, Ee, R, y("label", {
		for: De,
		class: "ag-muted"
	}, "Speed"), Oe, Ae), B);
	let Me = y("p", {
		class: "ag-status",
		role: "status"
	}), V = {
		you: y("tr"),
		ghost: y("tr")
	}, Ne = y("tr"), Pe = y("table", { class: "dr-table" }, y("thead", {}, Ne), y("tbody", {}, V.you, V.ghost)), H = y("p", { class: "ag-muted ag-numbers" }), Fe = y("p", { class: "ag-muted ag-numbers" }), Ie = y("p", { class: "ag-muted" });
	i.side.append(ne("Race", Pe, Me, O, H, Fe), ne("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), Ie, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), me.element);
	function Le() {
		return `${c.id}:${l}:${u ? "wet" : "dry"}${d ? ":drift" : ""}${f > 1 ? `:laps${f}` : ""}`;
	}
	function Re() {
		L.focus({ preventScroll: !0 });
	}
	function U(e = !0, t = !0) {
		c = o.find((e) => e.id === A.value) ?? c;
		let n;
		if (c.level !== void 0) {
			if (e || l === 0) {
				let e = _n(c.level, l === 0 ? gn() : l);
				l = e.seed, n = e.track;
			} else n = S.track;
			he.textContent = `Track ${l}`;
		} else l = 0, n = c.track, he.textContent = "";
		j.disabled = c.level === void 0, M.setAttribute("aria-pressed", String(u)), _e.setAttribute("aria-pressed", String(d));
		let r = f > 1 ? ` over ${f} laps` : "";
		xe.textContent = d ? `Your best drift score${r}` : f > 1 ? `Your best${r}` : "Your best on this track", Ce.textContent = d ? `The ghost's drift score${r}` : f > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = u ? ot : 1, a = Ft(n, i, d, m, h, f, c.lot);
		S = ct(n, i, a.driver, f, c.lot), C = qt(n, c.lot);
		let s = Et(n);
		ge.textContent = c.lot === void 0 ? s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt` : `${c.lot.conesX.length} cones on asphalt`, Se.textContent = a.lap === void 0 ? "Does not finish" : X(a.lap), Ie.textContent = Be(a.name), fe = a.name, D = !1, de = "", O.textContent = "", t && Re();
	}
	function Be(e) {
		if (e === m) return "";
		let t = `so the ${fn[e]} races instead`;
		return g ? `The learned ghosts could not be loaded, ${t}.` : Pt(m, d).every((e) => h[e] === void 0) ? `The ${fn[m]} is still loading, ${t} for now.` : `The ${fn[m]} goes off on this track, ${t}.`;
	}
	function Ve() {
		for (let e of At.slice(At.indexOf(m)).flatMap((e) => Pt(e, d))) h[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => Ue(ze(e, i), r.hold ?? 1));
		}).then((t) => {
			h[e] = t, S.started || U(!1, !1);
		}).catch(() => {
			g = !0, S.started || U(!1, !1);
		});
	}
	function He() {
		S = ct(S.track, S.grip, S.ghostDriver, S.laps, S.lot), D = !1, de = "", O.textContent = "", Re();
	}
	function We(e) {
		v = e, Ee.textContent = v ? "Resume" : "Pause", Ee.setAttribute("aria-pressed", String(v)), R.disabled = !v;
	}
	A.addEventListener("change", () => {
		l = 0;
		let e = c.lot !== void 0;
		o.find((e) => e.id === A.value)?.lot !== void 0 && !e && !d && (d = !0, Ve()), U();
	}), P.addEventListener("change", () => {
		f = Number(P.value), U(!1);
	}), F.addEventListener("change", () => {
		m = F.value, Ve(), U(!1);
	}), Oe.addEventListener("change", () => {
		ee = Number(Oe.value), Re();
	});
	function Ge(e, t, n, r, i, a) {
		let o = J(r, S.laps), s = xt(r, i, d, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : S.laps > 1 ? `Lap ${bt(S, r)} of ${S.laps}` : `${Math.floor(100 * yt(S, r))}%`, l = X(s === void 0 ? Math.min(r.steps * E.dt, 180 * S.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...S.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function Je() {
		let e = J(S.you, S.laps), t = J(S.ghost, S.laps), n = St(S, d), r = Ct(S, d);
		if (e === "disqualified" && S.lot !== void 0) return `You are out because all four wheels went more than ${I.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${X(e)}.` : n > r ? `The ghost beat you by ${X(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function Ye() {
		Ae.setAttribute("aria-pressed", String(!(_ ?? st()))), Ne.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...S.lot === void 0 ? [] : [y("th", {}, "Cones")]), Ge(V.you, "You", "#e0a43a", S.you, S.yourDrift, Y(S.yourCones)), Ge(V.ghost, "Ghost", "#8fb5e4", S.ghost, S.ghostDrift, Y(S.ghostCones));
		let e = Je();
		Me.textContent = e;
		let t = J(S.you, S.laps);
		Me.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = St(S, d), r = Le();
		n !== void 0 && !D && (ae(r) ?? 1e400) > n && (oe(r, n), D = !0, i.live.textContent = `New best ${d ? "drift score" : "lap"} of ${X(n)}.`);
		let a = X(S.driftSteps * E.dt), o = X(S.longestRun * E.dt), s = Y(S.yourCones);
		Fe.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${X(s * I.penalty)} to your ${d ? "drift score" : "time"}.`, H.textContent = S.driftSteps === 0 ? "" : d ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${X(S.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${S.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = ae(r);
		be.textContent = c === void 0 ? "None yet" : X(c), be.classList.toggle("dr-new", D), e !== de && (de = e, e !== "" && (i.live.textContent = e)), wt(S, d) && pe.award(Mt(fe, d)) && (me.refresh(), O.textContent = `New trophy for beating the ${fn[fe]}${d ? " in drift mode" : ""}.`, i.live.textContent = `${e} ${O.textContent}`);
	}
	function Xe() {
		let e = S.yourDrift, t = e.run > 0 ? [`Drift ${X(e.run * E.dt)}${d ? ` x${ke(e.run)}` : ""}`] : [];
		return d && e.bonus >= .05 ? [...t, `-${X(e.bonus)}`] : t;
	}
	function Ze() {
		let e = Y(S.yourCones);
		return S.lot !== void 0 && e > 0 ? [`Cones ${e} +${X(e * I.penalty)}`] : [];
	}
	function Qe() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return S.started ? v ? "Paused" : S.you.disqualified ? "You are out, so press Reset to race again" : lt(S) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function W() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let et = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !W()) return;
		let t = kt(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), He()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), We(!v)) : (e.preventDefault(), x = {
			...x,
			[t]: !0
		}, t !== "handbrake" && (S.started = !0));
	}, tt = (e) => {
		let t = kt(e.code);
		t !== void 0 && (W() && e.preventDefault(), x = {
			...x,
			[t]: !1
		});
	}, nt = () => {
		x = Dt();
	};
	r.addEventListener("keydown", et), r.addEventListener("keyup", tt), r.addEventListener("blur", nt);
	let G = 0, K, q = 0, rt = 0, it = (e) => {
		let t = K === void 0 ? 0 : Math.min((e - K) / 1e3, .25);
		if (K = e, le(), !v && S.started) {
			G += t * ee;
			let e = 0;
			for (; G >= E.dt && e < cn;) gt(S, Ot(x)), G -= E.dt, e += 1;
			e === cn && (G = 0);
		} else G = 0;
		ut(), rt += 1, rt % 4 == 0 && Ye(), q = r.requestAnimationFrame(it);
	};
	function st() {
		return L.getBoundingClientRect().width >= ln;
	}
	function ut() {
		let e = L.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(L.width !== Math.round(n * t) || L.height !== Math.round(i * t)) && (L.width = Math.round(n * t), L.height = Math.round(i * t));
		let a = Math.round(Math.hypot(S.you.car.vx, S.you.car.vy) * 3.6);
		on(Te, {
			track: S.track,
			paths: C,
			lot: S.lot,
			knocked: S.yourCones,
			flights: S.flights,
			you: S.you,
			ghost: S.ghost,
			marks: S.marks,
			whole: _ ?? st(),
			readout: [
				`${X(_t(S))}`,
				`${a} km/h`,
				...Xe(),
				...Ze()
			],
			banner: Qe(),
			glow: ue()
		}, [n, i], t);
	}
	return We(!1), U(!0, !1), Ve(), Ye(), q = r.requestAnimationFrame(it), { destroy() {
		r.cancelAnimationFrame(q), r.removeEventListener("keydown", et), r.removeEventListener("keyup", tt), r.removeEventListener("blur", nt), ie(e, $);
	} };
}
// src/games/drift-racers.ts
var yn = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), bn = u($, (e) => vn(e, yn));
export { bn as mount };
