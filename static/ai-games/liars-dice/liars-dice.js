// src/shell/dom.ts
function e(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function t(t, n, r = {}) {
	let i = e("button", {
		type: "button",
		class: "ag-button",
		...r
	}, t);
	return i.addEventListener("click", n), i;
}
function n(t, ...n) {
	return e("section", { class: "ag-panel" }, e("h3", { class: "ag-panel-title" }, t), ...n);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function r(e) {
	"@babel/helpers - typeof";
	return r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, r(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function i(e, t) {
	if (r(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var i = n.call(e, t || "default");
		if (r(i) != "object") return i;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function a(e) {
	var t = i(e, "string");
	return r(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function o(e, t, n) {
	return (t = a(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var s = class {
	constructor(e, t = (...e) => fetch(...e)) {
		o(this, "base", void 0), o(this, "fetcher", void 0), o(this, "manifestPromise", null), o(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function c(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function l(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return l(t);
		return 0;
	}
	return e.x ?? 0;
}
function u(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(l(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function d() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		u(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var f = "#3b74b8", p = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": f,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": f,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function m() {
	return Object.entries(p).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var ee = `
.ai-game {
  ${m()}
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
function te(e) {
	h(e, "base", ee);
}
// src/shell/mount.ts
var g = /* @__PURE__ */ new WeakMap();
function ne(e, t) {
	let n = (e, n = {}) => {
		let r = g.get(e);
		if (r) return r;
		d(), te(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw re(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), g.delete(e);
		} };
		return g.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function re(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function ie(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function ae(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (g.has(n) && ie(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function oe(t, n) {
	t.classList.add("ai-game", `ai-game--${n}`);
	let r = {
		top: e("div", { class: "ag-top" }),
		stage: e("div", { class: "ag-stage" }),
		side: e("div", { class: "ag-side" }),
		live: e("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return t.replaceChildren(r.top, e("div", { class: "ag-main" }, r.stage, r.side), r.live), r;
}
function se(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/shell/trophies.ts
var ce = 200;
function le(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, ce)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function ue(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var de = class {
	constructor(e, t) {
		o(this, "storage", void 0), o(this, "key", void 0), o(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = le(n);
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
}, fe = "http://www.w3.org/2000/svg", pe = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function me(e) {
	let t = e.createElementNS(fe, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(fe, "path");
	return n.setAttribute("d", pe), t.append(n), t;
}
var he = "\n.ai-game .ag-trophies { list-style: none; margin: 6px 0 8px; padding: 0; display: flex; flex-direction: column; gap: 4px; }\n.ai-game .ag-trophy { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ag-muted); }\n.ai-game .ag-trophy-cup { width: 20px; height: 20px; flex: none; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game .ag-trophy.ag-won { color: var(--ag-ink); }\n.ai-game .ag-trophy.ag-won .ag-trophy-cup { fill: var(--ag-warn); stroke: var(--ag-warn); }\n";
function ge(t) {
	t.getElementById("ag-trophy-css") || t.head.append(e("style", { id: "ag-trophy-css" }, he));
}
function _e(t, r, i, a) {
	ge(t);
	let o = e("p", { class: "ag-muted" }), s = e("ul", { class: "ag-trophies" }), c = i.map((n) => {
		let r = e("span", { class: "ag-sr-only" }), i = e("li", { class: "ag-trophy" }, me(t), e("span", {}, n.label), r);
		return s.append(i), {
			o: n,
			item: i,
			state: r
		};
	}), l = () => {
		for (let { o: e, item: t, state: n } of c) {
			let i = r.has(e.id);
			t.classList.toggle("ag-won", i), t.title = i ? "Beaten" : "Not beaten yet", n.textContent = i ? ", beaten" : ", not beaten yet";
		}
		o.textContent = `${r.count(i)} of ${i.length} beaten`;
	};
	return l(), {
		element: n("Trophies", o, s, e("p", { class: "ag-muted" }, `${a} Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.`)),
		refresh: l
	};
}
// src/liars/charts.ts
var ve = "http://www.w3.org/2000/svg", _ = 320, v = {
	left: 40,
	right: 16,
	top: 8,
	bottom: 22
};
function y(e, t) {
	let n = document.createElementNS(ve, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function b(e, t, n, r = "start") {
	let i = y("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function x(e) {
	return e >= 1e9 ? `${e / 1e9}B` : e >= 1e6 ? `${e / 1e6}M` : e >= 1e3 ? `${e / 1e3}K` : e < .001 ? `1e${Math.round(Math.log10(e))}` : String(Number(e.toPrecision(3)));
}
function ye(e, t, n, r = 180) {
	let i = y("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${_} ${r + Math.ceil(e.length / 2) * 16 + 14}`,
		role: "img"
	}), a = e.flatMap((e) => e.points.map((e) => Math.log10(e[0]))), o = e.flatMap((e) => e.points.map((e) => Math.log10(Math.max(e[1], 1e-9)))), s = Math.floor(Math.min(...a)), c = Math.ceil(Math.max(...a)), l = Math.floor(Math.min(...o)), u = Math.max(l + 1, Math.ceil(Math.max(...o))), d = _ - v.left - v.right, f = r - v.top - v.bottom, p = (e) => v.left + (Math.log10(e) - s) / Math.max(1, c - s) * d, m = (e) => v.top + f - (Math.log10(Math.max(e, 1e-9)) - l) / (u - l) * f;
	for (let e = l; e <= u; e++) {
		let t = m(10 ** e);
		i.append(y("line", {
			x1: v.left,
			y1: t,
			x2: _ - v.right,
			y2: t,
			stroke: "var(--ag-line)",
			"stroke-width": e === l ? 1 : .5
		}), b(v.left - 4, t + 3, x(10 ** e), "end"));
	}
	for (let e = s; e <= c; e++) i.append(b(p(10 ** e), r - 8, x(10 ** e), "middle"));
	return i.append(y("line", {
		x1: v.left,
		y1: v.top,
		x2: v.left,
		y2: v.top + f,
		stroke: "var(--ag-line)"
	}), b(_ - v.right, r + 6, t, "end")), e.forEach((e, t) => {
		let n = `var(--ag-series-${e.colour})`, a = e.points.map((e, t) => `${t ? "L" : "M"}${p(e[0]).toFixed(1)},${m(e[1]).toFixed(1)}`).join("");
		i.append(y("path", {
			d: a,
			fill: "none",
			stroke: n,
			"stroke-width": 2,
			"stroke-linejoin": "round"
		}));
		for (let [t, r] of e.points) {
			let a = y("circle", {
				cx: p(t).toFixed(1),
				cy: m(r).toFixed(1),
				r: 3,
				fill: n,
				stroke: "var(--ag-panel)",
				"stroke-width": 1.5
			}), o = y("title", {});
			o.textContent = `${e.name}: ${r} after ${t.toLocaleString("en")} states`, a.append(o), i.append(a);
		}
		let o = v.left + t % 2 * 140, s = r + 14 + Math.floor(t / 2) * 16;
		i.append(y("rect", {
			x: o,
			y: s,
			width: 10,
			height: 10,
			fill: n,
			rx: 2
		}), b(o + 14, s + 9, e.name));
	}), i.setAttribute("aria-label", `${n} against ${t}, log scales: ${e.map((e) => e.name).join(", ")}`), i;
}
var S = {
	commit: "68d8db2",
	bots: {
		probabilist: {
			callBelow: .5,
			bluffRate: .2
		},
		truthful: {
			callBelow: .5,
			bluffRate: 0
		}
	},
	games: {
		"1v1": {
			label: "One die each",
			dice: [1, 1],
			faces: 6,
			onesWild: !1,
			kind: "table",
			note: "",
			exploitability: 0,
			curves: {
				cfr_plus: [
					[589752, .8803],
					[1179504, .5501],
					[1769256, .3531],
					[2948760, .179],
					[5897520, .06381],
					[0xb3fa60, .0188],
					[29487600, .003096],
					[58975200, 7816e-7],
					[0x707c7c0, 1964e-7],
					[294876e3, 3151e-8],
					[589752e3, 7886e-9]
				],
				external: [
					[100054, .5101],
					[300027, .213],
					[0xf4242, .0657],
					[3000087, .02155],
					[0x98968a, .008325],
					[30000058, .002926]
				],
				outcome: [
					[100002, .5711],
					[300004, .3288],
					[0xf4242, .23],
					[3000002, .09068],
					[0x989685, .02838],
					[30000005, .01189]
				]
			},
			value: -.1111,
			ladder: [
				["cfr_plus", 1440.1],
				["external", 1436.4],
				["outcome", 1427.7],
				["truthful", 1357.2],
				["probabilist", 1322.8],
				["random", 1e3]
			]
		},
		"2v1": {
			label: "Two dice against one",
			dice: [2, 1],
			faces: 6,
			onesWild: !1,
			kind: "network",
			note: "",
			exploitability: .08471,
			curves: {
				cfr_plus: [
					[0x7dfff04, .9413],
					[0xfbffe08, .6529],
					[396360972, .4217],
					[660601620, .2754],
					[0x4ebff628, .1055],
					[0x9d7fec50, .04449],
					[6606016200, .01195],
					[0x3137f9d90, .003576],
					[0x626ff3b20, 95e-5],
					[0xc4dfe7640, 2464e-7]
				],
				external: [
					[0xf4248, .6289],
					[3000131, .3615],
					[0x9896d1, .1747],
					[30000317, .06622],
					[0x5f5e147, .02454]
				],
				outcome: [
					[0xf424a, .5798],
					[3000003, .4272],
					[0x989686, .3077],
					[3e7, .2311],
					[0x5f5e106, .159]
				],
				deep_cfr: [
					[1631969, .3043],
					[2961075, .1514],
					[5725322, .09796],
					[0xb0317c, .08469]
				]
			},
			value: .2747,
			ladder: [
				["cfr_plus", 1457.2],
				["external", 1448.4],
				["outcome", 1440.2],
				["deep_cfr", 1437.2],
				["truthful", 1373.4],
				["probabilist", 1351.1],
				["random", 1e3]
			],
			matches: [
				[
					"random",
					.9207,
					.8414
				],
				[
					"probabilist",
					.6047,
					.2094
				],
				[
					"truthful",
					.5968,
					.1936
				]
			],
			networkStates: 0xb0317c
		},
		"2v2": {
			label: "Two dice each",
			dice: [2, 2],
			faces: 6,
			onesWild: !1,
			kind: "network",
			note: "",
			exploitability: null,
			matches: [
				[
					"random",
					.9564,
					.9128
				],
				[
					"probabilist",
					.57,
					.14
				],
				[
					"truthful",
					.5606,
					.1212
				]
			],
			networkStates: 0x8356532
		},
		"3v3": {
			label: "Three dice each",
			dice: [3, 3],
			faces: 6,
			onesWild: !1,
			kind: "network",
			note: "",
			exploitability: null,
			matches: [
				[
					"random",
					.9724,
					.9448
				],
				[
					"probabilist",
					.5381,
					.0762
				],
				[
					"truthful",
					.5322,
					.0644
				]
			],
			networkStates: 0x92463dc
		},
		"4v4": {
			label: "Four dice each",
			dice: [4, 4],
			faces: 6,
			onesWild: !1,
			kind: "none",
			note: "I have held the trained 4v4 bot back, since after 221 million game states of training it wins only 48.8% of rounds against Hard and 46.6% against Medium, which makes it weaker than the hand-written bots, and it needs a longer run before it can be the Expert here.",
			exploitability: null,
			matches: [
				[
					"random",
					.9726,
					.9452
				],
				[
					"probabilist",
					.4882,
					-.0236
				],
				[
					"truthful",
					.4658,
					-.0684
				]
			],
			networkStates: 0xd2eef44
		},
		"5v5": {
			label: "Five dice each",
			dice: [5, 5],
			faces: 6,
			onesWild: !1,
			kind: "none",
			note: "I have held the trained 5v5 bot back too, since after 316 million game states of training it wins 50.0% of rounds against Hard and 47.6% against Medium, which is no better than the hand-written bots, so you can play those levels here instead.",
			exploitability: null,
			matches: [
				[
					"random",
					.9782,
					.9564
				],
				[
					"probabilist",
					.4999,
					-2e-4
				],
				[
					"truthful",
					.4764,
					-.0472
				]
			],
			networkStates: 316410242
		}
	}
};
// src/liars/results.ts
function be(e, t) {
	let n = e[t];
	if (!n) throw Error(`No results for ${t}.`);
	return {
		dice: [n.dice[0], n.dice[1]],
		faces: n.faces,
		onesWild: n.onesWild
	};
}
// src/liars/rules.ts
function C(e) {
	return e.dice[0] + e.dice[1];
}
function w(e) {
	let t = e.onesWild ? 2 : 1;
	return Array.from({ length: e.faces - t + 1 }, (e, n) => t + n);
}
function T(e) {
	return C(e) * w(e).length;
}
function E(e) {
	return T(e);
}
function D(e, t) {
	if (!Number.isInteger(t) || t < 0 || t >= T(e)) throw Error(`${t} is not a bid in a game with ${T(e)} bids`);
	let n = w(e);
	return [Math.floor(t / n.length) + 1, n[t % n.length]];
}
function O(e, t) {
	return t.length > 0 && t[t.length - 1] === E(e);
}
function k(e) {
	return e.length % 2;
}
function A(e, t) {
	if (O(e, t)) return [];
	let n = t.length ? t[t.length - 1] + 1 : 0, r = [];
	for (let t = n; t < T(e); t++) r.push(t);
	return t.length && r.push(E(e)), r;
}
function j(e, t, n) {
	return t.filter((t) => t === n || e.onesWild && t === 1 && n !== 1).length;
}
function xe(e, t, n) {
	let [r, i] = D(e, t);
	return j(e, n[0], i) + j(e, n[1], i) >= r;
}
function Se(e, t, n) {
	if (!O(e, t) || t.length < 2) throw Error(`${t.join(",")} is not a finished round`);
	let r = k(t.slice(0, -1));
	return (xe(e, t[t.length - 2], n) ? r : 1 - r) === 1 ? 1 : -1;
}
function M(e, t) {
	let n = [], r = (i, a) => {
		if (i.length === e.dice[t]) n.push(i);
		else for (let t = a; t <= e.faces; t++) r([...i, t], t);
	};
	return r([], 1), n;
}
function N(e) {
	return e <= 1 ? 1 : e * N(e - 1);
}
function P(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let e of t) n.set(e, (n.get(e) ?? 0) + 1);
	let r = N(t.length);
	for (let e of n.values()) r /= N(e);
	return r / e.faces ** t.length;
}
// src/liars/bots.ts
var Ce = class {
	constructor(e) {
		o(this, "game", void 0), this.game = e;
	}
	probabilities(e, t) {
		let n = new Float64Array(T(this.game) + 1), r = A(this.game, t);
		for (let e of r) n[e] = 1 / r.length;
		return n;
	}
};
function we(e, t) {
	let n = 1;
	for (let r = 1; r <= t; r++) n = n * (e - t + r) / r;
	return n;
}
function Te(e, t, n) {
	if (n <= 0) return 1;
	let r = 0;
	for (let i = n; i <= e; i++) r += we(e, i) * t ** i * (1 - t) ** (e - i);
	return r;
}
function F(e, t, n) {
	let [r, i] = D(e, n), a = (e.onesWild && i !== 1 ? 2 : 1) / e.faces;
	return Te(C(e) - t.length, a, r - j(e, t, i));
}
var Ee = class {
	constructor(e, t, n) {
		o(this, "game", void 0), o(this, "callBelow", void 0), o(this, "bluffRate", void 0), this.game = e, this.callBelow = t, this.bluffRate = n;
	}
	probabilities(e, t) {
		let n = this.game, r = new Float64Array(T(n) + 1), i = A(n, t).filter((e) => e !== E(n)), a = t[t.length - 1];
		if (a !== void 0 && (i.length === 0 || F(n, e, a) < this.callBelow)) return r[E(n)] = 1, r;
		let o = i[0], s = F(n, e, o);
		for (let t of i) {
			let r = F(n, e, t);
			r > s && (o = t, s = r);
		}
		let c = i.find((t) => j(n, e, D(n, t)[1]) === 0), l = c === void 0 ? 0 : this.bluffRate;
		return r[o] += 1 - l, c !== void 0 && (r[c] += l), r;
	}
};
// src/liars/encoding.ts
function I(e) {
	return 2 * e.faces + 2 * T(e) + 3;
}
function De(e, t, n, r) {
	let i = e.faces, a = T(e), o = new Float32Array(I(e));
	for (let e = 1; e <= i; e++) o[e - 1] = n.filter((t) => t === e).length / n.length;
	for (let e of r) o[i + e] = 1;
	if (r.length) {
		let t = r[r.length - 1], [s, c] = D(e, t), l = i + 2 * a;
		o[i + a + t] = 1, o[l] = s / C(e), o[l + c] = 1, o[l + i + 1] = j(e, n, c) / n.length;
	}
	return o[o.length - 1] = t, o;
}
// src/liars/strategy.ts
function L(e) {
	return e.join("");
}
function Oe(e) {
	let t = 0;
	for (let n = e; n; n &= n - 1) t++;
	return t;
}
function R(e, t) {
	return t === 0 ? e : e - t + 1;
}
var ke = class {
	constructor(e, t) {
		o(this, "game", void 0), o(this, "bytes", void 0), o(this, "bids", void 0), o(this, "hands", void 0), o(this, "offsets", [[], []]), o(this, "ranks", []), o(this, "acting", []), this.game = e, this.bytes = new Uint8Array(t), this.bids = T(e), this.hands = [0, 1].map((t) => new Map(M(e, t).map((e, t) => [L(e), t])));
		for (let e = 0; e <= this.bids; e++) {
			let t = e === 0 ? 1 : 2 ** (e - 1), n = e === 0 ? 0 : 2 ** (e - 1), r = new Int32Array(t), i = [0, 0];
			for (let e = 0; e < t; e++) {
				let t = Oe(n + e) % 2;
				r[e] = i[t], i[t] += 1;
			}
			this.ranks.push(r), this.acting.push(i);
		}
		let n = 0;
		for (let e of [0, 1]) for (let t = 0; t <= this.bids; t++) this.offsets[e].push(n), n += this.acting[t][e] * this.hands[e].size * R(this.bids, t);
		if (n !== this.bytes.length) throw Error(`The strategy file has ${this.bytes.length} bytes, expected ${n}.`);
	}
	probabilities(e, t) {
		let n = k(t), r = t.length ? t[t.length - 1] + 1 : 0, i = r === 0 ? 0 : 2 ** (r - 1), a = 0;
		for (let e of t) a += 2 ** e;
		let o = this.hands[n].get(L(e));
		if (o === void 0) throw Error(`${e.join(",")} is not a hand for player ${n}`);
		let s = R(this.bids, r), c = (this.ranks[r][a - i] * this.hands[n].size + o) * s, l = this.offsets[n][r] + c, u = A(this.game, t), d = new Float64Array(this.bids + 1), f = 0;
		for (let e = 0; e < s; e++) f += this.bytes[l + e];
		return u.forEach((e, t) => {
			d[e] = f > 0 ? this.bytes[l + t] / f : 1 / s;
		}), d;
	}
};
function Ae(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * 2 ** -14 * (r / 1024) : n === 31 ? r ? NaN : t * 1e400 : t * 2 ** (n - 15) * (1 + r / 1024);
}
var je = class {
	constructor(e, t, n, r) {
		o(this, "game", void 0), o(this, "layers", []), this.game = e;
		let i = [
			I(e),
			...Array(r).fill(n),
			T(e) + 1
		], a = new DataView(t), s = i.slice(1).reduce((e, t, n) => e + (i[n] + 1) * t, 0);
		if (a.byteLength !== 2 * s) throw Error(`The network file has ${a.byteLength} bytes, expected ${2 * s}.`);
		let c = 0, l = (e) => {
			let t = new Float32Array(e);
			for (let n = 0; n < e; n++) t[n] = Ae(a.getUint16(2 * (c + n), !0));
			return c += e, t;
		};
		for (let e = 1; e < i.length; e++) {
			let t = i[e - 1], n = i[e], r = l(t * n);
			this.layers.push({
				inputs: t,
				outputs: n,
				weights: r,
				bias: l(n)
			});
		}
	}
	probabilities(e, t) {
		let n = De(this.game, k(t), e, t);
		this.layers.forEach((e, t) => {
			let r = new Float32Array(e.outputs);
			r.set(e.bias);
			for (let t = 0; t < e.inputs; t++) {
				let i = n[t];
				if (i === 0) continue;
				let a = t * e.outputs;
				for (let t = 0; t < e.outputs; t++) r[t] += i * e.weights[a + t];
			}
			if (t < this.layers.length - 1) for (let e = 0; e < r.length; e++) r[e] = Math.max(0, r[e]);
			n = r;
		});
		let r = A(this.game, t), i = Math.max(...r.map((e) => n[e])), a = new Float64Array(T(this.game) + 1), o = 0;
		for (let e of r) a[e] = Math.exp(n[e] - i), o += a[e];
		for (let e of r) a[e] /= o;
		return a;
	}
};
function z(e, t, n, r) {
	let i = M(e, n), a = new Float64Array(i.length), o = 0;
	return i.forEach((i, s) => {
		let c = P(e, i);
		for (let e = n; e < r.length && c > 0; e += 2) c *= t.probabilities(i, r.slice(0, e))[r[e]];
		a[s] = c, o += c;
	}), o <= 0 ? null : a.map((e) => e / o);
}
function B(e, t, n, r) {
	return z(e, t, n, r) ?? Float64Array.from(M(e, n), (t) => P(e, t));
}
function V(e, t, n, r, i) {
	let [a, o] = D(e, t), s = j(e, n, o), c = 0;
	return M(e, r).forEach((t, n) => {
		s + j(e, t, o) >= a && (c += i[n]);
	}), c;
}
function Me(e, t, n) {
	let r = M(e, t);
	return Array.from({ length: e.faces }, (t, i) => r.reduce((t, r, a) => t + (j(e, r, i + 1) > 0 ? n[a] : 0), 0));
}
function Ne(e) {
	return e.you >= 5 && e.you > e.bot;
}
function H(e, t) {
	return `${e}:${t}`;
}
// src/liars/styles.ts
var Pe = "\n.ai-game--liars-dice {\n  --ld-die: #e9eef5;\n  --ld-pip: #0d141d;\n  --ld-hidden: var(--ag-raised);\n}\n.ai-game--liars-dice .ld-table {\n  display: flex; flex-direction: column; gap: 10px; padding: var(--ag-gap);\n  border-radius: var(--ag-radius); background: var(--ag-bg);\n}\n.ai-game--liars-dice .ld-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--liars-dice .ld-trophy:empty { display: none; }\n.ai-game--liars-dice .ld-hand { display: flex; align-items: center; gap: 8px; min-height: 44px; }\n.ai-game--liars-dice .ld-who { width: 76px; font-size: 13px; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-die { width: 40px; height: 40px; flex: none; }\n.ai-game--liars-dice .ld-die-small { width: 18px; height: 18px; vertical-align: -4px; }\n.ai-game--liars-dice .ld-log {\n  list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; min-height: 28px;\n  font-variant-numeric: tabular-nums;\n}\n.ai-game--liars-dice .ld-log li { display: flex; gap: 8px; align-items: center; }\n.ai-game--liars-dice .ld-log .ld-by { width: 76px; font-size: 13px; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-log .ld-odds { font-size: 13px; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-log .ld-liar { color: var(--ag-warn); font-weight: 600; }\n.ai-game--liars-dice .ld-grid { display: grid; gap: 4px; }\n.ai-game--liars-dice .ld-grid .ag-button {\n  min-height: 36px; padding: 4px 2px; display: flex; align-items: center; justify-content: center; gap: 2px;\n  font-variant-numeric: tabular-nums;\n}\n.ai-game--liars-dice .ld-levels { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.ai-game--liars-dice .ld-score { font-variant-numeric: tabular-nums; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-score strong { color: var(--ag-ink); }\n.ai-game--liars-dice .ld-hint { font-size: 13px; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-big { font-size: 22px; font-weight: 600; font-variant-numeric: tabular-nums; }\n.ai-game--liars-dice .ld-bars { display: grid; grid-template-columns: 22px minmax(0, 1fr) 42px; gap: 4px 8px; align-items: center; }\n.ai-game--liars-dice .ld-bars.ld-named { grid-template-columns: 112px minmax(0, 1fr) 42px; }\n.ai-game--liars-dice .ld-bars.ld-named > span:nth-child(3n + 1) { font-size: 13px; color: var(--ag-muted); }\n.ai-game--liars-dice .ld-bars .ag-meter > span { transition: width 250ms ease; }\n.ai-game--liars-dice .ld-bars .ld-pct { text-align: right; font-size: 13px; font-variant-numeric: tabular-nums; }\n.ai-game--liars-dice .ld-win { color: var(--ag-good); }\n.ai-game--liars-dice .ld-loss { color: var(--ag-bad); }\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--liars-dice .ld-bars .ag-meter > span { transition: none; }\n}\n";
function Fe(e) {
	h(e, "liars-dice", Pe);
}
// src/liars/page.ts
var U = "liars-dice", Ie = 600, W = S.games, Le = S.bots, G = [
	{
		id: "easy",
		label: "Easy",
		bot: "random",
		about: "Easy bids and calls liar at random, so it is a good opponent for learning the rules."
	},
	{
		id: "medium",
		label: "Medium",
		bot: "truthful",
		about: "Medium only bids what its own dice and the odds support and it never bluffs, so its bids tell you a lot about the dice it holds."
	},
	{
		id: "hard",
		label: "Hard",
		bot: "probabilist",
		about: "Hard plays the odds in the same way as Medium, but it bluffs one time in five, so you can no longer trust every bid it makes."
	},
	{
		id: "expert",
		label: "Expert",
		bot: "trained",
		about: "Expert is the trained bot, which bluffs as often as the training found it should and works out what your bids say about your dice."
	}
], K = [
	"zero",
	"one",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine",
	"ten"
], q = [
	"",
	"one",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine"
], J = [
	"",
	"ones",
	"twos",
	"threes",
	"fours",
	"fives",
	"sixes",
	"sevens",
	"eights",
	"nines"
], Y = {
	cfr_plus: "CFR+",
	external: "MCCFR external",
	outcome: "MCCFR outcome",
	deep_cfr: "Deep CFR",
	truthful: "Truthful",
	probabilist: "Probabilist",
	random: "Random"
}, Re = {
	cfr_plus: 1,
	external: 2,
	outcome: 3,
	deep_cfr: 4
};
function X(e, t) {
	let [n, r] = D(e, t);
	return `${K[n] ?? n} ${n === 1 ? q[r] : J[r]}`;
}
function Z(e) {
	return `${Math.round(100 * e)}%`;
}
var ze = {
	1: [[20, 20]],
	2: [[12, 12], [28, 28]],
	3: [
		[11, 11],
		[20, 20],
		[29, 29]
	],
	4: [
		[12, 12],
		[28, 12],
		[12, 28],
		[28, 28]
	],
	5: [
		[11, 11],
		[29, 11],
		[20, 20],
		[11, 29],
		[29, 29]
	],
	6: [
		[12, 10],
		[28, 10],
		[12, 20],
		[28, 20],
		[12, 30],
		[28, 30]
	]
};
function Q(e, t = !1) {
	let n = "http://www.w3.org/2000/svg", r = document.createElementNS(n, "svg");
	r.setAttribute("viewBox", "0 0 40 40"), r.setAttribute("class", t ? "ld-die ld-die-small" : "ld-die"), r.setAttribute("aria-hidden", "true");
	let i = document.createElementNS(n, "rect");
	for (let [e, t] of Object.entries({
		x: 1,
		y: 1,
		width: 38,
		height: 38,
		rx: 8
	})) i.setAttribute(e, String(t));
	i.setAttribute("fill", e === null ? "var(--ld-hidden)" : "var(--ld-die)"), r.append(i);
	let a = e === null ? void 0 : ze[e];
	if (a) for (let [e, t] of a) {
		let i = document.createElementNS(n, "circle");
		i.setAttribute("cx", String(e)), i.setAttribute("cy", String(t)), i.setAttribute("r", "3.8"), i.setAttribute("fill", "var(--ld-pip)"), r.append(i);
	}
	else {
		let t = document.createElementNS(n, "text");
		for (let [e, n] of Object.entries({
			x: 20,
			y: 27,
			"text-anchor": "middle",
			"font-size": 20,
			"font-weight": 700
		})) t.setAttribute(e, String(n));
		t.setAttribute("fill", e === null ? "var(--ag-muted)" : "var(--ld-pip)"), t.textContent = e === null ? "?" : String(e), r.append(t);
	}
	return r;
}
function Be(e, t) {
	let n = new Uint32Array(e);
	return crypto.getRandomValues(n), Array.from(n, (e) => e % t + 1).sort((e, t) => e - t);
}
function Ve(e) {
	let t = Math.random(), n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!(i <= 0) && (n = r, t -= i, t < 0)) return r;
	}
	return n;
}
function $(t, n = 1, r = !1) {
	let i = e("div", { class: r ? "ld-bars ld-named" : "ld-bars" });
	for (let r of t) {
		let t = e("span");
		t.style.width = `${Math.max(0, Math.min(1, r.value / n)) * 100}%`, i.append(e("span", {}, r.label), e("div", {
			class: "ag-meter",
			"aria-hidden": "true"
		}, t), e("span", { class: "ld-pct" }, r.text));
	}
	return i;
}
var He = class {
	constructor(r, i) {
		o(this, "root", void 0), o(this, "frame", void 0), o(this, "loader", void 0), o(this, "trained", /* @__PURE__ */ new Map()), o(this, "variant", "1v1"), o(this, "level", "easy"), o(this, "round", null), o(this, "roundsPlayed", 0), o(this, "humanSeat", 0), o(this, "score", {
			you: 0,
			bot: 0
		}), o(this, "timer", 0), o(this, "loading", !1), o(this, "variantButtons", /* @__PURE__ */ new Map()), o(this, "levelButtons", /* @__PURE__ */ new Map()), o(this, "levelText", e("p", { class: "ld-hint" })), o(this, "scoreText", e("p", {
			class: "ld-score",
			"aria-live": "polite"
		})), o(this, "botHand", e("div", { class: "ld-hand" })), o(this, "yourHand", e("div", { class: "ld-hand" })), o(this, "log", e("ol", {
			class: "ld-log",
			"aria-label": "Bids so far"
		})), o(this, "status", e("p", {
			class: "ag-status",
			role: "status"
		})), o(this, "grid", e("div", {
			class: "ld-grid",
			role: "group",
			"aria-label": "Your bid"
		})), o(this, "liarButton", t("Liar!", () => this.humanAct(E(this.game)), { class: "ag-button ag-primary" })), o(this, "dealButton", t("Deal", () => void this.deal(), {})), o(this, "beliefPanel", e("div", { class: "ag-panel-body" })), o(this, "oddsPanel", e("div", { class: "ag-panel-body" })), o(this, "learnedPanel", e("div", { class: "ag-panel-body" })), o(this, "trophies", void 0), o(this, "shelf", null), o(this, "trophyLine", e("p", { class: "ld-trophy" })), o(this, "onKey", (e) => {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select")) return;
			let n = this.root.ownerDocument.activeElement;
			if (!(n !== null && this.root.contains(n)) && !ae(this.root)) return;
			let r = e.key.toLowerCase();
			r === "l" && this.humanToAct && this.round.history.length ? (e.preventDefault(), this.humanAct(E(this.game))) : r === "n" && (this.round === null || this.over) && (e.preventDefault(), this.deal());
		}), this.root = r, this.loader = new s(i), this.frame = oe(r, U), this.trophies = new de(U, ue(r.ownerDocument.defaultView ?? window));
		let a = e("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Game"
		});
		for (let [e, n] of Object.entries(W)) {
			let r = t(n.label, () => this.setVariant(e), { "aria-pressed": "false" });
			this.variantButtons.set(e, r), a.append(r);
		}
		let c = e("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Opponent"
		});
		for (let e of G) {
			let n = t(e.label, () => this.setLevel(e.id), { "aria-pressed": "false" });
			this.levelButtons.set(e.id, n), c.append(n);
		}
		this.frame.top.append(a, this.scoreText);
		let l = e("div", { class: "ld-table" }, this.botHand, this.log, this.yourHand);
		this.frame.stage.append(e("div", { class: "ld-levels" }, e("span", { class: "ld-hint" }, "Opponent"), c), this.levelText, l, this.status, this.trophyLine, this.grid, e("div", { class: "ag-row" }, this.liarButton, this.dealButton), e("p", { class: "ld-hint" }, "Each bid has to be higher than the last one, either more dice or the same number of a higher face. Call liar when you think the last bid is false, and whoever was wrong loses the round. You can also press L to call liar and N to deal.")), this.frame.side.append(n("What the bot believes", this.beliefPanel), n("Your odds", this.oddsPanel), n("How the bot learned", this.learnedPanel)), r.ownerDocument.addEventListener("keydown", this.onKey), this.setVariant("1v1");
	}
	destroy() {
		clearTimeout(this.timer), this.root.ownerDocument.removeEventListener("keydown", this.onKey), se(this.root, U);
	}
	get game() {
		return be(W, this.variant);
	}
	get results() {
		return W[this.variant];
	}
	get botSeat() {
		return 1 - this.humanSeat;
	}
	setVariant(e) {
		this.variant = e;
		for (let [t, n] of this.variantButtons) n.setAttribute("aria-pressed", String(t === e));
		this.renderLearned(), this.renderShelf();
		let t = this.levelButtons.get("expert");
		t.disabled = !this.hasTrained, t.title = this.hasTrained ? "" : this.results.note, this.setLevel(this.level === "expert" && !this.hasTrained ? "hard" : this.level);
	}
	setLevel(e) {
		this.level = e;
		for (let [t, n] of this.levelButtons) n.setAttribute("aria-pressed", String(t === e));
		let t = G.find((t) => t.id === e).about;
		this.levelText.textContent = this.hasTrained ? t : `${t} There is no Expert bot for this game yet. ${this.results.note}`, this.restart();
	}
	get hasTrained() {
		return this.results.kind !== "none";
	}
	restart() {
		clearTimeout(this.timer), this.round = null, this.score = {
			you: 0,
			bot: 0
		}, this.roundsPlayed = 0, this.trophyLine.textContent = "", this.render(), this.describeDownload();
	}
	get usesTrained() {
		return this.level === "expert";
	}
	opponent() {
		if (this.usesTrained) return this.trained.get(this.variant);
		let e = Le[G.find((e) => e.id === this.level).bot];
		return e ? new Ee(this.game, e.callBelow, e.bluffRate) : new Ce(this.game);
	}
	async describeDownload() {
		let e = this.variant;
		if (this.usesTrained && !this.trained.has(e)) try {
			let t = await this.loader.entry(e);
			this.variant === e && this.usesTrained && !this.trained.has(e) && (this.dealButton.textContent = `Deal (loads the bot, ${c(t.bytes)})`);
		} catch {}
	}
	async strategy() {
		let e = this.variant, t = this.opponent();
		if (t) return t;
		let n = this.game;
		this.loading = !0, this.render();
		try {
			let t = await this.loader.entry(e), r = await this.loader.load(e, (e) => t.settings ? new je(n, e, t.settings.hidden, t.settings.hiddenLayers) : new ke(n, e), (e, t) => this.setStatus(`Loading the bot: ${c(e)} of ${c(t)}`, !1));
			return this.trained.set(e, r), r;
		} catch (e) {
			return this.setStatus(e instanceof Error ? e.message : "The bot could not be loaded.", !0), null;
		} finally {
			this.loading = !1;
		}
	}
	async deal() {
		if (this.loading || this.round && !this.over) return;
		let e = this.variant, t = this.level;
		if (!await this.strategy() || e !== this.variant || t !== this.level) return;
		let n = this.game;
		this.humanSeat = this.roundsPlayed % 2, this.round = {
			hands: [Be(n.dice[0], n.faces), Be(n.dice[1], n.faces)],
			history: [],
			botOdds: /* @__PURE__ */ new Map()
		}, this.setStatus("", !1), this.render(), this.scheduleBot();
	}
	get over() {
		return this.round !== null && O(this.game, this.round.history);
	}
	get humanToAct() {
		return this.round !== null && !this.over && k(this.round.history) === this.humanSeat;
	}
	humanAct(e) {
		let t = this.round;
		t && this.humanToAct && A(this.game, t.history).includes(e) && (t.history.push(e), this.afterMove());
	}
	scheduleBot() {
		let e = this.round;
		e && !this.over && k(e.history) === this.botSeat && (clearTimeout(this.timer), this.timer = window.setTimeout(() => {
			let t = this.opponent();
			if (!t || this.round !== e) return;
			let n = t.probabilities(e.hands[this.botSeat], e.history), r = Ve(n);
			e.botOdds.set(e.history.length, n[r]), e.history.push(r), this.afterMove();
		}, Ie));
	}
	afterMove() {
		let e = this.round;
		if (this.over) {
			let t = Se(this.game, e.history, e.hands), n = (this.humanSeat === 0 ? t : -t) > 0;
			n ? this.score.you += 1 : this.score.bot += 1, this.roundsPlayed += 1, this.setStatus(this.outcome(n), !1), this.frame.live.textContent = this.status.textContent, this.awardTrophy();
		} else {
			let t = e.history[e.history.length - 1], n = k(e.history) === this.humanSeat ? "The bot" : "You";
			this.frame.live.textContent = `${n} bid ${X(this.game, t)}.`;
		}
		this.render(), this.scheduleBot();
	}
	renderShelf() {
		let e = this.results.label, t = G.filter((e) => e.id !== "expert" || this.hasTrained).map((e) => ({
			id: H(this.variant, e.id),
			label: e.label
		})), n = _e(this.root.ownerDocument, this.trophies, t, `These are the trophies for the ${e.toLowerCase()} game, and each game has its own. You win a bot's trophy once you have won 5 rounds against it and are ahead on the score, which starts again from zero when you change the game or the opponent.`);
		this.shelf ? this.shelf.element.replaceWith(n.element) : this.frame.side.append(n.element), this.shelf = n;
	}
	awardTrophy() {
		if (!Ne(this.score) || !this.trophies.award(H(this.variant, this.level))) return;
		this.shelf?.refresh();
		let e = G.find((e) => e.id === this.level).label;
		this.trophyLine.textContent = `New trophy for beating ${e} in the ${this.results.label.toLowerCase()} game.`, this.frame.live.textContent = `${this.status.textContent} ${this.trophyLine.textContent}`;
	}
	outcome(e) {
		let t = this.round, n = this.game, r = t.history[t.history.length - 2], [i, a] = D(n, r), o = j(n, t.hands[0], a) + j(n, t.hands[1], a), s = k(t.history.slice(0, -1)) === this.humanSeat ? "You" : "The bot", c = `${K[o] ?? o} ${o === 1 ? q[a] : J[a]}`, l = o >= i ? "so the bid was true" : "so the bid was false";
		return `${s} called liar on ${X(n, r)}. The table shows ${c}, ${l}. ${e ? "You win the round." : "The bot wins the round."}`;
	}
	setStatus(e, t) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t);
	}
	render() {
		let t = this.game, n = this.round;
		this.scoreText.replaceChildren("You ", e("strong", {}, String(this.score.you)), " : ", e("strong", {}, String(this.score.bot)), " Bot");
		let r = n !== null && this.over, i = n ? n.hands[this.botSeat] : Array(t.dice[this.botSeat]).fill(0), a = n ? n.hands[this.humanSeat] : Array(t.dice[this.humanSeat]).fill(0);
		this.botHand.replaceChildren(e("span", { class: "ld-who" }, "Bot"), ...i.map((e) => Q(r ? e : null)), e("span", { class: "ag-sr-only" }, r ? `The bot held ${i.join(", ")}.` : `The bot holds ${i.length} hidden dice.`)), this.yourHand.replaceChildren(e("span", { class: "ld-who" }, "You"), ...a.map((e) => Q(n ? e : null)), e("span", { class: "ag-sr-only" }, n ? `You hold ${a.join(", ")}.` : "No dice dealt yet.")), this.renderLog(), this.renderGrid(), this.liarButton.disabled = !this.humanToAct || n.history.length === 0;
		let o = !this.loading && (n === null || this.over);
		if (this.dealButton.disabled = !o, this.opponent() && (this.dealButton.textContent = n === null ? "Deal" : "Next round"), this.dealButton.classList.toggle("ag-primary", o), n && !this.over) {
			let e = this.humanSeat === 0 ? "You open." : "The bot opens.";
			this.setStatus(this.humanToAct ? `${n.history.length ? "" : `${e} `}It is your turn to raise the bid or call liar.` : "The bot is thinking...", !1);
		} else n || this.loading || this.status.classList.contains("ag-error") || this.setStatus("", !1);
		this.renderBelief(), this.renderOdds();
	}
	renderLog() {
		let t = this.round, n = this.game;
		if (!t || t.history.length === 0) {
			this.log.replaceChildren(e("li", { class: "ld-odds" }, t ? "No bids yet." : "Press Deal to roll the dice."));
			return;
		}
		let r = this.over;
		this.log.replaceChildren(...t.history.map((i, a) => {
			let o = e("li", {}, e("span", { class: "ld-by" }, a % 2 === this.humanSeat ? "You" : "Bot"));
			if (i === E(n)) o.append(e("span", { class: "ld-liar" }, "Liar!"));
			else {
				let [t, r] = D(n, i);
				o.append(e("span", {}, `${t} × `), Q(r, !0), e("span", { class: "ag-sr-only" }, X(n, i)));
			}
			let s = t.botOdds.get(a);
			return r && s !== void 0 && o.append(e("span", {
				class: "ld-odds",
				title: "How often the bot makes this move with the dice it held"
			}, `(chose this ${Z(s)} of the time)`)), o;
		}));
	}
	renderGrid() {
		let e = this.game, n = this.round, r = new Set(n && this.humanToAct ? A(e, n.history) : []), i = T(e) / C(e);
		this.grid.style.gridTemplateColumns = `repeat(${i}, minmax(0, 1fr))`;
		let a = [];
		for (let n = 0; n < T(e); n++) {
			let [i, o] = D(e, n), s = t(`${i}×`, () => this.humanAct(n), { "aria-label": `Bid ${X(e, n)}` });
			s.append(Q(o, !0)), s.disabled = !r.has(n), a.push(s);
		}
		this.grid.replaceChildren(...a);
	}
	renderBelief() {
		let t = this.round, n = this.opponent(), r = this.game;
		if (!this.usesTrained) {
			this.beliefPanel.replaceChildren(e("p", { class: "ag-muted" }, "This opponent decides from its own dice and the odds alone and does not read your bids, so this panel only has something to show against Expert, the trained bot that works out what your bids say about your dice."));
			return;
		}
		if (!t || !n || !t.history.some((e, t) => t % 2 === this.humanSeat)) {
			this.beliefPanel.replaceChildren(e("p", { class: "ag-muted" }, "The bot assumes you play the way it would, and since some dice make a bid more likely than others, it updates its guess at your dice after every bid you make."));
			return;
		}
		let i = z(r, n, this.humanSeat, t.history), a = i ?? B(r, n, this.humanSeat, t.history), o = Me(r, this.humanSeat, a), s = [e("p", { class: "ag-muted" }, i ? `How likely the bot thinks it is that you hold at least one of each face${r.onesWild ? ", counting ones as every face" : ""}, judging from your bids so far.` : "You made a bid that the bot itself would never make, so it cannot learn anything from your bids and goes back to the plain odds of the roll."), $(o.map((e, t) => ({
			label: Q(t + 1, !0),
			value: e,
			text: Z(e)
		})))];
		if (this.over) {
			let i = [...t.history.keys()].filter((e) => e % 2 === this.humanSeat && t.history[e] !== E(r)).pop();
			if (i !== void 0) {
				let a = t.history[i], o = B(r, n, this.humanSeat, t.history.slice(0, i + 1)), c = V(r, a, t.hands[this.botSeat], this.humanSeat, o);
				s.push(e("p", {}, `Holding ${t.hands[this.botSeat].join(" and ")}, the bot thought there was a ${Z(1 - c)} chance that your bid of ${X(r, a)} was a bluff.`));
			}
		}
		this.beliefPanel.replaceChildren(...s);
	}
	renderOdds() {
		let t = this.round, n = this.opponent(), r = this.game, i = t ? [...t.history.keys()].filter((e) => e % 2 === this.botSeat && t.history[e] !== E(r)) : [];
		if (!t || !n || i.length === 0) {
			this.oddsPanel.replaceChildren(e("p", { class: "ag-muted" }, "When the bot bids, this shows how likely its bid is to be true, first from your own dice and the odds of the roll alone, and then once you also take into account how the bot tends to bid."));
			return;
		}
		let a = t.history[i[i.length - 1]], o = t.hands[this.humanSeat], s = Float64Array.from(M(r, this.botSeat), (e) => P(r, e)), c = B(r, n, this.botSeat, t.history), l = V(r, a, o, this.botSeat, s), u = V(r, a, o, this.botSeat, c);
		this.oddsPanel.replaceChildren(e("p", {}, `The bot's last bid was ${X(r, a)}, and this is the chance that it is true.`), $([{
			label: "Odds only",
			value: l,
			text: Z(l)
		}, {
			label: "With habits",
			value: u,
			text: Z(u)
		}], 1, !0), e("p", { class: "ld-hint" }, "Odds only uses your dice and the odds of the roll. With habits also weighs how likely the bot was to make this bid with each hand it could be holding, which is why the two numbers can be far apart."));
	}
	renderLearned() {
		let t = this.results, n = [];
		if (!this.hasTrained) {
			n.push(e("p", {}, t.note)), t.matches && n.push(e("p", { class: "ld-hint" }, "This is the share of rounds the held-back network won against each hand-written bot, where Random is Easy, Truthful is Medium and Probabilist is Hard."), $(t.matches.map(([e, t]) => ({
				label: Y[String(e)] ?? String(e),
				value: Number(t),
				text: Z(Number(t))
			})), 1, !0)), this.learnedPanel.replaceChildren(...n);
			return;
		}
		let r = t.exploitability, i = t.kind === "table" ? "the exact solution for this game, which I found with CFR+, an algorithm that plays the game against itself many times and keeps shifting towards the moves it regrets not having made" : "a small neural network that I trained with Deep CFR, which is the same idea as CFR+ but with a network learning the strategy, since this game is too big to keep every decision in a table";
		if (r !== null) {
			let t = r < 1e-4 ? "less than 0.0001" : r.toFixed(3);
			n.push(e("p", {}, `The Expert bot plays ${i}. A round is worth one point to the winner, and an opponent who knew this strategy exactly and played the best possible reply to it would gain ${t} points per round more than perfect play gets.`));
		} else n.push(e("p", {}, `The Expert bot plays ${i}. This game is too big for me to measure exactly how far the bot is from perfect play, so I judge it by how it does against fixed opponents instead.`));
		if (t.value !== void 0) {
			let r = t.value < 0 ? "loses" : "wins";
			n.push(e("p", { class: "ag-muted" }, `If both players play perfectly, the player who opens ${r} ${Math.abs(t.value).toFixed(3)} points per round on average.`));
		}
		if (t.curves) {
			let r = Object.entries(t.curves).map(([e, t]) => ({
				name: Y[e] ?? e,
				colour: Re[e] ?? 1,
				points: t
			}));
			n.push(e("p", { class: "ld-hint" }, "Exploitability is how many points per round the best possible counter-strategy would win against a solver, so lower is better and zero cannot be beaten. The chart shows how it fell for each solver as it visited more game states, and both axes are logarithmic so that the whole fall fits on one chart."), ye(r, "game states visited", "exploitability"));
		}
		if (t.ladder) {
			let r = Math.max(...t.ladder.map((e) => Number(e[1]) - 1e3));
			n.push(e("p", { class: "ld-hint" }, "These are Elo ratings from head-to-head matches, the same kind of rating chess uses, with the random bot (Easy) fixed at 1000, so a higher number is a stronger bot. Truthful is Medium and Probabilist is Hard."), $(t.ladder.map(([e, t]) => ({
				label: Y[String(e)] ?? String(e),
				value: Number(t) - 1e3,
				text: String(Math.round(Number(t)))
			})), r, !0));
		}
		t.matches && !t.ladder && n.push(e("p", { class: "ld-hint" }, "This is the share of rounds the network wins against each fixed bot."), $(t.matches.map(([e, t]) => ({
			label: Y[String(e)] ?? String(e),
			value: Number(t),
			text: Z(Number(t))
		})), 1, !0)), this.learnedPanel.replaceChildren(...n);
	}
};
function Ue(e, t, n) {
	Fe(e.ownerDocument);
	let r = new He(e, t.modelBase ?? n);
	return { destroy: () => r.destroy() };
}
// src/games/liars-dice.ts
var We = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Ge = ne(U, (e, t) => Ue(e, t, We));
export { Ge as mount };
