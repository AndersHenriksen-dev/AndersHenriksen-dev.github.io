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
function ee(e, ...t) {
	return m("section", { class: "ag-panel" }, m("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function te(e, t) {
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
function ne(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function v(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function y(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function re(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function b(e, t) {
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
		grip: 1.6,
		rear_grip: 1.12,
		tyre_stiffness: 7,
		tyre_shape: 1.3,
		max_steer: .55,
		steer_rate: 3,
		drive_force: 7500,
		brake_force: 12e3,
		handbrake_force: 12e3,
		drag: 7.3,
		rolling: 20,
		min_slip_speed: 2,
		stop_speed: .5,
		countersteer: 1,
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
				width: 12,
				min_bend_radius: 18,
				points: [6, 8],
				radius: [45, 75],
				jitter: .25,
				dirt_share: 0,
				dirt_stretches: [0, 0]
			},
			medium: {
				width: 10,
				min_bend_radius: 12,
				points: [8, 10],
				radius: [35, 75],
				jitter: .4,
				dirt_share: .15,
				dirt_stretches: [1, 2]
			},
			hard: {
				width: 9,
				min_bend_radius: 9,
				points: [9, 12],
				radius: [28, 72],
				jitter: .55,
				dirt_share: .25,
				dirt_stretches: [1, 3]
			},
			expert: {
				width: 8,
				min_bend_radius: 7,
				points: [10, 13],
				radius: [24, 70],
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
				[0, -34.7],
				[57.8, -34.7],
				[88.6, -15.4],
				[88.6, 15.4],
				[57.8, 34.7],
				[-57.8, 34.7],
				[-88.6, 15.4],
				[-88.6, -15.4],
				[-57.8, -34.7]
			],
			dirt: []
		},
		{
			name: "Teardrop",
			level: "easy",
			control: [
				[0, -51.7],
				[51.7, -34.5],
				[73.3, 8.6],
				[47.4, 56],
				[0, 73.3],
				[-47.4, 56],
				[-73.3, 8.6],
				[-51.7, -34.5]
			],
			dirt: []
		},
		{
			name: "Kidney",
			level: "easy",
			control: [
				[0, -41.8],
				[58.5, -46],
				[92, -8.4],
				[75.3, 37.6],
				[28.9, 41.6],
				[0, 34.4],
				[-28.9, 41.6],
				[-75.3, 37.6],
				[-92, -8.4],
				[-58.5, -46]
			],
			dirt: []
		},
		{
			name: "Dogleg",
			level: "medium",
			control: [
				[0, -49.3],
				[67.9, -45.2],
				[81.3, -21.8],
				[76.5, 2.2],
				[73, 27],
				[39.3, 47.5],
				[-78.8, 54.2],
				[-103.4, 0],
				[-78.8, -49.3]
			],
			dirt: [[.55, .7]]
		},
		{
			name: "Lighthouse",
			level: "medium",
			control: [
				[0, -56.6],
				[39.2, -52.3],
				[50.1, -18.7],
				[37.7, 10],
				[43.8, 41.6],
				[17.4, 65.4],
				[-26.1, 61],
				[-39.2, 26.1],
				[-59.5, 1.1],
				[-52.3, -39.2]
			],
			dirt: [[.2, .3]]
		},
		{
			name: "Saddle",
			level: "medium",
			control: [
				[0, -25.2],
				[42, -50.5],
				[84.1, -37.8],
				[92.5, 0],
				[84.1, 37.8],
				[42, 50.5],
				[0, 25.2],
				[-42, 50.5],
				[-84.1, 37.8],
				[-92.5, 0],
				[-84.1, -37.8],
				[-42, -50.5]
			],
			dirt: [[.4, .5], [.85, .92]]
		},
		{
			name: "Switchback",
			level: "hard",
			control: [
				[0, -54.3],
				[50.8, -48.7],
				[59.8, -32.6],
				[48.8, -17.4],
				[52.2, -3.2],
				[79, 9.9],
				[79, 34.6],
				[27.9, 45.9],
				[4.4, 61.2],
				[-59.3, 64.2],
				[-79, 0],
				[-59.3, -49.4]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Crown",
			level: "hard",
			control: [
				[0, -61.5],
				[73.8, -61.5],
				[92.2, 24.6],
				[64.5, 52.2],
				[41.9, 48.7],
				[19.9, 55.7],
				[0, 48.8],
				[-19.9, 55.7],
				[-41.9, 48.7],
				[-64.5, 52.2],
				[-92.2, 24.6],
				[-73.8, -61.5]
			],
			dirt: [[.6, .75]]
		},
		{
			name: "Fishhook",
			level: "hard",
			control: [
				[0, -53.8],
				[67.3, -53.8],
				[85.3, -26.9],
				[67.3, 0],
				[26.9, 0],
				[17.9, 22.4],
				[24.5, 44.9],
				[9, 67.3],
				[-35.9, 62.8],
				[-62.8, 26.9],
				[-76.3, -17.9],
				[-49.4, -49.4]
			],
			dirt: [[.05, .15], [.7, .8]]
		},
		{
			name: "Paperclip",
			level: "expert",
			control: [
				[0, -46.6],
				[20.9, -41],
				[25.8, -34],
				[23.6, -26.7],
				[12.7, -19.3],
				[11.2, -11.8],
				[17.2, -4.4],
				[38.6, 2.4],
				[44, 11.7],
				[38.6, 20.9],
				[10.3, 27.4],
				[3.9, 35.2],
				[7.3, 43],
				[12.3, 50.6],
				[10.1, 57.9],
				[-.2, 65.1],
				[-50.5, 69.9],
				[-58.3, 11.7],
				[-50.5, -46.6]
			],
			dirt: [[.25, .35], [.6, .7]]
		},
		{
			name: "Thistle",
			level: "expert",
			control: [
				[.7, -50],
				[26.8, -62.5],
				[49.1, -44.6],
				[51.9, -26.7],
				[66.9, -13.4],
				[71.4, 13.4],
				[53.7, 26.9],
				[53.5, 49.1],
				[26.8, 62.5],
				[7.8, 51.5],
				[-13.4, 62.5],
				[-40.2, 49.1],
				[-41.5, 26.9],
				[-62.5, 13.4],
				[-62.5, -13.4],
				[-44.8, -26.9],
				[-44.6, -49.1],
				[-22.3, -62.5]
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
				[0, -41.6],
				[32.4, -60.1],
				[64.7, -41.6],
				[55.5, -13.9],
				[46.2, -3.1],
				[46.5, 8.4],
				[60.1, 18.5],
				[69.3, 50.9],
				[37, 64.7],
				[13.9, 41.6],
				[-13.9, 41.6],
				[-37, 64.7],
				[-69.3, 50.9],
				[-60.1, 18.5],
				[-46.5, 8.4],
				[-46.2, -3.1],
				[-55.5, -13.9],
				[-64.7, -41.6],
				[-32.4, -60.1]
			],
			dirt: [[.35, .5], [.85, .95]]
		}
	],
	control: {
		lookahead_time: .6,
		lookahead_min: 6,
		lookahead_max: 30,
		offset_gain: 0,
		corner_margin: .75,
		brake_decel: 7,
		preview: 150,
		speed_gain: .5,
		slide_slip: .3,
		slide_throttle: .3,
		drift_plan: .6
	}
};
// src/race/params.ts
function x(e) {
	return Array.isArray(e) ? e.map(x) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), x(t)]));
}
var S = x(ie), C = S.car;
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
function w(e) {
	let t = Math.max(Math.abs(e.vx), C.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - C.cgToRear * e.yawRate, t));
	return y((n - C.driftStart) / (C.driftFull - C.driftStart), 0, 1) * y((C.driftSpin - n) / (C.driftSpin - C.driftHold), 0, 1);
}
function oe(e, t) {
	return -t * Math.sin(C.tyreShape * Math.atan(C.tyreStiffness * e));
}
function T(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return y(e, -r, r);
}
function se(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), C.minSlipSpeed)), r = y(y(t.steer, -1, 1) * C.maxSteer + C.countersteer * n, -2 * C.maxSteer, 2 * C.maxSteer), i = C.steerRate * C.dt;
	return e.steer + y(r - e.steer, -i, i);
}
function ce(e, t, n, r) {
	let i = C.cgToFront + C.cgToRear, a = C.mass * C.gravity, o = 1 + C.driftGrip * w(e), s = o * r.frontGrip * C.grip * a * C.cgToRear / i, c = o * r.rearGrip * C.grip * C.rearGrip * a * C.cgToFront / i, l = Math.max(Math.abs(e.vx), C.minSlipSpeed), u = Math.atan2(e.vy + C.cgToFront * e.yawRate, l) - t * Math.sign(e.vx + 1e-9), d = Math.atan2(e.vy - C.cgToRear * e.yawRate, l), f = y(e.vx / C.stopSpeed, -1, 1), p = y(n.throttle, -1, 1), m = y(n.handbrake, 0, 1), h = Math.max(-p, 0) * C.brakeForce, g = -h * (C.cgToRear / i) * f, _ = Math.max(p, 0) * C.driveForce - h * (C.cgToFront / i) * f - m * C.handbrakeForce * f;
	return _ = y(_, -c, c), [
		T(oe(u, s), g, s),
		T(oe(d, c), _, c),
		_ + g * Math.cos(t)
	];
}
function le(e, t, n) {
	let r = se(e, t), [i, a, o] = ce(e, r, t, n), s = C.drag * e.vx * Math.abs(e.vx) + (C.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = C.cgToFront * i * Math.cos(r) - C.cgToRear * a, d = e.vx + C.dt * (c / C.mass + e.vy * e.yawRate), f = e.vy + C.dt * (l / C.mass - e.vx * e.yawRate), p = e.yawRate + C.dt * u / C.yawInertia, m = e.heading + C.dt * p, h = Math.cos(m), g = Math.sin(m);
	return {
		x: e.x + C.dt * (d * h - f * g),
		y: e.y + C.dt * (d * g + f * h),
		heading: m,
		vx: d,
		vy: f,
		yawRate: p,
		steer: r
	};
}
function E(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + C.cgToFront * t,
		e.y + C.cgToFront * n,
		e.x - C.cgToRear * t,
		e.y - C.cgToRear * n
	];
}
function D(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function O(e) {
	"@babel/helpers - typeof";
	return O = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, O(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function k(e, t) {
	if (O(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (O(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function ue(e) {
	var t = k(e, "string");
	return O(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function A(e, t, n) {
	return (t = ue(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/race/rng.ts
var de = class {
	constructor(e) {
		A(this, "state", void 0), this.state = e >>> 0;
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
}, j = S.layout;
function M(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[v(t, n)];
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
function N(e, t, n) {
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
function P(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + b(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(re(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [N(u, o, i), N(u, o, a)];
}
function fe(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = v(a - n, r), s = v(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = b(c, l) * b(u, d) * b(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function pe(e, t, n = []) {
	let [r, i] = P(...M(e, j.splineSamples), j.spacing), a = r.length, o = new Float64Array(a), s = new Float64Array(a), c = new Float64Array(a), l = new Float64Array(a), u = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = r[v(e + 1, a)] - r[v(e - 1, a)], n = i[v(e + 1, a)] - i[v(e - 1, a)], d = b(t, n);
		o[e] = t / d, s[e] = n / d, c[e] = -s[e], l[e] = o[e], e > 0 && (u[e] = u[e - 1] + b(r[e] - r[e - 1], i[e] - i[e - 1]));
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
		curvature: fe(r, i, j.bendWindow),
		length: u[a - 1] + b(r[0] - r[a - 1], i[0] - i[a - 1])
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
		if (!(Math.min(s, n - s) <= a) && b(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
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
	else for (let e = -j.searchWindow; e <= j.searchWindow; e++) c(v(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function me(e, t, n) {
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
var L = S.generate.levels;
function he(e, t) {
	let n = S.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function R(e, t) {
	let n = e, r = pe(n, t.width);
	for (let e = 0; e < S.generate.easeRounds; e++) {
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
			let r = a[(n - 1 + i) % i], o = a[(n + 1) % i], s = (r[0] + o[0]) / 2, c = (r[1] + o[1]) / 2, l = S.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), r = pe(n, t.width);
	}
	return r;
}
function z(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function ge(e, t) {
	let n = L[t], r = new de(e);
	for (let e = 0; e < S.generate.maxAttempts; e++) {
		let e = R(he(r, n), n);
		if (F(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: z(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${S.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function _e() {
	return S.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: pe(e.control, L[e.level].width, e.dirt)
	}));
}
// src/drift/draw.ts
var B = {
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
}, ve = 110, ye = 5, be = .5, xe = 20;
function V(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function Se(e) {
	let t = e.centreX.length, n = V(e, 0, t - 1);
	n.closePath();
	let r = e.distance[1], i = e.dirt.map(([n, i]) => {
		let a = Math.floor(n * e.length / r), o = Math.ceil(i * e.length / r);
		return o < a && (o += t), V(e, a, o);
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
function Ce(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(xe, e));
	return {
		x: n.x + a(be * (n.vx * r - n.vy * i)),
		y: n.y + a(be * (n.vx * i + n.vy * r)),
		scale: Math.max(t / ve, ye)
	};
}
function H(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function U(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function W(e, t, n, r) {
	return [t[0] / 2 + (n - e.x) * e.scale, t[1] / 2 - (r - e.y) * e.scale];
}
function G(e, t, n, r) {
	e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = B.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = B.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = B.dirt;
	for (let t of n.dirt) e.stroke(t);
	let [i, a, o, s] = n.start;
	e.strokeStyle = B.start, e.lineWidth = Math.max(1, 2 * r), e.beginPath(), e.moveTo(i, a), e.lineTo(o, s), e.stroke();
}
function we(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = B.marks, e.lineWidth = j.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function K(e, t, n, r, i) {
	let a = t.car;
	e.save(), e.globalAlpha = r, e.translate(a.x, a.y), e.rotate(a.heading), e.fillStyle = t.disqualified ? B.out : n;
	let o = j.carLength, s = j.carWidth;
	e.fillRect(-o / 2, -s / 2, o, s), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-o / 2, -s / 2, o, s), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(o * .08, -s * .38, o * .2, s * .76), e.restore();
}
function q(e, t, n, r, i, a) {
	e.font = "600 12px system-ui, -apple-system, sans-serif";
	let o = e.measureText(t).width + 10;
	e.fillStyle = i;
	let s = a ? r + 8 : r - 26;
	e.fillRect(n - o / 2, s, o, 18), e.fillStyle = "#0b1118", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, n, s + 9);
}
function Te(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = B.shade, e.fillRect(a[0], a[1], i, i);
	let o = H(t.paths, i - 8, i - 8);
	U(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = B.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, B.ghost], [t.you, B.you]]) e.fillStyle = n.disqualified ? B.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Ee(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = B.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? H(t.paths, n[0], n[1]) : Ce(t.you, n[0]);
	U(e, i, r, [0, 0], n), G(e, t.track, t.paths, 1 / i.scale), we(e, t.marks), K(e, t.ghost, B.ghost, .6, 1 / i.scale), K(e, t.you, B.you, 1, 1 / i.scale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let [r, a, o, s] of [[
		t.ghost,
		"Ghost",
		B.ghost,
		!0
	], [
		t.you,
		"You",
		B.you,
		!1
	]]) {
		let [t, c] = W(i, n, r.car.x, r.car.y), l = i.scale * j.carWidth * .5, u = r.disqualified ? `${a} DQ` : a;
		t > -40 && t < n[0] + 40 && c > -40 && c < n[1] + 40 && q(e, u, t, s ? c + l : c - l, r.disqualified ? B.out : o, s);
	}
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = B.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = B.label, e.fillText(t, 14, r + 2);
	}), t.whole || Te(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = B.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = B.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/race/surface.ts
var J = S.surface, De = [
	J.asphalt,
	J.dirt,
	J.grass
];
function Oe(e, t) {
	let n = v(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function ke(e, t) {
	return Math.abs(t.offset) > e.width / 2 ? 2 : +!!Oe(e, t.along);
}
function Ae(e, t, n, r) {
	let [i, a, o, s] = E(t), c = De[ke(e, I(e, i, a, n))], l = De[ke(e, I(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/control.ts
var Y = S.control;
function je(e) {
	return v(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Me(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(Y.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = v(t + s, r), c = (Oe(e, e.distance[a]) ? J.dirt.grip : J.asphalt.grip) * n * C.grip * C.gravity * Y.cornerMargin * (1 + C.driftGrip * Y.driftPlan), l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * Y.brakeDecel * (s * i)));
	}
	return o;
}
function Ne(e, t, n) {
	let r = t.car, i = e.centreX.length, a = y(Y.lookaheadTime * Math.abs(r.vx), Y.lookaheadMin, Y.lookaheadMax), o = v(t.sample + re(a / e.distance[1]), i), s = r.heading + D(r), c = je(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = C.cgToFront + C.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = I(e, r.x, r.y, t.sample).offset, f = y(u / C.maxSteer - Y.offsetGain * d, -1, 1), p = y(Y.speedGain * (Me(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(D(r)) > Y.slideSlip && (p = Math.min(p, Y.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Pe(e) {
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
function Fe(e) {
	return e.lapSteps >= 0;
}
function Ie(e) {
	return !Fe(e) && !e.disqualified;
}
function Le(e, t, n) {
	return v(n - t + e.length / 2, e.length) - e.length / 2;
}
function Re(e, t, n, r) {
	let i = le(t.car, n, Ae(e, t.car, t.sample, r)), a = I(e, i.x, i.y, t.sample), o = Ie(t), s = o ? t.progress + Le(e, t.along, a.along) : t.progress, c = t.disqualified || o && me(e, i, a.sample), l = t.steps + 1, u = o && !c && s >= e.length;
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
var ze = .7, Be = 1200, Ve = .5;
function He(e, t) {
	return {
		track: e,
		grip: t,
		you: Pe(e),
		ghost: Pe(e),
		started: !1,
		steps: 0,
		marks: [],
		driftSteps: 0,
		run: 0,
		longestRun: 0
	};
}
function X(e) {
	return Fe(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * C.dt >= 180 ? "out of time" : "racing";
}
function Ue(e) {
	return X(e.you) !== "racing" && X(e.ghost) !== "racing";
}
function We(e) {
	return w(e.car) > Ve && Math.abs(e.car.vx) > 3;
}
function Ge(e, t) {
	let n = t.car;
	if (!We(t)) {
		let t = e[e.length - 1];
		t !== void 0 && !t.gap && e.push({
			x: t.x,
			y: t.y,
			gap: !0
		});
		return;
	}
	let r = n.x - C.cgToRear * Math.cos(n.heading), i = n.y - C.cgToRear * Math.sin(n.heading);
	e.push({
		x: r,
		y: i,
		gap: !1
	}), e.length > Be && e.splice(0, e.length - Be);
}
function Ke(e, t) {
	if (!e.started) return;
	let { track: n, grip: r } = e, i = {
		steer: 0,
		throttle: -1,
		handbrake: 0
	}, a = X(e.you) === "out of time" || Fe(e.you) ? i : t;
	e.you = Re(n, e.you, a, r);
	let o = Ie(e.ghost) ? Ne(n, e.ghost, r) : i;
	e.ghost = Re(n, e.ghost, o, r), e.steps += 1, Ge(e.marks, e.you), We(e.you) && X(e.you) === "racing" ? (e.driftSteps += 1, e.run += 1, e.longestRun = Math.max(e.longestRun, e.run)) : e.run = 0;
}
function qe(e) {
	return e.steps * C.dt;
}
function Z(e) {
	return Fe(e) ? e.lapSteps * C.dt : void 0;
}
function Je(e, t) {
	return Math.min(Math.max(t.progress / e.track.length, 0), 1);
}
function Ye(e, t) {
	let n = He(e, t);
	n.started = !0;
	let r = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; X(n.ghost) === "racing";) Ke(n, r);
	return Z(n.ghost);
}
function Xe(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + v(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Ze() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Qe(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function $e(e) {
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
var $ = "drift-racers", et = [
	.25,
	.5,
	1,
	2,
	4
], tt = 40, nt = 560, rt = "\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n";
function it() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	};
	return {
		generated: Object.keys(L).map((t) => ({
			id: `level:${t}`,
			label: e[t],
			level: t
		})),
		handmade: _e().map(({ name: t, level: n, track: r }) => ({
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
			track: ge(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function st(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	s(t, $, rt);
	let r = te(e, $), i = it(), a = [...i.generated, ...i.handmade], o = i.handmade[0], c = 0, l = !1, u, d = !1, f = 1, g = Ze(), v = He(o.track, 1), y = Se(v.track), re = (() => {
		try {
			return n.localStorage;
		} catch {
			return;
		}
	})(), b = (e) => {
		let t = Number(re?.getItem(`drift-racers:best:${e}`) ?? NaN);
		return Number.isFinite(t) && t > 0 ? t : void 0;
	}, ie = (e, t) => {
		try {
			re?.setItem(`${$}:best:${e}`, t.toFixed(3));
		} catch {}
	}, x = !1, S = "", ae = _("dr-track"), w = m("select", {
		id: ae,
		class: "ag-select"
	});
	for (let [e, t] of [["Made from a seed", i.generated], ["Hand-made", i.handmade]]) {
		let n = m("optgroup", { label: e });
		for (let e of t) n.append(m("option", { value: e.id }, e.label));
		w.append(n);
	}
	w.value = o.id;
	let oe = h("New track", () => {
		c = at(), z();
	}), T = m("span", { class: "ag-muted ag-numbers" }), se = m("span", { class: "ag-muted ag-numbers" }), ce = h("Wet track", () => {
		l = !l, z(!1);
	}, { "aria-pressed": "false" }), le = h("Reset", () => ge(), { class: "ag-button ag-primary" });
	r.top.append(m("div", { class: "ag-row" }, m("label", {
		for: ae,
		class: "ag-muted"
	}, "Track"), w, oe, T, se), m("div", { class: "ag-row" }, ce, le));
	let E = m("strong", {}, "None yet"), D = m("strong", {}, ""), O = m("div", { class: "ag-stats dr-times" }, m("div", { class: "ag-stat" }, E, m("span", {}, "Your best on this track")), m("div", { class: "ag-stat" }, D, m("span", {}, "The ghost's lap"))), k = m("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), ue = k.getContext("2d");
	if (ue === null) throw Error("This browser cannot draw on a canvas.");
	let A = h("Pause", () => _e(!d), { "aria-pressed": "false" }), de = h("Step", () => {
		v.started = !0, Ke(v, Qe(g));
	}), j = _("dr-speed"), M = m("select", {
		id: j,
		class: "ag-select"
	});
	for (let e of et) M.append(m("option", { value: String(e) }, `${e}x`));
	M.value = "1";
	let N = h("Follow car", () => {
		u = !(u ?? q()), N.setAttribute("aria-pressed", String(!u)), R();
	}, { "aria-pressed": "false" }), P = (e, t, n) => {
		let r = m("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), g = {
				...g,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (v.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, fe = m("div", { class: "dr-pads" }, m("div", { class: "ag-row" }, P("◀", "left", "Steer left"), P("▶", "right", "Steer right")), m("div", { class: "ag-row" }, P("Brake", "brake", "Brake"), P("Slide", "handbrake", "Handbrake"), P("Gas", "gas", "Gas"))), pe = m("p", { class: "ag-muted" }, m("span", { class: "ag-keys-only" }, "Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Press R to reset and P to pause."), m("span", { class: "ag-touch-only" }, "Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round."));
	r.stage.append(O, k, fe, m("div", { class: "ag-row" }, A, de, m("label", {
		for: j,
		class: "ag-muted"
	}, "Speed"), M, N), pe);
	let F = m("p", {
		class: "ag-status",
		role: "status"
	}), I = {
		you: m("tr"),
		ghost: m("tr")
	}, me = m("table", { class: "dr-table" }, m("thead", {}, m("tr", {}, m("th", {}, "Car"), m("th", {}, "Lap"), m("th", {}, "Time"))), m("tbody", {}, I.you, I.ghost)), L = m("p", { class: "ag-muted ag-numbers" });
	r.side.append(ee("Race", me, F, L), ee("The ghost", m("p", {}, "The ghost is a fixed rule and not a learned driver. It aims at a point on the middle of the track ahead and takes each bend fast enough to slide a little, since a slide grips harder, and it eases off the throttle when the slide grows too big."), m("p", { class: "ag-muted" }, "It never touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you.")));
	function he() {
		return `${o.id}:${c}:${l ? "wet" : "dry"}`;
	}
	function R() {
		k.focus({ preventScroll: !0 });
	}
	function z(e = !0, t = !0) {
		o = a.find((e) => e.id === w.value) ?? o;
		let n;
		if (o.level !== void 0) {
			if (e || c === 0) {
				let e = ot(o.level, c === 0 ? at() : c);
				c = e.seed, n = e.track;
			} else n = v.track;
			T.textContent = `Track ${c}`;
		} else c = 0, n = o.track, T.textContent = "";
		oe.disabled = o.level === void 0, ce.setAttribute("aria-pressed", String(l)), v = He(n, l ? ze : 1), y = Se(n);
		let r = Xe(n);
		se.textContent = r.dirt === 0 ? "100% road" : `${r.road}% road, ${r.dirt}% dirt`;
		let i = Ye(n, v.grip);
		D.textContent = i === void 0 ? "Does not finish" : Q(i), x = !1, S = "", t && R();
	}
	function ge() {
		v = He(v.track, v.grip), x = !1, S = "", R();
	}
	function _e(e) {
		d = e, A.textContent = d ? "Resume" : "Pause", A.setAttribute("aria-pressed", String(d)), de.disabled = !d;
	}
	w.addEventListener("change", () => {
		c = 0, z();
	}), M.addEventListener("change", () => {
		f = Number(M.value), R();
	});
	function B(e, t, n, r) {
		let i = X(r), a = Z(r), o = i === "finished" ? "Finished" : i === "disqualified" ? "DQ" : i === "out of time" ? "Out of time" : `${Math.floor(100 * Je(v, r))}%`, s = Q(a === void 0 ? Math.min(r.steps * C.dt, 180) : a);
		e.replaceChildren(m("td", {}, m("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), m("td", i === "disqualified" ? { class: "dr-out" } : {}, o), m("td", {}, s));
	}
	function ve() {
		let e = X(v.you), t = X(v.ghost), n = Z(v.you), r = Z(v.ghost);
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "Three minutes are up without a full lap, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Q(e)}.` : n > r ? `The ghost beat you by ${Q(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still on its lap.";
	}
	function ye() {
		N.setAttribute("aria-pressed", String(!(u ?? q()))), B(I.you, "You", "#e0a43a", v.you), B(I.ghost, "Ghost", "#8fb5e4", v.ghost);
		let e = ve();
		F.textContent = e, F.classList.toggle("ag-error", X(v.you) === "disqualified" || X(v.you) === "out of time");
		let t = Z(v.you), n = he();
		t !== void 0 && !x && (b(n) ?? 1e400) > t && (ie(n, t), x = !0, r.live.textContent = `New best lap of ${Q(t)}.`), L.textContent = v.driftSteps === 0 ? "" : `You drifted for ${Q(v.driftSteps * C.dt)} of this lap, and ${Q(v.longestRun * C.dt)} at most in one go.`;
		let i = b(n);
		E.textContent = i === void 0 ? "None yet" : Q(i), E.classList.toggle("dr-new", x), e !== S && (S = e, e !== "" && (r.live.textContent = e));
	}
	function be() {
		let e = n.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return v.started ? d ? "Paused" : v.you.disqualified ? "You are out, so press Reset to race again" : Ue(v) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function xe() {
		let n = t.activeElement;
		return n instanceof HTMLSelectElement || n instanceof HTMLInputElement ? !1 : p(e) || n !== null && e.contains(n);
	}
	let V = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !xe()) return;
		let t = $e(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), ge()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), _e(!d)) : (e.preventDefault(), g = {
			...g,
			[t]: !0
		}, t !== "handbrake" && (v.started = !0));
	}, Ce = (e) => {
		let t = $e(e.code);
		t !== void 0 && (xe() && e.preventDefault(), g = {
			...g,
			[t]: !1
		});
	}, H = () => {
		g = Ze();
	};
	n.addEventListener("keydown", V), n.addEventListener("keyup", Ce), n.addEventListener("blur", H);
	let U = 0, W, G = 0, we = 0, K = (e) => {
		let t = W === void 0 ? 0 : Math.min((e - W) / 1e3, .25);
		if (W = e, !d && v.started) {
			U += t * f;
			let e = 0;
			for (; U >= C.dt && e < tt;) Ke(v, Qe(g)), U -= C.dt, e += 1;
			e === tt && (U = 0);
		} else U = 0;
		Te(), we += 1, we % 4 == 0 && ye(), G = n.requestAnimationFrame(K);
	};
	function q() {
		return k.getBoundingClientRect().width >= nt;
	}
	function Te() {
		let e = k.getBoundingClientRect(), t = Math.min(n.devicePixelRatio || 1, 2), r = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(k.width !== Math.round(r * t) || k.height !== Math.round(i * t)) && (k.width = Math.round(r * t), k.height = Math.round(i * t));
		let a = Math.round(Math.hypot(v.you.car.vx, v.you.car.vy) * 3.6);
		Ee(ue, {
			track: v.track,
			paths: y,
			you: v.you,
			ghost: v.ghost,
			marks: v.marks,
			whole: u ?? q(),
			readout: [
				`${Q(qe(v))}`,
				`${a} km/h`,
				...We(v.you) ? [`Drift ${Q(v.run * C.dt)}`] : []
			],
			banner: be()
		}, [r, i], t);
	}
	return _e(!1), z(!0, !1), ye(), G = n.requestAnimationFrame(K), { destroy() {
		n.cancelAnimationFrame(G), n.removeEventListener("keydown", V), n.removeEventListener("keyup", Ce), n.removeEventListener("blur", H), ne(e, $);
	} };
}
// src/games/drift-racers.ts
var ct = u($, (e) => st(e));
export { ct as mount };
