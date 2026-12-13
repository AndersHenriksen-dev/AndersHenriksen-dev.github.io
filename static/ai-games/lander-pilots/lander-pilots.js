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
function p(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (l.has(n) && f(n)) return n === e;
	return !1;
}
var m = {
	flights: 1e3,
	cells: [
		{
			pilot: "free fall",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 923,
			lost: 77,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 202,
			lost: 798,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 953,
			low: .9380597525405758,
			high: .9644730773401544,
			crashed: 30,
			lost: 10,
			timeout: 7,
			touchdown_speed: 1.0569769830144933,
			fuel_used: 5.44185984087739
		},
		{
			pilot: "imitation",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 971,
			low: .958661377168108,
			high: .9797336843635122,
			crashed: 11,
			lost: 11,
			timeout: 7,
			touchdown_speed: 1.0679995794691768,
			fuel_used: 5.47506977822837
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 953,
			low: .9380597525405758,
			high: .9644730773401544,
			crashed: 42,
			lost: 5,
			timeout: 0,
			touchdown_speed: 1.6153677138009033,
			fuel_used: 4.202106138050542
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 111,
			low: .09299890611775587,
			high: .131978420982456,
			crashed: 703,
			lost: 138,
			timeout: 48,
			touchdown_speed: 1.018174733897371,
			fuel_used: 9.843256766898472
		},
		{
			pilot: "reinforcement",
			test_set: "held-out hills",
			flights: 1e3,
			landed: 179,
			low: .15648172434680807,
			high: .20397514454565469,
			crashed: 748,
			lost: 68,
			timeout: 5,
			touchdown_speed: .9929754053928769,
			fuel_used: 9.198656643480064
		},
		{
			pilot: "free fall",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 991,
			lost: 9,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 642,
			lost: 358,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 1e3,
			low: .9961731014136095,
			high: 1,
			crashed: 0,
			lost: 0,
			timeout: 0,
			touchdown_speed: 1.013639633109536,
			fuel_used: 10.972115774509632
		},
		{
			pilot: "imitation",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 955,
			low: .940316857129231,
			high: .9662006651571536,
			crashed: 45,
			lost: 0,
			timeout: 0,
			touchdown_speed: 1.1624753850711411,
			fuel_used: 10.95049087651667
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 276,
			low: .2491906205347866,
			high: .3045238300319165,
			crashed: 720,
			lost: 4,
			timeout: 0,
			touchdown_speed: 1.778899207550207,
			fuel_used: 6.10956469079493
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 27,
			low: .018621256649289826,
			high: .03899898941343562,
			crashed: 948,
			lost: 25,
			timeout: 0,
			touchdown_speed: 1.4141740173000685,
			fuel_used: 14.98455258293974
		},
		{
			pilot: "reinforcement",
			test_set: "gravity 4 to 8",
			flights: 1e3,
			landed: 346,
			low: .31715614268933207,
			high: .37602254207527624,
			crashed: 652,
			lost: 2,
			timeout: 0,
			touchdown_speed: 1.4276192351601285,
			fuel_used: 16.58288099799833
		},
		{
			pilot: "free fall",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 841,
			lost: 159,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 43,
			lost: 957,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 508,
			low: .4770423632544587,
			high: .5388964063681592,
			crashed: 113,
			lost: 203,
			timeout: 176,
			touchdown_speed: 1.1555553132033227,
			fuel_used: 2.477569334186416
		},
		{
			pilot: "imitation",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 515,
			low: .48402549947806195,
			high: .5458596935643463,
			crashed: 72,
			lost: 220,
			timeout: 193,
			touchdown_speed: 1.189109660202964,
			fuel_used: 2.6475071023648744
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 479,
			low: .44817658770904456,
			high: .5099841420315839,
			crashed: 480,
			lost: 41,
			timeout: 0,
			touchdown_speed: 1.477654603970909,
			fuel_used: 2.207307835691501
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 26,
			low: .01780381535792082,
			high: .0378240845019774,
			crashed: 415,
			lost: 324,
			timeout: 235,
			touchdown_speed: .5047629132291898,
			fuel_used: 3.6443661585421507
		},
		{
			pilot: "reinforcement",
			test_set: "gravity 0.5 to 1",
			flights: 1e3,
			landed: 38,
			low: .027808845539615407,
			high: .05172720875420944,
			crashed: 667,
			lost: 235,
			timeout: 60,
			touchdown_speed: .8041172226397615,
			fuel_used: 2.0690177697531418
		},
		{
			pilot: "free fall",
			test_set: "canyons",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 977,
			lost: 23,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "canyons",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "canyons",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 279,
			lost: 721,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "canyons",
			flights: 1e3,
			landed: 980,
			low: .9693097584861028,
			high: .9870164188709625,
			crashed: 8,
			lost: 8,
			timeout: 4,
			touchdown_speed: 1.0432204682625732,
			fuel_used: 5.049684622573166
		},
		{
			pilot: "imitation",
			test_set: "canyons",
			flights: 1e3,
			landed: 988,
			low: .9791425260718425,
			high: .9931224209078404,
			crashed: 1,
			lost: 7,
			timeout: 4,
			touchdown_speed: 1.0598275371416856,
			fuel_used: 5.170530820203011
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "canyons",
			flights: 1e3,
			landed: 954,
			low: .9391874888881304,
			high: .9653376871954269,
			crashed: 39,
			lost: 7,
			timeout: 0,
			touchdown_speed: 1.6729264065381386,
			fuel_used: 4.6132206220856515
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "canyons",
			flights: 1e3,
			landed: 52,
			low: .039872841792417534,
			high: .06755605934098838,
			crashed: 898,
			lost: 50,
			timeout: 0,
			touchdown_speed: .9055662495121163,
			fuel_used: 9.198715276227757
		},
		{
			pilot: "reinforcement",
			test_set: "canyons",
			flights: 1e3,
			landed: 184,
			low: .16120829439661352,
			high: .20921030550998534,
			crashed: 783,
			lost: 33,
			timeout: 0,
			touchdown_speed: 1.0971425948852687,
			fuel_used: 10.467216748857021
		},
		{
			pilot: "free fall",
			test_set: "spires",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 945,
			lost: 55,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "spires",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "spires",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 243,
			lost: 757,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "spires",
			flights: 1e3,
			landed: 943,
			low: .9268626022720123,
			high: .9557467655804457,
			crashed: 39,
			lost: 14,
			timeout: 4,
			touchdown_speed: 1.0465131901923435,
			fuel_used: 5.477300463454156
		},
		{
			pilot: "imitation",
			test_set: "spires",
			flights: 1e3,
			landed: 940,
			low: .9235285893693421,
			high: .9531037398746343,
			crashed: 43,
			lost: 13,
			timeout: 4,
			touchdown_speed: 1.0555634194475572,
			fuel_used: 5.464814880991355
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "spires",
			flights: 1e3,
			landed: 910,
			low: .8906578220441299,
			high: .92620412111503,
			crashed: 82,
			lost: 8,
			timeout: 0,
			touchdown_speed: 1.6493109635191896,
			fuel_used: 4.393225993596837
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "spires",
			flights: 1e3,
			landed: 83,
			low: .06745476337992819,
			high: .10173687004112154,
			crashed: 791,
			lost: 102,
			timeout: 24,
			touchdown_speed: 1.0575415035678872,
			fuel_used: 10.043470856532542
		},
		{
			pilot: "reinforcement",
			test_set: "spires",
			flights: 1e3,
			landed: 167,
			low: .1451661838787161,
			high: .19138253057982002,
			crashed: 774,
			lost: 58,
			timeout: 1,
			touchdown_speed: 1.0090636969809734,
			fuel_used: 9.980363732395457
		},
		{
			pilot: "free fall",
			test_set: "hand-made",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 960,
			lost: 40,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "full burn",
			test_set: "hand-made",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 0,
			lost: 1e3,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "random",
			test_set: "hand-made",
			flights: 1e3,
			landed: 0,
			low: 0,
			high: .003826898586390522,
			crashed: 213,
			lost: 787,
			timeout: 0,
			touchdown_speed: null,
			fuel_used: null
		},
		{
			pilot: "control rule",
			test_set: "hand-made",
			flights: 1e3,
			landed: 921,
			low: .9026247164327947,
			high: .9361530349574647,
			crashed: 57,
			lost: 18,
			timeout: 4,
			touchdown_speed: 1.055914836901295,
			fuel_used: 5.182864437793376
		},
		{
			pilot: "imitation",
			test_set: "hand-made",
			flights: 1e3,
			landed: 927,
			low: .9091906155334873,
			high: .9415412130737354,
			crashed: 50,
			lost: 20,
			timeout: 3,
			touchdown_speed: 1.0667196476131189,
			fuel_used: 5.198926486718572
		},
		{
			pilot: "reinforcement (100M)",
			test_set: "hand-made",
			flights: 1e3,
			landed: 878,
			low: .8562552888972927,
			high: .8968515757713962,
			crashed: 118,
			lost: 4,
			timeout: 0,
			touchdown_speed: 1.6022330748029125,
			fuel_used: 4.169088364646628
		},
		{
			pilot: "reinforcement (seed1)",
			test_set: "hand-made",
			flights: 1e3,
			landed: 81,
			low: .06564936712410993,
			high: .09955757389128536,
			crashed: 721,
			lost: 94,
			timeout: 104,
			touchdown_speed: 1.1880115833037568,
			fuel_used: 10.573477657386738
		},
		{
			pilot: "reinforcement",
			test_set: "hand-made",
			flights: 1e3,
			landed: 159,
			low: .13764593437383232,
			high: .18296401046208605,
			crashed: 793,
			lost: 44,
			timeout: 4,
			touchdown_speed: .9975942693478468,
			fuel_used: 9.55141163184278
		}
	],
	gaps: [
		{
			test_set: "held-out hills",
			points: -77.4,
			low: -79.99357031734074,
			high: -74.80642968265926
		},
		{
			test_set: "gravity 4 to 8",
			points: -65.4,
			low: -68.34985216100262,
			high: -62.450147838997395
		},
		{
			test_set: "gravity 0.5 to 1",
			points: -47,
			low: -50.094996705104,
			high: -43.905003294896
		},
		{
			test_set: "canyons",
			points: -79.60000000000001,
			low: -82.09887737436877,
			high: -77.10112262563123
		},
		{
			test_set: "spires",
			points: -77.60000000000001,
			low: -80.18540269418347,
			high: -75.01459730581655
		},
		{
			test_set: "hand-made",
			points: -76.2,
			low: -78.84082298574555,
			high: -73.55917701425444
		}
	],
	curves: {
		imitation: [
			{
				steps: 0,
				rate: 0
			},
			{
				steps: 500224,
				rate: .128
			},
			{
				steps: 0xf4400,
				rate: .418
			},
			{
				steps: 1500672,
				rate: .358
			},
			{
				steps: 2000896,
				rate: .426
			},
			{
				steps: 2501120,
				rate: .932
			},
			{
				steps: 3001344,
				rate: .97
			},
			{
				steps: 3501568,
				rate: .974
			},
			{
				steps: 4001792,
				rate: .988
			},
			{
				steps: 4502016,
				rate: .984
			},
			{
				steps: 5002240,
				rate: .982
			},
			{
				steps: 5502464,
				rate: .982
			},
			{
				steps: 6002688,
				rate: .976
			},
			{
				steps: 6502912,
				rate: .978
			},
			{
				steps: 7003136,
				rate: .976
			},
			{
				steps: 7503360,
				rate: .974
			},
			{
				steps: 8003584,
				rate: .97
			},
			{
				steps: 8503808,
				rate: .97
			},
			{
				steps: 9004032,
				rate: .97
			},
			{
				steps: 9504256,
				rate: .974
			},
			{
				steps: 0x98a800,
				rate: .974
			},
			{
				steps: 0xa04a00,
				rate: .97
			},
			{
				steps: 0xa7ec00,
				rate: .974
			},
			{
				steps: 0xaf8e00,
				rate: .97
			},
			{
				steps: 0xb73000,
				rate: .978
			},
			{
				steps: 0xbed200,
				rate: .974
			},
			{
				steps: 0xc67400,
				rate: .976
			},
			{
				steps: 0xce1600,
				rate: .976
			},
			{
				steps: 0xd5b800,
				rate: .978
			},
			{
				steps: 0xdd5a00,
				rate: .98
			},
			{
				steps: 0xe4fc00,
				rate: .97
			},
			{
				steps: 0xec9e00,
				rate: .98
			},
			{
				steps: 0xf44000,
				rate: .982
			},
			{
				steps: 0xfbe200,
				rate: .972
			},
			{
				steps: 17007616,
				rate: .974
			},
			{
				steps: 17507840,
				rate: .97
			},
			{
				steps: 18008064,
				rate: .974
			},
			{
				steps: 18508288,
				rate: .968
			},
			{
				steps: 19008512,
				rate: .978
			},
			{
				steps: 19508736,
				rate: .98
			},
			{
				steps: 20008960,
				rate: .97
			}
		],
		reinforcement: [
			{
				steps: 0,
				rate: 0
			},
			{
				steps: 524288,
				rate: 0
			},
			{
				steps: 0xf8000,
				rate: 0
			},
			{
				steps: 1507328,
				rate: 0
			},
			{
				steps: 2031616,
				rate: 0
			},
			{
				steps: 2523136,
				rate: 0
			},
			{
				steps: 3014656,
				rate: 0
			},
			{
				steps: 3506176,
				rate: 0
			},
			{
				steps: 4030464,
				rate: 0
			},
			{
				steps: 4521984,
				rate: 0
			},
			{
				steps: 5013504,
				rate: .022
			},
			{
				steps: 5505024,
				rate: .032
			},
			{
				steps: 6029312,
				rate: .094
			},
			{
				steps: 6520832,
				rate: .098
			},
			{
				steps: 7012352,
				rate: .08
			},
			{
				steps: 7503872,
				rate: .118
			},
			{
				steps: 8028160,
				rate: .02
			},
			{
				steps: 8519680,
				rate: .056
			},
			{
				steps: 9011200,
				rate: .148
			},
			{
				steps: 9502720,
				rate: .164
			},
			{
				steps: 0x990000,
				rate: .228
			},
			{
				steps: 0xa08000,
				rate: .208
			},
			{
				steps: 0xa80000,
				rate: .228
			},
			{
				steps: 0xaf8000,
				rate: .25
			},
			{
				steps: 0xb78000,
				rate: .194
			},
			{
				steps: 0xbf0000,
				rate: .178
			},
			{
				steps: 0xc68000,
				rate: .048
			},
			{
				steps: 0xce0000,
				rate: .154
			},
			{
				steps: 0xd60000,
				rate: .086
			},
			{
				steps: 0xdd8000,
				rate: .166
			},
			{
				steps: 0xe50000,
				rate: .176
			},
			{
				steps: 0xed0000,
				rate: .146
			},
			{
				steps: 0xf48000,
				rate: .144
			},
			{
				steps: 0xfc0000,
				rate: .084
			},
			{
				steps: 17006592,
				rate: .082
			},
			{
				steps: 17530880,
				rate: .068
			},
			{
				steps: 18022400,
				rate: .082
			},
			{
				steps: 18513920,
				rate: .082
			},
			{
				steps: 19005440,
				rate: .146
			},
			{
				steps: 19529728,
				rate: .178
			},
			{
				steps: 20021248,
				rate: .172
			}
		],
		"reinforcement-100M": [
			{
				steps: 0,
				rate: 0
			},
			{
				steps: 524288,
				rate: 0
			},
			{
				steps: 0xf8000,
				rate: 0
			},
			{
				steps: 1507328,
				rate: 0
			},
			{
				steps: 2031616,
				rate: 0
			},
			{
				steps: 2523136,
				rate: 0
			},
			{
				steps: 3014656,
				rate: .014
			},
			{
				steps: 3506176,
				rate: .026
			},
			{
				steps: 4030464,
				rate: .02
			},
			{
				steps: 4521984,
				rate: .044
			},
			{
				steps: 5013504,
				rate: .05
			},
			{
				steps: 5505024,
				rate: .074
			},
			{
				steps: 6029312,
				rate: .06
			},
			{
				steps: 6520832,
				rate: .066
			},
			{
				steps: 7012352,
				rate: .094
			},
			{
				steps: 7503872,
				rate: .112
			},
			{
				steps: 8028160,
				rate: .136
			},
			{
				steps: 8519680,
				rate: .144
			},
			{
				steps: 9011200,
				rate: .166
			},
			{
				steps: 9502720,
				rate: .18
			},
			{
				steps: 0x990000,
				rate: .216
			},
			{
				steps: 0xa08000,
				rate: .198
			},
			{
				steps: 0xa80000,
				rate: .222
			},
			{
				steps: 0xaf8000,
				rate: .164
			},
			{
				steps: 0xb78000,
				rate: .076
			},
			{
				steps: 0xbf0000,
				rate: .1
			},
			{
				steps: 0xc68000,
				rate: .104
			},
			{
				steps: 0xce0000,
				rate: .114
			},
			{
				steps: 0xd60000,
				rate: .104
			},
			{
				steps: 0xdd8000,
				rate: .092
			},
			{
				steps: 0xe50000,
				rate: .138
			},
			{
				steps: 0xed0000,
				rate: .262
			},
			{
				steps: 0xf48000,
				rate: .29
			},
			{
				steps: 0xfc0000,
				rate: .328
			},
			{
				steps: 17006592,
				rate: .328
			},
			{
				steps: 17530880,
				rate: .326
			},
			{
				steps: 18022400,
				rate: .304
			},
			{
				steps: 18513920,
				rate: .27
			},
			{
				steps: 19005440,
				rate: .284
			},
			{
				steps: 19529728,
				rate: .282
			},
			{
				steps: 20021248,
				rate: .266
			},
			{
				steps: 20512768,
				rate: .258
			},
			{
				steps: 21004288,
				rate: .23
			},
			{
				steps: 21528576,
				rate: .268
			},
			{
				steps: 22020096,
				rate: .266
			},
			{
				steps: 22511616,
				rate: .26
			},
			{
				steps: 23003136,
				rate: .258
			},
			{
				steps: 23527424,
				rate: .224
			},
			{
				steps: 24018944,
				rate: .214
			},
			{
				steps: 24510464,
				rate: .266
			},
			{
				steps: 25001984,
				rate: .366
			},
			{
				steps: 25526272,
				rate: .364
			},
			{
				steps: 26017792,
				rate: .49
			},
			{
				steps: 26509312,
				rate: .51
			},
			{
				steps: 27000832,
				rate: .366
			},
			{
				steps: 27525120,
				rate: .328
			},
			{
				steps: 28016640,
				rate: .25
			},
			{
				steps: 28508160,
				rate: .292
			},
			{
				steps: 29032448,
				rate: .4
			},
			{
				steps: 29523968,
				rate: .322
			},
			{
				steps: 30015488,
				rate: .438
			},
			{
				steps: 30507008,
				rate: .354
			},
			{
				steps: 31031296,
				rate: .53
			},
			{
				steps: 31522816,
				rate: .432
			},
			{
				steps: 32014336,
				rate: .49
			},
			{
				steps: 32505856,
				rate: .49
			},
			{
				steps: 33030144,
				rate: .532
			},
			{
				steps: 33521664,
				rate: .558
			},
			{
				steps: 34013184,
				rate: .626
			},
			{
				steps: 34504704,
				rate: .466
			},
			{
				steps: 35028992,
				rate: .65
			},
			{
				steps: 35520512,
				rate: .71
			},
			{
				steps: 36012032,
				rate: .728
			},
			{
				steps: 36503552,
				rate: .664
			},
			{
				steps: 37027840,
				rate: .696
			},
			{
				steps: 37519360,
				rate: .766
			},
			{
				steps: 38010880,
				rate: .746
			},
			{
				steps: 38502400,
				rate: .682
			},
			{
				steps: 39026688,
				rate: .574
			},
			{
				steps: 39518208,
				rate: .664
			},
			{
				steps: 40009728,
				rate: .744
			},
			{
				steps: 40501248,
				rate: .69
			},
			{
				steps: 41025536,
				rate: .724
			},
			{
				steps: 41517056,
				rate: .66
			},
			{
				steps: 42008576,
				rate: .714
			},
			{
				steps: 42500096,
				rate: .702
			},
			{
				steps: 43024384,
				rate: .764
			},
			{
				steps: 43515904,
				rate: .688
			},
			{
				steps: 44007424,
				rate: .726
			},
			{
				steps: 44531712,
				rate: .754
			},
			{
				steps: 45023232,
				rate: .768
			},
			{
				steps: 45514752,
				rate: .734
			},
			{
				steps: 46006272,
				rate: .71
			},
			{
				steps: 46530560,
				rate: .726
			},
			{
				steps: 47022080,
				rate: .706
			},
			{
				steps: 47513600,
				rate: .73
			},
			{
				steps: 48005120,
				rate: .788
			},
			{
				steps: 48529408,
				rate: .788
			},
			{
				steps: 49020928,
				rate: .764
			},
			{
				steps: 49512448,
				rate: .786
			},
			{
				steps: 50003968,
				rate: .72
			},
			{
				steps: 50528256,
				rate: .786
			},
			{
				steps: 51019776,
				rate: .82
			},
			{
				steps: 51511296,
				rate: .848
			},
			{
				steps: 52002816,
				rate: .848
			},
			{
				steps: 52527104,
				rate: .808
			},
			{
				steps: 53018624,
				rate: .78
			},
			{
				steps: 53510144,
				rate: .852
			},
			{
				steps: 54001664,
				rate: .866
			},
			{
				steps: 54525952,
				rate: .866
			},
			{
				steps: 55017472,
				rate: .812
			},
			{
				steps: 55508992,
				rate: .858
			},
			{
				steps: 56000512,
				rate: .886
			},
			{
				steps: 56524800,
				rate: .86
			},
			{
				steps: 57016320,
				rate: .846
			},
			{
				steps: 57507840,
				rate: .894
			},
			{
				steps: 58032128,
				rate: .816
			},
			{
				steps: 58523648,
				rate: .892
			},
			{
				steps: 59015168,
				rate: .878
			},
			{
				steps: 59506688,
				rate: .892
			},
			{
				steps: 60030976,
				rate: .84
			},
			{
				steps: 60522496,
				rate: .916
			},
			{
				steps: 61014016,
				rate: .826
			},
			{
				steps: 61505536,
				rate: .882
			},
			{
				steps: 62029824,
				rate: .852
			},
			{
				steps: 62521344,
				rate: .904
			},
			{
				steps: 63012864,
				rate: .84
			},
			{
				steps: 63504384,
				rate: .878
			},
			{
				steps: 64028672,
				rate: .922
			},
			{
				steps: 64520192,
				rate: .906
			},
			{
				steps: 65011712,
				rate: .856
			},
			{
				steps: 65503232,
				rate: .9
			},
			{
				steps: 66027520,
				rate: .854
			},
			{
				steps: 66519040,
				rate: .924
			},
			{
				steps: 67010560,
				rate: .906
			},
			{
				steps: 67502080,
				rate: .946
			},
			{
				steps: 68026368,
				rate: .912
			},
			{
				steps: 68517888,
				rate: .938
			},
			{
				steps: 69009408,
				rate: .916
			},
			{
				steps: 69500928,
				rate: .894
			},
			{
				steps: 70025216,
				rate: .936
			},
			{
				steps: 70516736,
				rate: .916
			},
			{
				steps: 71008256,
				rate: .928
			},
			{
				steps: 71532544,
				rate: .938
			},
			{
				steps: 72024064,
				rate: .934
			},
			{
				steps: 72515584,
				rate: .962
			},
			{
				steps: 73007104,
				rate: .96
			},
			{
				steps: 73531392,
				rate: .948
			},
			{
				steps: 74022912,
				rate: .95
			},
			{
				steps: 74514432,
				rate: .96
			},
			{
				steps: 75005952,
				rate: .942
			},
			{
				steps: 75530240,
				rate: .954
			},
			{
				steps: 76021760,
				rate: .934
			},
			{
				steps: 76513280,
				rate: .952
			},
			{
				steps: 77004800,
				rate: .962
			},
			{
				steps: 77529088,
				rate: .974
			},
			{
				steps: 78020608,
				rate: .956
			},
			{
				steps: 78512128,
				rate: .938
			},
			{
				steps: 79003648,
				rate: .958
			},
			{
				steps: 79527936,
				rate: .962
			},
			{
				steps: 80019456,
				rate: .95
			},
			{
				steps: 80510976,
				rate: .946
			},
			{
				steps: 81002496,
				rate: .946
			},
			{
				steps: 81526784,
				rate: .936
			},
			{
				steps: 82018304,
				rate: .94
			},
			{
				steps: 82509824,
				rate: .96
			},
			{
				steps: 83001344,
				rate: .956
			},
			{
				steps: 83525632,
				rate: .964
			},
			{
				steps: 84017152,
				rate: .976
			},
			{
				steps: 84508672,
				rate: .97
			},
			{
				steps: 85000192,
				rate: .96
			},
			{
				steps: 85524480,
				rate: .97
			},
			{
				steps: 86016e3,
				rate: .98
			},
			{
				steps: 86507520,
				rate: .974
			},
			{
				steps: 87031808,
				rate: .974
			},
			{
				steps: 87523328,
				rate: .958
			},
			{
				steps: 88014848,
				rate: .978
			},
			{
				steps: 88506368,
				rate: .98
			},
			{
				steps: 89030656,
				rate: .976
			},
			{
				steps: 89522176,
				rate: .98
			},
			{
				steps: 90013696,
				rate: .952
			},
			{
				steps: 90505216,
				rate: .968
			},
			{
				steps: 91029504,
				rate: .97
			},
			{
				steps: 91521024,
				rate: .97
			},
			{
				steps: 92012544,
				rate: .96
			},
			{
				steps: 92504064,
				rate: .966
			},
			{
				steps: 93028352,
				rate: .97
			},
			{
				steps: 93519872,
				rate: .948
			},
			{
				steps: 94011392,
				rate: .962
			},
			{
				steps: 94502912,
				rate: .954
			},
			{
				steps: 95027200,
				rate: .972
			},
			{
				steps: 95518720,
				rate: .964
			},
			{
				steps: 96010240,
				rate: .956
			},
			{
				steps: 96501760,
				rate: .942
			},
			{
				steps: 97026048,
				rate: .97
			},
			{
				steps: 97517568,
				rate: .938
			},
			{
				steps: 98009088,
				rate: .962
			},
			{
				steps: 98500608,
				rate: .966
			},
			{
				steps: 99024896,
				rate: .96
			},
			{
				steps: 99516416,
				rate: .966
			},
			{
				steps: 0x5f60000,
				rate: .96
			}
		]
	}
}, h = "http://www.w3.org/2000/svg", g = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, _ = 6.2;
function v(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function y(e) {
	return Math.ceil(e.length * _);
}
function b(e, t) {
	let n = document.createElementNS(h, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function x(e, t, n, r = "start") {
	let i = b("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function S(e, t) {
	let n = b("title", {});
	return n.textContent = t, e.append(n), e;
}
function C(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + y(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function ee(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = C(e.map((e) => e.name), g.left, o - g.right), l = b("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - g.left - g.right, h = s - g.top - g.bottom, _ = (e) => g.left + e / f * m, y = (e) => g.top + h - e / p * h;
	return l.append(b("line", {
		x1: g.left,
		y1: g.top + h,
		x2: o - g.right,
		y2: g.top + h,
		stroke: "var(--ag-line)"
	}), b("line", {
		x1: g.left,
		y1: g.top,
		x2: g.left,
		y2: g.top + h,
		stroke: "var(--ag-line)"
	}), x(g.left - 4, g.top + 8, String(Math.round(p)), "end"), x(g.left - 4, g.top + h, "0", "end"), x(o - g.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(x(g.left + 4, g.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? v(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${_(e).toFixed(1)},${y(t).toFixed(1)}`).join("");
			l.append(b("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = b("circle", {
					cx: _(t).toFixed(1),
					cy: y(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(S(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(b("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), x(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function te(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => y(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => y(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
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
function ne(e, t, n = {}) {
	let r = n.width ?? 320, i = b("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = te(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? v(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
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
		i.append(x(a.labelEnd, n + 14, e.label, "end"), S(b("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), x(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function re(e, t) {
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
function w(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function T(e, t, n = {}) {
	let r = w("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
function ie(e, ...t) {
	return w("section", { class: "ag-panel" }, w("h3", { class: "ag-panel-title" }, e), ...t);
}
function ae(e, ...t) {
	return w("figure", { class: "ag-figure" }, w("h4", { class: "ag-figure-title" }, e), ...t);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function E(e) {
	"@babel/helpers - typeof";
	return E = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, E(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function oe(e, t) {
	if (E(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (E(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function se(e) {
	var t = oe(e, "string");
	return E(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function D(e, t, n) {
	return (t = se(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var ce = class {
	constructor(e, t = (...e) => fetch(...e)) {
		D(this, "base", void 0), D(this, "fetcher", void 0), D(this, "manifestPromise", null), D(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function le(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function ue(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: w("div", { class: "ag-top" }),
		stage: w("div", { class: "ag-stage" }),
		side: w("div", { class: "ag-side" }),
		wide: w("div", { class: "ag-wide" }),
		live: w("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, w("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function de(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/shell/trophies.ts
var fe = 200;
function O(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, fe)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function pe(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var me = class {
	constructor(e, t) {
		D(this, "storage", void 0), D(this, "key", void 0), D(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = O(n);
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
}, k = "http://www.w3.org/2000/svg", he = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function ge(e) {
	let t = e.createElementNS(k, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(k, "path");
	return n.setAttribute("d", he), t.append(n), t;
}
var _e = "\n.ai-game .ag-trophies { list-style: none; margin: 6px 0 8px; padding: 0; display: flex; flex-direction: column; gap: 4px; }\n.ai-game .ag-trophy { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ag-muted); }\n.ai-game .ag-trophy-cup { width: 20px; height: 20px; flex: none; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game .ag-trophy.ag-won { color: var(--ag-ink); }\n.ai-game .ag-trophy.ag-won .ag-trophy-cup { fill: var(--ag-warn); stroke: var(--ag-warn); }\n";
function ve(e) {
	e.getElementById("ag-trophy-css") || e.head.append(w("style", { id: "ag-trophy-css" }, _e));
}
function ye(e, t, n, r) {
	ve(e);
	let i = w("p", { class: "ag-muted" }), a = w("ul", { class: "ag-trophies" }), o = n.map((t) => {
		let n = w("span", { class: "ag-sr-only" }), r = w("li", { class: "ag-trophy" }, ge(e), w("span", {}, t.label), n);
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
		element: ie("Trophies", i, a, w("p", { class: "ag-muted" }, `${r} Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.`)),
		refresh: s
	};
}
// src/lander/setup.ts
var A = {
	terrain: {
		width: 200,
		points: 41,
		pad_segments: [3, 6],
		pad_margin: 2,
		hills: {
			base: [10, 30],
			waves: 3,
			amplitude: [3, 12],
			wavelength: [30, 160]
		},
		canyon: {
			plateau: [55, 70],
			roughness: 3,
			depth: [20, 35],
			wall_segments: 1
		},
		spires: {
			count: [3, 5],
			height: [30, 45],
			ceiling: 85
		},
		start: {
			height: [90, 110],
			side_margin: 20,
			side_speed: 6
		}
	},
	physics: {
		dt: .05,
		max_steps: 1200,
		ceiling: 140,
		thrust: 12,
		turn: 3,
		fuel: 30,
		main_burn: 1,
		turn_burn: .2,
		feet: [[-1.5, -1.5], [1.5, -1.5]],
		hull: [
			[-1.2, 1],
			[1.2, 1],
			[0, 1.8]
		],
		landing: {
			down_speed: 2,
			side_speed: 1,
			tilt: .1745
		}
	},
	observe: {
		distance_scale: 100,
		speed_scale: 10,
		spin_scale: 3,
		gravity_scale: 10,
		rays: [
			-1.0472,
			-.6981,
			-.3491,
			0,
			.3491,
			.6981,
			1.0472
		],
		ray_step: 1,
		ray_samples: 100
	},
	control: {
		side_gain: .25,
		side_speed: 8,
		side_accel_gain: .8,
		max_tilt: .5,
		low_tilt: .08,
		low_height: 4,
		angle_gain: 6,
		spin_gain: 3,
		sink_base: .6,
		sink_gain: .9,
		sink_max: 12,
		approach_width: 40,
		approach_floor: .2,
		clearance: 12,
		clear_offset: 8,
		climb_speed: 2,
		vertical_gain: 4
	},
	scenario: {
		training: {
			style: "hills",
			gravity: [1, 4]
		},
		tests: [
			{
				style: "hills",
				gravity: [1, 4],
				name: "held-out hills",
				first_seed: 1e6
			},
			{
				style: "hills",
				gravity: [4, 8],
				name: "gravity 4 to 8",
				first_seed: 2e6
			},
			{
				style: "hills",
				gravity: [.5, 1],
				name: "gravity 0.5 to 1",
				first_seed: 3e6
			},
			{
				style: "canyon",
				gravity: [1, 4],
				name: "canyons",
				first_seed: 4e6
			},
			{
				style: "spires",
				gravity: [1, 4],
				name: "spires",
				first_seed: 5e6
			},
			{
				style: "handmade",
				gravity: [1, 4],
				name: "hand-made",
				first_seed: 6e6
			}
		],
		start_offset: 5e5,
		handmade: [
			{
				name: "bowl",
				pad_start: 18,
				pad_end: 22,
				heights: [
					60,
					55.7,
					51.4,
					47.2,
					43,
					39,
					35,
					31.3,
					27.7,
					24.3,
					21.1,
					18.2,
					15.5,
					13.1,
					11,
					9.2,
					7.7,
					6.5,
					5.3,
					5.3,
					5.3,
					5.3,
					5.3,
					6.5,
					7.7,
					9.2,
					11,
					13.1,
					15.5,
					18.2,
					21.1,
					24.3,
					27.7,
					31.3,
					35,
					39,
					43,
					47.2,
					51.4,
					55.7,
					60
				]
			},
			{
				name: "ramp up",
				pad_start: 4,
				pad_end: 8,
				heights: [
					5,
					6.6,
					8.2,
					9.8,
					14.6,
					14.6,
					14.6,
					14.6,
					14.6,
					19.4,
					21,
					22.6,
					24.2,
					25.8,
					27.4,
					29,
					30.6,
					32.2,
					33.8,
					35.4,
					37,
					38.6,
					40.2,
					41.8,
					43.4,
					45,
					46.6,
					48.2,
					49.8,
					51.4,
					53,
					54.6,
					56.2,
					57.8,
					59.4,
					61,
					62.6,
					64.2,
					65.8,
					67.4,
					69
				]
			},
			{
				name: "ramp down",
				pad_start: 32,
				pad_end: 36,
				heights: [
					70,
					68.4,
					66.8,
					65.2,
					63.6,
					62,
					60.4,
					58.8,
					57.2,
					55.6,
					54,
					52.4,
					50.8,
					49.2,
					47.6,
					46,
					44.4,
					42.8,
					41.2,
					39.6,
					38,
					36.4,
					34.8,
					33.2,
					31.6,
					30,
					28.4,
					26.8,
					25.2,
					23.6,
					22,
					20.4,
					15.6,
					15.6,
					15.6,
					15.6,
					15.6,
					10.8,
					9.2,
					7.6,
					6
				]
			},
			{
				name: "stairs",
				pad_start: 28,
				pad_end: 34,
				heights: [
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					22,
					22,
					22,
					22,
					22,
					22,
					22,
					34,
					34,
					34,
					34,
					34,
					34,
					34,
					46,
					46,
					46,
					46,
					46,
					46,
					46,
					58,
					58,
					58,
					58,
					58,
					58,
					58,
					70,
					70,
					70,
					70,
					70,
					70
				]
			},
			{
				name: "twin peaks",
				pad_start: 18,
				pad_end: 22,
				heights: [
					15,
					15,
					15,
					15,
					15,
					15.2,
					16,
					18.4,
					24.3,
					35.2,
					50.3,
					64.2,
					70,
					64.2,
					50.3,
					35.2,
					24.3,
					18.4,
					15.5,
					15.5,
					15.5,
					15.5,
					15.5,
					18.4,
					24.3,
					35.2,
					50.3,
					64.2,
					70,
					64.2,
					50.3,
					35.2,
					24.3,
					18.4,
					16,
					15.2,
					15,
					15,
					15,
					15,
					15
				]
			},
			{
				name: "mesa",
				pad_start: 17,
				pad_end: 22,
				heights: [
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					60,
					60,
					60,
					60,
					60,
					60,
					60,
					60,
					60,
					60,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					10
				]
			},
			{
				name: "ledge",
				pad_start: 10,
				pad_end: 14,
				heights: [
					75,
					75,
					75,
					75,
					75,
					75,
					75,
					75,
					75,
					75,
					40,
					40,
					40,
					40,
					40,
					40,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8,
					8
				]
			},
			{
				name: "sawtooth",
				pad_start: 32,
				pad_end: 36,
				heights: [
					10,
					13.6,
					17.1,
					20.7,
					24.3,
					27.9,
					31.4,
					35,
					10,
					13.6,
					17.1,
					20.7,
					24.3,
					27.9,
					31.4,
					35,
					10,
					13.6,
					17.1,
					20.7,
					24.3,
					27.9,
					31.4,
					35,
					10,
					13.6,
					17.1,
					20.7,
					24.3,
					27.9,
					31.4,
					35,
					17.1,
					17.1,
					17.1,
					17.1,
					17.1,
					27.9,
					31.4,
					35,
					10
				]
			},
			{
				name: "cliff edge",
				pad_start: 14,
				pad_end: 19,
				heights: [
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					65,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5,
					5
				]
			},
			{
				name: "towers",
				pad_start: 18,
				pad_end: 22,
				heights: [
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					80,
					80,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					80,
					80,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12,
					12
				]
			},
			{
				name: "well",
				pad_start: 18,
				pad_end: 22,
				heights: [
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					10,
					10,
					10,
					10,
					10,
					10,
					10,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70,
					70
				]
			},
			{
				name: "swell",
				pad_start: 2,
				pad_end: 5,
				heights: [
					30,
					39.6,
					46.7,
					46.7,
					46.7,
					46.7,
					32.8,
					23,
					14.9,
					10.4,
					10.8,
					15.9,
					24.4,
					34.3,
					43.1,
					48.8,
					49.8,
					46,
					38.2,
					28.5,
					19.1,
					12.4,
					10,
					12.5,
					19.3,
					28.7,
					38.4,
					46.1,
					49.8,
					48.7,
					43,
					34.1,
					24.2,
					15.8,
					10.8,
					10.5,
					15,
					23.2,
					33,
					42.1,
					48.3
				]
			}
		]
	}
}, j = A.physics, M = A.terrain.width;
function be(e) {
	return {
		x: e.x,
		y: e.y,
		vx: e.vx,
		vy: 0,
		angle: 0,
		spin: 0,
		fuel: j.fuel,
		steps: 0,
		status: 0
	};
}
function N(e) {
	return M / (e.heights.length - 1);
}
function P(e, t) {
	let n = e.heights.length - 1, r = Math.min(Math.max(t, 0), M) / N(e), i = Math.min(Math.floor(r), n - 1), a = r - i;
	return e.heights[i] * (1 - a) + e.heights[i + 1] * a;
}
function F(e, [t, n]) {
	let r = Math.cos(e.angle), i = Math.sin(e.angle);
	return [e.x + t * r - n * i, e.y + t * i + n * r];
}
function I(e, [t, n]) {
	return t >= 0 && t <= M && n <= P(e, t);
}
function L(e) {
	return .5 * N(e) * (e.padStart + e.padEnd);
}
function xe(e, t) {
	let n = j.feet.map((e) => F(t, e)), r = j.hull.map((e) => F(t, e)), i = n.some((t) => I(e, t)), a = r.some((t) => I(e, t)), o = i || a, s = N(e), c = e.padStart * s, l = e.padEnd * s, u = n.every(([e]) => e >= c && e <= l), d = j.landing, f = t.vy >= -d.down_speed && Math.abs(t.vx) <= d.side_speed && Math.abs(t.angle) <= d.tilt;
	return o && u && f && !a ? 1 : o ? 2 : t.x < 0 || t.x > M || t.y > j.ceiling ? 3 : t.steps >= j.max_steps ? 4 : 0;
}
function Se(e, t, n, r) {
	if (t.status !== 0) return t;
	let i = j.dt, a = t.fuel > 0, o = a ? Math.min(Math.max(n, 0), 1) : 0, s = a ? Math.min(Math.max(r, -1), 1) : 0, c = t.spin + s * j.turn * i, l = t.angle + c * i, u = o * j.thrust, d = t.vx - Math.sin(l) * u * i, f = t.vy + (Math.cos(l) * u - e.gravity) * i, p = (o * j.main_burn + Math.abs(s) * j.turn_burn) * i, m = {
		x: t.x + d * i,
		y: t.y + f * i,
		vx: d,
		vy: f,
		angle: l,
		spin: c,
		fuel: Math.max(t.fuel - p, 0),
		steps: t.steps + 1,
		status: 0
	};
	return m.status = xe(e, m), m;
}
// src/lander/beat.ts
function Ce(e, t) {
	return e.status !== 1 || t.status === 0 ? !1 : t.status !== 1 || e.steps < t.steps;
}
// src/lander/observe.ts
var R = A.observe, we = -A.physics.feet[0][1], Te = A.terrain.width;
function Ee(e, t) {
	return R.rays.map((n) => {
		let r = Math.sin(n), i = Math.cos(n);
		for (let n = 1; n <= R.ray_samples; n++) {
			let a = R.ray_step * n, o = t.x + r * a, s = t.y - i * a;
			if (o >= 0 && o <= Te && s <= P(e, o)) return n * R.ray_step;
		}
		return R.ray_samples * R.ray_step;
	});
}
function De(e, t) {
	let n = R.distance_scale, r = R.speed_scale, i = e.heights[e.padStart];
	return [
		(L(e) - t.x) / n,
		(t.y - we - i) / n,
		t.vx / r,
		t.vy / r,
		Math.sin(t.angle),
		Math.cos(t.angle),
		t.spin / R.spin_scale,
		t.fuel / A.physics.fuel,
		e.gravity / R.gravity_scale,
		...Ee(e, t).map((e) => e / n)
	];
}
// src/lander/terrain.ts
var z = A.terrain, B = class {
	constructor(e) {
		D(this, "state", void 0), this.state = e >>> 0;
	}
	nextFloat() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state, t = Math.imul(e ^ e >>> 15, 1 | e) >>> 0;
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) >>> 0 ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	below(e) {
		return Math.floor(this.nextFloat() * e);
	}
};
function V(e, [t, n]) {
	return t + (n - t) * e.nextFloat();
}
function Oe(e, [t, n]) {
	return t + e.below(n - t + 1);
}
function ke() {
	return z.width / (z.points - 1);
}
function Ae(e) {
	let t = z.hills, n = ke(), r = Array(z.points).fill(V(e, t.base));
	for (let i = 0; i < t.waves; i++) {
		let i = V(e, t.amplitude), a = V(e, t.wavelength), o = 2 * Math.PI * e.nextFloat();
		r = r.map((e, t) => e + i * Math.sin(2 * Math.PI * t * n / a + o));
	}
	return r;
}
function je(e) {
	let t = Oe(e, z.pad_segments), n = z.pad_margin, r = z.points - 1 - z.pad_margin - t, i = n + e.below(r - n + 1);
	return [i, i + t];
}
function Me(e, t, n) {
	let r = 0;
	for (let i = t; i <= n; i++) r += e[i];
	let i = r / (n - t + 1);
	return e.map((e, r) => r >= t && r <= n ? i : e);
}
function H(e, t, n) {
	let r = z.canyon, i = V(e, r.plateau), a = [];
	for (let t = 0; t < z.points; t++) a.push(i + r.roughness * (2 * e.nextFloat() - 1));
	let o = i - V(e, r.depth), s = r.wall_segments;
	for (let e = 0; e < z.points; e++) e >= t && e <= n ? a[e] = o : (e >= t - s && e < t || e > n && e <= n + s) && (a[e] = o + (a[e] - o) * .5);
	return a;
}
function U(e, t, n, r) {
	let i = z.spires, a = [...t], o = Oe(e, i.count);
	for (let t = 0; t < o; t++) {
		let t = e.below(z.points);
		t >= n - 1 && t <= r + 1 || (a[t] = Math.min(i.ceiling, a[t] + V(e, i.height)));
	}
	return a;
}
function Ne(e, t) {
	let n = new B(t), [r, i] = je(n), a;
	return e === "canyon" ? a = H(n, r, i) : (a = Me(Ae(n), r, i), e === "spires" && (a = U(n, a, r, i))), {
		heights: a,
		padStart: r,
		padEnd: i
	};
}
function Pe(e) {
	let t = new B(e), n = z.start;
	return {
		x: V(t, [n.side_margin, z.width - n.side_margin]),
		y: V(t, n.height),
		vx: V(t, [-n.side_speed, n.side_speed])
	};
}
var Fe = A.scenario.handmade.map((e) => ({
	name: e.name,
	heights: e.heights,
	padStart: e.pad_start,
	padEnd: e.pad_end
}));
function Ie(e) {
	return Pe(e + A.scenario.start_offset);
}
function Le([e, t], n) {
	return e + (t - e) * new B(n + 2 * A.scenario.start_offset).nextFloat();
}
// src/lander/pilots.ts
var W = A.control, G = A.observe;
function K(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
var Re = () => [0, 0], ze = () => [1, 0];
function Be(e) {
	let t = new B(e);
	return () => [t.nextFloat(), 2 * t.nextFloat() - 1];
}
var Ve = (e) => {
	let t = G.distance_scale, n = G.speed_scale, r = e[0] * t, i = e[1] * t, a = e[2] * n, o = e[3] * n, s = Math.atan2(e[4], e[5]), c = e[6] * G.spin_scale, l = e[8] * G.gravity_scale, u = Math.min(...e.slice(9)) * t, d = K(W.side_gain * r, -W.side_speed, W.side_speed), f = W.side_accel_gain * (d - a), p = i < W.low_height ? W.low_tilt : W.max_tilt, m = K(-Math.atan2(f, l), -p, p), h = K(W.angle_gain * (m - s) - W.spin_gain * c, -1, 1), g = Math.min(W.sink_max, W.sink_base + W.sink_gain * Math.sqrt(Math.max(i, 0))), _ = K(1 - Math.abs(r) / W.approach_width, W.approach_floor, 1), v = u < W.clearance && Math.abs(r) > W.clear_offset ? W.climb_speed : -g * _;
	return [K((l + W.vertical_gain * (v - o)) / (A.physics.thrust * Math.max(Math.cos(s), .5)), 0, 1), h];
};
function He(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * 2 ** -14 * (r / 1024) : n === 31 ? r ? NaN : t * 1e400 : t * 2 ** (n - 15) * (1 + r / 1024);
}
function Ue(e) {
	let t = Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), n = [];
	for (let e = 0; e < t.length; e += 2) n.push(He(t[e] | t[e + 1] << 8));
	return n;
}
function We(e) {
	let t = e.layers.map((e) => ({
		rows: e.rows,
		cols: e.cols,
		w: Ue(e.weight),
		b: Ue(e.bias)
	}));
	return (e) => {
		let n = e;
		return t.forEach((e, r) => {
			let i = Array(e.rows);
			for (let a = 0; a < e.rows; a++) {
				let o = e.b[a];
				for (let t = 0; t < e.cols; t++) o += e.w[a * e.cols + t] * n[t];
				i[a] = r < t.length - 1 ? Math.tanh(o) : o;
			}
			n = i;
		}), n;
	};
}
function Ge(e) {
	let t = We(e);
	return (e) => {
		let [n, r] = t(e);
		return [n, r];
	};
}
// src/lander/view.ts
var q = "lander-pilots", J = A.physics, Ke = A.terrain.width, Y = -10, qe = J.ceiling, Je = [
	.25,
	.5,
	1,
	2,
	4,
	8
], Ye = .3, Xe = .4, Ze = .3, Qe = {
	low: -5,
	high: 90
}, $e = 4, et = "\n.ai-game--lander-pilots .lp-map { display: block; width: 100%; border-radius: var(--ag-radius); background: #0b1118; touch-action: none; cursor: ns-resize; }\n.ai-game--lander-pilots .lp-pilots { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 4px 12px; }\n.ai-game--lander-pilots .lp-pilot { display: grid; grid-template-columns: auto 1fr; gap: 0 8px; align-items: start; font-size: 13px; }\n.ai-game--lander-pilots .lp-pilot input { margin: 3px 0 0; }\n.ai-game--lander-pilots .lp-pilot label { font-size: 14px; display: flex; align-items: center; gap: 6px; }\n.ai-game--lander-pilots .lp-swatch { display: inline-block; width: 12px; height: 12px; border-radius: 3px; }\n.ai-game--lander-pilots .lp-status { grid-column: 2; color: var(--ag-muted); min-height: 2.6em; }\n.ai-game--lander-pilots .lp-range { display: flex; flex-direction: column; gap: 2px; font-size: 13px; color: var(--ag-muted); }\n.ai-game--lander-pilots .lp-range input { width: 11em; }\n.ai-game--lander-pilots .lp-speed { min-width: 3.5em; text-align: center; }\n.ai-game--lander-pilots .lp-hold { width: 100%; }\n.ai-game--lander-pilots .lp-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--lander-pilots .lp-trophy:empty { display: none; }\n.ai-game--lander-pilots .lp-hold button { flex: 1; min-height: 44px; user-select: none; -webkit-user-select: none; touch-action: none; }\n", X = [
	{
		name: "Free fall",
		key: "free fall",
		colour: "#7d8896"
	},
	{
		name: "Full burn",
		key: "full burn",
		colour: "#b07cc6"
	},
	{
		name: "Random",
		key: "random",
		colour: "#c9a227"
	},
	{
		name: "Control rule",
		key: "control rule",
		colour: "#5aa9e6"
	},
	{
		name: "Imitation",
		key: "imitation",
		colour: "#4cc38a",
		model: "imitation"
	},
	{
		name: "Reinforcement learning",
		key: "reinforcement",
		colour: "#e5734a",
		model: "reinforcement"
	},
	{
		name: "Reinforcement learning, 5× budget",
		key: "reinforcement (100M)",
		colour: "#f0b37e",
		model: "reinforcement-100M"
	}
], Z = {
	name: "You",
	key: "you",
	colour: "#ffffff"
}, Q = [
	{
		style: "hills",
		label: "Hills",
		test: "held-out hills"
	},
	{
		style: "canyon",
		label: "Canyons",
		test: "canyons"
	},
	{
		style: "spires",
		label: "Spires",
		test: "spires"
	},
	{
		style: "handmade",
		label: "Hand-made",
		test: "hand-made"
	}
];
function tt(e, t) {
	let n = N(e);
	return J.feet.map((e) => F(t, e)).every(([t]) => t >= e.padStart * n && t <= e.padEnd * n) ? Math.abs(t.angle) > J.landing.tilt ? `tilted ${Math.round(Math.abs(t.angle) * 180 / Math.PI)}°` : Math.abs(t.vx) > J.landing.side_speed ? `sliding sideways at ${Math.abs(t.vx).toFixed(1)} m/s` : `coming down at ${(-t.vy).toFixed(1)} m/s` : "off the pad";
}
function nt(e, t) {
	let { craft: n } = t, r = (n.steps * J.dt).toFixed(1);
	if (n.status === 1) return `Landed softly after ${r} s at ${(-n.vy).toFixed(1)} m/s.`;
	if (n.status === 2) return `Crashed after ${r} s, ${tt(e, n)}.`;
	if (n.status === 3) return `Flew off the map after ${r} s.`;
	if (n.status === 4) return `Still in the air after ${r} s, so it ran out of time.`;
	let i = Math.round(100 * n.fuel / J.fuel);
	if (t.info !== Z) return `Flying for ${r} s with ${i}% fuel left.`;
	let a = Math.round(Math.abs(n.angle) * 180 / Math.PI);
	return `Coming down at ${(-n.vy).toFixed(1)} m/s and moving ${Math.abs(n.vx).toFixed(1)} m/s sideways, tilted ${a}° with ${i}% fuel left.`;
}
function rt(e, t, n, r) {
	if (n) return n;
	let i = nt(e, t);
	if (r.flown === 0) return i;
	let a = r.flown === 1 ? "the 1 flight" : `the ${r.flown} flights`;
	return `${i} It has landed ${r.landed} of ${a} you watched.`;
}
function it(e, t, n) {
	return getComputedStyle(e).getPropertyValue(t).trim() || n;
}
function at(e, t, n, r) {
	let i = window.devicePixelRatio || 1, a = e.clientWidth || 640, o = Math.round(a * (qe - Y) / Ke);
	(e.width !== Math.round(a * i) || e.height !== Math.round(o * i)) && (e.width = Math.round(a * i), e.height = Math.round(o * i), e.style.height = `${o}px`);
	let s = e.getContext("2d");
	if (!s) return;
	s.setTransform(i, 0, 0, i, 0, 0), s.clearRect(0, 0, a, o);
	let c = a / Ke, l = (e) => e * c, u = (e) => (qe - e) * c, d = N(t), f = it(e, "--ag-muted", "#8b98a5"), p = it(e, "--ag-good", "#4cc38a");
	s.fillStyle = "#1c2733", s.strokeStyle = f, s.lineWidth = 1.5, s.beginPath(), s.moveTo(0, u(Y)), t.heights.forEach((e, t) => s.lineTo(l(t * d), u(e))), s.lineTo(a, u(Y)), s.closePath(), s.fill(), s.beginPath(), t.heights.forEach((e, t) => t === 0 ? s.moveTo(l(0), u(e)) : s.lineTo(l(t * d), u(e))), s.stroke(), s.strokeStyle = p, s.lineWidth = 4, s.beginPath(), s.moveTo(l(t.padStart * d), u(t.heights[t.padStart])), s.lineTo(l(t.padEnd * d), u(t.heights[t.padEnd])), s.stroke(), s.strokeStyle = f, s.lineWidth = 1, s.setLineDash([2, 3]), s.beginPath(), s.arc(l(n.x), u(n.y), 8, 0, 2 * Math.PI), s.stroke(), s.setLineDash([]);
	for (let e of r) {
		if (!e.shown) continue;
		let { craft: t, info: n } = e;
		s.globalAlpha = .35, s.strokeStyle = n.colour, s.lineWidth = 1, s.beginPath(), e.trail.forEach(([e, t], n) => n === 0 ? s.moveTo(l(e), u(t)) : s.lineTo(l(e), u(t))), s.lineTo(l(t.x), u(t.y)), s.stroke(), s.globalAlpha = t.status === 2 || t.status === 3 ? .5 : 1, ot(s, e, l, u, c), s.globalAlpha = 1;
	}
}
function ot(e, t, n, r, i) {
	let { craft: a, info: o } = t, s = a.status === 0 && a.fuel > 0, [c] = t.action, l = (e) => {
		let [t, i] = F(a, e);
		return [n(t), r(i)];
	};
	if (s && c > .02) {
		let t = 1 + 3 * Math.min(c, 1), [n, r] = l([-.6, -.9]), [i, a] = l([.6, -.9]), [o, s] = l([0, -.9 - t]);
		e.fillStyle = "#f6c85f", e.beginPath(), e.moveTo(n, r), e.lineTo(o, s), e.lineTo(i, a), e.closePath(), e.fill();
	}
	e.fillStyle = o.colour, e.strokeStyle = o.colour, e.lineWidth = Math.max(1.5, .35 * i), e.beginPath();
	for (let [t, n] of J.hull.entries()) {
		let [r, i] = l(n);
		t === 0 ? e.moveTo(r, i) : e.lineTo(r, i);
	}
	let [u, d] = l([-1.2, -.9]), [f, p] = l([1.2, -.9]);
	e.lineTo(f, p), e.lineTo(u, d), e.closePath(), e.fill(), e.beginPath();
	for (let [t, n] of [[J.feet[0], [-.9, -.9]], [J.feet[1], [.9, -.9]]]) {
		let [r, i] = l(t), [a, o] = l(n);
		e.moveTo(a, o), e.lineTo(r, i);
	}
	e.stroke();
}
function st(e) {
	return `${(100 * e).toFixed(1)}%`;
}
var ct = m.cells;
function lt(e, t) {
	return ct.find((n) => n.pilot === e && n.test_set === t);
}
var ut = [
	...X.slice(0, 6).map((e) => ({
		label: e.name,
		key: e.key,
		colour: e.colour
	})),
	{
		label: "Reinforcement learning, second seed",
		key: "reinforcement (seed1)",
		colour: X[5].colour,
		outline: !0
	},
	{
		label: X[6].name,
		key: X[6].key,
		colour: X[6].colour
	}
], dt = [
	{
		name: "held-out hills",
		label: "Hills"
	},
	{
		name: "gravity 4 to 8",
		label: "Heavy gravity"
	},
	{
		name: "gravity 0.5 to 1",
		label: "Light gravity"
	},
	{
		name: "canyons",
		label: "Canyons"
	},
	{
		name: "spires",
		label: "Spires"
	},
	{
		name: "hand-made",
		label: "Hand-made"
	}
], ft = {
	"held-out hills": "These are hills like the training ones but on seeds none of the pilots saw, and the control rule and the network copying it both land about 95% of flights, while reinforcement learning on the same 20 million steps lands 18% and 11% on my two seeds and only catches up (95.3%) when I give it 5 times the budget.",
	"gravity 4 to 8": "Gravity here is up to twice the heaviest the pilots trained on, and the control rule lands every flight because it reads gravity and sets its throttle from it, so the network that copied it keeps 95.5%, while reinforcement learning falls to 27.6% even with 5 times the budget, which I think means trial and error on gravity 1 to 4 never taught it what the gravity reading is for.",
	"gravity 0.5 to 1": "In very light gravity every pilot struggles, since the control rule sets its tilt from gravity and so drifts across to the pad too slowly, and about a fifth of its flights fly off the map or run out of time, and the network copying it inherits that same weakness almost exactly (51.5% against 50.8%).",
	canyons: "A canyon puts the pad at the bottom between two walls, which none of the pilots saw while learning, and the control rule and imitation land 98% and 99% of flights, and reinforcement learning with 5 times the budget lands 95%.",
	spires: "Spires are tall thin peaks added to hills, up to 45 m high, so a pilot has to climb over them on the way across, and the control rule, imitation and reinforcement learning with 5 times the budget land 94%, 94% and 91%.",
	"hand-made": "These are 12 terrains I drew by hand, such as a bowl, a ramp, stairs and two peaks either side of the pad, and the learned pilots hold up here too, with imitation at 92.7% next to the control rule's 92.1% and reinforcement learning with 5 times the budget at 87.8%."
};
function pt(e, t = {}) {
	let n = e.ownerDocument;
	s(n, q, et);
	let r = ue(e, q);
	e.dataset.version = "4fc6de1";
	let i = new ce(t.modelBase ?? new URL(
		/* @vite-ignore */
		"./models/",
		import.meta.url
	)), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), c = 0, l = 0, u, d, f, h = [], g = 1, _ = !1, v = 0, y = performance.now(), b = 0, x = Xe, S = Ze, C = {
		engine: !1,
		left: !1,
		right: !1
	}, te = /* @__PURE__ */ new Map(), E = new Map([...X, Z].map((e) => [e.name, {
		landed: 0,
		flown: 0
	}])), oe = new me(q, pe(n.defaultView ?? window)), se = ye(n, oe, X.map((e) => ({
		id: e.key,
		label: e.name
	})), "You win a pilot's trophy by landing softly on a flight where it does not land, or by landing before it does."), D = w("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Terrain"
	}), fe = Q.map((e, t) => {
		let n = T(e.label, () => Y(t), {
			class: "ag-tab",
			role: "tab"
		});
		return D.append(n), n;
	}), O = w("input", {
		type: "range",
		min: "0.5",
		max: "10",
		step: "0.1",
		"aria-label": "Gravity"
	}), k = w("span", { class: "ag-numbers" });
	r.top.append(D, w("div", { class: "ag-row" }, T("New terrain", () => tt()), T("Undo my changes", () => He(!0)), w("label", { class: "lp-range" }, k, O)));
	let he = T("Pause", () => it()), ge = T("Step 0.05 s", () => ot(), { "aria-label": "Move on 0.05 seconds" }), _e = w("span", {
		class: "lp-speed ag-numbers",
		"aria-live": "polite"
	}, "1×"), ve = T("Slower", () => nt(-1)), j = T("Faster", () => nt(1)), M = w("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Clock"
	}, T("Fly again", () => G(), { class: "ag-button ag-primary" }), he, ge, ve, _e, j), P = w("canvas", {
		class: "lp-map",
		role: "img",
		"aria-label": "The terrain with every craft on it"
	}), F = w("p", { class: "ag-muted" }), I = w("p", {
		class: "lp-trophy",
		"aria-live": "polite"
	}), L = w("input", {
		type: "range",
		min: "0.1",
		max: "1",
		step: "0.05",
		"aria-label": "Your engine power"
	}), xe = w("span", { class: "ag-numbers" }), R = w("input", {
		type: "range",
		min: "0.1",
		max: "1",
		step: "0.05",
		"aria-label": "Your turn power"
	}), we = w("span", { class: "ag-numbers" }), Te = w("div", { class: "ag-row lp-hold ag-touch-only" }, U("Turn left", (e) => C.left = e), U("Engine", (e) => C.engine = e), U("Turn right", (e) => C.right = e)), Ee = w("div", { class: "ag-row" }, w("label", { class: "lp-range" }, xe, L), w("label", { class: "lp-range" }, we, R)), z = w("ul", { class: "lp-pilots" }), B = [...X, Z].map((e) => {
		let t = w("input", {
			type: "checkbox",
			"aria-label": `Show ${e.name}`
		});
		t.checked = !0, te.set(e.name, !0), t.addEventListener("change", () => {
			te.set(e.name, t.checked);
			for (let n of h) n.info === e && (n.shown = t.checked);
		});
		let n = w("span", { class: "lp-status" }), r = w("span", {
			class: "lp-swatch",
			style: `background:${e.colour}`
		});
		return z.append(w("li", { class: "lp-pilot" }, t, w("label", {}, r, e.name), n)), n;
	});
	r.stage.append(M, P, I, Te, Ee, F, z), r.side.append(ie("What you are seeing", w("p", {}, "Every craft on the map is the same Wren with the same engine, fuel and start, on the same ground and in the same gravity, so the only thing that differs is the pilot deciding when to fire the engine and which way to turn, and a landing only counts if both feet touch the green pad at under 2 m/s down, 1 m/s sideways and 10° of tilt."), w("p", {}, "Free fall, full burn and random never look at what they see, the control rule is three feedback loops I wrote by hand, imitation is a network that learned by copying the control rule, and the two reinforcement learning pilots learned by trial and error, one on the same 20 million simulation steps as imitation and one on 100 million."), w("p", {}, "The learned pilots only trained on rolling hills with gravity between 1 and 4 m/s², so canyons, spires, the hand-made shapes, anything you drag the ground into and any gravity outside that range are all new to them."), w("p", { class: "ag-muted ag-keys-only" }, "Hold the up arrow or W to fire your engine and the left and right arrows or A and D to turn, and press space to pause or R to fly again. Drag the ground up or down to reshape it."), w("p", { class: "ag-muted ag-touch-only" }, "Hold the buttons under the map to fire your engine and turn, and drag the ground up or down to reshape it.")), se.element);
	let V = w("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Test set"
	}), Oe = dt.map((e, t) => {
		let n = T(e.label, () => vt(t), {
			class: "ag-tab",
			role: "tab"
		});
		return V.append(n), n;
	}), ke = w("div", { class: "ag-chart-box" }), Ae = w("p", {}), je = w("div", { class: "ag-chart-box" }), Me = w("div", { class: "ag-chart-box" });
	r.wide.append(ae(`Share of ${m.flights.toLocaleString("en")} test flights each pilot lands softly`, V, ke, Ae), ae("Soft landings on 500 check flights while learning, on the same 20 million steps", je, w("p", {}, "Imitation is landing over 90% of its check flights after 2.5 million steps, since every step it flies comes with the control rule's answer to copy, while reinforcement learning has to find out by trial and error which actions end in a landing, and it never gets above 25% and ends at 17% when the budget runs out.")), ae("Reinforcement learning with 5 times the budget", Me, w("p", {}, "With 100 million steps it gets there in the end, passing 90% of its check flights at about 60 million and ending at 96%, though that is a single training run, so I would not lean too hard on the exact shape of the curve.")));
	let H = [];
	function U(e, t) {
		let n = T(e, () => {});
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
	function Pe() {
		let e = 0, t = 0, n = J.dt / Ye, r = (e, t, n) => t > e ? Math.min(t, e + n) : Math.max(t, e - n);
		return () => (e = r(e, C.engine ? x : 0, n * x), t = r(t, (+!!C.left - !!C.right) * S, n * S), [e, t]);
	}
	function W(e) {
		return e === Z ? Pe() : e.model ? a.get(e.model) ?? null : e.key === "free fall" ? Re : e.key === "full burn" ? ze : e.key === "random" ? Be(l) : Ve;
	}
	function G() {
		h = [...X, Z].map((e) => ({
			info: e,
			pilot: W(e),
			craft: be(f),
			action: [0, 0],
			trail: [[f.x, f.y]],
			shown: te.get(e.name) ?? !0,
			stood: !1
		})), v = 0, I.textContent = "";
	}
	function K() {
		let e = Q[c].test;
		return A.scenario.tests.find((t) => t.name === e).first_seed;
	}
	function He(e) {
		let t = Q[c].style, n = K() + l;
		if (e || !u) {
			let e = t === "handmade" ? Fe[n % Fe.length] : Ne(t, n);
			u = {
				heights: [...e.heights],
				padStart: e.padStart,
				padEnd: e.padEnd
			}, Ue(Le(A.scenario.tests.find((e) => e.name === Q[c].test).gravity, n));
		}
		f = Ie(n), d = {
			...u,
			gravity: Number(O.value)
		};
		let r = t === "handmade" ? ` (${Fe[n % Fe.length].name})` : "";
		F.textContent = `This is flight ${l + 1} of the ${Q[c].test} test set${r}, the same one the results below count.`, G();
	}
	function Ue(e) {
		O.value = e.toFixed(1), We();
	}
	function We() {
		let e = Number(O.value), t = e >= 1 && e <= 4 ? "inside" : "outside";
		k.textContent = `Gravity ${e.toFixed(1)} m/s², ${t} the training range`;
	}
	function Y(e) {
		c = e, l = 0, fe.forEach((t, n) => t.setAttribute("aria-selected", String(n === e))), He(!0);
	}
	function tt() {
		l += 1, He(!0);
	}
	function nt(e) {
		let t = Math.max(0, Math.min(Je.length - 1, Je.indexOf(g) + e));
		g = Je[t], _e.textContent = `${g}×`, ve.disabled = t === 0, j.disabled = t === Je.length - 1;
	}
	function it() {
		_ = !_, he.textContent = _ ? "Play" : "Pause", ge.disabled = !_;
	}
	function ot() {
		for (let e of h) if (e.craft.status === 0) {
			if (e.pilot ??= W(e.info), e.pilot === null && (e.stood = !0), e.action = e.pilot ? e.pilot(De(d, e.craft)) : [0, 0], e.craft = Se(d, e.craft, e.action[0], e.action[1]), e.craft.status !== 0) {
				let t = E.get(e.info.name);
				t.flown += 1, e.craft.status === 1 && (t.landed += 1);
			}
			e.craft.steps % $e === 0 && e.trail.push([e.craft.x, e.craft.y]);
		}
		ct();
	}
	function ct() {
		let e = h.find((e) => e.info === Z);
		if (e === void 0 || e.craft.status !== 1) return;
		let t = h.filter((t) => t.info !== Z && !t.stood && Ce(e.craft, t.craft) && oe.award(t.info.key)).map((e) => e.info.name.toLowerCase());
		if (t.length === 0) return;
		se.refresh();
		let n = t.length === 1 ? t[0] : `${t.slice(0, -1).join(", ")} and ${t.at(-1)}`;
		I.textContent = `New ${t.length === 1 ? "trophy" : "trophies"} for beating ${n}.`;
	}
	function pt(e) {
		x = e, L.value = String(e), xe.textContent = `Engine at ${Math.round(100 * e)}% of full`;
	}
	function mt(e) {
		S = e, R.value = String(e), we.textContent = `Turning at ${Math.round(100 * e)}% of full`;
	}
	L.addEventListener("input", () => pt(Number(L.value))), R.addEventListener("input", () => mt(Number(R.value))), O.addEventListener("input", () => {
		We(), d = {
			...u,
			gravity: Number(O.value)
		};
	}), O.addEventListener("change", () => G());
	let $ = null;
	function ht(e) {
		let t = P.getBoundingClientRect(), n = t.width / Ke, r = (e.clientX - t.left) / n, i = qe - (e.clientY - t.top) / n;
		return {
			index: Math.round(Math.min(Math.max(r, 0), Ke) / N(u)),
			height: Math.min(Qe.high, Math.max(Qe.low, i))
		};
	}
	function gt(e) {
		if ($ === null) return;
		let { height: t } = ht(e), n = [...u.heights];
		if ($ >= u.padStart && $ <= u.padEnd) for (let e = u.padStart; e <= u.padEnd; e++) n[e] = t;
		else n[$] = t;
		u = {
			...u,
			heights: n
		}, d = {
			...u,
			gravity: d.gravity
		};
	}
	P.addEventListener("pointerdown", (e) => {
		$ = ht(e).index, P.setPointerCapture(e.pointerId), gt(e);
	}), P.addEventListener("pointermove", gt);
	for (let e of ["pointerup", "pointercancel"]) P.addEventListener(e, () => {
		$ !== null && ($ = null, F.textContent = "This is your own terrain now, so no test set counts it.", G());
	});
	let _t = (t) => {
		let r = t.type === "keydown", i = n.activeElement;
		if (!(i !== null && e.contains(i)) && !p(e)) return;
		let a = t.key.length === 1 ? t.key.toLowerCase() : t.key;
		if (a === "ArrowUp" || a === "w") C.engine = r;
		else if (a === "ArrowLeft" || a === "a") C.left = r;
		else if (a === "ArrowRight" || a === "d") C.right = r;
		else if (r && a === "r") G();
		else if (r && a === " " && !(i instanceof HTMLButtonElement)) it();
		else return;
		t.preventDefault();
	};
	n.addEventListener("keydown", _t), n.addEventListener("keyup", _t);
	function vt(e) {
		let t = dt[e];
		Oe.forEach((t, n) => t.setAttribute("aria-selected", String(n === e)));
		let n = ut.map((e) => {
			let n = lt(e.key, t.name), r = n ? 100 * n.landed / n.flights : 0, i = n ? `${st(n.landed / n.flights)} (${st(n.low)} to ${st(n.high)})` : "not measured";
			return {
				label: e.label,
				value: r,
				note: i,
				colour: e.colour,
				outline: e.outline
			};
		});
		H[0]?.(), H[0] = re(ke, (e) => ne(n, 100, { width: e })), Ae.textContent = ft[t.name] ?? "";
	}
	function yt() {
		let e = m.curves, t = (t, n, r) => ({
			name: t,
			colour: r,
			points: (e[n] ?? []).map((e) => [e.steps / 1e6, 100 * e.rate])
		}), n = [t("Imitation", "imitation", X[4].colour), t("Reinforcement learning", "reinforcement", X[5].colour)], r = [t("Reinforcement learning, 100 million steps", "reinforcement-100M", X[6].colour)], i = {
			xLabel: "million steps",
			yLabel: "% landed",
			yUnit: "%"
		};
		H[1] = re(je, (e) => ee(n, {
			...i,
			width: e
		})), H[2] = re(Me, (e) => ee(r, {
			...i,
			width: e
		}));
	}
	async function bt() {
		for (let e of X) {
			let t = e.model;
			if (t) try {
				let n = await i.entry(t);
				o.set(e.name, `Loading its network (${le(n.bytes)}), so it waits on the start for now.`);
				let r = await i.load(t, (e) => JSON.parse(new TextDecoder().decode(e)));
				a.set(t, Ge(r)), o.delete(e.name), G();
			} catch (t) {
				o.set(e.name, `Its network could not load, so it stays on the start. ${t instanceof Error ? t.message : ""}`);
			}
		}
	}
	function xt(e) {
		let t = Math.min(.1, (e - y) / 1e3);
		if (y = e, !_) for (v += t * g; v >= J.dt;) ot(), v -= J.dt;
		at(P, d, f, h), h.forEach((e, t) => {
			let n = rt(d, e, o.get(e.info.name), E.get(e.info.name));
			B[t].textContent !== n && (B[t].textContent = n);
		}), b = requestAnimationFrame(xt);
	}
	return nt(0), pt(Xe), mt(Ze), ge.disabled = !0, Y(0), vt(0), yt(), bt(), b = requestAnimationFrame(xt), { destroy: () => {
		cancelAnimationFrame(b);
		for (let e of H) e();
		H = [], n.removeEventListener("keydown", _t), n.removeEventListener("keyup", _t), de(e, q);
	} };
}
// src/games/lander-pilots.ts
var mt = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), $ = u(q, (e, t) => pt(e, {
	modelBase: mt,
	...t
}));
export { $ as mount };
