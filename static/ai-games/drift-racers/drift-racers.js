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
			},
			{
				name: "Daisy Court",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-29.9, -39.6],
					[-17.1, -35.4],
					[-7, -29.6],
					[0, -27.8],
					[7, -29.6],
					[17.1, -35.4],
					[29.9, -39.6],
					[41.4, -38.4],
					[46.6, -31.4],
					[44.7, -21.9],
					[41.4, -14.8],
					[41.7, -9.3],
					[45.1, -4.6],
					[55.2, 0],
					[60.6, 7],
					[60.5, 13.4],
					[56, 19],
					[44.7, 21.9],
					[31.4, 21.2],
					[24.2, 22.4],
					[20.2, 26.7],
					[17.1, 35.4],
					[10.3, 43.9],
					[0, 47.4],
					[-10.3, 43.9],
					[-17.1, 35.4],
					[-20.2, 26.7],
					[-24.2, 22.4],
					[-31.4, 21.2],
					[-44.7, 21.9],
					[-56, 19],
					[-60.5, 13.4],
					[-60.6, 7],
					[-55.2, 0],
					[-46.1, -4.6],
					[-42.4, -9.4],
					[-42.1, -15],
					[-44.7, -21.9],
					[-46.6, -31.4],
					[-41.4, -38.4]
				]
			},
			{
				name: "Cloud Lane",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-15.4, -44.7],
					[-4.8, -42.6],
					[4.1, -36.3],
					[11.2, -32.5],
					[20.1, -33.9],
					[32.3, -37],
					[42.2, -35],
					[46.3, -28.7],
					[45.5, -20.5],
					[47.8, -15.2],
					[52.6, -10.7],
					[58.2, -5.5],
					[59.7, -0],
					[58.2, 5.5],
					[52.6, 10.7],
					[47.8, 15.2],
					[45.5, 20.5],
					[46.3, 28.7],
					[42.2, 35],
					[32.3, 37],
					[20.1, 33.9],
					[11.2, 32.5],
					[4.1, 36.3],
					[-4.8, 42.6],
					[-15.4, 44.7],
					[-23.6, 39.8],
					[-27.5, 31.6],
					[-32.2, 26.7],
					[-40.4, 24.8],
					[-53.4, 24.1],
					[-58.9, 18.9],
					[-59, 12.5],
					[-54.5, 5.4],
					[-53.1, 0],
					[-54.5, -5.4],
					[-57.9, -12.2],
					[-57.4, -18.4],
					[-52.2, -23.4],
					[-40.4, -24.8],
					[-32.2, -26.7],
					[-27.5, -31.6],
					[-23.6, -39.8]
				]
			},
			{
				name: "Pier Loop",
				width: 11,
				min_bend_radius: 8,
				control: [
					[-6.8, -44.9],
					[-0, -42.6],
					[5.2, -38.4],
					[10.5, -35.1],
					[18.5, -33.2],
					[29.3, -30.9],
					[39.8, -26.1],
					[46.5, -18.9],
					[49.4, -11.7],
					[51.9, -6.8],
					[56.1, -3.1],
					[58.6, .7],
					[59.1, 4.6],
					[57.6, 8.7],
					[52.8, 12.8],
					[40.6, 16.1],
					[30.9, 20.3],
					[25, 27],
					[20.2, 35.5],
					[14.2, 42.5],
					[6.8, 44.9],
					[0, 42.6],
					[-5.2, 38.4],
					[-10.5, 35.1],
					[-18.5, 33.2],
					[-29.3, 30.9],
					[-39.8, 26.1],
					[-46.5, 18.9],
					[-49.4, 11.7],
					[-51.9, 6.8],
					[-56.1, 3.1],
					[-58.6, -.7],
					[-59.1, -4.6],
					[-57.6, -8.7],
					[-52.8, -12.8],
					[-40.6, -16.1],
					[-30.9, -20.3],
					[-25, -27],
					[-20.2, -35.5],
					[-14.2, -42.5]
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
function D(e) {
	let t = Math.max(Math.abs(e.vx), E.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - E.cgToRear * e.yawRate, t));
	return S((n - E.driftStart) / (E.driftFull - E.driftStart), 0, 1) * S((E.driftSpin - n) / (E.driftSpin - E.driftHold), 0, 1);
}
function ce(e, t) {
	return -t * Math.sin(E.tyreShape * Math.atan(E.tyreStiffness * e));
}
function le(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return S(e, -r, r);
}
function ue(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), E.minSlipSpeed)), r = S(t.steer, -1, 1), i = S(Math.abs(r) / E.releaseBand, 0, 1), a = E.releaseCountersteer + (E.countersteer - E.releaseCountersteer) * i, o = S(r * E.maxSteer / (1 + (e.vx / E.steerSpeed) ** 2) + a * D(e) * n, -2 * E.maxSteer, 2 * E.maxSteer), s = E.steerRate * E.dt;
	return e.steer + S(o - e.steer, -s, s);
}
function de(e, t, n, r) {
	let i = E.cgToFront + E.cgToRear, a = E.mass * E.gravity, o = D(e), s = 1 + E.driftGrip * o, c = S(n.throttle, -1, 1), l = Math.max(-c, 0), u = E.liftShift * (1 - Math.max(c, 0)) + E.brakeShift * l, d = (1 + u) * s * r.frontGrip * E.grip * a * E.cgToRear / i, f = (1 - u) * s * r.rearGrip * E.grip * E.rearGrip * a * E.cgToFront / i, p = Math.max(Math.abs(e.vx), E.minSlipSpeed), m = Math.atan2(e.vy + E.cgToFront * e.yawRate, p) - t * Math.sign(e.vx + 1e-9), h = Math.atan2(e.vy - E.cgToRear * e.yawRate, p), g = S(e.vx / E.stopSpeed, -1, 1), _ = S(n.handbrake, 0, 1), v = S(e.vx / E.stopSpeed, 0, 1), y = l * E.brakeForce * v, b = l * E.reverseForce * (1 - v) * S(1 + e.vx / E.reverseSpeed, 0, 1), ee = -y * (E.cgToRear / i), te = Math.max(c, 0) * E.driveForce, ne = -y * (E.cgToFront / i) - b - _ * E.handbrakeForce * g, re = S(te + ne, -f, f), ie = S(E.driftCoupling + E.driftHoldGain * (E.driftAngle - Math.abs(h)), 0, 1), x = E.gripCoupling + (ie - E.gripCoupling) * o, C = Math.min(x * te + Math.abs(ne), f);
	return [
		le(ce(m, d), ee, d),
		le(ce(h, f), C, f),
		re + ee * Math.cos(t)
	];
}
function fe(e, t, n) {
	let r = ue(e, t), [i, a, o] = de(e, r, t, n), s = E.drag * e.vx * Math.abs(e.vx) + (E.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = E.cgToFront * i * Math.cos(r) - E.cgToRear * a, d = e.vx + E.dt * (c / E.mass + e.vy * e.yawRate), f = e.vy + E.dt * (l / E.mass - e.vx * e.yawRate), p = e.yawRate + E.dt * u / E.yawInertia, m = e.heading + E.dt * p, h = Math.cos(m), g = Math.sin(m);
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
var he = class {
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
}, O = T.layout;
function ge(e, t) {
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
function _e(e, t, n) {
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
function ve(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + w(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(C(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [_e(u, o, i), _e(u, o, a)];
}
function ye(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = x(a - n, r), s = x(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = w(c, l) * w(u, d) * w(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function k(e, t, n = [], r = 0) {
	let [i, a] = ve(...ge(e, O.splineSamples), O.spacing), o = i.length, s = new Float64Array(o), c = new Float64Array(o), l = new Float64Array(o), u = new Float64Array(o), d = new Float64Array(o);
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
		curvature: ye(i, a, O.bendWindow),
		length: d[o - 1] + w(i[0] - i[o - 1], a[0] - a[o - 1])
	};
}
function be(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = O.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / O.spacing);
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
function A(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -O.searchWindow; e <= O.searchWindow; e++) c(x(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function xe(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = O.carLength / 2, o = O.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = A(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron;
	});
}
// src/race/generate.ts
var Se = T.generate.levels;
function Ce(e, t) {
	let n = T.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function we(e, t) {
	let n = e, r = k(n, t.width);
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
		}), r = k(n, t.width);
	}
	return r;
}
function Te(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function Ee(e, t) {
	let n = Se[t], r = new he(e);
	for (let e = 0; e < T.generate.maxAttempts; e++) {
		let e = we(Ce(r, n), n);
		if (be(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: Te(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${T.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function De() {
	return T.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: k(e.control, Se[e.level].width, e.dirt)
	}));
}
// src/race/cones.ts
var j = T.cones;
function M(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + w(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(C(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [_e(u, s, a), _e(u, s, o)];
}
function Oe(e, t) {
	let [n, r] = M(e, 1, t), [i, a] = M(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function N(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= O.carLength / 2 + j.coneRadius && Math.abs(-r * o + i * a) <= O.carWidth / 2 + j.coneRadius;
}
function ke(e, t, n) {
	let r = [], i = O.carLength / 2 + O.carWidth / 2 + j.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || N(e, a, n) && r.push(a));
	return r;
}
function Ae() {
	return j.lots.map(({ name: e, width: t, minBendRadius: n, control: r }) => {
		let i = k(r, t, [], j.apron), [a, o] = Oe(i, j.coneGap);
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
var P = T.driftScore;
function je() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function Me(e) {
	return D(e) > P.driftingShare && Math.abs(e.vx) > P.minSpeed;
}
function Ne(e) {
	return Math.min(1 + Math.floor(e * E.dt / P.stepSeconds), P.most);
}
function Pe(e, t) {
	return !t && e.run > 0 && e.lapse < P.switchSeconds / E.dt;
}
function F(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + P.rate * E.dt * Ne(t)
		};
	}
	return Pe(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function Fe(e, t) {
	return e - t;
}
// src/race/surface.ts
var I = T.surface, Ie = [
	I.asphalt,
	I.dirt,
	I.grass
];
function Le(e, t) {
	let n = x(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function L(e, t) {
	return e.apron > 0 ? 0 : Math.abs(t.offset) > e.width / 2 ? 2 : +!!Le(e, t.along);
}
function Re(e, t, n, r) {
	let [i, a, o, s] = pe(t), c = Ie[L(e, A(e, i, a, n))], l = Ie[L(e, A(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/observe.ts
var R = T.observe, ze = 7 + R.rayAngles.length + R.bendsAhead.length + 3;
function Be(e, t, n) {
	return x(t + C(n / e.distance[1]), e.centreX.length);
}
function Ve(e, t, n, r) {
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
function He(e, t, n) {
	let { car: r } = t, i = A(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = x(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / R.speedScale,
		r.vy / R.sideSpeedScale,
		r.yawRate / R.yawRateScale,
		me(r),
		r.steer / E.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Ve(e, t, R.rayAngles, R.rayLength).map((e) => e / R.rayLength), l = R.bendsAhead.map((n) => e.curvature[Be(e, t.sample, n)] * R.bendScale), u = Re(e, r, t.sample, n), d = Le(e, e.distance[Be(e, t.sample, R.gripAhead)]) ? I.dirt.grip : I.asphalt.grip;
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
var Ue = 3;
function We(e, t) {
	let n = [
		ze,
		...t,
		Ue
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
function Ge(e, t) {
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
function Ke(e) {
	return {
		steer: S(e[0], -1, 1),
		throttle: S(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function qe(e, t, n, r) {
	return Ke(Ge(e, He(t, n, r)));
}
function Je(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = qe(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Ye = 200;
function Xe(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Ye)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Ze(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var Qe = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = Xe(n);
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
}, $e = "http://www.w3.org/2000/svg", z = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function et(e) {
	let t = e.createElementNS($e, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS($e, "path");
	return n.setAttribute("d", z), t.append(n), t;
}
// src/race/control.ts
var B = T.control;
function tt(e) {
	return x(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function nt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(B.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = x(t + s, r), c = (Le(e, e.distance[a]) ? I.dirt.grip : I.asphalt.grip) * n * E.grip * E.gravity * B.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * B.brakeDecel * (s * i)));
	}
	return o;
}
function rt(e, t, n) {
	let r = t.car, i = e.centreX.length, a = S(B.lookaheadTime * Math.abs(r.vx), B.lookaheadMin, B.lookaheadMax), o = x(t.sample + C(a / e.distance[1]), i), s = r.heading + me(r), c = tt(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = E.cgToFront + E.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = A(e, r.x, r.y, t.sample).offset, f = S(u / (E.maxSteer / (1 + (r.vx / E.steerSpeed) ** 2)) - B.offsetGain * d, -1, 1), p = S(B.speedGain * (nt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(me(r)) > B.slideSlip && (p = Math.min(p, B.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function it(e) {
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
function V(e) {
	return e.lapSteps >= 0;
}
function at(e) {
	return !V(e) && !e.disqualified;
}
function ot(e, t, n) {
	return x(n - t + e.length / 2, e.length) - e.length / 2;
}
function st(e, t, n, r, i = 1) {
	let a = fe(t.car, n, Re(e, t.car, t.sample, r)), o = A(e, a.x, a.y, t.sample), s = at(t), c = s ? t.progress + ot(e, t.along, o.along) : t.progress, l = t.disqualified || s && xe(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= i * e.length;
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
var ct = [
	1,
	2,
	3,
	5
], lt = .7, ut = 1200;
function dt(e, t, n = rt, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: it(e),
		ghost: it(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		longestRun: 0,
		yourDrift: je(),
		ghostDrift: je()
	};
}
function H(e, t = 1) {
	return V(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * E.dt >= 180 * t ? "out of time" : "racing";
}
function ft(e) {
	return H(e.you, e.laps) !== "racing" && H(e.ghost, e.laps) !== "racing";
}
function pt(e) {
	return Me(e.car) && at(e);
}
function mt(e) {
	let t = e.car;
	return {
		x: t.x - E.cgToRear * Math.cos(t.heading),
		y: t.y - E.cgToRear * Math.sin(t.heading),
		gap: !1
	};
}
function ht(e) {
	let t = e.marks, n = pt(e.you) && H(e.you, e.laps) === "racing";
	if (n || Pe(e.yourDrift, n)) t.push(mt(e.you)), t.length > ut && t.splice(0, t.length - ut);
	else {
		let e = t[t.length - 1];
		e !== void 0 && !e.gap && t.push({
			x: e.x,
			y: e.y,
			gap: !0
		});
	}
	let r = e.yourDrift;
	e.yourDrift = F(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = F(e.ghostDrift, pt(e.ghost) && H(e.ghost, e.laps) === "racing");
}
function gt(e) {
	return e.reduce((e, t) => e + t, 0);
}
function _t(e, t, n) {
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
function vt(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - j.knock.friction * E.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * E.dt, t.y += t.vy * E.dt, t.angle += t.launch > 0 ? t.spin * n * E.dt / t.launch : 0;
	}
}
function yt(e) {
	let t = e.lot;
	if (t !== void 0) {
		vt(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (H(n, e.laps) === "racing") for (let a of ke(t, r, n.car)) r[a] = 1, i && e.flights.set(a, _t(n, t.conesX[a], t.conesY[a]));
	}
}
function bt(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = H(e.you, i) === "out of time" || V(e.you) ? a : t;
	e.you = st(n, e.you, o, r, i);
	let s = at(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = st(n, e.ghost, s, r, i), e.steps += 1, ht(e), yt(e);
}
function xt(e) {
	return e.steps * E.dt;
}
function St(e) {
	return V(e) ? e.lapSteps * E.dt : void 0;
}
function Ct(e, t) {
	return Math.min(Math.max(t.progress / (e.laps * e.track.length), 0), 1);
}
function wt(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function Tt(e, t, n, r = 0) {
	let i = St(e);
	if (i !== void 0) return (n ? Fe(i, t.bonus) : i) + r * j.penalty;
}
function Et(e, t) {
	return Tt(e.you, e.yourDrift, t, gt(e.yourCones));
}
function Dt(e, t) {
	return Tt(e.ghost, e.ghostDrift, t, gt(e.ghostCones));
}
function Ot(e, t) {
	let n = Et(e, t);
	if (n === void 0 || H(e.ghost, e.laps) === "racing") return !1;
	let r = Dt(e, t);
	return r === void 0 || n < r;
}
function kt(e, t, n = !1, r = rt, i = 1, a = void 0) {
	let o = dt(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; H(o.ghost, i) === "racing";) bt(o, s);
	return Dt(o, n);
}
function At(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + x(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function jt() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Mt(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Nt(e) {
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
function U(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var W = [
	"ppo",
	"imitation",
	"rule"
], Pt = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Ft(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo", "ppo-all"] : [e];
}
function It(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of W.slice(W.indexOf(r))) {
		let r = Ft(c, n), l = r.length === 0 ? [rt] : r.map((e) => i[e]), u = !1;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = kt(e, t, n, r, a, o);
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
var Lt = [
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
function Rt(e, t) {
	return Lt.find((n) => n.wet === e && n.drift === t);
}
function zt(e, t) {
	return t ? void 0 : e;
}
function Bt(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function Vt(e, t) {
	return `${e}|${t.id}|all`;
}
function Ht(e) {
	return `${e}|gold`;
}
function Ut(e, t, n) {
	return e ? [t, ...n] : [];
}
function Wt(e, t, n, r) {
	return {
		ghosts: r.filter((r) => e.award(Bt(t, n, r))),
		silver: W.every((r) => e.has(Bt(t, n, r))) && e.award(Vt(t, n)),
		gold: Lt.every((n) => e.has(Vt(t, n))) && e.award(Ht(t))
	};
}
// src/drift/trophyBoard.ts
function Gt(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, et(e), y("span", { class: "ag-sr-only" }, i));
}
function Kt(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: ne("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps. When a ghost cannot finish a track and an easier one races in its place, beating that one wins both cups. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Only the hand-made tracks and cone lots have trophies, since a track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = t.has(Ht(a));
			n.replaceChildren(Gt(e, s, "gold", "Gold trophy for this track"), s ? "You hold the gold trophy for this track." : "Win all four silvers on this track for its gold trophy.");
			let c = y("tr", {}, y("th", {}, ""), ...W.map((e) => y("th", {}, Pt[e])), y("th", {}, "Silver")), l = Lt.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...W.map((r) => y("td", {}, Gt(e, t.has(Bt(a, n, r)), "ghost", `${Pt[r]}, ${n.label.toLowerCase()}`))), y("td", {}, Gt(e, t.has(Vt(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, c), y("tbody", {}, ...l));
			let u = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = u === 0 ? "" : `You hold gold trophies on ${u} ${u === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/impact.ts
var G = {
	driftStart: {
		hold: 0,
		flash: 0,
		colour: "#ffffff",
		shake: 3,
		ring: 40,
		squash: .16
	},
	cone: {
		hold: .04,
		flash: .12,
		colour: "#f26b1d",
		shake: 6,
		ring: 50,
		squash: -.18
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
		hold: .08,
		flash: .3,
		colour: "#4fd1a5",
		shake: 8,
		ring: 220,
		squash: .25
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
function qt(e, t) {
	let n = (e - 1) / (P.most - 1);
	return {
		hold: .05 + .05 * n,
		flash: .15 + .2 * n,
		colour: t,
		shake: 5 + 9 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var K = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 4.5,
	settle: 7,
	coneGap: .15,
	multiplierColours: [
		"#f5c842",
		"#f0903a",
		"#f06b7a",
		"#c27bd6"
	]
};
function Jt(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-K.settle * e) * Math.cos(2 * Math.PI * K.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var Yt = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0);
	}
	advance(e, t, n) {
		this.hold = Math.max(0, this.hold - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > K.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < K.ringLife), this.shakeLeft *= Math.exp(-K.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			level: n.driftMode && i.run > 0 ? Ne(i.run) : 1,
			cones: gt(r.yourCones),
			state: H(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, o !== void 0 && !n.calm && this.react(o, a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		t.run && !e.run && this.hit(G.driftStart, n), t.level > e.level && this.hit(qt(t.level, K.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= K.coneGap && (this.lastCone = 0, this.hit(G.cone, n)), t.state !== e.state && t.state === "finished" && this.hit(G.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(G.out, n), t.won && !e.won && this.hit(G.win, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(G.lose, n);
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
	holding() {
		return this.hold > 0;
	}
	shake() {
		return this.offset;
	}
	carScale() {
		return Jt(this.squash.age, this.squash.strength);
	}
	drawWorld(e, t) {
		if (this.rings.length !== 0) {
			e.save();
			for (let n of this.rings) {
				let r = n.age / K.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / K.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0;
	}
};
// src/drift/verdict.ts
function Xt(e, t) {
	let n = H(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (ft(e)) return Ot(e, t) ? "win" : Et(e, t) === Dt(e, t) ? "tie" : "lose";
}
var Zt = {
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
}, Qt = .35;
function $t(e, t, n, r, i = !1) {
	let { text: a, colour: o } = Zt[t], s = 1 - (1 - Math.min(n / Qt, 1)) ** 3, c = Math.round(Math.min(Math.max(r[0] / 9, 30), 72) * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${c}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, r[1] * .34);
	let [l, u] = i ? [1, 1] : Jt(n, .3);
	e.scale(l, u), e.lineJoin = "round", e.lineWidth = Math.max(4, c / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/draw.ts
var q = {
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
}, J = {
	margin: 10,
	bayWidth: 3.6,
	bayDepth: 7,
	rowSpacing: 30,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, en = 110, tn = 5, nn = .5, rn = 20, an = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, on = 8;
function sn(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function cn(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return r.closePath(), r;
}
function ln(e, t, n) {
	return Math.abs(A(e, t, n).offset) > e.width / 2 + e.apron + J.clear;
}
function un(e, t, n, r, i, a) {
	for (let o = n + J.bayWidth; o + J.bayWidth <= r - J.bayWidth; o += J.bayWidth) {
		let n = i + a * J.bayDepth;
		[
			[o, i],
			[o, n],
			[o + J.bayWidth, i],
			[o + J.bayWidth, n]
		].every(([t, n]) => ln(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + J.bayWidth, i), t.lineTo(o + J.bayWidth, n));
	}
}
function dn(e, t) {
	let n = new Path2D();
	n.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let r = cn(e, e.width / 2 + e.apron);
	r.addPath(cn(e, -(e.width / 2 + e.apron)));
	let i = new Path2D();
	un(e, i, t.minX, t.maxX, t.maxY, -1), un(e, i, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + J.rowSpacing; n + J.bayDepth < t.maxY - J.bayDepth; n += J.rowSpacing) un(e, i, t.minX, t.maxX, n, 1), un(e, i, t.minX, t.maxX, n, -1);
	return {
		slab: n,
		apron: r,
		bays: i
	};
}
function fn(e, t = void 0) {
	let n = e.centreX.length, r = sn(e, 0, n - 1);
	r.closePath();
	let i = e.distance[1], a = e.dirt.map(([t, r]) => {
		let a = Math.floor(t * e.length / i), o = Math.ceil(r * e.length / i);
		return o < a && (o += n), sn(e, a, o);
	}), o = new Path2D(), s = !1;
	for (let t = 0; t <= n; t++) {
		let r = e.distance[t % n], i = ![
			-an.clear,
			0,
			an.clear
		].some((t) => Le(e, (r + t + e.length) % e.length));
		i && s ? o.lineTo(e.centreX[t % n], e.centreY[t % n]) : i && o.moveTo(e.centreX[t % n], e.centreY[t % n]), s = i;
	}
	let c = e.width / 2, l = [
		e.centreX[0] + c * e.normalX[0],
		e.centreY[0] + c * e.normalY[0],
		e.centreX[0] - c * e.normalX[0],
		e.centreY[0] - c * e.normalY[0]
	], u = 1e400, d = -1e400, f = 1e400, p = -1e400;
	for (let t = 0; t < n; t++) u = Math.min(u, e.centreX[t]), d = Math.max(d, e.centreX[t]), f = Math.min(f, e.centreY[t]), p = Math.max(p, e.centreY[t]);
	let m = t === void 0 ? e.width : e.width / 2 + e.apron + J.margin, h = {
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
		lot: dn(e, h),
		dirt: a,
		line: new Path2D(),
		start: l,
		bounds: h
	};
}
function pn(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(rn, e));
	return {
		x: n.x + a(nn * (n.vx * r - n.vy * i)),
		y: n.y + a(nn * (n.vx * i + n.vy * r)),
		scale: Math.max(t / en, tn)
	};
}
function mn(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function hn(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function gn(e, t, n, r) {
	let i = n.lot;
	e.fillStyle = q.lot, e.fill(i.slab), e.strokeStyle = q.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab), e.lineCap = "butt", e.strokeStyle = q.bay, e.lineWidth = Math.max(J.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = q.rubber, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = q.apron, e.lineWidth = Math.max(J.paint, r), e.setLineDash([J.dash, J.dash]), e.stroke(i.apron), e.setLineDash([]), bn(e, n.start);
}
function _n(e, t, n, r) {
	let i = Math.max(J.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = q.cone, e.fill(a), e.strokeStyle = q.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = q.coneBand, e.fill(o);
}
function vn(e, t, n) {
	let r = Math.max(1, 2.4 * n / J.cone), [i, a] = J.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = q.cone, e.fill(), e.strokeStyle = q.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = q.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function yn(e, t, n, r) {
	if (n.lot !== void 0) gn(e, t, n, r);
	else {
		e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = q.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = q.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = q.dirt;
		for (let t of n.dirt) e.stroke(t);
		e.strokeStyle = q.line, e.lineWidth = Math.max(an.width, r), e.setLineDash([an.dash, an.gap]), e.stroke(n.line), e.setLineDash([]), bn(e, n.start);
	}
}
function bn(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / on;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < on; n++) e.fillStyle = (t + n) % 2 == 0 ? q.start : q.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function xn(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = q.marks, e.lineWidth = O.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function Sn(e, t, n, r, i, a = [1, 1]) {
	let o = t.car;
	e.save(), e.globalAlpha = r, e.translate(o.x, o.y), e.rotate(o.heading), e.scale(a[0], a[1]), e.fillStyle = t.disqualified ? q.out : n;
	let s = O.carLength, c = O.carWidth;
	e.fillRect(-s / 2, -c / 2, s, c), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-s / 2, -c / 2, s, c), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(s * .08, -c * .38, s * .2, c * .76), e.restore();
}
function Cn(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = q.shade, e.fillRect(a[0], a[1], i, i);
	let o = mn(t.paths, i - 8, i - 8);
	hn(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = q.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, q.ghost], [t.you, q.you]]) e.fillStyle = n.disqualified ? q.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function wn(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = q.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? mn(t.paths, n[0], n[1]) : pn(t.you, n[0]);
	hn(e, i, r, t.shake, n), yn(e, t.track, t.paths, 1 / i.scale), xn(e, t.marks), t.lot !== void 0 && (vn(e, t.flights, 1 / i.scale), _n(e, t.lot, t.knocked, 1 / i.scale));
	for (let n of t.effects) n.drawWorld?.(e, 1 / i.scale);
	Sn(e, t.ghost, q.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-O.carLength / 2, -O.carWidth / 2, O.carLength, O.carWidth), e.restore()), Sn(e, t.you, q.you, 1, 1 / i.scale, t.carScale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = q.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = q.label, e.fillText(t, 14, r + 2);
	}), t.whole || Cn(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = q.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = q.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), $t(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/effects.ts
var Y = {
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
}, Tn = class {
	constructor() {
		_(this, "puffs", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-Y.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < Y.life), [[r.you, Y.alpha], [r.ghost, Y.ghostAlpha]].forEach(([e, n], i) => {
			if (!pt(e) || H(e, r.laps) !== "racing") this.owed[i] = 0;
			else for (this.owed[i] += Y.rate * t; this.owed[i] >= 1;) --this.owed[i], this.puffFrom(e, n);
		}), this.puffs.length > Y.most && this.puffs.splice(0, this.puffs.length - Y.most);
	}
	puffFrom(e, t) {
		let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = n.vx * r - n.vy * i, o = n.vx * i + n.vy * r;
		for (let e of [-1, 1]) {
			let s = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: n.x - E.cgToRear * r - e * (O.carWidth / 2) * i + s(),
				y: n.y - E.cgToRear * i + e * (O.carWidth / 2) * r + s(),
				vx: Y.carry * a + s(),
				vy: Y.carry * o + s(),
				age: Math.random() * .1,
				alpha: t
			});
		}
	}
	drawWorld(e) {
		if (this.puffs.length !== 0) {
			e.save(), e.fillStyle = Y.colour;
			for (let t of this.puffs) {
				let n = t.age / Y.life;
				e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, Y.from + (Y.to - Y.from) * Math.sqrt(n), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.owed = [0, 0];
	}
}, X = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, En = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * X.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * X.slant) - i * X.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * X.slant) - t * X.slant,
			y: Math.random() * t,
			speed: An(X.speed),
			length: An(X.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = X.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / X.area), X.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * X.slant, t.y - t.length);
			e.strokeStyle = X.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, Z = {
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
}, Dn = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Z.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? Ne(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: On(a),
			size: Z.font + Z.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Z.leastEarned && this.pops.push({
				text: `-${U(e)}`,
				colour: Z.earned,
				size: Z.font,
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
				let r = n.age / Z.popLife, i = 1 + .8 * Math.max(0, 1 - r / .08), [a, o] = this.calm ? [1, 1] : Jt(n.age, .35);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -28 - (this.calm ? 0 : Z.rise * r)), e.scale(i * a, i * o), e.globalAlpha = r < .6 ? 1 : 1 - (r - .6) / .4, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let [n, r] = t, i = (this.level - 1) / (P.most - 1), a = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Z.pulse * this.time), o = Math.hypot(n, r) / 2, s = e.createRadialGradient(n / 2, r / 2, o * (1 - Z.reach), n / 2, r / 2, o);
		s.addColorStop(0, "rgba(0, 0, 0, 0)"), s.addColorStop(1, On(this.level)), e.save(), e.globalAlpha = Z.glow * i * a, e.fillStyle = s, e.fillRect(0, 0, n, r), e.restore();
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function On(e) {
	return Z.colours[Math.min(e - 2, Z.colours.length - 1)];
}
var Q = {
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
}, kn = class {
	constructor() {
		_(this, "pieces", []), _(this, "since", void 0), _(this, "untilLaunch", 0), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (!n.won || n.calm) {
			this.clear();
			return;
		}
		let [r, i] = this.size;
		if (r !== 0) {
			if (this.since === void 0) {
				this.since = 0;
				for (let e = 0; e < Q.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < Q.last && this.untilLaunch <= 0 && (this.untilLaunch = An(Q.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += Q.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > Q.most && this.pieces.splice(0, this.pieces.length - Q.most);
		}
	}
	colour() {
		return Q.colours[Math.floor(Math.random() * Q.colours.length)];
	}
	confetto(e, t) {
		let n = An(Q.fall);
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
		for (let r = 0; r < Q.sparks; r++) {
			let i = 2 * Math.PI * r / Q.sparks + Math.random() * .2, a = An(Q.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: Q.sparkLife * (.7 + .3 * Math.random()),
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
function An([e, t]) {
	return e + Math.random() * (t - e);
}
function jn() {
	return [
		new Tn(),
		new En(),
		new Dn(),
		new kn()
	];
}
// src/drift/view.ts
var $ = "drift-racers", Mn = [
	.25,
	.5,
	1,
	2,
	4
], Nn = 40, Pn = 560, Fn = 3, In = 4, Ln = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Rn = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${j.penalty} s to your result and going more than ${j.apron} m past them puts you out.`, zn = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function Bn() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(Se).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: De().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		})),
		lots: Ae().map((e) => ({
			id: `lot:${e.name}`,
			label: e.name,
			track: e.track,
			lot: e
		}))
	};
}
function Vn() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Hn(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: Ee(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Un(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, $, zn);
	let i = re(e, $);
	e.dataset.version = "8659874";
	let a = Bn(), o = [
		...a.generated,
		...a.handmade,
		...a.lots
	], c = a.handmade[0], l = 0, u = !1, d = !1, f = 1, m = "ppo", h = {}, g = !1, _, v = !1, ee = 1, x = jt(), S = dt(c.track, 1), C = fn(S.track), w = new Yt(), ae = [...jn(), w], oe = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, T, se = 0, D = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), ce = (e) => {
		let t = Number(D?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, le = (e, t) => {
		try {
			D?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, ue = () => Number(D?.getItem("drift-racers:runs") ?? 0) || 0, de = ue(), fe, pe = () => {
		if (fe !== S && S.started) {
			fe = S, de = ue();
			try {
				D?.setItem(`${$}:runs`, String(de + 1));
			} catch {}
		}
	}, me = () => de >= Fn ? 0 : Math.min(Math.max(In - xt(S), 0), 1), he = !1, O = "", ge = m, _e = [], ve = new Qe($, Ze(r)), ye = Kt(n, ve), k = y("p", { class: "dr-trophy" }), be = te("dr-track"), A = y("select", {
		id: be,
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
		A.append(n);
	}
	A.value = c.id;
	let xe = b("New track", () => {
		l = Vn(), z();
	}), Se = y("span", { class: "ag-muted ag-numbers" }), Ce = y("span", { class: "ag-muted ag-numbers" }), we = b("Wet track", () => {
		u = !u, z(!1);
	}, { "aria-pressed": "false" }), Te = b("Drift mode", () => {
		d = !d, nt(), z(!1);
	}, { "aria-pressed": "false" }), Ee = b("Reset", () => it(), { class: "ag-button ag-primary" }), De = te("dr-laps"), M = y("select", {
		id: De,
		class: "ag-select"
	});
	for (let e of ct) M.append(y("option", { value: String(e) }, String(e)));
	M.value = "1";
	let Oe = te("dr-ghost"), N = y("select", {
		id: Oe,
		class: "ag-select"
	});
	for (let e of W) N.append(y("option", {
		value: e,
		"data-label": Pt[e]
	}, Pt[e]));
	N.value = m, i.top.append(y("div", { class: "ag-row" }, y("label", {
		for: be,
		class: "ag-muted"
	}, "Track"), A, xe, Se, Ce), y("div", { class: "ag-row" }, y("label", {
		for: Oe,
		class: "ag-muted"
	}, "Ghost"), N, y("label", {
		for: De,
		class: "ag-muted"
	}, "Laps"), M, we, Te, Ee));
	let ke = y("strong", {}, "None yet"), Ae = y("span", {}, "Your best on this track"), P = y("strong", {}, ""), je = "", Me = y("span", {}, "The ghost's lap"), Pe = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, ke, Ae), y("div", { class: "ag-stat" }, P, Me)), F = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), Fe = F.getContext("2d");
	if (Fe === null) throw Error("This browser cannot draw on a canvas.");
	let I = b("Pause", () => V(!v), { "aria-pressed": "false" }), Ie = b("Step", () => {
		S.started = !0, bt(S, Mt(x)), qt(0, E.dt);
	}), Le = te("dr-speed"), L = y("select", {
		id: Le,
		class: "ag-select"
	});
	for (let e of Mn) L.append(y("option", { value: String(e) }, `${e}x`));
	L.value = "1";
	let Re = b("Follow car", () => {
		_ = !(_ ?? K()), Re.setAttribute("aria-pressed", String(!_)), $e();
	}, { "aria-pressed": "false" }), R = (e, t, n) => {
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
	}, ze = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, R("◀", "left", "Steer left"), R("▶", "right", "Steer right")), y("div", { class: "ag-row" }, R("Brake", "brake", "Brake"), R("Slide", "handbrake", "Handbrake"), R("Gas", "gas", "Gas"))), Be = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause.", " ", Rn), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Rn));
	i.stage.append(Pe, F, ze, y("div", { class: "ag-row" }, I, Ie, y("label", {
		for: Le,
		class: "ag-muted"
	}, "Speed"), L, Re), Be);
	let Ve = y("p", {
		class: "ag-status",
		role: "status"
	}), He = {
		you: y("tr"),
		ghost: y("tr")
	}, Ue = y("tr"), Ge = y("table", { class: "dr-table" }, y("thead", {}, Ue), y("tbody", {}, He.you, He.ghost)), Ke = y("p", { class: "ag-muted ag-numbers" }), qe = y("p", { class: "ag-muted ag-numbers" }), Ye = y("p", { class: "ag-muted" });
	i.side.append(ne("Race", Ge, Ve, k, Ke, qe), ne("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), Ye, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), ye.element);
	function Xe() {
		return `${c.id}:${l}:${u ? "wet" : "dry"}${d ? ":drift" : ""}${f > 1 ? `:laps${f}` : ""}`;
	}
	function $e() {
		F.focus({ preventScroll: !0 });
	}
	function z(e = !0, t = !0) {
		c = o.find((e) => e.id === A.value) ?? c;
		let n;
		if (c.level !== void 0) {
			if (e || l === 0) {
				let e = Hn(c.level, l === 0 ? Vn() : l);
				l = e.seed, n = e.track;
			} else n = S.track;
			Se.textContent = `Track ${l}`;
		} else l = 0, n = c.track, Se.textContent = "";
		xe.disabled = c.level === void 0, we.setAttribute("aria-pressed", String(u)), Te.setAttribute("aria-pressed", String(d));
		let r = f > 1 ? ` over ${f} laps` : "";
		Ae.textContent = d ? `Your best drift score${r}` : f > 1 ? `Your best${r}` : "Your best on this track", Me.textContent = d ? `The ghost's drift score${r}` : f > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = u ? lt : 1, a = It(n, i, d, m, h, f, c.lot);
		S = dt(n, i, a.driver, f, c.lot), C = fn(n, c.lot), rt();
		let s = At(n);
		Ce.textContent = c.lot === void 0 ? s.dirt === 0 ? "100% road" : `${s.road}% road, ${s.dirt}% dirt` : `${c.lot.conesX.length} cones on asphalt`, je = a.lap === void 0 ? "Does not finish" : U(a.lap), Ye.textContent = tt(a.name), ge = a.name, _e = a.offTrack, B(), he = !1, O = "", k.textContent = "", t && $e();
	}
	function et() {
		return zt(c.id, c.level !== void 0);
	}
	function B() {
		let e = et(), t = Rt(u, d);
		ye.element.hidden = e === void 0, e !== void 0 && ye.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of N.options) {
			let i = e !== void 0 && ve.has(Bt(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of A.options) o.find((t) => t.id === e.value)?.level === void 0 && (e.textContent = e.dataset.label + n(ve.has(Ht(e.value))));
	}
	function tt(e) {
		if (e === m) return "";
		let t = `so the ${Ln[e]} races instead`;
		return g ? `The learned ghosts could not be loaded, ${t}.` : Ft(m, d).every((e) => h[e] === void 0) ? `The ${Ln[m]} is still loading, ${t} for now.` : `The ${Ln[m]} goes off on this track, ${t}.`;
	}
	function nt() {
		for (let e of W.slice(W.indexOf(m)).flatMap((e) => Ft(e, d))) h[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => Je(We(e, i), r.hold ?? 1));
		}).then((t) => {
			h[e] = t, S.started || z(!1, !1);
		}).catch(() => {
			g = !0, S.started || z(!1, !1);
		});
	}
	function rt() {
		for (let e of ae) e.clear();
		T = void 0;
	}
	function it() {
		S = dt(S.track, S.grip, S.ghostDriver, S.laps, S.lot), rt(), he = !1, O = "", k.textContent = "", $e();
	}
	function V(e) {
		v = e, I.textContent = v ? "Resume" : "Pause", I.setAttribute("aria-pressed", String(v)), Ie.disabled = !v;
	}
	A.addEventListener("change", () => {
		l = 0;
		let e = c.lot !== void 0;
		o.find((e) => e.id === A.value)?.lot !== void 0 && !e && !d && (d = !0, nt()), z();
	}), M.addEventListener("change", () => {
		f = Number(M.value), z(!1);
	}), N.addEventListener("change", () => {
		m = N.value, nt(), z(!1);
	}), L.addEventListener("change", () => {
		ee = Number(L.value), $e();
	});
	function at(e, t, n, r, i, a) {
		let o = H(r, S.laps), s = Tt(r, i, d, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : S.laps > 1 ? `Lap ${wt(S, r)} of ${S.laps}` : `${Math.floor(100 * Ct(S, r))}%`, l = U(s === void 0 ? Math.min(r.steps * E.dt, 180 * S.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...S.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function ot() {
		let e = H(S.you, S.laps), t = H(S.ghost, S.laps), n = Et(S, d), r = Dt(S, d);
		if (e === "disqualified" && S.lot !== void 0) return `You are out because all four wheels went more than ${j.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${U(e)}.` : n > r ? `The ghost beat you by ${U(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function st() {
		P.textContent = ft(S) ? je : "Hidden", Re.setAttribute("aria-pressed", String(!(_ ?? K()))), Ue.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...S.lot === void 0 ? [] : [y("th", {}, "Cones")]), at(He.you, "You", "#e0a43a", S.you, S.yourDrift, gt(S.yourCones)), at(He.ghost, "Ghost", "#8fb5e4", S.ghost, S.ghostDrift, gt(S.ghostCones));
		let e = ot();
		Ve.textContent = e;
		let t = H(S.you, S.laps);
		Ve.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Et(S, d), r = Xe();
		n !== void 0 && !he && (ce(r) ?? 1e400) > n && (le(r, n), he = !0, i.live.textContent = `New best ${d ? "drift score" : "lap"} of ${U(n)}.`);
		let a = U(S.driftSteps * E.dt), o = U(S.longestRun * E.dt), s = gt(S.yourCones);
		qe.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${U(s * j.penalty)} to your ${d ? "drift score" : "time"}.`, Ke.textContent = S.driftSteps === 0 ? "" : d ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${U(S.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${S.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = ce(r);
		ke.textContent = c === void 0 ? "None yet" : U(c), ke.classList.toggle("dr-new", he), e !== O && (O = e, e !== "" && (i.live.textContent = e)), ut(e);
	}
	function ut(e) {
		let t = et();
		if (t === void 0) return;
		let n = Ut(Ot(S, d), ge, _e);
		if (n.length === 0) return;
		let r = Rt(u, d), a = Wt(ve, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${Ln[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), k.textContent = s, i.live.textContent = `${e} ${s}`, B();
	}
	function pt() {
		let e = S.yourDrift, t = e.run > 0 ? [`Drift ${U(e.run * E.dt)}${d ? ` x${Ne(e.run)}` : ""}`] : [];
		return d && e.bonus >= .05 ? [...t, `-${U(e.bonus)}`] : t;
	}
	function mt() {
		let e = gt(S.yourCones);
		return S.lot !== void 0 && e > 0 ? [`Cones ${e} +${U(e * j.penalty)}`] : [];
	}
	function ht() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return S.started ? v ? "Paused" : S.you.disqualified ? "You are out, so press Reset to race again" : ft(S) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function _t() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let vt = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !_t()) return;
		let t = Nt(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), it()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), V(!v)) : (e.preventDefault(), x = {
			...x,
			[t]: !0
		}, t !== "handbrake" && (S.started = !0));
	}, yt = (e) => {
		let t = Nt(e.code);
		t !== void 0 && (_t() && e.preventDefault(), x = {
			...x,
			[t]: !1
		});
	}, St = () => {
		x = jt();
	};
	r.addEventListener("keydown", vt), r.addEventListener("keyup", yt), r.addEventListener("blur", St);
	let kt = 0, Lt, Vt = 0, Gt = 0, G = (e) => {
		let t = Lt === void 0 ? 0 : Math.min((e - Lt) / 1e3, .25);
		Lt = e, se = e / 1e3, pe();
		let n = 0;
		if (!v && S.started && !w.holding()) {
			for (kt += t * ee; kt >= E.dt && n < Nn;) bt(S, Mt(x)), kt -= E.dt, n += 1;
			n === Nn && (kt = 0);
		} else kt = 0;
		qt(v ? 0 : t, n * E.dt), Jt(), Gt += 1, Gt % 4 == 0 && st(), Vt = r.requestAnimationFrame(G);
	};
	function qt(e, t) {
		let n = Xt(S, d);
		for (let r of ae) r.advance(e, t, {
			session: S,
			wet: u,
			calm: oe,
			won: n === "win",
			lost: n === "lose",
			driftMode: d
		});
		n === void 0 ? T = void 0 : T?.result !== n && (T = {
			result: n,
			at: se
		});
	}
	function K() {
		return F.getBoundingClientRect().width >= Pn;
	}
	function Jt() {
		let e = F.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(F.width !== Math.round(n * t) || F.height !== Math.round(i * t)) && (F.width = Math.round(n * t), F.height = Math.round(i * t));
		let a = Math.round(Math.hypot(S.you.car.vx, S.you.car.vy) * 3.6);
		wn(Fe, {
			track: S.track,
			paths: C,
			lot: S.lot,
			knocked: S.yourCones,
			flights: S.flights,
			you: S.you,
			ghost: S.ghost,
			marks: S.marks,
			whole: _ ?? K(),
			readout: [
				`${U(xt(S))}`,
				`${a} km/h`,
				...pt(),
				...mt()
			],
			banner: ht(),
			glow: me(),
			effects: ae,
			verdict: T === void 0 ? void 0 : {
				result: T.result,
				age: se - T.at
			},
			shake: w.shake(),
			carScale: w.carScale(),
			calm: oe
		}, [n, i], t);
	}
	return V(!1), z(!0, !1), nt(), st(), Vt = r.requestAnimationFrame(G), { destroy() {
		r.cancelAnimationFrame(Vt), r.removeEventListener("keydown", vt), r.removeEventListener("keyup", yt), r.removeEventListener("blur", St), ie(e, $);
	} };
}
// src/games/drift-racers.ts
var Wn = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Gn = u($, (e) => Un(e, Wn));
export { Gn as mount };
