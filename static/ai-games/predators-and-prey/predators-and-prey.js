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
	experiment: "trial",
	commit: "9c92d29",
	stepsPerRun: 1152e4,
	botsCatch: .2452,
	verdict: {
		armsRaceBoth: 2,
		armsRaceFoxes: 2,
		armsRaceHares: 2,
		seeds: 2,
		armsRaceHolds: !0,
		foxP: .8333,
		hareP: 1,
		hallOfFameHelps: !1
	},
	last: {
		plain: {
			foxPanel: .6857,
			harePanel: .5912,
			foxVsBot: .5875,
			hareVsBot: .6392
		},
		hall_of_fame: {
			foxPanel: .6561,
			harePanel: .5037,
			foxVsBot: .524,
			hareVsBot: .4999
		}
	},
	curves: {
		plain: [
			[
				0,
				.3323,
				.4028
			],
			[
				25,
				.5209,
				.5671
			],
			[
				50,
				.6772,
				.6114
			],
			[
				75,
				.6694,
				.6076
			],
			[
				100,
				.6842,
				.6054
			],
			[
				125,
				.6841,
				.5808
			],
			[
				149,
				.6857,
				.5912
			]
		],
		hall_of_fame: [
			[
				0,
				.1075,
				.3348
			],
			[
				25,
				.4204,
				.377
			],
			[
				50,
				.5534,
				.4073
			],
			[
				75,
				.5979,
				.4224
			],
			[
				100,
				.621,
				.4751
			],
			[
				125,
				.6819,
				.469
			],
			[
				149,
				.6561,
				.5037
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
			149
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
				.0263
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
				.4304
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
				.4915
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
				.5146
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
				.4252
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
				.497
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
				.3623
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
				.4285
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
				.356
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
				.4975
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
				.5769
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
				.6576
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
				.7108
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
				.5801
			],
			[
				.7708,
				.7272,
				.7447,
				.6834,
				.7049,
				.7685,
				.6507,
				.6869,
				.7299,
				.7076,
				.7467,
				.7366,
				.7214,
				.6874,
				.6997,
				.6605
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
function V(e, t, n) {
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
var H = 1.5;
function U(e) {
	return [e[4], e[5]];
}
function W(e, t = A) {
	let n = (e) => {
		let n = (e + 1) * (t.size / 2), r = t.size - n;
		return 1 * (Math.max(0, 1 - n / H) - Math.max(0, 1 - r / H));
	};
	return [-e[4] + n(e[2]), -e[5] + n(e[3])];
}
// src/arena/match.ts
function se(e, t, n, r, i = null) {
	return {
		world: e,
		foxes: n,
		hares: r,
		player: i,
		state: P(t),
		steps: 0
	};
}
function G(e, t, n, r) {
	return t.kind === "brain" ? V(t.weights, t.hidden, n) : r ? U(n) : W(n, e);
}
function ce(e, t = [0, 0]) {
	let { world: n, state: r } = e;
	return Array.from({ length: j(n) }, (i, a) => {
		if (a === e.player) return t;
		let o = M(n, a);
		return G(n, o ? e.foxes : e.hares, L(n, r, a), o);
	});
}
function le(e, t = [0, 0]) {
	e.state = z(e.world, e.state, ce(e, t)), e.steps += 1;
}
function K(e) {
	return e.state.alive.slice(e.world.foxes).filter(Boolean).length;
}
function q(e) {
	return e.steps >= e.world.steps || K(e) === 0 || e.player !== null && !e.state.alive[e.player];
}
// src/arena/styles.ts
var ue = "\n.ai-game--predators-and-prey .pp-arena {\n  display: block; width: 100%; max-width: 640px; aspect-ratio: 1 / 1; margin: 0 auto;\n  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); touch-action: none; cursor: crosshair;\n}\n.ai-game--predators-and-prey .pp-status { min-height: 1.4em; text-align: center; }\n.ai-game--predators-and-prey .pp-note { font-size: 13px; }\n.ai-game--predators-and-prey .pp-warn { color: var(--ag-warn); }\n.ai-game--predators-and-prey .pp-grid rect { cursor: pointer; }\n", de = "#e8833a", fe = "#dfe6ee", pe = "#5d6b7a";
function J(e, t) {
	let n = e.previous.position[t], r = e.current.position[t];
	return [n[0] + (r[0] - n[0]) * e.blend, n[1] + (r[1] - n[1]) * e.blend];
}
function Y(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.rotate(r), e.fillStyle = de, e.beginPath(), e.moveTo(i * 1.7, 0), e.lineTo(i * .2, i * .9), e.lineTo(-i * .9, i * .6), e.lineTo(-i * 1.6, 0), e.lineTo(-i * .9, -i * .6), e.lineTo(i * .2, -i * .9), e.closePath(), e.fill(), e.fillStyle = "#f6e3cf", e.beginPath(), e.arc(-i * 1.55, 0, i * .28, 0, Math.PI * 2), e.fill(), e.restore();
}
function me(e, t, n, r, i, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.fillStyle = a;
	for (let t of [-1, 1]) e.beginPath(), e.ellipse(-i * .6, t * i * .45, i * .9, i * .22, t * .35, 0, Math.PI * 2), e.fill();
	e.beginPath(), e.ellipse(i * .1, 0, i * .95, i * .75, 0, 0, Math.PI * 2), e.fill(), e.restore();
}
function he(e, t, n) {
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
		e.length < 2 || (a.strokeStyle = M(n, r) ? "rgba(232, 131, 58, 0.35)" : "rgba(223, 230, 238, 0.25)", a.lineWidth = s * .35, a.beginPath(), e.forEach(([e, t], n) => n ? a.lineTo(e, t) : a.moveTo(e, t)), a.lineTo(...J(t, r)), a.stroke());
	});
	for (let e = 0; e < n.foxes; e += 1) {
		let [r, i] = J(t, e);
		a.strokeStyle = "rgba(232, 131, 58, 0.35)", a.lineWidth = .04, a.beginPath(), a.arc(r, i, n.catch_distance, 0, Math.PI * 2), a.stroke();
	}
	t.current.position.forEach((r, i) => {
		let [o, c] = J(t, i), [l, u] = t.headings[i], d = Math.atan2(u, l);
		M(n, i) ? Y(a, o, c, d, s) : me(a, o, c, d, s, t.current.alive[i] ? fe : pe), i === t.player && (a.strokeStyle = p(e, "--ag-accent-ink"), a.lineWidth = .06, a.beginPath(), a.arc(o, c, s * 1.6, 0, Math.PI * 2), a.stroke());
	});
}
// src/arena/page.ts
var X = "predators-and-prey", Z = [
	1,
	2,
	4
], ge = 12, Q = {
	ArrowUp: [0, 1],
	ArrowDown: [0, -1],
	ArrowLeft: [-1, 0],
	ArrowRight: [1, 0],
	w: [0, 1],
	s: [0, -1],
	a: [-1, 0],
	d: [1, 0]
};
function $(e) {
	return `${Math.round(e * 100)}%`;
}
function _e(e) {
	return e < .001 ? "p < 0.001" : `p = ${e.toFixed(3)}`;
}
function ve(e, t) {
	h(e.ownerDocument, X, ue);
	let n = ne(e, X), s = new te(t), c = E.grid.generations, l = null, u = c[c.length - 1], d = u, f = !1, p = 1, m = !1, g = null, _ = null, v = [], y = [], b = 0, x = null, S = 0, C = 0, w = /* @__PURE__ */ new Set(), D = null, O = (e, t) => {
		let n = i("select", {
			class: "ag-select",
			"aria-label": e
		});
		for (let t of c) n.append(i("option", { value: String(t) }, `${e}: generation ${t}`));
		return n.addEventListener("change", () => {
			t(Number(n.value)), W();
		}), n;
	}, k = O("Foxes", (e) => u = e), j = O("Hares", (e) => d = e), M = a("Start", () => void G(), { class: "ag-button ag-primary" }), N = a("New starts", () => W()), P = a("Speed 1x", () => {
		p = Z[(Z.indexOf(p) + 1) % Z.length], P.textContent = `Speed ${p}x`;
	}), F = a("Play as a hare", () => {
		f = !f, F.setAttribute("aria-pressed", String(f)), W();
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
	n.side.append(o("Who gets better?", ...B()), o("Against a fixed crowd of opponents", r(V(1), 140, "gen", "foxes: caught"), r(V(2), 140, "gen", "hares: survived"), i("p", { class: "pp-note ag-muted" }, "Each side's champion every 25 generations, scored against the other side's champions from every other run plus a hand-written bot, on starts training never used. Median over seeds. A rising line is real progress, not just a change of opponent.")), o("Generation against generation", z, i("p", { class: "pp-note ag-muted" }, "One run's foxes (rows) against its hares (columns). Brighter means more hares caught. Click a square to watch that pair.")), o("How it works", i("p", { class: "pp-note" }, `Two foxes and three hares in a 10 m arena. Foxes are faster (2.0 against 1.6 m/s), hares turn quicker. Each species is steered by one small neural network of 242 numbers that sees the nearest enemies, the nearest ally and the walls. Nobody programmed them: both species evolved at the same time, each scored by playing the other, for ${Math.round(E.stepsPerRun / 1e6)} million simulation steps per run.`)));
	function B() {
		let e = E.verdict, t = E.experiment !== "headline", n = E.last.hall_of_fame, r = E.last.plain;
		return [
			...t ? [i("p", { class: "pp-note pp-warn" }, `Preview from a short trial (${e.seeds} seeds a side). The full test with 10 seeds a side is still running, so treat these numbers as a direction, not a result.`)] : [],
			i("p", { class: "pp-note" }, `Arms race: in ${e.armsRaceBoth} of ${e.seeds} runs with a hall of fame, both the last foxes and the last hares beat their generation-50 ancestors against the same crowd of opponents. ${e.armsRaceHolds ? "The test holds." : "The test does not hold."}`),
			i("p", { class: "pp-note" }, `Remembering old opponents (a hall of fame) against playing only today's: last foxes catch ${$(n.foxPanel)} against ${$(r.foxPanel)} (${_e(e.foxP)}), last hares survive ${$(n.harePanel)} against ${$(r.harePanel)} of the time (${_e(e.hareP)}). ${e.hallOfFameHelps ? "The hall of fame wins on both sides." : "The hall of fame does not win on both sides."}`),
			i("p", { class: "pp-note ag-muted" }, `Hand-written bots for scale: a fox that runs straight at the nearest hare catches ${$(E.botsCatch)} of hares that run straight away. The evolved foxes catch ${$(n.foxVsBot)} of those hares.`)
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
	function H() {
		z.replaceChildren(ae(c, E.grid.catch, [u, d], (e, t) => {
			u = e, d = t, l ? W() : G();
		}));
	}
	function U(e, t) {
		let n = l.generations.indexOf(t);
		return {
			kind: "brain",
			weights: l[e][n],
			hidden: l.hidden
		};
	}
	function W() {
		if (k.value = String(u), j.value = String(d), H(), !l) {
			Y();
			return;
		}
		let e = oe(A);
		g = se(A, e, U("foxes", u), U("hares", d), f ? A.foxes : null), _ = g.state, v = e.map(([e]) => [e < A.size / 2 ? 1 : -1, 0]), y = e.map(() => []), b = 0, m = !0, f && I.focus({ preventScroll: !0 }), Y();
	}
	async function G() {
		if (l) !g || q(g) ? W() : m = !m, Y();
		else {
			M.disabled = !0;
			try {
				let e = await s.entry("champions");
				L.textContent = `Loading the champions (${T(e.bytes)}).`, l = await s.load("champions", ie, (e, t) => {
					L.textContent = `Loading the champions: ${T(e)} of ${T(t)}.`;
				}), W();
			} catch (e) {
				L.textContent = e instanceof Error ? e.message : "The champions could not be loaded.", L.classList.add("ag-error");
			} finally {
				M.disabled = !1;
			}
		}
	}
	function ce() {
		if (!g || g.player === null) return [0, 0];
		if (D) {
			let [e, t] = g.state.position[g.player], n = D[0] - e, r = D[1] - t, i = Math.hypot(n, r);
			return i > 0 ? [n / Math.max(1, i), r / Math.max(1, i)] : [0, 0];
		}
		let e = 0, t = 0;
		for (let n of w) e += Q[n][0], t += Q[n][1];
		return [e, t];
	}
	function de(e) {
		_ = e.state, le(e, ce()), e.state.velocity.forEach(([t, n], r) => {
			Math.hypot(t, n) > .05 && (v[r] = [t, n]);
			let i = y[r];
			e.state.alive[r] && i.push(_.position[r]), i.length > ge && i.shift();
		});
	}
	function fe(e) {
		m = !1;
		let t = e.steps * A.dt;
		if (e.player !== null) {
			let r = !e.state.alive[e.player];
			C = Math.max(C, t), n.live.textContent = r ? `Caught after ${t.toFixed(1)} seconds.` : "You survived all 30 seconds.";
		} else {
			let r = A.hares - K(e);
			n.live.textContent = `Foxes of generation ${u} caught ${r} of ${A.hares} hares in ${t.toFixed(1)} seconds.`;
		}
	}
	function pe(e) {
		S = requestAnimationFrame(pe);
		let t = x === null ? 0 : Math.min(.1, (e - x) / 1e3);
		if (x = e, g && m) {
			for (b += t * (f ? 1 : p) / A.dt; b >= 1 && !q(g);) de(g), --b;
			q(g) && (b = 1, fe(g)), Y();
		}
		J();
	}
	function J() {
		let e = g && _ ? {
			world: A,
			previous: _,
			current: g.state,
			blend: Math.min(1, b),
			headings: v,
			trails: y,
			player: g.player
		} : null;
		he(I, e, A);
	}
	function Y() {
		if (P.disabled = f, M.textContent = l ? m ? "Pause" : g && q(g) ? "Again" : "Play" : "Start", R.textContent = f ? "Your hare has a ring. Steer it with the arrow keys or WASD, or touch and hold where you want it to run. Stay out of the orange rings." : "Each fox's orange ring is its catch distance. Pick generations above, or click a square in the grid, to see early and late brains meet.", !l) {
			L.textContent ||= "The trained foxes and hares load when you press Start.";
			return;
		}
		if (L.classList.remove("ag-error"), !g) return;
		let e = (g.steps * A.dt).toFixed(1);
		if (g.player !== null) {
			let t = !g.state.alive[g.player];
			L.textContent = t ? `Caught after ${e} s. Your best: ${C.toFixed(1)} s of 30.` : `${e} s of 30 survived.${C ? ` Your best: ${C.toFixed(1)} s.` : ""}`;
		} else L.textContent = `${e} s of 30. Hares left: ${K(g)} of ${A.hares}.`;
	}
	function me() {
		return e.ownerDocument.activeElement === I || ee(e);
	}
	function ve(e) {
		if (e.altKey || e.ctrlKey || e.metaKey || !me()) return;
		let t = e.key.length === 1 ? e.key.toLowerCase() : e.key;
		f && t in Q ? (e.preventDefault(), w.add(t), g && !m && !q(g) && (m = !0)) : e.key === " " && (e.preventDefault(), G());
	}
	function ye(e) {
		w.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
	}
	function be(e) {
		let t = I.getBoundingClientRect();
		return [(e.clientX - t.left) / t.width * A.size, (1 - (e.clientY - t.top) / t.height) * A.size];
	}
	function xe(e) {
		f && (e.preventDefault(), I.setPointerCapture(e.pointerId), D = be(e));
	}
	function Se(e) {
		D &&= be(e);
	}
	function Ce() {
		D = null;
	}
	return e.ownerDocument.addEventListener("keydown", ve), e.ownerDocument.addEventListener("keyup", ye), I.addEventListener("pointerdown", xe), I.addEventListener("pointermove", Se), I.addEventListener("pointerup", Ce), I.addEventListener("pointercancel", Ce), W(), S = requestAnimationFrame(pe), { destroy() {
		cancelAnimationFrame(S), e.ownerDocument.removeEventListener("keydown", ve), e.ownerDocument.removeEventListener("keyup", ye), re(e, X);
	} };
}
// src/games/predators-and-prey.ts
var ye = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), be = v(X, (e, t) => ve(e, t.modelBase ?? ye));
export { be as mount };
