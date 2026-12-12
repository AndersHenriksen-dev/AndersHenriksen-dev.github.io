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
// src/shell/chart.ts
var f = "http://www.w3.org/2000/svg", p = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, m = 6.2;
function h(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function g(e) {
	return Math.ceil(e.length * m);
}
function _(e, t) {
	let n = document.createElementNS(f, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function v(e, t, n, r = "start") {
	let i = _("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function y(e, t) {
	let n = _("title", {});
	return n.textContent = t, e.append(n), e;
}
function b(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + g(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function x(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = b(e.map((e) => e.name), p.left, o - p.right), l = _("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), m = Math.max(1, ...d), g = o - p.left - p.right, x = s - p.top - p.bottom, S = (e) => p.left + e / f * g, C = (e) => p.top + x - e / m * x;
	return l.append(_("line", {
		x1: p.left,
		y1: p.top + x,
		x2: o - p.right,
		y2: p.top + x,
		stroke: "var(--ag-line)"
	}), _("line", {
		x1: p.left,
		y1: p.top,
		x2: p.left,
		y2: p.top + x,
		stroke: "var(--ag-line)"
	}), v(p.left - 4, p.top + 8, String(Math.round(m)), "end"), v(p.left - 4, p.top + x, "0", "end"), v(o - p.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(v(p.left + 4, p.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? h(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${S(e).toFixed(1)},${C(t).toFixed(1)}`).join("");
			l.append(_("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = _("circle", {
					cx: S(t).toFixed(1),
					cy: C(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(y(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(_("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), v(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function S(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => g(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => g(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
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
function C(e, t, n = {}) {
	let r = n.width ?? 320, i = _("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = S(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? h(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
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
		i.append(v(a.labelEnd, n + 14, e.label, "end"), y(_("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), v(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function ee(e, t) {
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
function te(e, ...t) {
	return w("section", { class: "ag-panel" }, w("h3", { class: "ag-panel-title" }, e), ...t);
}
function E(e, t) {
	return w("div", { class: "ag-stat" }, w("strong", {}, e), w("span", {}, t));
}
function ne(e, ...t) {
	return w("figure", { class: "ag-figure" }, w("h4", { class: "ag-figure-title" }, e), ...t);
}
// src/shell/page.ts
function re(e, t) {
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
function ie(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
var D = {
	games: 5e3,
	exactness: {
		positions: 3948,
		squares: 39118,
		largest_error: 0,
		certain_wrong: 0
	},
	sizes: [
		{
			size: "small",
			width: 9,
			height: 9,
			mines: 10,
			players: [
				{
					player: "local",
					games: 5e3,
					wins: {
						value: .8198,
						low: .8089019925317282,
						high: .8302069672722752
					},
					guesses_per_game: .6222,
					guesses_per_win: .3674066845572091,
					opened_share: .9675464788732394,
					fallbacks: 0,
					most_steps: 0
				},
				{
					player: "exact_random",
					games: 5e3,
					wins: {
						value: .957,
						low: .9510174548204589,
						high: .9622808398337923
					},
					guesses_per_game: .1102,
					guesses_per_win: .06415882967607106,
					opened_share: .9948647887323944,
					fallbacks: 0,
					most_steps: 564
				},
				{
					player: "coach",
					games: 5e3,
					wins: {
						value: .9632,
						low: .9576156936319843,
						high: .9680730811685608
					},
					guesses_per_game: .1218,
					guesses_per_win: .08222591362126246,
					opened_share: .9984422535211268,
					fallbacks: 0,
					most_steps: 661
				}
			],
			coach_over_local: {
				value: .1434,
				low: .13254835619754118,
				high: .15425164380245882
			},
			coach_over_exact_random: {
				value: .0062,
				low: .0005621572535794627,
				high: .011837842746420538
			},
			calibration: []
		},
		{
			size: "medium",
			width: 16,
			height: 16,
			mines: 40,
			players: [
				{
					player: "local",
					games: 5e3,
					wins: {
						value: .5136,
						low: .4997407089523154,
						high: .5274384087879421
					},
					guesses_per_game: 1.8246,
					guesses_per_win: 1.2242990654205608,
					opened_share: .9101759259259259,
					fallbacks: 0,
					most_steps: 0
				},
				{
					player: "exact_random",
					games: 5e3,
					wins: {
						value: .8472,
						low: .8369607124415271,
						high: .8569061757509367
					},
					guesses_per_game: .4472,
					guesses_per_win: .2580264400377715,
					opened_share: .9810388888888889,
					fallbacks: 0,
					most_steps: 7602
				},
				{
					player: "coach",
					games: 5e3,
					wins: {
						value: .8748,
						low: .865337920439352,
						high: .8836865890495177
					},
					guesses_per_game: .4844,
					guesses_per_win: .32373113854595337,
					opened_share: .9924481481481482,
					fallbacks: 0,
					most_steps: 8373
				}
			],
			coach_over_local: {
				value: .3612,
				low: .346099248241232,
				high: .37630075175876804
			},
			coach_over_exact_random: {
				value: .0276,
				low: .01754214114924392,
				high: .03765785885075608
			},
			calibration: []
		},
		{
			size: "large",
			width: 30,
			height: 16,
			mines: 99,
			players: [
				{
					player: "local",
					games: 5e3,
					wins: {
						value: .0154,
						low: .012339931229922144,
						high: .01920415281942107
					},
					guesses_per_game: 3.8444,
					guesses_per_win: 5.324675324675325,
					opened_share: .5126803149606299,
					fallbacks: 0,
					most_steps: 0
				},
				{
					player: "exact_random",
					games: 5e3,
					wins: {
						value: .372,
						low: .3587055960610345,
						high: .3854909428541862
					},
					guesses_per_game: 2.1174,
					guesses_per_win: 1.4591397849462366,
					opened_share: .8623312335958006,
					fallbacks: 0,
					most_steps: 917021
				},
				{
					player: "coach",
					games: 5e3,
					wins: {
						value: .5026,
						low: .48874421927346756,
						high: .5164517885298171
					},
					guesses_per_game: 2.7516,
					guesses_per_win: 2.2590529247910864,
					opened_share: .9354341207349082,
					fallbacks: 0,
					most_steps: 315716
				}
			],
			coach_over_local: {
				value: .4872,
				low: .47306927978120084,
				high: .5013307202187992
			},
			coach_over_exact_random: {
				value: .1306,
				low: .11538747339598265,
				high: .14581252660401733
			},
			calibration: [
				{
					squares: 27568,
					stated: 1983.5537585882305,
					mines: 1856
				},
				{
					squares: 659164,
					stated: 119497.87872720894,
					mines: 119331
				},
				{
					squares: 906693,
					stated: 192032.16811860626,
					mines: 192160
				},
				{
					squares: 61790,
					stated: 21073.345252979398,
					mines: 21290
				},
				{
					squares: 28116,
					stated: 12356.301428688708,
					mines: 12281
				},
				{
					squares: 52616,
					stated: 27256.79035330526,
					mines: 27139
				},
				{
					squares: 23519,
					stated: 15340.900445148334,
					mines: 15294
				},
				{
					squares: 14190,
					stated: 10619.590525119342,
					mines: 10633
				},
				{
					squares: 13198,
					stated: 11118.28469711947,
					mines: 11285
				},
				{
					squares: 3843,
					stated: 3578.1866932359226,
					mines: 3588
				}
			]
		}
	]
};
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
function ae(e, t) {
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
function k(e) {
	var t = ae(e, "string");
	return O(t) == "symbol" ? t : t + "";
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
// src/mines/rng.ts
var oe = class {
	constructor(e) {
		A(this, "state", void 0), this.state = e >>> 0;
	}
	nextFloat() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state, t = Math.imul(e ^ e >>> 15, 1 | e);
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) >>> 0 ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	below(e) {
		return Math.floor(this.nextFloat() * e);
	}
}, j = {
	small: {
		width: 9,
		height: 9,
		mines: 10
	},
	medium: {
		width: 16,
		height: 16,
		mines: 40
	},
	large: {
		width: 30,
		height: 16,
		mines: 99
	}
}, se = /* @__PURE__ */ new Map();
function M(e, t) {
	let n = `${e}x${t}`, r = se.get(n);
	if (r) return r;
	let i = [];
	for (let n = 0; n < e * t; n++) {
		let r = Math.floor(n / e), a = n % e, o = [];
		for (let n = r - 1; n <= r + 1; n++) for (let i = a - 1; i <= a + 1; i++) n >= 0 && n < t && i >= 0 && i < e && (n !== r || i !== a) && o.push(n * e + i);
		i.push(o);
	}
	return se.set(n, i), i;
}
function ce(e, t) {
	let n = /* @__PURE__ */ new Set([t, ...M(e.width, e.height)[t]]);
	return e.width * e.height - n.size >= e.mines ? n : /* @__PURE__ */ new Set([t]);
}
function le(e, t, n) {
	let r = ce(e, t), i = [];
	for (let t = 0; t < e.width * e.height; t++) r.has(t) || i.push(t);
	let a = new oe(n);
	for (let t = 0; t < e.mines; t++) {
		let e = t + a.below(i.length - t);
		[i[t], i[e]] = [i[e], i[t]];
	}
	let o = Array(e.width * e.height).fill(!1);
	for (let t of i.slice(0, e.mines)) o[t] = !0;
	return o;
}
function N(e, t, n) {
	return M(e, t).map((e) => e.filter((e) => n[e]).length);
}
function ue(e, t, n) {
	let r = le(e, t, n);
	return {
		size: e,
		mines: r,
		numbers: N(e.width, e.height, r)
	};
}
var de = class {
	constructor(e) {
		A(this, "board", void 0), A(this, "view", void 0), A(this, "status", "playing"), A(this, "safeLeft", void 0), this.board = e, this.view = Array(e.mines.length).fill(-1), this.safeLeft = e.mines.length - e.size.mines;
	}
	reveal(e) {
		if (this.status !== "playing" || this.view[e] !== -1) return [];
		if (this.board.mines[e]) return this.status = "lost", [e];
		let t = M(this.board.size.width, this.board.size.height), n = [], r = [e];
		for (this.view[e] = this.board.numbers[e]; r.length > 0;) {
			let e = r.pop();
			if (n.push(e), this.board.numbers[e] === 0) for (let n of t[e]) this.view[n] === -1 && (this.view[n] = this.board.numbers[n], r.push(n));
		}
		return this.safeLeft -= n.length, this.safeLeft === 0 && (this.status = "won"), n.sort((e, t) => e - t);
	}
}, P = 2e6, F = class extends Error {}, I = /* @__PURE__ */ new Map();
function L(e, t) {
	if (t < 0 || t > e) return 0n;
	let n = Math.min(t, e - t), r = `${e},${n}`, i = I.get(r);
	if (i !== void 0) return i;
	let a = 1n;
	for (let t = 1; t <= n; t++) a = a * BigInt(e - n + t) / BigInt(t);
	return I.set(r, a), a;
}
function R(e, t) {
	let n = BigInt(Math.max(0, t.toString(2).length - 1e3));
	return Number(e >> n) / Number(t >> n);
}
function z(e, t, n) {
	let r = M(e, t), i = [], a = [];
	return n.forEach((e, t) => {
		if (e === -1) return;
		let o = r[t].filter((e) => n[e] === -1);
		o.length > 0 && (i.push(o), a.push(e));
	}), {
		touching: i,
		needed: a
	};
}
function fe(e) {
	let t = /* @__PURE__ */ new Map();
	e.forEach((e, n) => {
		for (let r of e) {
			let e = t.get(r);
			e ? e.push(n) : t.set(r, [n]);
		}
	});
	let n = /* @__PURE__ */ new Map();
	for (let e of [...t.keys()].sort((e, t) => e - t)) {
		let r = t.get(e), i = r.join(","), a = n.get(i);
		a ? a.cells.push(e) : n.set(i, {
			cells: [e],
			constraints: r
		});
	}
	return [...n.values()];
}
function pe(e) {
	let t = /* @__PURE__ */ new Map();
	e.forEach((e, n) => {
		for (let r of e.constraints) {
			let e = t.get(r);
			e ? e.push(n) : t.set(r, [n]);
		}
	});
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let i = 0; i < e.length; i++) {
		if (n.has(i)) continue;
		n.add(i);
		let a = [i];
		for (let r = 0; r < a.length; r++) for (let i of e[a[r]].constraints) for (let e of t.get(i)) n.has(e) || (n.add(e), a.push(e));
		r.push(a.map((t) => e[t]));
	}
	return r;
}
function me(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.constraints) i.set(e, (i.get(e) ?? 0) + t.cells.length);
	let a = /* @__PURE__ */ new Map();
	for (let e of i.keys()) a.set(e, t[e]);
	let o = e.reduce((e, t) => e + t.cells.length, 0), s = Array(Math.min(o, n) + 1).fill(0n), c = s.map(() => Array(e.length).fill(0n)), l = Array(e.length).fill(0), u = 0, d = (t, o, f) => {
		if (t === e.length) {
			s[f] += o;
			let t = c[f];
			l.forEach((n, r) => {
				n && (t[r] += o * BigInt(n) / BigInt(e[r].cells.length));
			});
			return;
		}
		let p = e[t], m = p.cells.length;
		for (let e of p.constraints) i.set(e, i.get(e) - m);
		for (let e = 0; e <= Math.min(m, n - f); e++) if (p.constraints.every((t) => a.get(t) - e >= 0 && a.get(t) - e <= i.get(t))) {
			if (u += 1, u > r) throw new F(`more than ${r} steps in one component`);
			for (let t of p.constraints) a.set(t, a.get(t) - e);
			l[t] = e, d(t + 1, o * L(m, e), f + e);
			for (let t of p.constraints) a.set(t, a.get(t) + e);
		}
		l[t] = 0;
		for (let e of p.constraints) i.set(e, i.get(e) + m);
	};
	return d(0, 1n, 0), {
		ways: s,
		hits: c,
		steps: u
	};
}
function B(e, t) {
	let n = Array(e.length + t.length - 1).fill(0n);
	return e.forEach((e, r) => {
		e && t.forEach((t, i) => n[r + i] += e * t);
	}), n;
}
function V(e) {
	let t = [[1n]];
	for (let n of e) t.push(B(t.at(-1), n));
	let n = [[1n]];
	for (let t of [...e].reverse()) n.push(B(n.at(-1), t));
	return n.reverse(), e.map((e, r) => B(t[r], n[r + 1]));
}
function H(e, t, n, r, i = P) {
	let { touching: a, needed: o } = z(e, t, r), s = pe(fe(a)), c = new Set(s.flatMap((e) => e.flatMap((e) => e.cells))), l = [];
	r.forEach((e, t) => {
		e === -1 && !c.has(t) && l.push(t);
	});
	let u = s.map((e) => me(e, o, n, i)), d = u.map((e) => e.ways), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = V(d), g = 0n;
	s.forEach((e, t) => {
		let r = u[t], i = h[t], a = r.ways.map((e, t) => i.reduce((e, r, i) => e + r * L(l.length, n - t - i), 0n));
		if (g = r.ways.reduce((e, t, n) => e + t * a[n], 0n), g === 0n) throw Error("no placement of the mines agrees with the view");
		e.forEach((e, t) => {
			let n = r.ways.reduce((e, n, i) => e + r.hits[i][t] * a[i], 0n);
			for (let t of e.cells) f.set(t, R(n, g)), n === 0n ? p.add(t) : n === g && m.add(t);
		});
	});
	let _ = [1n];
	for (let e of d) _ = B(_, e);
	if (s.length === 0 && (g = L(l.length, n), g === 0n)) throw Error("no placement of the mines agrees with the view");
	if (l.length > 0) {
		let e = _.reduce((e, t, r) => e + t * L(l.length - 1, n - r - 1), 0n);
		for (let t of l) f.set(t, R(e, g)), e === 0n ? p.add(t) : e === g && m.add(t);
	}
	return {
		chances: f,
		safe: p,
		mines: m,
		placements: g,
		steps: u.reduce((e, t) => e + t.steps, 0)
	};
}
// src/mines/coach.ts
var U = [
	{
		level: "odds",
		label: "Full odds",
		note: "Every hidden square is shaded by its exact chance of hiding a mine, and where the squares are big enough the chance is written on them in percent, so on a small screen you point at a square to read it."
	},
	{
		level: "certain",
		label: "Certain only",
		note: "Only the squares that the numbers prove are safe, or prove are mines, are marked, so you still have to judge the rest yourself."
	},
	{
		level: "check",
		label: "Check my clicks",
		note: "Nothing is marked on the board, but after each click the coach tells you whether it was a safe move or a guess."
	},
	{
		level: "off",
		label: "Off",
		note: "There is no help while you play, and the coach only shows how many guesses you made once the game is over."
	}
], W = 1e-9, G = 4e5;
function he(e, t) {
	let n = M(e.width, e.height), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = !0;
	for (; a;) a = !1, t.forEach((e, o) => {
		if (e === -1) return;
		let s = n[o].filter((e) => t[e] === -1 && !r.has(e)), c = s.filter((e) => i.has(e)).length, l = s.filter((e) => !i.has(e));
		if (l.length !== 0) {
			if (c === e) l.forEach((e) => r.add(e));
			else if (s.length === e) l.forEach((e) => i.add(e));
			else return;
			a = !0;
		}
	});
	return {
		safe: r,
		mines: i
	};
}
function ge(e, t) {
	try {
		let n = H(e.width, e.height, e.mines, t, G);
		return {
			odds: n,
			safe: n.safe,
			mines: n.mines,
			lowest: Math.min(...n.chances.values())
		};
	} catch (n) {
		if (!(n instanceof F)) throw n;
		return {
			odds: null,
			...he(e, t),
			lowest: null
		};
	}
}
function _e(e) {
	if (e.safe.size > 0) return [...e.safe].sort((e, t) => e - t);
	if (!e.odds || e.lowest === null) return [];
	for (let [t, n] of [...e.odds.chances].sort((e, t) => e[0] - t[0])) if (n <= e.lowest + W) return [t];
	return [];
}
function ve(e, t) {
	if (e.safe.has(t)) return { kind: "certain" };
	if (e.mines.has(t)) return { kind: "known-mine" };
	let n = e.odds?.chances.get(t) ?? null;
	return e.safe.size > 0 ? {
		kind: "unforced",
		chance: n,
		safeCount: e.safe.size
	} : n === null || e.lowest === null ? {
		kind: "best-guess",
		chance: n ?? 0
	} : n <= e.lowest + W ? {
		kind: "best-guess",
		chance: n
	} : {
		kind: "worse-guess",
		chance: n,
		lowest: e.lowest
	};
}
function K(e) {
	if (e === 0) return "0%";
	if (e === 1) return "100%";
	let t = e * 100;
	return t < 1 ? "<1%" : t > 99 ? ">99%" : `${Math.round(t)}%`;
}
function ye(e) {
	switch (e.kind) {
		case "certain": return "That was a certain move, since the numbers proved the square was safe.";
		case "known-mine": return "The numbers already proved that square was a mine.";
		case "unforced": return `That was a guess you did not need${e.chance === null ? "" : `, with a ${K(e.chance)} chance of a mine`}, since ${e.safeCount} square${e.safeCount === 1 ? " was" : "s were"} certain to be safe.`;
		case "best-guess": return `No square was certain, so you had to guess, and you picked the best one with a ${K(e.chance)} chance of a mine, the lowest on the board.`;
		case "worse-guess": return `No square was certain, so you had to guess, but your square had a ${K(e.chance)} chance of a mine where the best one had ${K(e.lowest)}.`;
	}
}
// src/mines/view.ts
var q = "minefield-odds", be = "minefield-odds:v1", xe = {
	small: "Small",
	medium: "Medium",
	large: "Large"
}, Se = {
	local: "One number at a time",
	exact_random: "Exact, guesses at random",
	coach: "Exact, guesses the lowest odds"
}, Ce = "\n.ai-game--minefield-odds .mo-board-wrap { overflow-x: auto; padding-bottom: 2px; }\n.ai-game--minefield-odds .mo-board {\n  display: grid; gap: 2px; width: max-content; margin: 0 auto; padding: 6px;\n  background: var(--ag-bg); border: 1px solid var(--ag-line); border-radius: var(--ag-radius);\n  user-select: none; -webkit-user-select: none; touch-action: manipulation;\n}\n.ai-game--minefield-odds .mo-cell {\n  position: relative; width: var(--mo-cell); height: var(--mo-cell); padding: 0; margin: 0;\n  display: flex; align-items: center; justify-content: center;\n  font: 600 calc(var(--mo-cell) * 0.55)/1 var(--ag-font); font-variant-numeric: tabular-nums;\n  border: 0; border-radius: 4px; cursor: pointer; color: var(--ag-ink);\n  -webkit-touch-callout: none;\n}\n.ai-game--minefield-odds .mo-hidden {\n  background: linear-gradient(180deg, #2a3e55 0%, #22344a 100%);\n  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 0 rgba(0,0,0,0.25);\n}\n.ai-game--minefield-odds .mo-hidden:hover { background: #2f4763; }\n.ai-game--minefield-odds .mo-tint { position: absolute; inset: 0; border-radius: 4px; pointer-events: none; }\n.ai-game--minefield-odds .mo-pct {\n  position: relative; font-size: calc(var(--mo-cell) * 0.36); font-weight: 600; color: #fff;\n  text-shadow: 0 1px 2px rgba(0,0,0,0.7);\n}\n.ai-game--minefield-odds .mo-open { background: var(--ag-panel); cursor: default; }\n.ai-game--minefield-odds .mo-n1 { color: #8fb5e4; }\n.ai-game--minefield-odds .mo-n2 { color: #3fb59f; }\n.ai-game--minefield-odds .mo-n3 { color: #e0a43a; }\n.ai-game--minefield-odds .mo-n4 { color: #c27bd6; }\n.ai-game--minefield-odds .mo-n5 { color: #e06a78; }\n.ai-game--minefield-odds .mo-n6 { color: #5fd0e6; }\n.ai-game--minefield-odds .mo-n7 { color: #e4ebf3; }\n.ai-game--minefield-odds .mo-n8 { color: #9aabbd; }\n.ai-game--minefield-odds .mo-safe::after {\n  content: \"\"; position: absolute; width: 38%; height: 38%; border-radius: 50%;\n  border: 2px solid var(--ag-good); box-sizing: border-box;\n}\n.ai-game--minefield-odds .mo-known::after {\n  content: \"\"; position: absolute; width: 34%; height: 34%; transform: rotate(45deg);\n  border: 2px solid var(--ag-bad); box-sizing: border-box;\n}\n.ai-game--minefield-odds .mo-flag::before {\n  content: \"\"; position: absolute; left: 38%; top: 22%; width: 0; height: 0;\n  border-top: calc(var(--mo-cell) * 0.16) solid transparent; border-bottom: calc(var(--mo-cell) * 0.16) solid transparent;\n  border-left: calc(var(--mo-cell) * 0.3) solid var(--ag-warn);\n}\n.ai-game--minefield-odds .mo-flag::after {\n  content: \"\"; position: absolute; left: 34%; top: 20%; width: 2px; height: 58%; background: var(--ag-ink);\n}\n.ai-game--minefield-odds .mo-mine::before {\n  content: \"\"; position: absolute; width: 44%; height: 44%; border-radius: 50%;\n  background: radial-gradient(circle at 35% 35%, #c9d4e0 0 18%, #3a4757 20% 100%);\n  box-shadow: 0 0 0 2px rgba(201, 212, 224, 0.35);\n}\n.ai-game--minefield-odds .mo-blast { background: var(--ag-bad); }\n.ai-game--minefield-odds .mo-wrong::after {\n  content: \"\\00d7\"; position: absolute; color: var(--ag-bad); font-size: calc(var(--mo-cell) * 0.8);\n}\n.ai-game--minefield-odds .mo-hint { outline: 3px solid var(--ag-good); outline-offset: -1px; z-index: 1; }\n.ai-game--minefield-odds .mo-bar { display: flex; flex-wrap: wrap; gap: 6px 16px; align-items: baseline; }\n.ai-game--minefield-odds .mo-verdict { min-height: 2.8em; }\n.ai-game--minefield-odds .mo-verdict.mo-good { color: var(--ag-good); }\n.ai-game--minefield-odds .mo-verdict.mo-poor { color: var(--ag-warn); }\n.ai-game--minefield-odds .mo-verdict.mo-bad { color: var(--ag-bad); }\n.ai-game--minefield-odds .mo-tally { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; font-size: 14px; }\n.ai-game--minefield-odds .mo-tally dt { color: var(--ag-muted); }\n.ai-game--minefield-odds .mo-tally dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }\n.ai-game--minefield-odds .mo-legend { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--ag-muted); }\n.ai-game--minefield-odds .mo-legend i {\n  display: inline-block; width: 90px; height: 8px; border-radius: 4px;\n  background: linear-gradient(90deg, rgba(63,181,159,0.8), rgba(63,181,159,0.1), rgba(224,106,120,0.1), rgba(224,106,120,0.9));\n}\n";
function we(e, t) {
	if (e <= t) return `rgba(63, 181, 159, ${(.1 + .7 * (t > 0 ? (t - e) / t : 0)).toFixed(2)})`;
	let n = (e - t) / (1 - t);
	return `rgba(224, 106, 120, ${(.1 + .8 * Math.sqrt(n)).toFixed(2)})`;
}
function Te() {
	return {
		certain: 0,
		bestGuesses: 0,
		worseGuesses: 0,
		unforced: 0,
		hints: 0
	};
}
function Ee(e) {
	let t = {
		help: "odds",
		size: "small",
		career: {
			games: 0,
			wins: 0,
			guesses: 0,
			unforced: 0
		}
	};
	try {
		let n = e?.getItem(be);
		if (!n) return t;
		let r = JSON.parse(n);
		return {
			help: U.some((e) => e.level === r.help) ? r.help : t.help,
			size: r.size && r.size in j ? r.size : t.size,
			career: {
				...t.career,
				...r.career ?? {}
			}
		};
	} catch {
		return t;
	}
}
function De() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return globalThis.crypto?.getRandomValues?.(e), e[0] || Math.floor(Math.random() * 2 ** 32);
}
function Oe(e) {
	return e.kind === "certain" || e.kind === "best-guess" ? "mo-good" : e.kind === "worse-guess" ? "mo-poor" : "mo-bad";
}
function ke(e) {
	let t = e.ownerDocument;
	s(t, q, Ce);
	let n = re(e, q), r = null;
	try {
		r = t.defaultView?.localStorage ?? null;
	} catch {
		r = null;
	}
	let i = Ee(r), a = i.size, o = i.help, c = i.career, l = null, u = -1, d = 0, f = /* @__PURE__ */ new Set(), p = !1, m = Te(), h = null, g = null, _ = -1, v = /* @__PURE__ */ new Set(), y = 0, b = 0, S = [], O = () => {
		try {
			r?.setItem(be, JSON.stringify({
				help: o,
				size: a,
				career: c
			}));
		} catch {}
	}, ae = Object.keys(j).map((e) => T(xe[e], () => {
		a = e, u = -1, O(), G(), Ie();
	})), k = w("select", {
		class: "ag-select",
		"aria-label": "Coach help"
	});
	for (let e of U) k.append(w("option", { value: e.level }, `Help: ${e.label}`));
	k.value = o, k.addEventListener("change", () => {
		o = k.value, O(), $();
	});
	let A = T("Flag mode", () => {
		p = !p, $();
	}), oe = T("Show best move", () => Pe()), se = T("New board", () => G(), { class: "ag-button ag-primary" }), ce = T("Replay board", () => G(d));
	n.top.append(w("div", { class: "ag-row" }, ...ae), w("div", { class: "ag-row" }, k, A, oe, ce, se));
	let le = w("strong", { class: "ag-numbers" }), N = w("span", {
		class: "ag-status",
		"aria-live": "polite"
	}), P = w("span", { class: "mo-legend" }, "safer", w("i"), "riskier than a hidden square picked at random"), F = w("div", {
		class: "mo-board",
		role: "grid",
		"aria-label": "Minefield"
	}), I = w("div", { class: "mo-board-wrap" }, F);
	n.stage.append(w("div", { class: "mo-bar" }, le, N, P), I, w("p", { class: "ag-muted" }, w("span", { class: "ag-keys-only" }, "Click to open a square, right-click to flag it. "), w("span", { class: "ag-touch-only" }, "Tap to open a square, hold or use Flag mode to flag it. "), "Clicking a number that already has all its flags around it opens the rest of the squares next to it."));
	let L = w("p", { class: "ag-muted" }), R = w("p", { class: "mo-verdict" }), z = w("p", { class: "ag-muted ag-numbers" }), fe = w("dl", { class: "mo-tally" }), pe = w("p", { class: "ag-muted" });
	n.side.append(te("Coach", L, R, z), te("This game", fe, pe));
	let me = w("div", { class: "ag-wide-inner" });
	n.wide.append(me);
	let B = [], V = 28, H = !1;
	function W() {
		return j[a];
	}
	function G(e) {
		l = null, d = e ?? De(), f = /* @__PURE__ */ new Set(), m = Te(), h = null, g = null, _ = -1, v = /* @__PURE__ */ new Set(), ke(), e !== void 0 && u >= 0 && he(u), $();
	}
	function he(e) {
		u = e, l = new de(ue(W(), e, d)), l.reveal(e), Ae();
	}
	function ke() {
		let { width: e, height: t } = W(), r = Math.max(240, I.clientWidth || n.stage.clientWidth || 600) - 14, i = (e) => Math.floor((r - (e - 1) * 2) / e);
		H = e > t && i(e) < 20 && i(t) > i(e);
		let a = H ? t : e;
		V = Math.max(16, Math.min(36, i(a))), F.style.setProperty("--mo-cell", `${V}px`), F.style.gridTemplateColumns = `repeat(${a}, var(--mo-cell))`, B = [];
		let o = [], s = H ? e : t;
		for (let t = 0; t < s; t++) for (let n = 0; n < a; n++) o.push(H ? n * e + t : t * e + n);
		let c = o.map((e) => {
			let t = w("button", {
				type: "button",
				class: "mo-cell",
				"data-cell": String(e)
			});
			return B[e] = t, t;
		});
		F.replaceChildren(...c);
	}
	function J() {
		return !l || l.status !== "playing" ? null : (h === null && (h = ge(W(), l.view)), h);
	}
	function Ae() {
		h = null, clearTimeout(b), l?.status === "playing" ? b = window.setTimeout(() => {
			J(), $();
		}, 0) : l && je();
	}
	function je() {
		l && (v = /* @__PURE__ */ new Set(), c.games += 1, l.status === "won" && (c.wins += 1), c.guesses += m.bestGuesses + m.worseGuesses + m.unforced, c.unforced += m.unforced, O());
	}
	function Me(e) {
		e.kind === "certain" ? m.certain += 1 : e.kind === "best-guess" ? m.bestGuesses += 1 : e.kind === "worse-guess" ? m.worseGuesses += 1 : m.unforced += 1;
	}
	function Ne(e) {
		if (!l) return;
		let t = J(), n = {
			certain: 0,
			"best-guess": 1,
			"worse-guess": 2,
			unforced: 3,
			"known-mine": 4
		}, r = null;
		for (let i of e) if (!(l.view[i] !== -1 || f.has(i))) {
			if (t) {
				let e = ve(t, i);
				(!r || n[e.kind] > n[r.kind]) && (r = e);
			}
			if (l.reveal(i), l.status === "lost") {
				_ = i;
				break;
			}
		}
		r && (Me(r), g = r), Ae(), $();
	}
	function Y(e, t) {
		if (!l) {
			if (t) return;
			he(e), $();
			return;
		}
		if (l.status !== "playing") return;
		let n = l.view[e];
		if (n === -1) {
			t ? (f.has(e) ? f.delete(e) : f.add(e), $()) : f.has(e) || Ne([e]);
			return;
		}
		let r = M(W().width, W().height)[e], i = r.filter((e) => f.has(e)).length;
		n > 0 && i === n && Ne(r.filter((e) => l.view[e] === -1 && !f.has(e)));
	}
	function Pe() {
		if (!l) v = /* @__PURE__ */ new Set([Math.floor(W().height / 2) * W().width + Math.floor(W().width / 2)]);
		else {
			let e = J();
			if (!e) return;
			v = new Set(_e(e)), v.size > 0 && (m.hints += 1);
		}
		clearTimeout(y), y = window.setTimeout(() => {
			v = /* @__PURE__ */ new Set(), $();
		}, 2500), $();
	}
	let X = 0, Z = !1, Q = (e) => {
		let t = e.target?.closest(".mo-cell");
		return t ? Number(t.dataset.cell) : null;
	};
	F.addEventListener("click", (e) => {
		let t = Q(e);
		t !== null && (Z ? Z = !1 : Y(t, p));
	}), F.addEventListener("contextmenu", (e) => {
		e.preventDefault();
		let t = Q(e);
		t !== null && !Z && Y(t, !0);
	}), F.addEventListener("pointerdown", (e) => {
		if (e.pointerType === "mouse") return;
		let t = Q(e);
		t !== null && (Z = !1, clearTimeout(X), X = window.setTimeout(() => {
			Z = !0, Y(t, !p);
		}, 450));
	});
	for (let e of [
		"pointerup",
		"pointercancel",
		"pointerleave"
	]) F.addEventListener(e, () => clearTimeout(X));
	F.addEventListener("keydown", (e) => {
		let t = Q(e);
		t !== null && e.key.toLowerCase() === "f" && (e.preventDefault(), Y(t, !0));
	}), F.addEventListener("pointerover", (e) => {
		let t = Q(e);
		if (t === null || o !== "odds" || !l || l.status !== "playing") return;
		let n = h?.odds?.chances.get(t);
		z.textContent = n === void 0 ? "" : `The square under the pointer has a ${K(n)} chance of a mine.`;
	});
	function Fe(e, t) {
		let n = B[e], r = ["mo-cell"], i = "";
		n.replaceChildren(), n.removeAttribute("style");
		let a = l ? l.view[e] : -1, s = l !== null && l.status !== "playing", c = l?.board.mines[e] ?? !1;
		if (a !== -1) r.push("mo-open"), a > 0 && (r.push(`mo-n${a}`), n.textContent = String(a)), i = a === 0 ? "open, no mines around" : `open, ${a} around`;
		else if (s && e === _) r.push("mo-open", "mo-blast", "mo-mine"), i = "the mine you opened";
		else if (s && c && !f.has(e)) r.push("mo-open", "mo-mine"), i = "mine";
		else if (r.push("mo-hidden"), i = "hidden", f.has(e)) r.push("mo-flag"), i = "flagged", s && !c && r.push("mo-wrong");
		else if (l && l.status === "playing" && h) {
			(o === "odds" || o === "certain") && (h.safe.has(e) ? r.push("mo-safe") : h.mines.has(e) && r.push("mo-known"));
			let a = h.odds?.chances.get(e);
			o === "odds" && a !== void 0 && (i = `hidden, ${K(a)} chance of a mine`, !h.safe.has(e) && !h.mines.has(e) && (n.append(w("span", {
				class: "mo-tint",
				style: `background:${we(a, t)}`
			})), V >= 26 && n.append(w("span", { class: "mo-pct" }, K(a).replace("%", "")))));
		}
		v.has(e) && r.push("mo-hint"), n.className = r.join(" ");
		let u = Math.floor(e / W().width) + 1, d = e % W().width + 1;
		n.setAttribute("aria-label", `Row ${u}, column ${d}: ${i}`);
	}
	function $() {
		ae.forEach((e, t) => e.setAttribute("aria-pressed", String(Object.keys(j)[t] === a))), A.setAttribute("aria-pressed", String(p));
		let e = l?.status === "playing";
		oe.disabled = l !== null && !e, ce.disabled = l === null;
		let t = l ? l.view.filter((e) => e === -1).length : 1, n = W().mines / Math.max(1, t);
		for (let e = 0; e < B.length; e++) Fe(e, n);
		le.textContent = `${W().mines - f.size} mines left`, l ? l.status === "won" ? N.textContent = "You cleared the board, so every safe square is open." : l.status === "lost" ? N.textContent = "That was a mine, so the game is over and the whole field is shown." : N.textContent = h && !h.odds ? "There are too many ways the mines could lie to count them all here, so for now the coach only shows what single numbers prove." : "" : N.textContent = "Open any square to start, and since the first one is always safe, it opens up an area for you.", N.classList.toggle("ag-error", l?.status === "lost"), P.hidden = o !== "odds", L.textContent = U.find((e) => e.level === o).note;
		let r = o !== "off" || !e;
		R.className = `mo-verdict ${g && r ? Oe(g) : ""}`, R.textContent = g && r ? ye(g) : "", e || (z.textContent = "");
		let i = [
			["Certain clicks", m.certain],
			["Needed guesses at the best odds", m.bestGuesses],
			["Needed guesses at worse odds", m.worseGuesses],
			["Guesses you did not need", m.unforced],
			["Hints used", m.hints]
		];
		fe.replaceChildren(...i.flatMap(([t, n]) => [w("dt", {}, t), w("dd", {}, o === "off" && e && t !== "Hints used" ? "?" : String(n))])), pe.textContent = c.games === 0 ? "Your record on this device shows up here after your first game." : `On this device you have won ${c.wins} of ${c.games} games, and ${c.unforced} of your ${c.guesses} guesses were not needed.`;
	}
	function Ie() {
		let e = D.sizes.find((e) => e.size === a) ?? D.sizes[D.sizes.length - 1], t = D.sizes.find((e) => e.calibration.length > 0), n = e.players.find((e) => e.player === "coach"), r = e.players.find((e) => e.player === "local"), i = (e) => `${(100 * e).toFixed(1)}%`, o = e.players.map((e) => ({
			label: Se[e.player] ?? e.player,
			value: Math.round(1e3 * e.wins.value) / 10,
			note: `${i(e.wins.value)} (${i(e.wins.low)} to ${i(e.wins.high)})`
		})), s = w("div"), c = w("div");
		S.push(ee(s, (e) => C(o, 100, { width: e })));
		let l = [
			w("p", {}, "The coach counts every way the remaining mines could lie that fits the numbers on show, so the chance it gives each square is exact and not an estimate. ", `I had three players play the same ${D.games.toLocaleString("en")} ${xe[e.size].toLowerCase()} boards (${e.width} by ${e.height}, ${e.mines} mines) from the same first click. `, `The first reads one number at a time and guesses at random when no single number proves a square safe, and it wins ${i(r.wins.value)} of games. `, `The other two use the exact odds to find every certain move, and where they have to guess, one picks at random and the coach picks the square with the lowest chance of a mine, which wins ${i(n.wins.value)}.`),
			w("div", { class: "ag-stats" }, E(i(n.wins.value), `games won by the coach, ${xe[e.size].toLowerCase()} board`), E(`+${(100 * e.coach_over_local.value).toFixed(1)}`, "percentage points more games won than reading one number at a time"), E(`${D.exactness.positions.toLocaleString("en")}`, `small positions where I checked the coach against a list of every possible layout, and the largest difference was ${D.exactness.largest_error}`)),
			w("div", { class: "ag-grid" }, ne("Games won, with 95% intervals", s), ne("The chance the coach gave against how often there was a mine", c))
		];
		if (t) {
			let e = t.calibration.filter((e) => e.squares > 0).map((e) => [Math.round(1e3 * (e.stated / e.squares)) / 10, Math.round(1e3 * (e.mines / e.squares)) / 10]);
			S.push(ee(c, (t) => x([{
				name: "Exactly right",
				points: [[0, 0], [100, 100]],
				colour: "var(--ag-muted)"
			}, {
				name: "Coach, large boards",
				points: e
			}], {
				width: t,
				xLabel: "stated %",
				yLabel: "mines %",
				yUnit: "%"
			})));
		}
		me.replaceChildren(...l);
	}
	let Le = t.defaultView, Re = () => {
		ke(), $();
	};
	return Le?.addEventListener("resize", Re), S.push(() => Le?.removeEventListener("resize", Re)), G(), Ie(), { destroy() {
		clearTimeout(y), clearTimeout(b), clearTimeout(X);
		for (let e of S) e();
		ie(e, q);
	} };
}
// src/games/minefield-odds.ts
var J = u(q, (e) => ke(e));
export { J as mount };
