function e(e, t) {
	let n = document.createElementNS("http://www.w3.org/2000/svg", e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function t(t, n, r, i = "start") {
	let a = e("text", {
		x: t,
		y: n,
		"text-anchor": i
	});
	return a.textContent = r, a;
}
var n = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
};
function r(r, i = 160, a = "", o = "") {
	let s = e("svg", {
		class: "ag-chart",
		viewBox: `0 0 320 ${i + 18}`,
		role: "img"
	}), c = r.flatMap((e) => e.points.map(([e]) => e)), l = r.flatMap((e) => e.points.map(([, e]) => e)), u = Math.max(1, ...c), d = Math.max(1, ...l), f = 320 - n.left - n.right, p = i - n.top - n.bottom, m = (e) => n.left + e / u * f, h = (e) => n.top + p - e / d * p;
	return s.append(e("line", {
		x1: n.left,
		y1: n.top + p,
		x2: 320 - n.right,
		y2: n.top + p,
		stroke: "var(--ag-line)"
	}), e("line", {
		x1: n.left,
		y1: n.top,
		x2: n.left,
		y2: n.top + p,
		stroke: "var(--ag-line)"
	}), t(n.left - 4, n.top + 8, String(Math.round(d)), "end"), t(n.left - 4, n.top + p, "0", "end"), t(320 - n.right, i - 6, `${Math.round(u)}${a ? ` ${a}` : ""}`, "end")), o && s.append(t(n.left + 4, n.top + 8, o)), r.forEach((r, a) => {
		let o = `var(--ag-series-${a % 4 + 1})`;
		if (r.points.length) {
			let t = r.points.map(([e, t], n) => `${n ? "L" : "M"}${m(e).toFixed(1)},${h(t).toFixed(1)}`).join("");
			s.append(e("path", {
				d: t,
				fill: "none",
				stroke: o,
				"stroke-width": 2
			}));
		}
		let c = n.left + a * 120;
		s.append(e("rect", {
			x: c,
			y: i + 6,
			width: 10,
			height: 10,
			fill: o,
			rx: 2
		}), t(c + 14, i + 15, r.name));
	}), s.setAttribute("aria-label", r.map((e) => e.name).join(", ")), s;
}
// src/shell/dom.ts
function i(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function a(e, t, n = {}) {
	let r = i("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
function o(e, ...t) {
	return i("section", { class: "ag-panel" }, i("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/compat.ts
function s(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return s(t);
		return 0;
	}
	return e.x ?? 0;
}
function c(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(s(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function l() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		c(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var u = "#3b74b8", d = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": u,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": u,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function f() {
	return Object.entries(d).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
function p(e, t) {
	return getComputedStyle(e).getPropertyValue(t).trim() || d[t];
}
// src/shell/styles.ts
var m = `
.ai-game {
  ${f()}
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
function h(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function g(e) {
	h(e, "base", m);
}
// src/shell/mount.ts
var _ = /* @__PURE__ */ new WeakMap();
function v(e, t) {
	let n = (e, n = {}) => {
		let r = _.get(e);
		if (r) return r;
		l(), g(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw y(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), _.delete(e);
		} };
		return _.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function y(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function b(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function ee(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (_.has(n) && b(n)) return n === e;
	return !1;
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function x(e) {
	"@babel/helpers - typeof";
	return x = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, x(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function S(e, t) {
	if (x(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (x(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function C(e) {
	var t = S(e, "string");
	return x(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function w(e, t, n) {
	return (t = C(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var te = class {
	constructor(e, t = (...e) => fetch(...e)) {
		w(this, "base", void 0), w(this, "fetcher", void 0), w(this, "manifestPromise", null), w(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function T(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/page.ts
function ne(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: i("div", { class: "ag-top" }),
		stage: i("div", { class: "ag-stage" }),
		side: i("div", { class: "ag-side" }),
		live: i("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, i("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function re(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/arena/data.ts
var E = {
	experiment: "headline",
	commit: "f4c4b55",
	stepsPerRun: 2304e4,
	botsCatch: .2452,
	verdict: {
		armsRaceBoth: 10,
		armsRaceFoxes: 10,
		armsRaceHares: 10,
		seeds: 10,
		armsRaceHolds: !0,
		foxP: .9048,
		hareP: .9823,
		hallOfFameHelps: !1
	},
	last: {
		plain: {
			foxPanel: .7206,
			harePanel: .5459,
			foxVsBot: .6738,
			hareVsBot: .6859
		},
		hall_of_fame: {
			foxPanel: .7047,
			harePanel: .5015,
			foxVsBot: .6631,
			hareVsBot: .6509
		}
	},
	curves: {
		plain: [
			[
				0,
				.2295,
				.3115
			],
			[
				25,
				.4166,
				.4109
			],
			[
				50,
				.4981,
				.433
			],
			[
				75,
				.6035,
				.4851
			],
			[
				100,
				.6152,
				.5
			],
			[
				125,
				.6207,
				.5073
			],
			[
				150,
				.6635,
				.5394
			],
			[
				175,
				.6847,
				.5072
			],
			[
				200,
				.6958,
				.544
			],
			[
				225,
				.6956,
				.5426
			],
			[
				250,
				.7045,
				.5632
			],
			[
				275,
				.7134,
				.5541
			],
			[
				299,
				.7206,
				.5459
			]
		],
		hall_of_fame: [
			[
				0,
				.1543,
				.2843
			],
			[
				25,
				.3673,
				.3532
			],
			[
				50,
				.4783,
				.4242
			],
			[
				75,
				.5272,
				.4383
			],
			[
				100,
				.6122,
				.4515
			],
			[
				125,
				.6553,
				.4574
			],
			[
				150,
				.6461,
				.4834
			],
			[
				175,
				.6678,
				.4786
			],
			[
				200,
				.6447,
				.4809
			],
			[
				225,
				.6769,
				.5001
			],
			[
				250,
				.6676,
				.511
			],
			[
				275,
				.6902,
				.4943
			],
			[
				299,
				.7047,
				.5015
			]
		]
	},
	grid: {
		generations: [
			0,
			10,
			20,
			30,
			40,
			50,
			60,
			70,
			80,
			90,
			100,
			110,
			120,
			130,
			140,
			150,
			160,
			170,
			180,
			190,
			200,
			210,
			220,
			230,
			240,
			250,
			260,
			270,
			280,
			290,
			299
		],
		catch: [
			[
				.1791,
				.1789,
				.0949,
				.1208,
				.0409,
				.3139,
				.0812,
				.0962,
				.0623,
				.0556,
				.1229,
				.0959,
				.1477,
				.0585,
				.0615,
				.0567,
				.0873,
				.0901,
				.1731,
				.0731,
				.252,
				.0743,
				.1782,
				.3005,
				.3245,
				.3437,
				.1938,
				.1076,
				.0823,
				.0281,
				.146
			],
			[
				.6493,
				.3526,
				.2817,
				.1921,
				.1881,
				.3357,
				.1982,
				.1974,
				.086,
				.3331,
				.4653,
				.4355,
				.5378,
				.4454,
				.5612,
				.4681,
				.5228,
				.5291,
				.5365,
				.5622,
				.4774,
				.627,
				.4961,
				.4102,
				.4653,
				.4615,
				.4511,
				.4192,
				.3298,
				.3323,
				.4182
			],
			[
				.6479,
				.5092,
				.2874,
				.2869,
				.3844,
				.4349,
				.3148,
				.3135,
				.2887,
				.4719,
				.531,
				.4909,
				.4847,
				.4749,
				.5061,
				.5049,
				.5601,
				.5428,
				.5176,
				.5817,
				.5491,
				.6431,
				.5672,
				.4433,
				.5133,
				.4477,
				.496,
				.3772,
				.3924,
				.3747,
				.3715
			],
			[
				.6871,
				.5211,
				.4842,
				.4715,
				.5273,
				.456,
				.469,
				.4312,
				.4837,
				.5289,
				.565,
				.5163,
				.5209,
				.4905,
				.5324,
				.4542,
				.523,
				.5335,
				.4706,
				.4485,
				.3018,
				.3412,
				.3239,
				.3434,
				.4021,
				.4122,
				.3188,
				.2903,
				.2962,
				.2958,
				.3845
			],
			[
				.6792,
				.4671,
				.6243,
				.644,
				.7049,
				.6673,
				.6084,
				.5221,
				.6166,
				.6574,
				.4308,
				.4622,
				.4122,
				.3956,
				.506,
				.4224,
				.446,
				.4963,
				.4785,
				.3529,
				.3773,
				.4092,
				.3442,
				.2747,
				.2875,
				.3484,
				.2824,
				.2693,
				.2919,
				.2829,
				.3483
			],
			[
				.7422,
				.5279,
				.6162,
				.6533,
				.7103,
				.6134,
				.6445,
				.5358,
				.6471,
				.6151,
				.5008,
				.4937,
				.5195,
				.3543,
				.5876,
				.5035,
				.6085,
				.5408,
				.4795,
				.5565,
				.5864,
				.4499,
				.5821,
				.557,
				.4788,
				.5668,
				.4529,
				.3981,
				.3157,
				.3876,
				.4121
			],
			[
				.744,
				.6185,
				.7204,
				.7233,
				.7906,
				.7297,
				.7188,
				.6746,
				.7408,
				.7169,
				.5367,
				.5951,
				.4338,
				.4185,
				.3335,
				.4338,
				.3563,
				.362,
				.4478,
				.5232,
				.484,
				.5524,
				.5377,
				.5194,
				.4992,
				.5253,
				.4512,
				.3598,
				.4308,
				.3158,
				.4544
			],
			[
				.7626,
				.5419,
				.7672,
				.7915,
				.7953,
				.7245,
				.7488,
				.7467,
				.7692,
				.6722,
				.5966,
				.5725,
				.4458,
				.4548,
				.427,
				.3883,
				.3728,
				.4841,
				.3826,
				.4008,
				.3515,
				.5018,
				.4326,
				.371,
				.4885,
				.3765,
				.3812,
				.4513,
				.4011,
				.419,
				.5148
			],
			[
				.7694,
				.628,
				.7632,
				.779,
				.7999,
				.7587,
				.7134,
				.7153,
				.7853,
				.6735,
				.4277,
				.5342,
				.3555,
				.5025,
				.3996,
				.4065,
				.2837,
				.4137,
				.4974,
				.3985,
				.4511,
				.596,
				.4754,
				.5591,
				.4258,
				.4087,
				.3673,
				.419,
				.4219,
				.4739,
				.5052
			],
			[
				.7495,
				.5422,
				.7463,
				.7402,
				.7997,
				.7243,
				.7294,
				.6835,
				.7668,
				.6644,
				.4644,
				.5322,
				.4135,
				.52,
				.3082,
				.3486,
				.2981,
				.3934,
				.4747,
				.4212,
				.4268,
				.5637,
				.4595,
				.5418,
				.3565,
				.4252,
				.3508,
				.4273,
				.4631,
				.4261,
				.5658
			],
			[
				.7661,
				.6918,
				.7684,
				.7884,
				.7817,
				.7622,
				.7457,
				.7397,
				.7531,
				.7319,
				.6866,
				.6906,
				.6425,
				.5674,
				.5424,
				.565,
				.5391,
				.6391,
				.672,
				.6291,
				.4676,
				.671,
				.6126,
				.6098,
				.6662,
				.6817,
				.5742,
				.593,
				.6337,
				.5769,
				.6194
			],
			[
				.5822,
				.7403,
				.7415,
				.7281,
				.7561,
				.7819,
				.7601,
				.7455,
				.782,
				.7328,
				.7201,
				.7174,
				.6855,
				.7151,
				.7015,
				.674,
				.6021,
				.6731,
				.6864,
				.7322,
				.6792,
				.6895,
				.7211,
				.7157,
				.7116,
				.7053,
				.7197,
				.6592,
				.6861,
				.6678,
				.6635
			],
			[
				.7981,
				.7251,
				.7591,
				.7391,
				.7563,
				.7843,
				.7611,
				.7145,
				.7834,
				.742,
				.7253,
				.7326,
				.701,
				.6975,
				.7074,
				.6395,
				.6622,
				.7156,
				.6231,
				.6917,
				.6346,
				.7353,
				.6879,
				.7222,
				.7031,
				.7173,
				.677,
				.6687,
				.6842,
				.6113,
				.6585
			],
			[
				.7821,
				.7339,
				.7071,
				.7176,
				.7406,
				.7689,
				.7542,
				.6461,
				.7758,
				.7822,
				.7328,
				.7001,
				.7147,
				.7315,
				.756,
				.6833,
				.71,
				.7083,
				.712,
				.7146,
				.7176,
				.6935,
				.6989,
				.6977,
				.7099,
				.7056,
				.6654,
				.6383,
				.6662,
				.6625,
				.6843
			],
			[
				.7844,
				.7305,
				.7608,
				.7112,
				.7178,
				.7662,
				.6893,
				.6675,
				.7336,
				.684,
				.6969,
				.6701,
				.6369,
				.6469,
				.64,
				.6353,
				.4981,
				.5347,
				.6842,
				.7102,
				.6415,
				.74,
				.6709,
				.7289,
				.6791,
				.6483,
				.7154,
				.6401,
				.5955,
				.6385,
				.6288
			],
			[
				.7786,
				.7146,
				.7637,
				.7189,
				.7524,
				.7597,
				.6922,
				.6853,
				.7544,
				.7061,
				.7306,
				.7257,
				.7433,
				.6707,
				.6862,
				.7079,
				.6819,
				.6934,
				.7255,
				.7242,
				.7107,
				.729,
				.7451,
				.7186,
				.6915,
				.7415,
				.7086,
				.7266,
				.6577,
				.6748,
				.6808
			],
			[
				.7899,
				.7287,
				.7438,
				.7621,
				.7322,
				.7706,
				.7403,
				.6926,
				.7441,
				.7268,
				.7267,
				.7274,
				.7151,
				.7172,
				.7144,
				.6399,
				.6928,
				.6605,
				.7105,
				.7187,
				.7138,
				.7361,
				.7369,
				.7385,
				.6726,
				.7054,
				.701,
				.6955,
				.6634,
				.6739,
				.7191
			],
			[
				.7748,
				.7617,
				.7233,
				.7276,
				.7284,
				.7616,
				.7778,
				.7299,
				.7192,
				.7162,
				.7486,
				.7436,
				.691,
				.7325,
				.7423,
				.6991,
				.672,
				.6792,
				.7171,
				.7196,
				.7252,
				.7659,
				.7162,
				.7195,
				.6883,
				.7649,
				.7183,
				.6247,
				.6776,
				.6934,
				.7261
			],
			[
				.8053,
				.7807,
				.7033,
				.7114,
				.7406,
				.7826,
				.7471,
				.7411,
				.764,
				.7553,
				.7664,
				.7472,
				.7677,
				.7665,
				.7711,
				.7469,
				.7726,
				.7489,
				.7723,
				.7652,
				.7287,
				.7815,
				.7576,
				.7517,
				.7512,
				.7666,
				.7549,
				.7074,
				.7151,
				.7007,
				.7472
			],
			[
				.7969,
				.7551,
				.7739,
				.7621,
				.7583,
				.7826,
				.7424,
				.7132,
				.7754,
				.7529,
				.7266,
				.7339,
				.7201,
				.7524,
				.7656,
				.7528,
				.729,
				.7182,
				.756,
				.7824,
				.7156,
				.7706,
				.7579,
				.7718,
				.7522,
				.7497,
				.7262,
				.721,
				.6956,
				.6838,
				.7307
			],
			[
				.7931,
				.7343,
				.7431,
				.7753,
				.7376,
				.8001,
				.7656,
				.7907,
				.7867,
				.755,
				.7132,
				.7226,
				.73,
				.7444,
				.7692,
				.7274,
				.7599,
				.7235,
				.7331,
				.7598,
				.7226,
				.7528,
				.7693,
				.7444,
				.7562,
				.7628,
				.7127,
				.7072,
				.7167,
				.6703,
				.7158
			],
			[
				.791,
				.756,
				.7123,
				.6826,
				.715,
				.7934,
				.7527,
				.6608,
				.7706,
				.7041,
				.7522,
				.7342,
				.756,
				.7234,
				.7492,
				.7572,
				.7376,
				.7306,
				.717,
				.7515,
				.7052,
				.7508,
				.757,
				.7335,
				.756,
				.7398,
				.6785,
				.6507,
				.7051,
				.6823,
				.696
			],
			[
				.763,
				.7651,
				.7049,
				.7373,
				.7029,
				.7916,
				.7178,
				.7238,
				.7633,
				.7317,
				.7422,
				.7553,
				.7454,
				.7579,
				.7749,
				.7511,
				.7782,
				.7544,
				.7502,
				.7512,
				.7644,
				.7635,
				.759,
				.767,
				.7365,
				.758,
				.739,
				.698,
				.7255,
				.7393,
				.6794
			],
			[
				.8076,
				.7919,
				.6928,
				.637,
				.6578,
				.7833,
				.7135,
				.6832,
				.6638,
				.7265,
				.7443,
				.7694,
				.7378,
				.7635,
				.7815,
				.7735,
				.7794,
				.7542,
				.7608,
				.7603,
				.7733,
				.7645,
				.7626,
				.7775,
				.7422,
				.7398,
				.7555,
				.7487,
				.7078,
				.7172,
				.7408
			],
			[
				.7985,
				.7748,
				.6558,
				.649,
				.6644,
				.7866,
				.6583,
				.6722,
				.6201,
				.6665,
				.7626,
				.7418,
				.7562,
				.7421,
				.7581,
				.7548,
				.7558,
				.7254,
				.7505,
				.7815,
				.7531,
				.7556,
				.7594,
				.7633,
				.7776,
				.7637,
				.7295,
				.6992,
				.6698,
				.6549,
				.6882
			],
			[
				.8062,
				.7933,
				.7068,
				.6822,
				.6784,
				.778,
				.7385,
				.7402,
				.6779,
				.7149,
				.7918,
				.7574,
				.7744,
				.7428,
				.7481,
				.7733,
				.7791,
				.7483,
				.7624,
				.8037,
				.753,
				.7391,
				.7633,
				.7753,
				.7838,
				.7853,
				.7664,
				.7178,
				.717,
				.6933,
				.6825
			],
			[
				.7908,
				.7874,
				.7325,
				.7444,
				.7101,
				.8103,
				.7549,
				.678,
				.6947,
				.7365,
				.751,
				.7528,
				.796,
				.7513,
				.7776,
				.7395,
				.7465,
				.7369,
				.7676,
				.7778,
				.7328,
				.7642,
				.7596,
				.7828,
				.7676,
				.7776,
				.7565,
				.7431,
				.7187,
				.6795,
				.6998
			],
			[
				.7714,
				.7817,
				.7405,
				.7562,
				.696,
				.7547,
				.7557,
				.7462,
				.6878,
				.737,
				.7689,
				.7328,
				.7449,
				.7218,
				.7711,
				.7456,
				.7376,
				.7222,
				.791,
				.7615,
				.7263,
				.7538,
				.766,
				.7773,
				.7511,
				.7643,
				.7463,
				.7312,
				.7057,
				.6632,
				.7259
			],
			[
				.8093,
				.7679,
				.7258,
				.741,
				.7322,
				.7952,
				.7831,
				.7022,
				.723,
				.751,
				.7712,
				.7726,
				.7871,
				.7873,
				.7905,
				.7478,
				.7752,
				.7688,
				.7612,
				.7985,
				.7628,
				.761,
				.7566,
				.7455,
				.7644,
				.7488,
				.7715,
				.7214,
				.7056,
				.6781,
				.7334
			],
			[
				.7865,
				.7335,
				.7222,
				.6796,
				.7121,
				.7937,
				.7333,
				.6909,
				.7657,
				.7363,
				.7578,
				.7499,
				.7244,
				.744,
				.7849,
				.7515,
				.7459,
				.7597,
				.7301,
				.7298,
				.728,
				.7308,
				.7123,
				.7303,
				.7457,
				.7442,
				.7529,
				.6737,
				.6888,
				.6619,
				.732
			],
			[
				.7817,
				.7338,
				.7433,
				.7569,
				.7593,
				.8017,
				.7548,
				.7504,
				.7794,
				.7058,
				.7119,
				.7306,
				.7238,
				.7476,
				.7596,
				.6933,
				.7443,
				.7418,
				.7753,
				.7581,
				.719,
				.737,
				.7479,
				.7335,
				.7627,
				.7812,
				.7129,
				.7008,
				.7091,
				.695,
				.7508
			]
		]
	}
};
function ie(e) {
	let t = JSON.parse(new TextDecoder().decode(e)), n = t.generations?.length ?? 0;
	if (!n || t.foxes?.length !== n || t.hares?.length !== n) throw Error("The champions file is not in the expected shape.");
	return t;
}
// src/arena/grid.ts
var D = "http://www.w3.org/2000/svg";
function O(e, t) {
	let n = document.createElementNS(D, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function k(e, t, n, r = "middle") {
	let i = O("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function ae(e, t, n, r) {
	let i = e.length, a = 280 / i, o = O("svg", {
		class: "ag-chart pp-grid",
		viewBox: "0 0 318 328",
		role: "img",
		"aria-label": "Share of hares caught for every fox generation against every hare generation"
	});
	if (e.forEach((n, i) => {
		e.forEach((e, s) => {
			let c = t[i][s], l = O("rect", {
				x: 34 + s * a,
				y: 18 + i * a,
				width: a,
				height: a,
				fill: "var(--ag-series-2)",
				"fill-opacity": (.06 + .94 * c).toFixed(3)
			}), u = O("title", {});
			u.textContent = `Foxes of generation ${n} against hares of generation ${e}: ${Math.round(c * 100)}% caught`, l.append(u), l.addEventListener("click", () => r(n, e)), o.append(l);
		});
	}), n) {
		let t = e.indexOf(n[0]), r = e.indexOf(n[1]);
		t >= 0 && r >= 0 && o.append(O("rect", {
			x: 34 + r * a,
			y: 18 + t * a,
			width: a,
			height: a,
			fill: "none",
			stroke: "var(--ag-ink)",
			"stroke-width": 2,
			"pointer-events": "none"
		}));
	}
	let s = e[i - 1];
	return o.append(k(174, 12, "Hare generation"), k(34, 312, "0", "start"), k(314, 312, String(s), "end"), k(30, 28, "0", "end"), k(30, 298, String(s), "end"), k(174, 326, "Rows: fox generation, top to bottom")), o;
}
// src/arena/world.ts
var A = {
	size: 10,
	dt: .1,
	steps: 300,
	foxes: 2,
	hares: 3,
	radius: .25,
	catch_distance: .5,
	drag: .5,
	fox: {
		max_speed: 2,
		max_accel: 2
	},
	hare: {
		max_speed: 1.6,
		max_accel: 5
	},
	start_margin: 1,
	start_separation: 3
};
function j(e) {
	return e.foxes + e.hares;
}
function M(e, t) {
	return t < e.foxes;
}
function N(e, t) {
	return M(e, t) ? e.fox : e.hare;
}
function P(e) {
	return {
		position: e.map(([e, t]) => [e, t]),
		velocity: e.map(() => [0, 0]),
		alive: e.map(() => !0)
	};
}
function oe(e, t = Math.random) {
	let n = e.start_margin, r = e.size - 2 * e.start_margin, i = () => [n + t() * r, n + t() * r], a = Array.from({ length: e.foxes }, i), o = [];
	for (; o.length < e.hares;) {
		let t = i();
		a.every(([n, r]) => Math.hypot(n - t[0], r - t[1]) >= e.start_separation) && o.push(t);
	}
	return [...a, ...o];
}
function F(e, t, n, r) {
	let [i, a] = e.position[t], o = n.map((t) => {
		let n = e.position[t][0] - i, r = e.position[t][1] - a;
		return {
			other: t,
			squared: n ** 2 + r ** 2
		};
	}).sort((e, t) => e.squared - t.squared || e.other - t.other).map((e) => e.other);
	return Array.from({ length: r }, (e, t) => o[t] ?? null);
}
function I(e, t, n, r) {
	if (r === null) return [
		0,
		0,
		0,
		0,
		0
	];
	let i = t.position[r][0] - t.position[n][0], a = t.position[r][1] - t.position[n][1], o = Math.sqrt(i ** 2 + a ** 2), s = o > 0 ? o : 1, c = t.velocity[r][0] - t.velocity[n][0], l = t.velocity[r][1] - t.velocity[n][1];
	return [
		i / s,
		a / s,
		c / e.fox.max_speed,
		l / e.fox.max_speed,
		1 / (1 + o)
	];
}
function L(e, t, n) {
	let r = j(e), i = M(e, n), a = Array.from({ length: r }, (e, t) => t).filter((e) => t.alive[e]), o = F(t, n, a.filter((t) => M(e, t) !== i), 2), s = F(t, n, a.filter((t) => t !== n && M(e, t) === i), 1), c = N(e, n).max_speed, [l, u] = t.position[n], [d, f] = t.velocity[n], p = I(e, t, n, s[0]);
	return [
		d / c,
		f / c,
		l / (e.size / 2) - 1,
		u / (e.size / 2) - 1,
		...I(e, t, n, o[0]),
		...I(e, t, n, o[1]),
		p[0],
		p[1],
		p[4]
	];
}
function R([e, t], n) {
	let r = Math.sqrt(e ** 2 + t ** 2), i = r > n ? n / (r > 0 ? r : 1) : 1;
	return [e * i, t * i];
}
function z(e, t, n) {
	let r = 1 - e.drag * e.dt, i = e.radius, a = e.size - e.radius, o = [], s = [];
	t.position.forEach((c, l) => {
		if (!t.alive[l]) {
			o.push([c[0], c[1]]), s.push([0, 0]);
			return;
		}
		let { max_accel: u, max_speed: d } = N(e, l), [f, p] = R(n[l], 1), m = R([(t.velocity[l][0] + f * u * e.dt) * r, (t.velocity[l][1] + p * u * e.dt) * r], d), h = [c[0] + m[0] * e.dt, c[1] + m[1] * e.dt];
		m = [h[0] < i || h[0] > a ? 0 : m[0], h[1] < i || h[1] > a ? 0 : m[1]], o.push([Math.min(a, Math.max(i, h[0])), Math.min(a, Math.max(i, h[1]))]), s.push(m);
	});
	let c = e.catch_distance ** 2;
	return {
		position: o,
		velocity: s,
		alive: t.alive.map((t, n) => {
			if (!t || M(e, n)) return t;
			let [r, i] = o[n];
			for (let t = 0; t < e.foxes; t += 1) {
				let e = r - o[t][0], n = i - o[t][1];
				if (e ** 2 + n ** 2 < c) return !1;
			}
			return !0;
		})
	};
}
// src/arena/brain.ts
function B(e) {
	return 17 * e + e + e * 2 + 2;
}
function se(e, t, n) {
	if (e.length !== B(t)) throw Error(`A brain needs ${B(t)} weights, not ${e.length}.`);
	let r = 17 * t, i = r + t, a = i + t * 2, o = Array(t);
	for (let i = 0; i < t; i += 1) {
		let a = 0;
		for (let r = 0; r < 17; r += 1) a += n[r] * e[r * t + i];
		o[i] = Math.tanh(a + e[r + i]);
	}
	let s = [0, 0];
	for (let n = 0; n < 2; n += 1) {
		let r = 0;
		for (let a = 0; a < t; a += 1) r += o[a] * e[i + a * 2 + n];
		s[n] = Math.tanh(r + e[a + n]);
	}
	return s;
}
// src/arena/bots.ts
var V = 1.5;
function ce(e) {
	return [e[4], e[5]];
}
function H(e, t = A) {
	let n = (e) => {
		let n = (e + 1) * (t.size / 2), r = t.size - n;
		return 1 * (Math.max(0, 1 - n / V) - Math.max(0, 1 - r / V));
	};
	return [-e[4] + n(e[2]), -e[5] + n(e[3])];
}
// src/arena/match.ts
function le(e, t, n, r, i = null) {
	return {
		world: e,
		foxes: n,
		hares: r,
		player: i,
		state: P(t),
		steps: 0
	};
}
function U(e, t, n, r) {
	return t.kind === "brain" ? se(t.weights, t.hidden, n) : r ? ce(n) : H(n, e);
}
function W(e, t = [0, 0]) {
	let { world: n, state: r } = e;
	return Array.from({ length: j(n) }, (i, a) => {
		if (a === e.player) return t;
		let o = M(n, a);
		return U(n, o ? e.foxes : e.hares, L(n, r, a), o);
	});
}
function ue(e, t = [0, 0]) {
	e.state = z(e.world, e.state, W(e, t)), e.steps += 1;
}
function G(e) {
	return e.state.alive.slice(e.world.foxes).filter(Boolean).length;
}
function K(e) {
	return e.steps >= e.world.steps || G(e) === 0 || e.player !== null && !e.state.alive[e.player];
}
// src/arena/styles.ts
var de = "\n.ai-game--predators-and-prey .pp-arena {\n  display: block; width: 100%; max-width: 640px; aspect-ratio: 1 / 1; margin: 0 auto;\n  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); touch-action: none; cursor: crosshair;\n}\n.ai-game--predators-and-prey .pp-status { min-height: 1.4em; text-align: center; }\n.ai-game--predators-and-prey .pp-note { font-size: 13px; }\n.ai-game--predators-and-prey .pp-warn { color: var(--ag-warn); }\n.ai-game--predators-and-prey .pp-grid rect { cursor: pointer; }\n", fe = "#e8833a", pe = "#dfe6ee", me = "#5d6b7a";
function q(e, t) {
	let n = e.previous.position[t], r = e.current.position[t];
	return [n[0] + (r[0] - n[0]) * e.blend, n[1] + (r[1] - n[1]) * e.blend];
}
function he(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.rotate(r), e.fillStyle = fe, e.beginPath(), e.moveTo(i * 1.7, 0), e.lineTo(i * .2, i * .9), e.lineTo(-i * .9, i * .6), e.lineTo(-i * 1.6, 0), e.lineTo(-i * .9, -i * .6), e.lineTo(i * .2, -i * .9), e.closePath(), e.fill(), e.fillStyle = "#f6e3cf", e.beginPath(), e.arc(-i * 1.55, 0, i * .28, 0, Math.PI * 2), e.fill(), e.restore();
}
function J(e, t, n, r, i, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.fillStyle = a;
	for (let t of [-1, 1]) e.beginPath(), e.ellipse(-i * .6, t * i * .45, i * .9, i * .22, t * .35, 0, Math.PI * 2), e.fill();
	e.beginPath(), e.ellipse(i * .1, 0, i * .95, i * .75, 0, 0, Math.PI * 2), e.fill(), e.restore();
}
function ge(e, t, n) {
	let r = window.devicePixelRatio || 1, i = e.clientWidth;
	e.width !== Math.round(i * r) && (e.width = Math.round(i * r), e.height = Math.round(i * r));
	let a = e.getContext("2d");
	if (!a) return;
	let o = i * r / n.size;
	a.setTransform(1, 0, 0, 1, 0, 0), a.fillStyle = p(e, "--ag-bg"), a.fillRect(0, 0, e.width, e.height), a.strokeStyle = p(e, "--ag-line"), a.lineWidth = +r;
	for (let t = 1; t < n.size; t += 1) a.beginPath(), a.moveTo(t * o, 0), a.lineTo(t * o, e.height), a.moveTo(0, t * o), a.lineTo(e.width, t * o), a.stroke();
	if (!t) return;
	a.setTransform(o, 0, 0, -o, 0, e.height);
	let s = n.radius;
	t.trails.forEach((e, r) => {
		e.length < 2 || (a.strokeStyle = M(n, r) ? "rgba(232, 131, 58, 0.35)" : "rgba(223, 230, 238, 0.25)", a.lineWidth = s * .35, a.beginPath(), e.forEach(([e, t], n) => n ? a.lineTo(e, t) : a.moveTo(e, t)), a.lineTo(...q(t, r)), a.stroke());
	});
	for (let e = 0; e < n.foxes; e += 1) {
		let [r, i] = q(t, e);
		a.strokeStyle = "rgba(232, 131, 58, 0.35)", a.lineWidth = .04, a.beginPath(), a.arc(r, i, n.catch_distance, 0, Math.PI * 2), a.stroke();
	}
	t.current.position.forEach((r, i) => {
		let [o, c] = q(t, i), [l, u] = t.headings[i], d = Math.atan2(u, l);
		M(n, i) ? he(a, o, c, d, s) : J(a, o, c, d, s, t.current.alive[i] ? pe : me), i === t.player && (a.strokeStyle = p(e, "--ag-accent-ink"), a.lineWidth = .06, a.beginPath(), a.arc(o, c, s * 1.6, 0, Math.PI * 2), a.stroke());
	});
}
// src/arena/page.ts
var Y = "predators-and-prey", X = [
	1,
	2,
	4
], _e = 12, Z = {
	ArrowUp: [0, 1],
	ArrowDown: [0, -1],
	ArrowLeft: [-1, 0],
	ArrowRight: [1, 0],
	w: [0, 1],
	s: [0, -1],
	a: [-1, 0],
	d: [1, 0]
};
function Q(e) {
	return `${Math.round(e * 100)}%`;
}
function ve(e) {
	return e < .001 ? "p < 0.001" : `p = ${e.toFixed(3)}`;
}
function ye(e, t) {
	h(e.ownerDocument, Y, de);
	let n = ne(e, Y), s = new te(t), c = E.grid.generations, l = null, u = c[c.length - 1], d = u, f = !1, p = 1, m = !1, g = null, _ = null, v = [], y = [], b = 0, x = null, S = 0, C = 0, w = /* @__PURE__ */ new Set(), D = null, O = (e, t) => {
		let n = i("select", {
			class: "ag-select",
			"aria-label": e
		});
		for (let t of c) n.append(i("option", { value: String(t) }, `${e}: generation ${t}`));
		return n.addEventListener("change", () => {
			t(Number(n.value)), U();
		}), n;
	}, k = O("Foxes", (e) => u = e), j = O("Hares", (e) => d = e), M = a("Start", () => void W(), { class: "ag-button ag-primary" }), N = a("New starts", () => U()), P = a("Speed 1x", () => {
		p = X[(X.indexOf(p) + 1) % X.length], P.textContent = `Speed ${p}x`;
	}), F = a("Play as a hare", () => {
		f = !f, F.setAttribute("aria-pressed", String(f)), U();
	});
	F.setAttribute("aria-pressed", "false"), n.top.append(i("div", { class: "ag-row" }, k, j), i("div", { class: "ag-row" }, M, N, P, F));
	let I = i("canvas", {
		class: "pp-arena",
		role: "img",
		tabindex: "0",
		"aria-label": "The arena"
	}), L = i("p", { class: "pp-status ag-numbers" }), R = i("p", { class: "pp-note ag-muted" });
	n.stage.append(I, L, R);
	let z = i("div", {});
	n.side.append(o("Who gets better?", ...se()), o("Against a fixed crowd of opponents", r(V(1), 140, "gen", "foxes: caught"), r(V(2), 140, "gen", "hares: survived"), i("p", { class: "pp-note ag-muted" }, "Each side's champion every 25 generations, scored against the other side's champions from every other run plus a hand-written bot, on starts training never used. Median over seeds. A rising line is real progress, not just a change of opponent.")), o("Generation against generation", z, i("p", { class: "pp-note ag-muted" }, `One run's foxes (rows) against its hares (columns). Brighter means more hares caught. Foxes catch ${Q(B((e, t) => e > t))} of hares from older generations and ${Q(B((e, t) => e < t))} of hares from newer ones. Click a square to watch that pair.`)), o("How it works", i("p", { class: "pp-note" }, `Two foxes and three hares in a 10 m arena. Foxes are faster (2.0 against 1.6 m/s), hares turn quicker. Each species is steered by one small neural network of 242 numbers that sees the nearest enemies, the nearest ally and the walls. Nobody programmed them: both species evolved at the same time, each scored by playing the other, for ${Math.round(E.stepsPerRun / 1e6)} million simulation steps per run.`)));
	function B(e) {
		let t = E.grid.catch.flatMap((t, n) => t.filter((t, r) => e(n, r)));
		return t.reduce((e, t) => e + t, 0) / Math.max(1, t.length);
	}
	function se() {
		let e = E.verdict, t = E.experiment !== "headline", n = E.last.hall_of_fame, r = E.last.plain;
		return [
			...t ? [i("p", { class: "pp-note pp-warn" }, `Preview from a short trial (${e.seeds} seeds a side). The full test with 10 seeds a side is still running, so treat these numbers as a direction, not a result.`)] : [],
			i("p", { class: "pp-note" }, `Arms race: in ${e.armsRaceBoth} of ${e.seeds} runs with a hall of fame, both the last foxes and the last hares beat their generation-50 ancestors against the same crowd of opponents. ${e.armsRaceHolds ? "The test holds." : "The test does not hold."}`),
			i("p", { class: "pp-note" }, `Remembering old opponents (a hall of fame) against playing only today's: last foxes catch ${Q(n.foxPanel)} against ${Q(r.foxPanel)} (${ve(e.foxP)}), last hares survive ${Q(n.harePanel)} against ${Q(r.harePanel)} of the time (${ve(e.hareP)}). ${e.hallOfFameHelps ? "The hall of fame wins on both sides." : "The hall of fame does not win on both sides."}`),
			i("p", { class: "pp-note ag-muted" }, `Hand-written bots for scale: a fox that runs straight at the nearest hare catches ${Q(E.botsCatch)} of hares that run straight away. The evolved foxes catch ${Q(n.foxVsBot)} of those hares.`)
		];
	}
	function V(e) {
		return [{
			name: "plain",
			points: E.curves.plain.map((t) => [t[0], t[e]])
		}, {
			name: "hall of fame",
			points: E.curves.hall_of_fame.map((t) => [t[0], t[e]])
		}];
	}
	function ce() {
		z.replaceChildren(ae(c, E.grid.catch, [u, d], (e, t) => {
			u = e, d = t, l ? U() : W();
		}));
	}
	function H(e, t) {
		let n = l.generations.indexOf(t);
		return {
			kind: "brain",
			weights: l[e][n],
			hidden: l.hidden
		};
	}
	function U() {
		if (k.value = String(u), j.value = String(d), ce(), !l) {
			J();
			return;
		}
		let e = oe(A);
		g = le(A, e, H("foxes", u), H("hares", d), f ? A.foxes : null), _ = g.state, v = e.map(([e]) => [e < A.size / 2 ? 1 : -1, 0]), y = e.map(() => []), b = 0, m = !0, f && I.focus({ preventScroll: !0 }), J();
	}
	async function W() {
		if (l) !g || K(g) ? U() : m = !m, J();
		else {
			M.disabled = !0;
			try {
				let e = await s.entry("champions");
				L.textContent = `Loading the champions (${T(e.bytes)}).`, l = await s.load("champions", ie, (e, t) => {
					L.textContent = `Loading the champions: ${T(e)} of ${T(t)}.`;
				}), U();
			} catch (e) {
				L.textContent = e instanceof Error ? e.message : "The champions could not be loaded.", L.classList.add("ag-error");
			} finally {
				M.disabled = !1;
			}
		}
	}
	function fe() {
		if (!g || g.player === null) return [0, 0];
		if (D) {
			let [e, t] = g.state.position[g.player], n = D[0] - e, r = D[1] - t, i = Math.hypot(n, r);
			return i > 0 ? [n / Math.max(1, i), r / Math.max(1, i)] : [0, 0];
		}
		let e = 0, t = 0;
		for (let n of w) e += Z[n][0], t += Z[n][1];
		return [e, t];
	}
	function pe(e) {
		_ = e.state, ue(e, fe()), e.state.velocity.forEach(([t, n], r) => {
			Math.hypot(t, n) > .05 && (v[r] = [t, n]);
			let i = y[r];
			e.state.alive[r] && i.push(_.position[r]), i.length > _e && i.shift();
		});
	}
	function me(e) {
		m = !1;
		let t = e.steps * A.dt;
		if (e.player !== null) {
			let r = !e.state.alive[e.player];
			C = Math.max(C, t), n.live.textContent = r ? `Caught after ${t.toFixed(1)} seconds.` : "You survived all 30 seconds.";
		} else {
			let r = A.hares - G(e);
			n.live.textContent = `Foxes of generation ${u} caught ${r} of ${A.hares} hares in ${t.toFixed(1)} seconds.`;
		}
	}
	function q(e) {
		S = requestAnimationFrame(q);
		let t = x === null ? 0 : Math.min(.1, (e - x) / 1e3);
		if (x = e, g && m) {
			for (b += t * (f ? 1 : p) / A.dt; b >= 1 && !K(g);) pe(g), --b;
			K(g) && (b = 1, me(g)), J();
		}
		he();
	}
	function he() {
		let e = g && _ ? {
			world: A,
			previous: _,
			current: g.state,
			blend: Math.min(1, b),
			headings: v,
			trails: y,
			player: g.player
		} : null;
		ge(I, e, A);
	}
	function J() {
		if (P.disabled = f, M.textContent = l ? m ? "Pause" : g && K(g) ? "Again" : "Play" : "Start", R.textContent = f ? "Your hare has a ring. Steer it with the arrow keys or WASD, or touch and hold where you want it to run. Stay out of the orange rings." : "Each fox's orange ring is its catch distance. Pick generations above, or click a square in the grid, to see early and late brains meet.", !l) {
			L.textContent ||= "The trained foxes and hares load when you press Start.";
			return;
		}
		if (L.classList.remove("ag-error"), !g) return;
		let e = (g.steps * A.dt).toFixed(1);
		if (g.player !== null) {
			let t = !g.state.alive[g.player];
			L.textContent = t ? `Caught after ${e} s. Your best: ${C.toFixed(1)} s of 30.` : `${e} s of 30 survived.${C ? ` Your best: ${C.toFixed(1)} s.` : ""}`;
		} else L.textContent = `${e} s of 30. Hares left: ${G(g)} of ${A.hares}.`;
	}
	function ye() {
		return e.ownerDocument.activeElement === I || ee(e);
	}
	function $(e) {
		if (e.altKey || e.ctrlKey || e.metaKey || !ye()) return;
		let t = e.key.length === 1 ? e.key.toLowerCase() : e.key;
		f && t in Z ? (e.preventDefault(), w.add(t), g && !m && !K(g) && (m = !0)) : e.key === " " && (e.preventDefault(), W());
	}
	function be(e) {
		w.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
	}
	function xe(e) {
		let t = I.getBoundingClientRect();
		return [(e.clientX - t.left) / t.width * A.size, (1 - (e.clientY - t.top) / t.height) * A.size];
	}
	function Se(e) {
		f && (e.preventDefault(), I.setPointerCapture(e.pointerId), D = xe(e));
	}
	function Ce(e) {
		D &&= xe(e);
	}
	function we() {
		D = null;
	}
	return e.ownerDocument.addEventListener("keydown", $), e.ownerDocument.addEventListener("keyup", be), I.addEventListener("pointerdown", Se), I.addEventListener("pointermove", Ce), I.addEventListener("pointerup", we), I.addEventListener("pointercancel", we), U(), S = requestAnimationFrame(q), { destroy() {
		cancelAnimationFrame(S), e.ownerDocument.removeEventListener("keydown", $), e.ownerDocument.removeEventListener("keyup", be), re(e, Y);
	} };
}
// src/games/predators-and-prey.ts
var $ = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), be = v(Y, (e, t) => ye(e, t.modelBase ?? $));
export { be as mount };
