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
.ai-game .ag-check { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--ag-accent); }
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
.ai-game .ag-chart-box { min-width: 0; }
.ai-game .ag-chart text { fill: var(--ag-muted); font: 11px var(--ag-font); }
.ai-game .ag-chart .ag-hit:hover { fill: var(--ag-ink); fill-opacity: 0.35; }
.ai-game .ag-playback {
  display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; grid-column: 1 / -1;
  border: 1px solid var(--ag-line); border-radius: 6px; background: var(--ag-bg);
}
.ai-game .ag-playback[hidden] { display: none; }
.ai-game .ag-playback-head { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; font-size: 14px; }
.ai-game .ag-playback-title { font-weight: 600; }
.ai-game .ag-playback-position { color: var(--ag-muted); }
.ai-game .ag-playback-buttons { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
.ai-game .ag-playback-play { min-width: 6.5em; }
.ai-game .ag-playback-speed { min-width: 2.6em; text-align: center; font-size: 14px; }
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
function ee(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (l.has(n) && f(n)) return n === e;
	return !1;
}
var p = {
	start_states: 200,
	upper_bracket: [
		4,
		1,
		.4
	],
	results: [
		{
			pilot: "do nothing",
			seed: null,
			links: 1,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.2, 0],
				[.4, 0],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "random pushes",
			seed: null,
			links: 1,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.2, 0],
				[.4, 0],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "hand rule",
			seed: null,
			links: 1,
			median: .709,
			low: .7041,
			high: .7119,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "control law",
			seed: null,
			links: 1,
			median: 1.1479,
			low: 1.1436,
			high: 1.1504,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 1],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 13,
			links: 1,
			median: 1.147,
			low: 1.1416,
			high: 1.1494,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 1],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 14,
			links: 1,
			median: 1.1479,
			low: 1.1436,
			high: 1.1504,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 1],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 15,
			links: 1,
			median: 1.1455,
			low: 1.1406,
			high: 1.1484,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 1],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 13,
			links: 1,
			median: .4717,
			low: .4707,
			high: .4717,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 14,
			links: 1,
			median: .501,
			low: .4863,
			high: .5098,
			ladder: [
				[.2, 1],
				[.4, 1],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 15,
			links: 1,
			median: .3081,
			low: .3018,
			high: .3213,
			ladder: [
				[.2, 1],
				[.4, 0],
				[.8, 0],
				[1.2, 0],
				[1.6, 0],
				[2, 0],
				[2.4, 0],
				[2.8, 0],
				[3.2, 0],
				[3.6, 0],
				[4, 0]
			]
		},
		{
			pilot: "do nothing",
			seed: null,
			links: 2,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.05, 0],
				[.1, 0],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "random pushes",
			seed: null,
			links: 2,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.05, 0],
				[.1, 0],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "hand rule",
			seed: null,
			links: 2,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.05, 0],
				[.1, 0],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "control law",
			seed: null,
			links: 2,
			median: .1709,
			low: .1704,
			high: .1714,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 13,
			links: 2,
			median: .1699,
			low: .1694,
			high: .1704,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 14,
			links: 2,
			median: .1688,
			low: .1685,
			high: .1694,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 15,
			links: 2,
			median: .1692,
			low: .1687,
			high: .1697,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 0],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 13,
			links: 2,
			median: .2478,
			low: .2415,
			high: .2903,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 1],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 14,
			links: 2,
			median: .2886,
			low: .2878,
			high: .2891,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 1],
				[.3, 0],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 15,
			links: 2,
			median: .3014,
			low: .3003,
			high: .3022,
			ladder: [
				[.05, 1],
				[.1, 1],
				[.2, 1],
				[.3, .59],
				[.4, 0],
				[.5, 0],
				[.6, 0],
				[.7, 0],
				[.8, 0],
				[.9, 0],
				[1, 0]
			]
		},
		{
			pilot: "do nothing",
			seed: null,
			links: 3,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.02, 0],
				[.04, 0],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "random pushes",
			seed: null,
			links: 3,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.02, 0],
				[.04, 0],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "hand rule",
			seed: null,
			links: 3,
			median: 0,
			low: 0,
			high: 0,
			ladder: [
				[.02, 0],
				[.04, 0],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "control law",
			seed: null,
			links: 3,
			median: .0617,
			low: .0612,
			high: .0621,
			ladder: [
				[.02, 1],
				[.04, 1],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 13,
			links: 3,
			median: .0578,
			low: .0573,
			high: .0583,
			ladder: [
				[.02, 1],
				[.04, 1],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 14,
			links: 3,
			median: .0588,
			low: .0583,
			high: .0593,
			ladder: [
				[.02, 1],
				[.04, 1],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "imitation",
			seed: 15,
			links: 3,
			median: .0583,
			low: .0578,
			high: .0589,
			ladder: [
				[.02, 1],
				[.04, 1],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 13,
			links: 3,
			median: .0266,
			low: .0251,
			high: .0274,
			ladder: [
				[.02, .81],
				[.04, 0],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 14,
			links: 3,
			median: .0222,
			low: .0216,
			high: .0231,
			ladder: [
				[.02, .72],
				[.04, 0],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		},
		{
			pilot: "reinforcement learning",
			seed: 15,
			links: 3,
			median: .0498,
			low: .0492,
			high: .0504,
			ladder: [
				[.02, 1],
				[.04, 1],
				[.08, 0],
				[.12, 0],
				[.16, 0],
				[.2, 0],
				[.24, 0],
				[.28, 0],
				[.32, 0],
				[.36, 0],
				[.4, 0]
			]
		}
	],
	missing: []
}, m = {
	physics: {
		gravity: 9.81,
		cart_mass: 1,
		link_mass: .3,
		link_length: .5,
		hinge_damping: .002,
		max_force: 50,
		track_half_width: 3,
		fallen_angle_deg: 60,
		step: .0025,
		steps_per_decision: 2
	},
	handRule: {
		lean_gain: 120,
		lean_rate_gain: 25,
		position_gain: .05,
		speed_gain: .1
	},
	gains: {
		1: [
			-9.556989300620822,
			-72.62159284228548,
			-11.215285832374962,
			-14.43868962622522
		],
		2: [
			9.215173498055663,
			-243.64286907989154,
			340.5733150875227,
			14.835319024647063,
			-8.25556835020233,
			55.67905104401204
		],
		3: [
			-8.802710811800678,
			-614.8744769199108,
			1805.3047485865452,
			-1375.0694439352028,
			-17.483116869329727,
			-32.68100699319605,
			137.56865773628425,
			-198.58066911116055
		]
	},
	upperBracket: [
		4,
		1,
		.4
	],
	seeds: {
		"imitation-1": 13,
		"imitation-2": 15,
		"imitation-3": 15,
		"ppo-1": 13,
		"ppo-2": 14,
		"ppo-3": 13
	}
};
// src/pole/physics.ts
function h(e) {
	return Array(2 * (e + 1)).fill(0);
}
function g(e, t) {
	return Array.from({ length: e }, (n, r) => t.link_mass * (e - r));
}
function _(e, t, n) {
	let r = g(e, t), i = t.link_length, a = Array.from({ length: e + 1 }, () => Array(e + 1).fill(0));
	a[0][0] = t.cart_mass + r[0];
	for (let t = 0; t < e; t++) {
		a[0][t + 1] = a[t + 1][0] = i * Math.cos(n[t]) * r[t];
		for (let o = 0; o < e; o++) a[t + 1][o + 1] = i * i * Math.cos(n[t] - n[o]) * r[Math.max(t, o)];
	}
	return a;
}
function v(e, t) {
	let n = t.length, r = e.map((e, n) => [...e, t[n]]);
	for (let e = 0; e < n; e++) {
		let t = e;
		for (let i = e + 1; i < n; i++) Math.abs(r[i][e]) > Math.abs(r[t][e]) && (t = i);
		[r[e], r[t]] = [r[t], r[e]];
		for (let t = e + 1; t < n; t++) {
			let i = r[t][e] / r[e][e];
			for (let a = e; a <= n; a++) r[t][a] -= i * r[e][a];
		}
	}
	let i = Array(n).fill(0);
	for (let e = n - 1; e >= 0; e--) {
		let t = r[e][n];
		for (let a = e + 1; a < n; a++) t -= r[e][a] * i[a];
		i[e] = t / r[e][e];
	}
	return i;
}
function y(e, t, n, r, i) {
	let a = t.link_length, o = n.slice(1, e + 1), s = n.slice(e + 2), c = g(e, t), l = Array(e + 1).fill(0);
	l[0] = r + i * (e + 1);
	for (let t = 0; t < e; t++) l[0] += a * Math.sin(o[t]) * s[t] ** 2 * c[t];
	let u = s.map((e, t) => e - (t === 0 ? 0 : s[t - 1]));
	for (let n = 0; n < e; n++) {
		let r = 0;
		for (let t = 0; t < e; t++) r += a * a * Math.sin(o[n] - o[t]) * c[Math.max(n, t)] * s[t] ** 2;
		let d = -t.hinge_damping * (u[n] - (n + 1 < e ? u[n + 1] : 0));
		l[n + 1] = t.gravity * a * Math.sin(o[n]) * c[n] - r + d + i * a * Math.cos(o[n]) * (e - n);
	}
	return l;
}
function b(e, t, n, r, i) {
	let a = v(_(e, t, n.slice(1, e + 1)), y(e, t, n, r, i));
	return [...n.slice(e + 1), ...a];
}
function te(e, t, n, r, i, a) {
	let o = (e, t, n) => e.map((e, r) => e + n * t[r]), s = b(e, t, n, r, i), c = b(e, t, o(n, s, a / 2), r, i), l = b(e, t, o(n, c, a / 2), r, i), u = b(e, t, o(n, l, a), r, i);
	return n.map((e, t) => e + a / 6 * (s[t] + 2 * c[t] + 2 * l[t] + u[t]));
}
function x(e, t) {
	return Math.max(-e.max_force, Math.min(e.max_force, t));
}
function S(e, t, n, r, i = 0) {
	let a = x(t, r);
	for (let r = 0; r < t.steps_per_decision; r++) n = te(e, t, n, a, i, t.step);
	return n;
}
function C(e, t, n) {
	let r = t.fallen_angle_deg * Math.PI / 180;
	return Math.abs(n[0]) > t.track_half_width || n.slice(1, e + 1).some((e) => Math.abs(e) > r);
}
function w(e, t, n, r, i = e) {
	let a = n.slice(1, e + 1), o = Array(e + 1).fill(0);
	o[0] = r;
	for (let e = 0; e < i; e++) o[e + 1] = t.link_length * Math.cos(a[e]) * r;
	let s = v(_(e, t, a), o);
	return n.map((t, n) => n > e ? t + s[n - e - 1] : t);
}
function ne(e, t, n) {
	let r = [[n[0], 0]];
	for (let i = 0; i < e; i++) {
		let [e, a] = r[i];
		r.push([e + t.link_length * Math.sin(n[i + 1]), a + t.link_length * Math.cos(n[i + 1])]);
	}
	return r;
}
// src/pole/pilots.ts
var re = () => 0;
function ie(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function ae(e, t) {
	return () => e * (2 * t() - 1);
}
function oe(e, t, n) {
	return (r) => {
		let i = 0, a = 0;
		for (let n = 0; n < e; n++) i += t * Math.sin(r[n + 1]), a += t * Math.cos(r[n + 1]) * r[e + 2 + n];
		let o = -(n.position_gain * r[0] + n.speed_gain * r[e + 1]);
		return n.lean_gain * (i - o) + n.lean_rate_gain * a;
	};
}
function se(e) {
	return (t) => -e.reduce((e, n, r) => e + n * t[r], 0);
}
function T(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * 2 ** -14 * (r / 1024) : n === 31 ? r ? NaN : t * 1e400 : t * 2 ** (n - 15) * (1 + r / 1024);
}
function E(e) {
	let t = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), n = [];
	for (let e = 0; e < t.length; e += 2) n.push(T(t[e] | t[e + 1] << 8));
	return n;
}
function ce(e) {
	let t = e.layers.map((e) => ({
		...e,
		w: E(e.weight),
		b: E(e.bias)
	}));
	return (n) => {
		let r = n.map((t, n) => t / e.scale[n]);
		return t.forEach((e, n) => {
			let i = Array(e.rows);
			for (let a = 0; a < e.rows; a++) {
				let o = e.b[a];
				for (let t = 0; t < e.cols; t++) o += e.w[a * e.cols + t] * r[t];
				i[a] = n < t.length - 1 ? Math.tanh(o) : o;
			}
			r = i;
		}), e.maxForce * Math.tanh(r[0]);
	};
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function D(e) {
	"@babel/helpers - typeof";
	return D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, D(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function O(e, t) {
	if (D(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (D(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function k(e) {
	var t = O(e, "string");
	return D(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function A(e, t, n) {
	return (t = k(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var le = .002, ue = class {
	constructor(e, t, n, r = 1) {
		A(this, "links", void 0), A(this, "config", void 0), A(this, "panels", void 0), A(this, "wind", 0), A(this, "noise", !1), A(this, "gaussian", void 0), this.links = e, this.config = t, this.panels = n.map(({ name: t, pilot: n }) => ({
			name: t,
			pilot: n,
			state: h(e),
			upFor: 0,
			downFor: null,
			knocksTaken: 0,
			knocksSurvived: 0,
			falls: 0,
			sinceKnock: null,
			lastForce: 0
		}));
		let i = ie(r);
		this.gaussian = () => Math.sqrt(-2 * Math.log(1 - i())) * Math.cos(2 * Math.PI * i());
	}
	get decisionTime() {
		return this.config.step * this.config.steps_per_decision;
	}
	setPilot(e, t) {
		let n = this.panels.find((t) => t.name === e);
		n && (n.pilot = t);
	}
	reading(e) {
		return this.noise ? e.map((e, t) => t >= 1 && t <= this.links ? e + le * this.gaussian() : e) : e;
	}
	tick() {
		let e = this.decisionTime;
		for (let t of this.panels) t.downFor === null ? t.pilot !== null && (t.lastForce = t.pilot(this.reading(t.state)), t.state = S(this.links, this.config, t.state, t.lastForce, this.wind), t.upFor += e, C(this.links, this.config, t.state) ? (t.downFor = 0, t.falls += 1, t.sinceKnock = null) : t.sinceKnock !== null && (t.sinceKnock += e, t.sinceKnock >= 3 && (t.knocksSurvived += 1, t.sinceKnock = null))) : (t.downFor += e, t.downFor >= 1.5 && this.restart(t));
	}
	knock(e) {
		for (let t of this.panels) t.downFor === null && t.pilot !== null && (t.state = w(this.links, this.config, t.state, e), t.knocksTaken += 1, t.sinceKnock = 0);
	}
	restart(e) {
		e.state = h(this.links), e.upFor = 0, e.downFor = null, e.lastForce = 0;
	}
	reset() {
		for (let e of this.panels) this.restart(e), e.knocksTaken = e.knocksSurvived = e.falls = 0, e.sinceKnock = null;
	}
}, j = "http://www.w3.org/2000/svg", M = 6.2;
function de(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function N(e) {
	return Math.ceil(e.length * M);
}
function P(e, t) {
	let n = document.createElementNS(j, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function F(e, t, n, r = "start") {
	let i = P("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function fe(e, t) {
	let n = P("title", {});
	return n.textContent = t, e.append(n), e;
}
function I(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => N(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => N(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
	return {
		labelEnd: i,
		barStart: a,
		bars: e.map((e) => {
			let t = Math.max(1, Math.min(e.value, r) / r * s);
			return {
				length: t,
				noteX: a + t + 4
			};
		})
	};
}
function pe(e, t, n = {}) {
	let r = n.width ?? 320, i = P("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = I(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? de(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
			fill: "none",
			stroke: r,
			"stroke-width": 1.5,
			x: a.barStart + .75,
			y: n + 3.75,
			width: Math.max(1, o - 1.5),
			height: 12.5
		} : {
			fill: r,
			x: a.barStart,
			y: n + 3,
			width: o,
			height: 14
		}, l = e.note ?? String(e.value);
		i.append(F(a.labelEnd, n + 14, e.label, "end"), fe(P("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), F(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function me(e, t) {
	let n = 0, r = () => {
		let r = Math.round(e.clientWidth) || 320;
		Math.abs(r - n) < 8 || (n = r, e.replaceChildren(t(r)));
	};
	r();
	let i = e.ownerDocument.defaultView;
	if (!i || !("ResizeObserver" in i)) return () => void 0;
	let a = new i.ResizeObserver(r);
	return a.observe(e), () => a.disconnect();
}
// src/shell/dom.ts
function L(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function R(e, t, n = {}) {
	let r = L("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var z = 0;
function B(e) {
	return z += 1, `${e}-${z}`;
}
function he(e, t) {
	let n = B("ag-check"), r = L("input", {
		id: n,
		type: "checkbox"
	});
	return r.checked = t, {
		wrap: L("div", { class: "ag-check" }, r, L("label", { for: n }, e)),
		input: r
	};
}
function ge(e, ...t) {
	return L("section", { class: "ag-panel" }, L("h3", { class: "ag-panel-title" }, e), ...t);
}
function _e(e, ...t) {
	return L("figure", { class: "ag-figure" }, L("h4", { class: "ag-figure-title" }, e), ...t);
}
// src/shell/models.ts
var ve = class {
	constructor(e, t = (...e) => fetch(...e)) {
		A(this, "base", void 0), A(this, "fetcher", void 0), A(this, "manifestPromise", null), A(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function ye(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function be(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: L("div", { class: "ag-top" }),
		stage: L("div", { class: "ag-stage" }),
		side: L("div", { class: "ag-side" }),
		wide: L("div", { class: "ag-wide" }),
		live: L("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, L("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function xe(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/pole/view.ts
var V = "pole-balancer", H = m.physics, Se = {
	1: .6,
	2: .22,
	3: .04
}, U = [
	.25,
	.5,
	1,
	2,
	4,
	8
], Ce = {
	1: 8,
	2: 5,
	3: 3
}, we = 30, Te = .3, Ee = 4, W = 190, De = `
.ai-game--pole-balancer .pb-panels { display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: var(--ag-gap); }
.ai-game--pole-balancer .pb-panel { margin: 0; }
.ai-game--pole-balancer .pb-panel canvas { display: block; width: 100%; height: ${W}px; border-radius: var(--ag-radius); background: var(--ag-surface-2, #111a24); cursor: crosshair; touch-action: manipulation; }
.ai-game--pole-balancer .pb-name { margin: 6px 0 0; font-size: 14px; }
.ai-game--pole-balancer .pb-status { margin: 2px 0 0; font-size: 13px; color: var(--ag-muted); min-height: 2.6em; }
.ai-game--pole-balancer .pb-range { display: flex; flex-direction: column; gap: 2px; font-size: 13px; color: var(--ag-muted); }
.ai-game--pole-balancer .pb-range input { width: 11em; }
.ai-game--pole-balancer .pb-speed { min-width: 3.5em; text-align: center; }
.ai-game--pole-balancer .pb-you-buttons button { flex: 1; user-select: none; -webkit-user-select: none; touch-action: none; }
`, G = [
	{
		name: "Do nothing",
		key: "do nothing"
	},
	{
		name: "Random pushes",
		key: "random pushes"
	},
	{
		name: "Hand rule",
		key: "hand rule"
	},
	{
		name: "Control law",
		key: "control law"
	},
	{
		name: "Imitation",
		key: "imitation",
		model: "imitation"
	},
	{
		name: "Reinforcement learning",
		key: "reinforcement learning",
		model: "ppo"
	}
], K = "You";
function q(e, t) {
	return m.seeds[`${e}-${t}`];
}
function Oe(e, t, n) {
	let r = t ? q(t, n) : void 0;
	return p.results.find((t) => t.pilot === e && t.links === n && (t.seed ?? void 0) === r);
}
function ke(e) {
	return e === 1 ? "1 link" : `${e} links`;
}
function Ae(e) {
	return 120 / (e * H.link_length + .15);
}
function je(e, t, n, r) {
	let i = window.devicePixelRatio || 1, a = e.clientWidth || 260;
	e.width !== Math.round(a * i) && (e.width = Math.round(a * i), e.height = Math.round(W * i));
	let o = e.getContext("2d");
	if (!o) return;
	o.setTransform(i, 0, 0, i, 0, 0), o.clearRect(0, 0, a, W);
	let s = Ae(n), c = a / 2 / s, l = Math.max(-H.track_half_width - .3 + c, Math.min(H.track_half_width + .3 - c, t.state[0])), u = (e) => a / 2 + (e - l) * s, d = (e) => 156 - e * s, f = getComputedStyle(e), ee = f.getPropertyValue("--ag-ink").trim() || "#e6edf3", p = f.getPropertyValue("--ag-muted").trim() || "#8b98a5", m = f.getPropertyValue("--ag-accent").trim() || "#3b74b8", h = f.getPropertyValue("--ag-series-3").trim() || "#d9822b", g = t.downFor !== null;
	o.strokeStyle = p, o.lineWidth = 1, o.beginPath(), o.moveTo(u(-H.track_half_width), 156), o.lineTo(u(H.track_half_width), 156);
	for (let e = -H.track_half_width; e <= H.track_half_width + 1e-9; e += .5) {
		let t = Math.abs(Math.abs(e) - H.track_half_width) < 1e-9;
		o.moveTo(u(e), 156 - (t ? 10 : 0)), o.lineTo(u(e), 156 + (t ? 10 : 4));
	}
	o.stroke(), r !== 0 && (o.fillStyle = p, o.font = "12px system-ui, sans-serif", o.textAlign = r > 0 ? "left" : "right", o.fillText(r > 0 ? `wind ${r.toFixed(1)} N →` : `← wind ${(-r).toFixed(1)} N`, r > 0 ? 8 : a - 8, 16));
	let _ = ne(n, H, t.state), v = u(_[0][0]);
	o.globalAlpha = g ? .45 : 1, o.fillStyle = p, o.fillRect(v - 20, 144, 40, 12), o.strokeStyle = g ? h : ee, o.lineWidth = 4, o.lineCap = "round", o.beginPath(), o.moveTo(v, 150);
	for (let [e, t] of _.slice(1)) o.lineTo(u(e), d(t) - 6);
	o.stroke(), o.fillStyle = m;
	for (let [e, t] of _.slice(1)) o.beginPath(), o.arc(u(e), d(t) - 6, 5, 0, 2 * Math.PI), o.fill();
	if (!g && t.lastForce !== 0) {
		let e = t.lastForce / H.max_force * .8 * s;
		o.strokeStyle = m, o.lineWidth = 3, o.beginPath(), o.moveTo(v, 174), o.lineTo(v + e, 174), o.stroke();
	}
	o.globalAlpha = 1;
}
function Me(e, t) {
	return t === null ? e.downFor === null ? `Up for ${Math.floor(e.upFor)} s ${e.knocksTaken === 0 ? "and has taken no knocks yet" : `and has survived ${e.knocksSurvived} of ${e.knocksTaken} knocks`}${e.falls === 0 ? "" : `, after ${e.falls} fall${e.falls > 1 ? "s" : ""}`}.` : "It fell, so it starts again upright in a moment." : t;
}
function J(e, t = {}) {
	let n = e.ownerDocument;
	s(n, V, De);
	let r = be(e, V), i = new ve(t.modelBase ?? new URL(
		/* @vite-ignore */
		"./models/",
		import.meta.url
	)), a = /* @__PURE__ */ new Map(), o = 2, c, l = 1, u = !1, d = Se[o], f = !1, p = !1, h = Ce[o], g = /* @__PURE__ */ new Map(), _ = 0, v = performance.now(), y = 0, b = L("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Links on the pole"
	}), te = [
		1,
		2,
		3
	].map((e) => {
		let t = R(ke(e), () => Re(e), {
			class: "ag-tab",
			role: "tab"
		});
		return b.append(t), t;
	}), x = L("input", {
		type: "range",
		min: "0",
		step: "0.001",
		"aria-label": "Knock size"
	}), S = L("span", { class: "ag-numbers" }), C = L("input", {
		type: "range",
		min: "-4",
		max: String(Ee),
		step: "0.5",
		value: "0",
		"aria-label": "Wind"
	}), w = L("span", { class: "ag-numbers" }, "No wind"), T = he("Shaky sensors", !1);
	r.top.append(b, L("div", { class: "ag-row" }, R("Knock left", () => q(-1)), R("Knock right", () => q(1), { class: "ag-button ag-primary" }), L("label", { class: "pb-range" }, S, x), L("label", { class: "pb-range" }, w, C), T.wrap));
	let E = R("Pause", () => Y()), D = R("Step 0.05 s", () => X(), { "aria-label": "Move on 0.05 seconds" }), O = L("span", {
		class: "pb-speed ag-numbers",
		"aria-live": "polite"
	}, "1×"), k = R("Slower", () => J(-1)), A = R("Faster", () => J(1)), le = L("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Clock"
	}, E, D, k, O, A, R("Reset", () => c.reset())), j = L("div", { class: "pb-panels" }), M = [], de = L("div", { class: "ag-row pb-you-buttons ag-touch-only" }, W("Push left", (e) => f = e), W("Push right", (e) => p = e)), N = L("input", {
		type: "range",
		min: "0.5",
		max: String(we),
		step: "0.5",
		"aria-label": "Your push"
	}), P = L("span", { class: "ag-numbers" });
	function F(e) {
		h = e, N.value = String(e), P.textContent = `Your push of ${e} N`;
	}
	N.addEventListener("input", () => F(Number(N.value)));
	let fe = L("label", { class: "pb-range" }, P, N);
	for (let e of [...G.map((e) => e.name), K]) {
		let t = L("canvas", {
			role: "img",
			"aria-label": `${e} balancing the pole`
		}), n = L("p", {
			class: "pb-status",
			"aria-live": "off"
		}), r = L("figure", { class: "pb-panel" }, t, L("h4", { class: "pb-name" }, e), n);
		e === K && r.append(fe, de), t.addEventListener("pointerdown", (e) => {
			let n = c.panels[M.findIndex((e) => e.canvas === t)];
			if (!n) return;
			let [r] = ne(o, H, n.state).at(-1), i = t.getBoundingClientRect().left + t.clientWidth / 2 + (r - n.state[0]) * Ae(o);
			q(e.clientX < i ? 1 : -1);
		}), M.push({
			canvas: t,
			status: n
		}), j.append(r);
	}
	r.stage.append(le, j), r.side.append(ge("What you are seeing", L("p", {}, "Every panel is the same cart with the same 50 N motor, and every knock you give hits all of them at the same moment, so the only thing that differs is the pilot deciding how hard to push and which way."), L("p", {}, "The control law is worked out from the equations of motion, so it needed no training, and the two networks each trained for 5 million decisions, which is about 7 hours of simulated balancing."), L("p", { class: "ag-muted ag-keys-only" }, "Press A or D to knock the poles left or right and hold the arrow keys to push your own cart (the push builds up over 0.3 s, and the slider under your panel sets how hard), and space pauses the clock."), L("p", { class: "ag-muted ag-touch-only" }, "Tap a panel to knock every pole away from where you tapped, and hold the buttons under your panel to push your own cart.")));
	let I = L("div", { class: "ag-chart-box" }), z = L("p", {});
	r.wide.append(_e("Biggest knock each pilot survives, as a share of the control law's", I, z));
	let B = () => {};
	function W(e, t) {
		let n = R(e, () => {});
		n.addEventListener("pointerdown", (e) => {
			e.preventDefault(), t(!0);
		});
		for (let e of [
			"pointerup",
			"pointerleave",
			"pointercancel"
		]) n.addEventListener(e, () => t(!1));
		return n;
	}
	function q(e) {
		c.knock(e * d);
	}
	function J(e) {
		let t = Math.max(0, Math.min(U.length - 1, U.indexOf(l) + e));
		l = U[t], O.textContent = `${l}×`, k.disabled = t === 0, A.disabled = t === U.length - 1;
	}
	function Y() {
		u = !u, E.textContent = u ? "Play" : "Pause", D.disabled = !u;
	}
	function X() {
		for (let e = 0; e < Math.round(.05 / c.decisionTime); e++) Fe();
	}
	function Pe() {
		let e = 0, t = H.step * H.steps_per_decision / Te;
		return () => {
			let n = !!p - +!!f;
			return e = n > e ? Math.min(n, e + t) : Math.max(n, e - t), e * h;
		};
	}
	function Fe() {
		c.tick();
	}
	function Ie() {
		let e = Oe("control law", void 0, o).median, t = G.map((t, n) => {
			let r = Oe(t.key, "model" in t ? t.model : void 0, o), i = r ? Math.round(100 * r.median / e) : 0;
			return {
				label: t.name,
				value: i,
				note: r ? `${r.median.toFixed(3)} N s (${i}%)` : "not measured",
				colour: `var(--ag-series-${n % 4 + 1})`
			};
		});
		B(), B = me(I, (e) => pe(t, Math.max(100, ...t.map((e) => e.value)), { width: e })), z.textContent = Ne[o];
	}
	async function Le() {
		for (let e of G) {
			if (!("model" in e)) continue;
			let t = `${e.model}-${o}`, n = o, r = a.get(t);
			if (r) c.setPilot(e.name, r);
			else try {
				let r = await i.entry(t);
				g.set(e.name, `Loading the network (${ye(r.bytes)}).`);
				let s = ce(await i.load(t, (e) => JSON.parse(new TextDecoder().decode(e))));
				a.set(t, s), g.delete(e.name), n === o && c.setPilot(e.name, s);
			} catch (t) {
				g.set(e.name, `The network could not load, so this panel is idle. ${t instanceof Error ? t.message : ""}`);
			}
		}
	}
	function Re(e) {
		o = e, te.forEach((t, n) => t.setAttribute("aria-selected", String(n + 1 === e)));
		let t = ie(e);
		c = new ue(e, H, [
			{
				name: "Do nothing",
				pilot: re
			},
			{
				name: "Random pushes",
				pilot: ae(H.max_force, t)
			},
			{
				name: "Hand rule",
				pilot: oe(e, H.link_length, m.handRule)
			},
			{
				name: "Control law",
				pilot: se(m.gains[String(e)])
			},
			{
				name: "Imitation",
				pilot: null
			},
			{
				name: "Reinforcement learning",
				pilot: null
			},
			{
				name: K,
				pilot: Pe()
			}
		]), c.wind = Number(C.value), c.noise = T.input.checked;
		let n = m.upperBracket[e - 1];
		x.max = String(n), d = Se[e], F(Ce[e]), x.value = String(d), S.textContent = `Knock of ${d.toFixed(3)} N s`, g.clear(), Le(), Ie();
	}
	x.addEventListener("input", () => {
		d = Number(x.value), S.textContent = `Knock of ${d.toFixed(3)} N s`;
	}), C.addEventListener("input", () => {
		c.wind = Number(C.value), w.textContent = c.wind === 0 ? "No wind" : `Wind of ${Math.abs(c.wind).toFixed(1)} N ${c.wind > 0 ? "to the right" : "to the left"}`;
	}), T.input.addEventListener("change", () => c.noise = T.input.checked);
	let Z = /* @__PURE__ */ new Map(), Q = (t) => {
		let r = t.type === "keydown", i = n.activeElement;
		if (i !== null && e.contains(i) || ee(e)) {
			if (t.key === "ArrowLeft") f = r;
			else if (t.key === "ArrowRight") p = r;
			else if (r && !Z.get(t.key) && (t.key === "a" || t.key === "A")) q(-1);
			else if (r && !Z.get(t.key) && (t.key === "d" || t.key === "D")) q(1);
			else if (r && t.key === " " && !(i instanceof HTMLButtonElement)) Y();
			else return;
			Z.set(t.key, r), t.preventDefault();
		}
	};
	n.addEventListener("keydown", Q), n.addEventListener("keyup", Q);
	function $(e) {
		let t = Math.min(.1, (e - v) / 1e3);
		if (v = e, !u) for (_ += t * l; _ >= c.decisionTime;) Fe(), _ -= c.decisionTime;
		c.panels.forEach((e, t) => {
			let n = M[t];
			je(n.canvas, e, o, c.wind);
			let r = Me(e, g.get(e.name) ?? null);
			n.status.textContent !== r && (n.status.textContent = r);
		}), y = requestAnimationFrame($);
	}
	return J(0), D.disabled = !0, Re(2), y = requestAnimationFrame($), { destroy: () => {
		cancelAnimationFrame(y), B(), n.removeEventListener("keydown", Q), n.removeEventListener("keyup", Q), xe(e, V);
	} };
}
var Ne = {
	1: "With 1 link the control law takes the biggest knock at 1.15 N s, and the network copying it matches it almost exactly, while the hand rule manages about 60% of it and reinforcement learning between 27 and 44% over my three training runs, since its pole sways a little and its cart drifts.",
	2: "With 2 links reinforcement learning takes a bigger knock than the control law on all three of my training runs, between 45 and 76% more, and I think that is because a big knock pushes the pole into the motor's 50 N limit, where the control law's straight-line model no longer holds and the network has learned to do better. The hand rule cannot hold 2 links even without a knock.",
	3: "With 3 links the control law takes the biggest knock again, though only 0.062 N s, and the network copying it gets to 94% of that while reinforcement learning reaches between 35 and 81% depending on the training run. Each extra link makes the pole fall faster when left alone, so every pilot's margin shrinks."
}, Y = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), X = u(V, (e, t) => J(e, {
	modelBase: Y,
	...t
}));
export { X as mount };
