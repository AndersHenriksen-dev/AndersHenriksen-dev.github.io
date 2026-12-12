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
function ee(e) {
	return g += 1, `${e}-${g}`;
}
function te(e, ...t) {
	return m("section", { class: "ag-panel" }, m("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function ne(e, t) {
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
function re(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function _(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function v(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function y(e) {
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
		grip: 1,
		rear_grip: 1.12,
		tyre_stiffness: 7,
		tyre_shape: 1.3,
		max_steer: .55,
		steer_rate: 3,
		drive_force: 4e3,
		brake_force: 12e3,
		handbrake_force: 6e3,
		drag: 2,
		rolling: 20,
		min_slip_speed: 2,
		stop_speed: .5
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
		max_attempts: 50,
		ease_rounds: 40,
		ease_share: .3,
		levels: {
			easy: {
				width: 14,
				min_bend_radius: 40,
				points: [7, 10],
				radius: [120, 220],
				jitter: .25,
				dirt_share: 0,
				dirt_stretches: [0, 0]
			},
			medium: {
				width: 11,
				min_bend_radius: 22,
				points: [10, 14],
				radius: [80, 200],
				jitter: .4,
				dirt_share: .15,
				dirt_stretches: [1, 2]
			},
			hard: {
				width: 9,
				min_bend_radius: 13,
				points: [14, 18],
				radius: [45, 190],
				jitter: .55,
				dirt_share: .25,
				dirt_stretches: [1, 3]
			},
			expert: {
				width: 7,
				min_bend_radius: 9,
				points: [16, 20],
				radius: [35, 180],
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
				[0, -90],
				[150, -90],
				[230, -40],
				[230, 40],
				[150, 90],
				[-150, 90],
				[-230, 40],
				[-230, -40],
				[-150, -90]
			],
			dirt: []
		},
		{
			name: "Teardrop",
			level: "easy",
			control: [
				[0, -120],
				[120, -80],
				[170, 20],
				[110, 130],
				[0, 170],
				[-110, 130],
				[-170, 20],
				[-120, -80]
			],
			dirt: []
		},
		{
			name: "Kidney",
			level: "easy",
			control: [
				[0, -100],
				[140, -110],
				[220, -20],
				[180, 90],
				[69, 99.5],
				[0, 82.3],
				[-69, 99.5],
				[-180, 90],
				[-220, -20],
				[-140, -110]
			],
			dirt: []
		},
		{
			name: "Dogleg",
			level: "medium",
			control: [
				[0, -100],
				[137.9, -91.7],
				[165.1, -44.3],
				[155.4, 4.4],
				[148.3, 54.9],
				[79.8, 96.4],
				[-160, 110],
				[-210, 0],
				[-160, -100]
			],
			dirt: [[.55, .7]]
		},
		{
			name: "Lighthouse",
			level: "medium",
			control: [
				[0, -130],
				[90, -120],
				[115, -43],
				[86.5, 23],
				[100.5, 95.5],
				[40, 150],
				[-60, 140],
				[-90, 60],
				[-150, 10],
				[-120, -90]
			],
			dirt: [[.2, .3]]
		},
		{
			name: "Saddle",
			level: "medium",
			control: [
				[0, -60],
				[100, -120],
				[200, -90],
				[220, 0],
				[200, 90],
				[100, 120],
				[0, 60],
				[-100, 120],
				[-200, 90],
				[-220, 0],
				[-200, -90],
				[-100, -120]
			],
			dirt: [[.4, .5], [.85, .92]]
		},
		{
			name: "Switchback",
			level: "hard",
			control: [
				[0, -110],
				[140, -110],
				[160, -60],
				[40, -40],
				[40, 0],
				[160, 20],
				[160, 70],
				[56.5, 93],
				[9, 124],
				[-120, 130],
				[-160, 0],
				[-120, -100]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Crown",
			level: "hard",
			control: [
				[0, -100],
				[120, -100],
				[150, 40],
				[104.9, 84.9],
				[68.1, 79.2],
				[32.3, 90.6],
				[0, 79.4],
				[-32.3, 90.6],
				[-68.1, 79.2],
				[-104.9, 84.9],
				[-150, 40],
				[-120, -100]
			],
			dirt: [[.6, .75]]
		},
		{
			name: "Fishhook",
			level: "hard",
			control: [
				[0, -120],
				[150, -120],
				[190, -60],
				[150, 0],
				[60, 0],
				[40, 50],
				[65, 100],
				[20, 150],
				[-80, 140],
				[-140, 60],
				[-170, -40],
				[-110, -110]
			],
			dirt: [[.05, .15], [.7, .8]]
		},
		{
			name: "Paperclip",
			level: "expert",
			control: [
				[0, -120],
				[140, -120],
				[160, -90],
				[140, -60],
				[-32.2, -55.5],
				[-70.5, -30],
				[-32.2, -4.5],
				[116.3, 3.8],
				[149.8, 30],
				[116.3, 56.2],
				[-32.2, 64.5],
				[-70.5, 90],
				[-32.2, 115.5],
				[116.3, 123.8],
				[149.8, 150],
				[101.6, 175.5],
				[-130, 180],
				[-150, 30],
				[-130, -120]
			],
			dirt: [[.25, .35], [.6, .7]]
		},
		{
			name: "Thistle",
			level: "expert",
			control: [
				[0, -100],
				[60, -140],
				[110, -100],
				[102, -54.5],
				[150, -30],
				[160, 30],
				[112, 56],
				[120, 110],
				[60, 140],
				[18.5, 105],
				[-30, 140],
				[-90, 110],
				[-83.5, 56],
				[-140, 30],
				[-140, -30],
				[-92, -56],
				[-100, -110],
				[-50, -140]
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
				[0, -90],
				[70, -130],
				[140, -90],
				[120, -30],
				[60, -20],
				[60, 30],
				[130, 40],
				[150, 110],
				[80, 140],
				[30, 90],
				[-30, 90],
				[-80, 140],
				[-150, 110],
				[-130, 40],
				[-60, 30],
				[-60, -20],
				[-120, -30],
				[-140, -90],
				[-70, -130]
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
		slide_slip: .08,
		slide_throttle: .1
	}
};
// src/race/params.ts
function x(e) {
	return Array.isArray(e) ? e.map(x) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), x(t)]));
}
var S = x(ie), C = S.car;
function w(e, t, n) {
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
function T(e, t) {
	return -t * Math.sin(C.tyreShape * Math.atan(C.tyreStiffness * e));
}
function ae(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return v(e, -r, r);
}
function E(e, t) {
	let n = v(t.steer, -1, 1) * C.maxSteer, r = C.steerRate * C.dt;
	return e.steer + v(n - e.steer, -r, r);
}
function oe(e, t, n, r) {
	let i = C.cgToFront + C.cgToRear, a = C.mass * C.gravity, o = r.frontGrip * C.grip * a * C.cgToRear / i, s = r.rearGrip * C.grip * C.rearGrip * a * C.cgToFront / i, c = Math.max(Math.abs(e.vx), C.minSlipSpeed), l = Math.atan2(e.vy + C.cgToFront * e.yawRate, c) - t * Math.sign(e.vx + 1e-9), u = Math.atan2(e.vy - C.cgToRear * e.yawRate, c), d = v(e.vx / C.stopSpeed, -1, 1), f = v(n.throttle, -1, 1), p = v(n.handbrake, 0, 1), m = Math.max(-f, 0) * C.brakeForce, h = -m * (C.cgToRear / i) * d, g = Math.max(f, 0) * C.driveForce - m * (C.cgToFront / i) * d - p * C.handbrakeForce * d;
	return g = v(g, -s, s), [
		ae(T(l, o), h, o),
		ae(T(u, s), g, s),
		g + h * Math.cos(t)
	];
}
function D(e, t, n) {
	let r = E(e, t), [i, a, o] = oe(e, r, t, n), s = C.drag * e.vx * Math.abs(e.vx) + (C.rolling + n.rolling) * e.vx, c = o - i * Math.sin(r) - s, l = i * Math.cos(r) + a, u = C.cgToFront * i * Math.cos(r) - C.cgToRear * a, d = e.vx + C.dt * (c / C.mass + e.vy * e.yawRate), f = e.vy + C.dt * (l / C.mass - e.vx * e.yawRate), p = e.yawRate + C.dt * u / C.yawInertia, m = e.heading + C.dt * p, h = Math.cos(m), g = Math.sin(m);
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
function se(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + C.cgToFront * t,
		e.y + C.cgToFront * n,
		e.x - C.cgToRear * t,
		e.y - C.cgToRear * n
	];
}
function O(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function k(e) {
	"@babel/helpers - typeof";
	return k = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, k(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function A(e, t) {
	if (k(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (k(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function j(e) {
	var t = A(e, "string");
	return k(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function ce(e, t, n) {
	return (t = j(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/race/rng.ts
var le = class {
	constructor(e) {
		ce(this, "state", void 0), this.state = e >>> 0;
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
}, M = S.layout;
function N(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[_(t, n)];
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
function ue(e, t, n) {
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
function de(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + b(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(y(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [ue(u, o, i), ue(u, o, a)];
}
function fe(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = _(a - n, r), s = _(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = b(c, l) * b(u, d) * b(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function P(e, t, n = []) {
	let [r, i] = de(...N(e, M.splineSamples), M.spacing), a = r.length, o = new Float64Array(a), s = new Float64Array(a), c = new Float64Array(a), l = new Float64Array(a), u = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = r[_(e + 1, a)] - r[_(e - 1, a)], n = i[_(e + 1, a)] - i[_(e - 1, a)], d = b(t, n);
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
		curvature: fe(r, i, M.bendWindow),
		length: u[a - 1] + b(r[0] - r[a - 1], i[0] - i[a - 1])
	};
}
function F(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = M.minGapFactor * e.width, a = Math.ceil(Math.PI * Math.max(t, i) / M.spacing);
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
	else for (let e = -M.searchWindow; e <= M.searchWindow; e++) c(_(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function L(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = M.carLength / 2, o = M.carWidth / 2;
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
var R = S.generate.levels;
function pe(e, t) {
	let n = t.points[0] + e.below(t.points[1] - t.points[0] + 1), r = 2 * Math.PI / n, i = Array.from({ length: n }, (n, i) => (i + e.between(-t.jitter, t.jitter) / 2) * r), a = Array.from({ length: n }, () => e.between(t.radius[0], t.radius[1]));
	return i.map((e, t) => [a[t] * Math.cos(e), a[t] * Math.sin(e)]);
}
function z(e, t) {
	let n = e, r = P(n, t.width);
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
		}), r = P(n, t.width);
	}
	return r;
}
function me(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function B(e, t) {
	let n = R[t], r = new le(e);
	for (let e = 0; e < S.generate.maxAttempts; e++) {
		let e = z(pe(r, n), n);
		if (F(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: me(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${S.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function V() {
	return S.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: P(e.control, R[e.level].width, e.dirt)
	}));
}
// src/drift/draw.ts
var H = {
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
}, he = 110, U = .5, W = 20;
function G(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function ge(e) {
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
function _e(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(W, e));
	return {
		x: n.x + a(U * (n.vx * r - n.vy * i)),
		y: n.y + a(U * (n.vx * i + n.vy * r)),
		scale: t / he
	};
}
function K(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function ve(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function ye(e, t, n, r) {
	return [t[0] / 2 + (n - e.x) * e.scale, t[1] / 2 - (r - e.y) * e.scale];
}
function be(e, t, n, r) {
	e.lineJoin = "round", e.lineCap = "butt", e.strokeStyle = H.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road), e.strokeStyle = H.asphalt, e.lineWidth = t.width, e.stroke(n.road), e.strokeStyle = H.dirt;
	for (let t of n.dirt) e.stroke(t);
	let [i, a, o, s] = n.start;
	e.strokeStyle = H.start, e.lineWidth = Math.max(1, 2 * r), e.beginPath(), e.moveTo(i, a), e.lineTo(o, s), e.stroke();
}
function xe(e, t) {
	if (t.length < 2) return;
	e.strokeStyle = H.marks, e.lineWidth = M.carWidth * .8, e.lineCap = "round", e.beginPath();
	let n = !1;
	for (let r of t) r.gap ? n = !1 : (n ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), n = !0);
	e.stroke();
}
function Se(e, t, n, r) {
	let i = t.car;
	e.save(), e.globalAlpha = r, e.translate(i.x, i.y), e.rotate(i.heading), e.fillStyle = t.disqualified ? H.out : n;
	let a = M.carLength, o = M.carWidth;
	e.fillRect(-a / 2, -o / 2, a, o), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(a * .08, -o * .38, a * .2, o * .76), e.restore();
}
function Ce(e, t, n, r, i, a) {
	e.font = "600 12px system-ui, -apple-system, sans-serif";
	let o = e.measureText(t).width + 10;
	e.fillStyle = i;
	let s = a ? r + 8 : r - 26;
	e.fillRect(n - o / 2, s, o, 18), e.fillStyle = "#0b1118", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, n, s + 9);
}
function we(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = H.shade, e.fillRect(a[0], a[1], i, i);
	let o = K(t.paths, i - 8, i - 8);
	ve(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = H.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, H.ghost], [t.you, H.you]]) e.fillStyle = n.disqualified ? H.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Te(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = H.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? K(t.paths, n[0], n[1]) : _e(t.you, n[0]);
	ve(e, i, r, [0, 0], n), be(e, t.track, t.paths, 1 / i.scale), xe(e, t.marks), Se(e, t.ghost, H.ghost, .6), Se(e, t.you, H.you, 1), e.setTransform(r, 0, 0, r, 0, 0);
	for (let [r, a, o, s] of [[
		t.ghost,
		"Ghost",
		H.ghost,
		!0
	], [
		t.you,
		"You",
		H.you,
		!1
	]]) {
		let [t, c] = ye(i, n, r.car.x, r.car.y), l = i.scale * M.carWidth * .5, u = r.disqualified ? `${a} DQ` : a;
		t > -40 && t < n[0] + 40 && c > -40 && c < n[1] + 40 && Ce(e, u, t, s ? c + l : c - l, r.disqualified ? H.out : o, s);
	}
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = H.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = H.label, e.fillText(t, 14, r + 2);
	}), t.whole || we(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = H.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = H.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
}
// src/race/surface.ts
var q = S.surface, Ee = [
	q.asphalt,
	q.dirt,
	q.grass
];
function De(e, t) {
	let n = _(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function Oe(e, t) {
	return Math.abs(t.offset) > e.width / 2 ? 2 : +!!De(e, t.along);
}
function ke(e, t, n, r) {
	let [i, a, o, s] = se(t), c = Ee[Oe(e, I(e, i, a, n))], l = Ee[Oe(e, I(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2
	};
}
// src/race/control.ts
var J = S.control;
function Ae(e) {
	return _(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function je(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(J.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = _(t + s, r), c = (De(e, e.distance[a]) ? q.dirt.grip : q.asphalt.grip) * n * C.grip * C.gravity * J.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * J.brakeDecel * (s * i)));
	}
	return o;
}
function Me(e, t, n) {
	let r = t.car, i = e.centreX.length, a = v(J.lookaheadTime * Math.abs(r.vx), J.lookaheadMin, J.lookaheadMax), o = _(t.sample + y(a / e.distance[1]), i), s = r.heading + O(r), c = Ae(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = C.cgToFront + C.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = I(e, r.x, r.y, t.sample).offset, f = v(u / C.maxSteer - J.offsetGain * d, -1, 1), p = v(J.speedGain * (je(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(O(r)) > J.slideSlip && (p = Math.min(p, J.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Ne(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: w(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Y(e) {
	return e.lapSteps >= 0;
}
function Pe(e) {
	return !Y(e) && !e.disqualified;
}
function Fe(e, t, n) {
	return _(n - t + e.length / 2, e.length) - e.length / 2;
}
function Ie(e, t, n, r) {
	let i = D(t.car, n, ke(e, t.car, t.sample, r)), a = I(e, i.x, i.y, t.sample), o = Pe(t), s = o ? t.progress + Fe(e, t.along, a.along) : t.progress, c = t.disqualified || o && L(e, i, a.sample), l = t.steps + 1, u = o && !c && s >= e.length;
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
var Le = .7, Re = 1200, ze = .12;
function Be(e, t) {
	return {
		track: e,
		grip: t,
		you: Ne(e),
		ghost: Ne(e),
		started: !1,
		steps: 0,
		marks: []
	};
}
function X(e) {
	return Y(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * C.dt >= 180 ? "out of time" : "racing";
}
function Ve(e) {
	return X(e.you) !== "racing" && X(e.ghost) !== "racing";
}
function He(e, t) {
	let n = t.car;
	if (!(Math.abs(Math.atan2(n.vy, Math.max(Math.abs(n.vx), 1e-9))) > ze && Math.abs(n.vx) > 3)) {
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
	}), e.length > Re && e.splice(0, e.length - Re);
}
function Ue(e, t) {
	if (!e.started) return;
	let { track: n, grip: r } = e, i = {
		steer: 0,
		throttle: -1,
		handbrake: 0
	}, a = X(e.you) === "out of time" || Y(e.you) ? i : t;
	e.you = Ie(n, e.you, a, r);
	let o = Pe(e.ghost) ? Me(n, e.ghost, r) : i;
	e.ghost = Ie(n, e.ghost, o, r), e.steps += 1, He(e.marks, e.you);
}
function We(e) {
	return e.steps * C.dt;
}
function Z(e) {
	return Y(e) ? e.lapSteps * C.dt : void 0;
}
function Ge(e, t) {
	return Math.min(Math.max(t.progress / e.track.length, 0), 1);
}
function Ke() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function qe(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Je(e) {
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
var $ = "drift-racers", Ye = [
	.25,
	.5,
	1,
	2,
	4
], Xe = 40, Ze = "\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 64px; min-height: 56px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n";
function Qe() {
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
		handmade: V().map(({ name: t, level: n, track: r }) => ({
			id: `made:${t}`,
			label: `${t} (${e[n].toLowerCase()})`,
			track: r
		}))
	};
}
function $e() {
	return 1 + Math.floor(Math.random() * 99999);
}
function et(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: B(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function tt(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	s(t, $, Ze);
	let r = ne(e, $), i = Qe(), a = [...i.generated, ...i.handmade], o = i.handmade[0], c = 0, l = !1, u = !1, d = !1, f = 1, g = Ke(), _ = Be(o.track, 1), v = ge(_.track), y = /* @__PURE__ */ new Map(), b = "", ie = ee("dr-track"), x = m("select", {
		id: ie,
		class: "ag-select"
	});
	for (let [e, t] of [["Made from a seed", i.generated], ["Hand-made", i.handmade]]) {
		let n = m("optgroup", { label: e });
		for (let e of t) n.append(m("option", { value: e.id }, e.label));
		x.append(n);
	}
	x.value = o.id;
	let S = h("New track", () => {
		c = $e(), F();
	}), w = m("span", { class: "ag-muted ag-numbers" }), T = h("Wet track", () => {
		l = !l, F(!1);
	}, { "aria-pressed": "false" }), ae = h("Reset", () => I(), { class: "ag-button ag-primary" });
	r.top.append(m("div", { class: "ag-row" }, m("label", {
		for: ie,
		class: "ag-muted"
	}, "Track"), x, S, w), m("div", { class: "ag-row" }, T, ae));
	let E = m("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), oe = E.getContext("2d");
	if (oe === null) throw Error("This browser cannot draw on a canvas.");
	let D = h("Pause", () => L(!d), { "aria-pressed": "false" }), se = h("Step", () => {
		_.started = !0, Ue(_, qe(g));
	}), O = ee("dr-speed"), k = m("select", {
		id: O,
		class: "ag-select"
	});
	for (let e of Ye) k.append(m("option", { value: String(e) }, `${e}x`));
	k.value = "1";
	let A = h("Whole track", () => {
		u = !u, A.setAttribute("aria-pressed", String(u)), P();
	}, { "aria-pressed": "false" }), j = (e, t, n) => {
		let r = m("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), g = {
				...g,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (_.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, ce = m("div", { class: "dr-pads" }, m("div", { class: "ag-row" }, j("◀", "left", "Steer left"), j("▶", "right", "Steer right")), m("div", { class: "ag-row" }, j("Brake", "brake", "Brake"), j("Slide", "handbrake", "Handbrake"), j("Gas", "gas", "Gas"))), le = m("p", { class: "ag-muted" }, m("span", { class: "ag-keys-only" }, "Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Press R to reset and P to pause."), m("span", { class: "ag-touch-only" }, "Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide."));
	r.stage.append(E, ce, m("div", { class: "ag-row" }, D, se, m("label", {
		for: O,
		class: "ag-muted"
	}, "Speed"), k, A), le);
	let M = m("p", {
		class: "ag-status",
		role: "status"
	}), N = {
		you: m("tr"),
		ghost: m("tr")
	}, ue = m("table", { class: "dr-table" }, m("thead", {}, m("tr", {}, m("th", {}, "Car"), m("th", {}, "Lap"), m("th", {}, "Time"))), m("tbody", {}, N.you, N.ghost)), de = m("p", { class: "ag-muted ag-numbers" });
	r.side.append(te("Race", ue, M, de), te("The ghost", m("p", {}, "The ghost is a fixed rule and not a learned driver. It aims at a point on the middle of the track ahead and brakes for each bend early enough to stay inside its grip, and it eases off the throttle when the back starts to slide."), m("p", { class: "ag-muted" }, "It never touches your car, so you race its time and not its line. All four wheels on the grass means a DQ for either of you."), m("p", { class: "ag-muted" }, "In the wet it goes off on 9 of the 12 hand-made tracks, so the wet is where you have the best chance against it.")));
	function fe() {
		return `${o.id}:${c}:${l ? "wet" : "dry"}`;
	}
	function P() {
		E.focus({ preventScroll: !0 });
	}
	function F(e = !0, t = !0) {
		o = a.find((e) => e.id === x.value) ?? o;
		let n;
		if (o.level !== void 0) {
			if (e || c === 0) {
				let e = et(o.level, c === 0 ? $e() : c);
				c = e.seed, n = e.track;
			} else n = _.track;
			w.textContent = `Track ${c}`;
		} else c = 0, n = o.track, w.textContent = "";
		S.disabled = o.level === void 0, T.setAttribute("aria-pressed", String(l)), _ = Be(n, l ? Le : 1), v = ge(n), b = "", t && P();
	}
	function I() {
		_ = Be(_.track, _.grip), b = "", P();
	}
	function L(e) {
		d = e, D.textContent = d ? "Resume" : "Pause", D.setAttribute("aria-pressed", String(d)), se.disabled = !d;
	}
	x.addEventListener("change", () => {
		c = 0, F();
	}), k.addEventListener("change", () => {
		f = Number(k.value), P();
	});
	function R(e, t, n, r) {
		let i = X(r), a = Z(r), o = i === "finished" ? "Finished" : i === "disqualified" ? "DQ" : i === "out of time" ? "Out of time" : `${Math.floor(100 * Ge(_, r))}%`, s = Q(a === void 0 ? Math.min(r.steps * C.dt, 180) : a);
		e.replaceChildren(m("td", {}, m("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), m("td", i === "disqualified" ? { class: "dr-out" } : {}, o), m("td", {}, s));
	}
	function pe() {
		let e = X(_.you), t = X(_.ghost), n = Z(_.you), r = Z(_.ghost);
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "Three minutes are up without a full lap, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Q(e)}.` : n > r ? `The ghost beat you by ${Q(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still on its lap.";
	}
	function z() {
		R(N.you, "You", "#e0a43a", _.you), R(N.ghost, "Ghost", "#8fb5e4", _.ghost);
		let e = pe();
		M.textContent = e, M.classList.toggle("ag-error", X(_.you) === "disqualified" || X(_.you) === "out of time");
		let t = Z(_.you), n = fe();
		t !== void 0 && (y.get(n) ?? 1e400) > t && y.set(n, t);
		let i = y.get(n);
		de.textContent = i === void 0 ? "" : `Your best on this track is ${Q(i)}.`, e !== b && (b = e, e !== "" && (r.live.textContent = e));
	}
	function me() {
		let e = n.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return _.started ? d ? "Paused" : _.you.disqualified ? "You are out, so press Reset to race again" : Ve(_) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function B() {
		let n = t.activeElement;
		return n instanceof HTMLSelectElement || n instanceof HTMLInputElement ? !1 : p(e) || n !== null && e.contains(n);
	}
	let V = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !B()) return;
		let t = Je(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), I()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), L(!d)) : (e.preventDefault(), g = {
			...g,
			[t]: !0
		}, t !== "handbrake" && (_.started = !0));
	}, H = (e) => {
		let t = Je(e.code);
		t !== void 0 && (B() && e.preventDefault(), g = {
			...g,
			[t]: !1
		});
	}, he = () => {
		g = Ke();
	};
	n.addEventListener("keydown", V), n.addEventListener("keyup", H), n.addEventListener("blur", he);
	let U = 0, W, G = 0, _e = 0, K = (e) => {
		let t = W === void 0 ? 0 : Math.min((e - W) / 1e3, .25);
		if (W = e, !d && _.started) {
			U += t * f;
			let e = 0;
			for (; U >= C.dt && e < Xe;) Ue(_, qe(g)), U -= C.dt, e += 1;
			e === Xe && (U = 0);
		} else U = 0;
		ve(), _e += 1, _e % 4 == 0 && z(), G = n.requestAnimationFrame(K);
	};
	function ve() {
		let e = E.getBoundingClientRect(), t = Math.min(n.devicePixelRatio || 1, 2), r = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(E.width !== Math.round(r * t) || E.height !== Math.round(i * t)) && (E.width = Math.round(r * t), E.height = Math.round(i * t));
		let a = Math.round(Math.hypot(_.you.car.vx, _.you.car.vy) * 3.6);
		Te(oe, {
			track: _.track,
			paths: v,
			you: _.you,
			ghost: _.ghost,
			marks: _.marks,
			whole: u,
			readout: [`${Q(We(_))}`, `${a} km/h`],
			banner: me()
		}, [r, i], t);
	}
	return L(!1), F(!0, !1), z(), G = n.requestAnimationFrame(K), { destroy() {
		n.cancelAnimationFrame(G), n.removeEventListener("keydown", V), n.removeEventListener("keyup", H), n.removeEventListener("blur", he), re(e, $);
	} };
}
// src/games/drift-racers.ts
var nt = u($, (e) => tt(e));
export { nt as mount };
