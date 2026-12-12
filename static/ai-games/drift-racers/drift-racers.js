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
// src/shell/dom.ts
function m(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function h(e, t, n = {}) {
	let r = m("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var g = 0;
function _(e) {
	return g += 1, `${e}-${g}`;
}
function v(e, ...t) {
	return m("section", { class: "ag-panel" }, m("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function ee(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: m("div", { class: "ag-top" }),
		stage: m("div", { class: "ag-stage" }),
		side: m("div", { class: "ag-side" }),
		wide: m("div", { class: "ag-wide" }),
		live: m("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, m("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function te(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function y(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function b(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function x(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function S(e, t) {
	return Math.sqrt(e * e + t * t);
}
var ne = {
	car: {
		dt: .016666666666666666,
		mass: 1100,
		yaw_inertia: 1400,
		cg_to_front: 1.35,
		cg_to_rear: 1.15,
		gravity: 9.81,
		grip: 2,
		rear_grip: 1.06,
		tyre_stiffness: 7,
		tyre_shape: 1.3,
		max_steer: .55,
		steer_rate: 3,
		drive_force: 14e3,
		brake_force: 12e3,
		handbrake_force: 12e3,
		drag: 10,
		rolling: 20,
		min_slip_speed: 2,
		stop_speed: .5,
		reverse_force: 4e3,
		reverse_speed: 6,
		countersteer: 1,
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
	}
};
// src/race/params.ts
function C(e) {
	return Array.isArray(e) ? e.map(C) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), C(t)]));
}
var w = C(ne), T = w.car;
function re(e, t, n) {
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
function ie(e) {
	let t = Math.max(Math.abs(e.vx), T.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - T.cgToRear * e.yawRate, t));
	return b((n - T.driftStart) / (T.driftFull - T.driftStart), 0, 1) * b((T.driftSpin - n) / (T.driftSpin - T.driftHold), 0, 1);
}
function ae(e, t) {
	return -t * Math.sin(T.tyreShape * Math.atan(T.tyreStiffness * e));
}
function E(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return b(e, -r, r);
}
function D(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), T.minSlipSpeed)), r = b(b(t.steer, -1, 1) * T.maxSteer / (1 + (e.vx / T.steerSpeed) ** 2) + T.countersteer * ie(e) * n, -2 * T.maxSteer, 2 * T.maxSteer), i = T.steerRate * T.dt;
	return e.steer + b(r - e.steer, -i, i);
}
function oe(e, t, n, r) {
	let i = T.cgToFront + T.cgToRear, a = T.mass * T.gravity, o = ie(e), s = 1 + T.driftGrip * o, c = s * r.frontGrip * T.grip * a * T.cgToRear / i, l = s * r.rearGrip * T.grip * T.rearGrip * a * T.cgToFront / i, u = Math.max(Math.abs(e.vx), T.minSlipSpeed), d = Math.atan2(e.vy + T.cgToFront * e.yawRate, u) - t * Math.sign(e.vx + 1e-9), f = Math.atan2(e.vy - T.cgToRear * e.yawRate, u), p = b(e.vx / T.stopSpeed, -1, 1), m = b(n.throttle, -1, 1), h = b(n.handbrake, 0, 1), g = Math.max(-m, 0), _ = b(e.vx / T.stopSpeed, 0, 1), v = g * T.brakeForce * _, ee = g * T.reverseForce * (1 - _) * b(1 + e.vx / T.reverseSpeed, 0, 1), te = -v * (T.cgToRear / i), y = Math.max(m, 0) * T.driveForce, x = -v * (T.cgToFront / i) - ee - h * T.handbrakeForce * p, S = b(y + x, -l, l), ne = b(T.driftCoupling + T.driftHoldGain * (T.driftAngle - Math.abs(f)), 0, 1), C = T.gripCoupling + (ne - T.gripCoupling) * o, w = Math.min(C * y + Math.abs(x), l);
	return [
		E(ae(d, c), te, c),
		E(ae(f, l), w, l),
		S + te * Math.cos(t)
	];
}
function O(e, t, n) {
	let r = D(e, t), [i, a, o] = oe(e, r, t, n), s = T.drag * e.vx * Math.abs(e.vx) + (T.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = T.cgToFront * i * Math.cos(r) - T.cgToRear * a, d = e.vx + T.dt * (c / T.mass + e.vy * e.yawRate), f = e.vy + T.dt * (l / T.mass - e.vx * e.yawRate), p = e.yawRate + T.dt * u / T.yawInertia, m = e.heading + T.dt * p, h = Math.cos(m), g = Math.sin(m);
	return {
		x: e.x + T.dt * (d * h - f * g),
		y: e.y + T.dt * (d * g + f * h),
		heading: m,
		vx: d,
		vy: f,
		yawRate: p,
		steer: r
	};
}
function se(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + T.cgToFront * t,
		e.y + T.cgToFront * n,
		e.x - T.cgToRear * t,
		e.y - T.cgToRear * n
	];
}
function k(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function A(e) {
	"@babel/helpers - typeof";
	return A = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, A(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function ce(e, t) {
	if (A(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (A(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function le(e) {
	var t = ce(e, "string");
	return A(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function ue(e, t, n) {
	return (t = le(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/race/rng.ts
var de = class {
	constructor(e) {
		ue(this, "state", void 0), this.state = e >>> 0;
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
}, j = w.layout;
function M(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[y(t, n)];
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
function fe(e, t, n) {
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
function N(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + S(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(x(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [fe(u, o, i), fe(u, o, a)];
}
function pe(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = y(a - n, r), s = y(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = S(c, l) * S(u, d) * S(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function P(e, t, n = []) {
	let [r, i] = N(...M(e, j.splineSamples), j.spacing), a = r.length, o = new Float64Array(a), s = new Float64Array(a), c = new Float64Array(a), l = new Float64Array(a), u = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = r[y(e + 1, a)] - r[y(e - 1, a)], n = i[y(e + 1, a)] - i[y(e - 1, a)], d = S(t, n);
		o[e] = t / d, s[e] = n / d, c[e] = -s[e], l[e] = o[e], e > 0 && (u[e] = u[e - 1] + S(r[e] - r[e - 1], i[e] - i[e - 1]));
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
		curvature: pe(r, i, j.bendWindow),
		length: u[a - 1] + S(r[0] - r[a - 1], i[0] - i[a - 1])
	};
}
function F(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = j.minGapFactor * e.width, a = Math.ceil(Math.PI * Math.max(t, i) / j.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && S(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function I(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -j.searchWindow; e <= j.searchWindow; e++) c(y(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function L(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = j.carLength / 2, o = j.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = I(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2;
	});
}
// src/race/generate.ts
var R = w.generate.levels;
function me(e, t) {
	let n = w.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function z(e, t) {
	let n = e, r = P(n, t.width);
	for (let e = 0; e < w.generate.easeRounds; e++) {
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
			let r = a[(n - 1 + i) % i], o = a[(n + 1) % i], s = (r[0] + o[0]) / 2, c = (r[1] + o[1]) / 2, l = w.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), r = P(n, t.width);
	}
	return r;
}
function B(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function he(e, t) {
	let n = R[t], r = new de(e);
	for (let e = 0; e < w.generate.maxAttempts; e++) {
		let e = z(me(r, n), n);
		if (F(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: B(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${w.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function ge() {
	return w.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: P(e.control, R[e.level].width, e.dirt)
	}));
}
// src/drift/draw.ts
var V = {
	grass: "#2c4a2f",
	edge: "#d6dbe1",
	asphalt: "#3b4149",
	dirt: "#7d6141",
	start: "#f4f6f8",
	marks: "rgba(15, 18, 22, 0.55)",
	you: "#e0a43a",
	ghost: "#8fb5e4",
	out: "#6b7480",
	label: "#e4ebf3",
	shade: "rgba(11, 17, 24, 0.78)"
}, H = 110, U = 5, W = .5, _e = 20;
function G(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function ve(e) {
	let t = e.centreX.length, n = G(e, 0, t - 1);
	n.closePath();
	let r = e.distance[1], i = e.dirt.map(([n, i]) => {
		let a = Math.floor(n * e.length / r), o = Math.ceil(i * e.length / r);
		return o < a && (o += t), G(e, a, o);
	}), a = e.width / 2, o = [
		e.centreX[0] + a * e.normalX[0],
		e.centreY[0] + a * e.normalY[0],
		e.centreX[0] - a * e.normalX[0],
		e.centreY[0] - a * e.normalY[0]
	], s = 1e400, c = -1e400, l = 1e400, u = -1e400;
	for (let n = 0; n < t; n++) s = Math.min(s, e.centreX[n]), c = Math.max(c, e.centreX[n]), l = Math.min(l, e.centreY[n]), u = Math.max(u, e.centreY[n]);
	let d = e.width;
	return {
		road: n,
		dirt: i,
		start: o,
		bounds: {
			minX: s - d,
			maxX: c + d,
			minY: l - d,
			maxY: u + d
		}
	};
}
function ye(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(_e, e));
	return {
		x: n.x + a(W * (n.vx * r - n.vy * i)),
		y: n.y + a(W * (n.vx * i + n.vy * r)),
		scale: Math.max(t / H, U)
	};
}
function be(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function xe(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Se(e, t, n, r) {
	e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = V.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = V.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = V.dirt;
	for (let t of n.dirt) e.stroke(t);
	let [i, a, o, s] = n.start;
	e.strokeStyle = V.start, e.lineWidth = Math.max(1, 2 * r), e.beginPath(), e.moveTo(i, a), e.lineTo(o, s), e.stroke();
}
function Ce(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = V.marks, e.lineWidth = j.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function we(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? V.out : n;
	let o = j.carLength, s = j.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function Te(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = V.shade, e.fillRect(a[0], a[1], i, i);
	let o = be(t.paths, i - 8, i - 8);
	xe(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = V.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, V.ghost], [t.you, V.you]]) e.fillStyle = n.disqualified ? V.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Ee(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = V.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? be(t.paths, n[0], n[1]) : ye(t.you, n[0]);
	if (xe(e, i, r, [0, 0], n), Se(e, t.track, t.paths, 1 / i.scale), Ce(e, t.marks), we(e, t.ghost, V.ghost, .6, 1 / i.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / i.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-j.carLength / 2, -j.carWidth / 2, j.carLength, j.carWidth), e.restore()), we(e, t.you, V.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = V.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = V.label, e.fillText(t, 14, r + 2);
	}), t.whole || Te(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = V.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = V.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/race/surface.ts
var K = w.surface, q = [
	K.asphalt,
	K.dirt,
	K.grass
];
function J(e, t) {
	let n = y(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function De(e, t) {
	return Math.abs(t.offset) > e.width / 2 ? 2 : +!!J(e, t.along);
}
function Oe(e, t, n, r) {
	let [i, a, o, s] = se(t), c = q[De(e, I(e, i, a, n))], l = q[De(e, I(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/control.ts
var Y = w.control;
function ke(e) {
	return y(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Ae(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(Y.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = y(t + s, r), c = (J(e, e.distance[a]) ? K.dirt.grip : K.asphalt.grip) * n * T.grip * T.gravity * Y.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * Y.brakeDecel * (s * i)));
	}
	return o;
}
function je(e, t, n) {
	let r = t.car, i = e.centreX.length, a = b(Y.lookaheadTime * Math.abs(r.vx), Y.lookaheadMin, Y.lookaheadMax), o = y(t.sample + x(a / e.distance[1]), i), s = r.heading + k(r), c = ke(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = T.cgToFront + T.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = I(e, r.x, r.y, t.sample).offset, f = b(u / (T.maxSteer / (1 + (r.vx / T.steerSpeed) ** 2)) - Y.offsetGain * d, -1, 1), p = b(Y.speedGain * (Ae(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(k(r)) > Y.slideSlip && (p = Math.min(p, Y.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Me(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: re(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Ne(e) {
	return e.lapSteps >= 0;
}
function Pe(e) {
	return !Ne(e) && !e.disqualified;
}
function Fe(e, t, n) {
	return y(n - t + e.length / 2, e.length) - e.length / 2;
}
function Ie(e, t, n, r) {
	let i = O(t.car, n, Oe(e, t.car, t.sample, r)), a = I(e, i.x, i.y, t.sample), o = Pe(t), s = o ? t.progress + Fe(e, t.along, a.along) : t.progress, c = t.disqualified || o && L(e, i, a.sample), l = t.steps + 1, u = o && !c && s >= e.length;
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
var Le = .7, Re = 1200, ze = .5;
function Be(e, t) {
	return {
		track: e,
		grip: t,
		you: Me(e),
		ghost: Me(e),
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		run: 0,
		longestRun: 0
	};
}
function X(e) {
	return Ne(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * T.dt >= 180 ? "out of time" : "racing";
}
function Ve(e) {
	return X(e.you) !== "racing" && X(e.ghost) !== "racing";
}
function He(e) {
	return ie(e.car) > ze && Math.abs(e.car.vx) > 3;
}
function Ue(e, t) {
	let n = t.car;
	if (!He(t)) {
		let t = e[e.length - 1];
		t !== void 0 && !t.gap && e.push({
			x: t.x,
			y: t.y,
			gap: !0
		});
		return;
	}
	let r = n.x - T.cgToRear * Math.cos(n.heading), i = n.y - T.cgToRear * Math.sin(n.heading);
	e.push({
		x: r,
		y: i,
		gap: !1
	}), e.length > Re && e.splice(0, e.length - Re);
}
function We(e, t) {
	if (!e.started) return;
	let { track: n, grip: r } = e, i = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, a = X(e.you) === "out of time" || Ne(e.you) ? i : t;
	e.you = Ie(n, e.you, a, r);
	let o = Pe(e.ghost) ? je(n, e.ghost, r) : i;
	e.ghost = Ie(n, e.ghost, o, r), e.steps += 1, Ue(e.marks, e.you), He(e.you) && X(e.you) === "racing" ? (e.driftSteps += 1, e.run += 1, e.longestRun = Math.max(e.longestRun, e.run)) : e.run = 0;
}
function Ge(e) {
	return e.steps * T.dt;
}
function Z(e) {
	return Ne(e) ? e.lapSteps * T.dt : void 0;
}
function Ke(e, t) {
	return Math.min(Math.max(t.progress / e.track.length, 0), 1);
}
function qe(e, t) {
	let n = Be(e, t);
	n.started = !0;
	let r = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; X(n.ghost) === "racing";) We(n, r);
	return Z(n.ghost);
}
function Je(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + y(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Ye() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Xe(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Ze(e) {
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
function Q(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/view.ts
var $ = "drift-racers", Qe = [
	.25,
	.5,
	1,
	2,
	4
], $e = 40, et = 560, tt = 3, nt = 4, rt = "\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function it() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(R).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: ge().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		}))
	};
}
function at() {
	return 1 + Math.floor(Math.random() * 99999);
}
function ot(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: he(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function st(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	s(t, $, rt);
	let r = ee(e, $), i = it(), a = [...i.generated, ...i.handmade], o = i.handmade[0], c = 0, l = !1, u, d = !1, f = 1, g = Ye(), y = Be(o.track, 1), b = ve(y.track), x = (() => {
		try {
			return n.localStorage;
		} catch {
			return;
		}
	})(), S = (e) => {
		let t = Number(x?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, ne = (e, t) => {
		try {
			x?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, C = () => Number(x?.getItem("drift-racers:runs") ?? 0) || 0, w = C(), re, ie = () => {
		if (re !== y && y.started) {
			re = y, w = C();
			try {
				x?.setItem(`${$}:runs`, String(w + 1));
			} catch {}
		}
	}, ae = () => w >= tt ? 0 : Math.min(Math.max(nt - Ge(y), 0), 1), E = !1, D = "", oe = _("dr-track"), O = m("select", {
		id: oe,
		class: "ag-select"
	});
	for (let [e, t] of [["Made from a seed", i.generated], ["Hand-made", i.handmade]]) {
		let n = m("optgroup", { label: e });
		for (let e of t) n.append(m("option", { value: e.id }, e.label));
		O.append(n);
	}
	O.value = o.id;
	let se = h("New track", () => {
		c = at(), U();
	}), k = m("span", { class: "ag-muted ag-numbers" }), A = m("span", { class: "ag-muted ag-numbers" }), ce = h("Wet track", () => {
		l = !l, U(!1);
	}, { "aria-pressed": "false" }), le = h("Reset", () => W(), { class: "ag-button ag-primary" });
	r.top.append(m("div", { class: "ag-row" }, m("label", {
		for: oe,
		class: "ag-muted"
	}, "Track"), O, se, k, A), m("div", { class: "ag-row" }, ce, le));
	let ue = m("strong", {}, "None yet"), de = m("strong", {}, ""), j = m("div", { class: "ag-stats dr-times" }, m("div", { class: "ag-stat" }, ue, m("span", {}, "Your best on this track")), m("div", { class: "ag-stat" }, de, m("span", {}, "The ghost's lap"))), M = m("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), fe = M.getContext("2d");
	if (fe === null) throw Error("This browser cannot draw on a canvas.");
	let N = h("Pause", () => _e(!d), { "aria-pressed": "false" }), pe = h("Step", () => {
		y.started = !0, We(y, Xe(g));
	}), P = _("dr-speed"), F = m("select", {
		id: P,
		class: "ag-select"
	});
	for (let e of Qe) F.append(m("option", { value: String(e) }, `${e}x`));
	F.value = "1";
	let I = h("Follow car", () => {
		u = !(u ?? Y()), I.setAttribute("aria-pressed", String(!u)), H();
	}, { "aria-pressed": "false" }), L = (e, t, n) => {
		let r = m("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), g = {
				...g,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (y.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, R = m("div", { class: "dr-pads" }, m("div", { class: "ag-row" }, L("◀", "left", "Steer left"), L("▶", "right", "Steer right")), m("div", { class: "ag-row" }, L("Brake", "brake", "Brake"), L("Slide", "handbrake", "Handbrake"), L("Gas", "gas", "Gas"))), me = m("p", { class: "ag-muted" }, m("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Hold the gas and full steering at speed and the back steps out by itself, and let go of the steering to end the drift. Press R to reset and P to pause."), m("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Hold the gas and full steering at speed and the back steps out by itself, and let go of the steering to end the drift."));
	r.stage.append(j, M, R, m("div", { class: "ag-row" }, N, pe, m("label", {
		for: P,
		class: "ag-muted"
	}, "Speed"), F, I), me, m("p", { class: "ag-muted dr-version" }, "Version f7f3901"));
	let z = m("p", {
		class: "ag-status",
		role: "status"
	}), B = {
		you: m("tr"),
		ghost: m("tr")
	}, he = m("table", { class: "dr-table" }, m("thead", {}, m("tr", {}, m("th", {}, "Car"), m("th", {}, "Lap"), m("th", {}, "Time"))), m("tbody", {}, B.you, B.ghost)), ge = m("p", { class: "ag-muted ag-numbers" });
	r.side.append(v("Race", he, z, ge), v("The ghost", m("p", {}, "The ghost is a fixed rule and not a learned driver. It aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose, so a good drift through the bends is how you beat it."), m("p", { class: "ag-muted" }, "It never touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you.")));
	function V() {
		return `${o.id}:${c}:${l ? "wet" : "dry"}`;
	}
	function H() {
		M.focus({ preventScroll: !0 });
	}
	function U(e = !0, t = !0) {
		o = a.find((e) => e.id === O.value) ?? o;
		let n;
		if (o.level !== void 0) {
			if (e || c === 0) {
				let e = ot(o.level, c === 0 ? at() : c);
				c = e.seed, n = e.track;
			} else n = y.track;
			k.textContent = `Track ${c}`;
		} else c = 0, n = o.track, k.textContent = "";
		se.disabled = o.level === void 0, ce.setAttribute("aria-pressed", String(l)), y = Be(n, l ? Le : 1), b = ve(n);
		let r = Je(n);
		A.textContent = r.dirt === 0 ? "100% road" : `${r.road}% road, ${r.dirt}% dirt`;
		let i = qe(n, y.grip);
		de.textContent = i === void 0 ? "Does not finish" : Q(i), E = !1, D = "", t && H();
	}
	function W() {
		y = Be(y.track, y.grip), E = !1, D = "", H();
	}
	function _e(e) {
		d = e, N.textContent = d ? "Resume" : "Pause", N.setAttribute("aria-pressed", String(d)), pe.disabled = !d;
	}
	O.addEventListener("change", () => {
		c = 0, U();
	}), F.addEventListener("change", () => {
		f = Number(F.value), H();
	});
	function G(e, t, n, r) {
		let i = X(r), a = Z(r), o = i === "finished" ? "Finished" : i === "disqualified" ? "DQ" : i === "out of time" ? "Out of time" : `${Math.floor(100 * Ke(y, r))}%`, s = Q(a === void 0 ? Math.min(r.steps * T.dt, 180) : a);
		e.replaceChildren(m("td", {}, m("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), m("td", i === "disqualified" ? { class: "dr-out" } : {}, o), m("td", {}, s));
	}
	function ye() {
		let e = X(y.you), t = X(y.ghost), n = Z(y.you), r = Z(y.ghost);
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "Three minutes are up without a full lap, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Q(e)}.` : n > r ? `The ghost beat you by ${Q(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still on its lap.";
	}
	function be() {
		I.setAttribute("aria-pressed", String(!(u ?? Y()))), G(B.you, "You", "#e0a43a", y.you), G(B.ghost, "Ghost", "#8fb5e4", y.ghost);
		let e = ye();
		z.textContent = e, z.classList.toggle("ag-error", X(y.you) === "disqualified" || X(y.you) === "out of time");
		let t = Z(y.you), n = V();
		t !== void 0 && !E && (S(n) ?? 1e400) > t && (ne(n, t), E = !0, r.live.textContent = `New best lap of ${Q(t)}.`), ge.textContent = y.driftSteps === 0 ? "" : `You drifted for ${Q(y.driftSteps * T.dt)} of this lap, and ${Q(y.longestRun * T.dt)} at most in one go.`;
		let i = S(n);
		ue.textContent = i === void 0 ? "None yet" : Q(i), ue.classList.toggle("dr-new", E), e !== D && (D = e, e !== "" && (r.live.textContent = e));
	}
	function xe() {
		let e = n.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return y.started ? d ? "Paused" : y.you.disqualified ? "You are out, so press Reset to race again" : Ve(y) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function Se() {
		let n = t.activeElement;
		return n instanceof HTMLSelectElement || n instanceof HTMLInputElement ? !1 : p(e) || n !== null && e.contains(n);
	}
	let Ce = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !Se()) return;
		let t = Ze(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), W()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), _e(!d)) : (e.preventDefault(), g = {
			...g,
			[t]: !0
		}, t !== "handbrake" && (y.started = !0));
	}, we = (e) => {
		let t = Ze(e.code);
		t !== void 0 && (Se() && e.preventDefault(), g = {
			...g,
			[t]: !1
		});
	}, Te = () => {
		g = Ye();
	};
	n.addEventListener("keydown", Ce), n.addEventListener("keyup", we), n.addEventListener("blur", Te);
	let K = 0, q, J = 0, De = 0, Oe = (e) => {
		let t = q === void 0 ? 0 : Math.min((e - q) / 1e3, .25);
		if (q = e, ie(), !d && y.started) {
			K += t * f;
			let e = 0;
			for (; K >= T.dt && e < $e;) We(y, Xe(g)), K -= T.dt, e += 1;
			e === $e && (K = 0);
		} else K = 0;
		ke(), De += 1, De % 4 == 0 && be(), J = n.requestAnimationFrame(Oe);
	};
	function Y() {
		return M.getBoundingClientRect().width >= et;
	}
	function ke() {
		let e = M.getBoundingClientRect(), t = Math.min(n.devicePixelRatio || 1, 2), r = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(M.width !== Math.round(r * t) || M.height !== Math.round(i * t)) && (M.width = Math.round(r * t), M.height = Math.round(i * t));
		let a = Math.round(Math.hypot(y.you.car.vx, y.you.car.vy) * 3.6);
		Ee(fe, {
			track: y.track,
			paths: b,
			you: y.you,
			ghost: y.ghost,
			marks: y.marks,
			whole: u ?? Y(),
			readout: [
				`${Q(Ge(y))}`,
				`${a} km/h`,
				...He(y.you) ? [`Drift ${Q(y.run * T.dt)}`] : []
			],
			banner: xe(),
			glow: ae()
		}, [r, i], t);
	}
	return _e(!1), U(!0, !1), be(), J = n.requestAnimationFrame(Oe), { destroy() {
		n.cancelAnimationFrame(J), n.removeEventListener("keydown", Ce), n.removeEventListener("keyup", we), n.removeEventListener("blur", Te), te(e, $);
	} };
}
// src/games/drift-racers.ts
var ct = u($, (e) => st(e));
export { ct as mount };
