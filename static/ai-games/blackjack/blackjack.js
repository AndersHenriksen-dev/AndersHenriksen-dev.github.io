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
// src/shell/dom.ts
function p(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function m(e, t, n = {}) {
	let r = p("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
function h(e, ...t) {
	return p("section", { class: "ag-panel" }, p("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function g(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: p("div", { class: "ag-top" }),
		stage: p("div", { class: "ag-stage" }),
		side: p("div", { class: "ag-side" }),
		live: p("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, p("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function _(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/blackjack/cardface.ts
var v = "http://www.w3.org/2000/svg", y = [
	"A",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	"10",
	"J",
	"Q",
	"K"
], b = [
	"♠",
	"♥",
	"♦",
	"♣"
], x = [
	"spades",
	"hearts",
	"diamonds",
	"clubs"
], S = [
	"ace",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine",
	"ten",
	"jack",
	"queen",
	"king"
];
function C(e, t, n) {
	let r = document.createElementNS(v, e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, String(n));
	return n !== void 0 && (r.textContent = n), r;
}
function w(e) {
	return `${S[e % 13]} of ${x[Math.floor(e / 13) % 4]}`;
}
function T(e, t) {
	let n = C("svg", {
		class: "bj-card",
		viewBox: "0 0 60 84",
		role: "img"
	});
	if (e === null) {
		n.setAttribute("aria-label", "face-down card"), n.append(C("rect", {
			x: 1,
			y: 1,
			width: 58,
			height: 82,
			rx: 6,
			fill: "#f4f1ea",
			stroke: "#c9c2b3"
		}), C("rect", {
			x: 5,
			y: 5,
			width: 50,
			height: 74,
			rx: 4,
			fill: "var(--ag-accent)"
		}));
		for (let e = -6; e < 12; e += 1) n.append(C("line", {
			x1: 5 + e * 8,
			y1: 5,
			x2: 5 + e * 8 + 74,
			y2: 79,
			stroke: "#ffffff33",
			"stroke-width": 1.5
		})), n.append(C("line", {
			x1: 55 - e * 8,
			y1: 5,
			x2: 55 - e * 8 - 74,
			y2: 79,
			stroke: "#ffffff33",
			"stroke-width": 1.5
		}));
		return n.append(C("rect", {
			x: 5,
			y: 5,
			width: 50,
			height: 74,
			rx: 4,
			fill: "none",
			stroke: "#f4f1ea",
			"stroke-width": 2
		})), n;
	}
	let r = Math.floor(e / 13) % 4, i = r === 1 || r === 2 ? "#c23a4b" : "#1b2430", a = y[e % 13];
	return n.setAttribute("aria-label", w(e)), n.append(C("rect", {
		x: 1,
		y: 1,
		width: 58,
		height: 82,
		rx: 6,
		fill: "#f4f1ea",
		stroke: "#c9c2b3"
	}), C("text", {
		x: 6,
		y: 17,
		fill: i,
		"font-size": 15,
		"font-weight": 700,
		"font-family": "var(--ag-font)"
	}, a), C("text", {
		x: 6,
		y: 30,
		fill: i,
		"font-size": 12,
		"font-family": "var(--ag-font)"
	}, b[r]), C("text", {
		x: 30,
		y: 58,
		fill: i,
		"font-size": 30,
		"text-anchor": "middle",
		"font-family": "var(--ag-font)"
	}, b[r]), C("text", {
		x: 54,
		y: 78,
		fill: i,
		"font-size": 15,
		"font-weight": 700,
		"text-anchor": "end",
		"font-family": "var(--ag-font)"
	}, a)), t !== void 0 && n.append(C("rect", {
		x: 34,
		y: 4,
		width: 22,
		height: 15,
		rx: 4,
		fill: "#1b2430"
	}), C("text", {
		x: 45,
		y: 15.5,
		fill: "#ffffff",
		"font-size": 11,
		"text-anchor": "middle",
		"font-family": "var(--ag-font)"
	}, t)), n;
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
function D(e, t) {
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
function te(e) {
	var t = D(e, "string");
	return E(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function O(e, t, n) {
	return (t = te(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/blackjack/rng.ts
var ne = class {
	constructor(e) {
		O(this, "state", void 0), this.state = e >>> 0;
	}
	nextU32() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), (e ^ e >>> 14) >>> 0;
	}
	below(e) {
		if (!(e > 0)) throw RangeError(`below() needs a positive bound, got ${e}`);
		return Math.floor(this.nextU32() * e / 4294967296);
	}
	sample(e, t) {
		let n = [...e];
		for (let e = 0; e < t; e += 1) {
			let t = e + this.below(n.length - e);
			[n[e], n[t]] = [n[t], n[e]];
		}
		return n.slice(0, t);
	}
	shuffle(e) {
		let t = [...e];
		for (let e = t.length - 1; e > 0; --e) {
			let n = this.below(e + 1);
			[t[e], t[n]] = [t[n], t[e]];
		}
		return t;
	}
};
function k(e) {
	return Math.min(e % 13 + 1, 10);
}
function A(e) {
	return e === 1 || e === 10 ? -1 : +(e <= 6);
}
function re(e, t) {
	return e * 52 / Math.max(t, 1);
}
function ie(e, t) {
	return new ne(t).shuffle(Array.from({ length: e * 52 }, (e, t) => t));
}
var ae = class {
	constructor(e, t) {
		O(this, "cards", void 0), O(this, "cut", void 0), O(this, "position", 0), O(this, "runningCount", 0), this.cards = e, this.cut = Math.trunc(e.length * t);
	}
	draw(e = !0) {
		let t = this.cards[this.position];
		if (t === void 0) throw RangeError("the shoe is empty");
		return this.position += 1, e && (this.runningCount += A(k(t))), t;
	}
	turnOver(e) {
		this.runningCount += A(k(e));
	}
	cardsLeft() {
		return this.cards.length - this.position;
	}
	trueCount() {
		return re(this.runningCount, this.cardsLeft());
	}
	needsShuffle() {
		return this.position >= this.cut;
	}
}, j = {
	rules: {
		decks: 6,
		dealer_hits_soft_17: !1,
		blackjack_pays: 1.5,
		double_after_split: !0,
		max_hands: 4,
		split_aces_once: !0,
		late_surrender: !0,
		penetration: .75
	},
	upcards: [
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		1
	],
	moves: [
		"stand",
		"hit",
		"double",
		"split",
		"surrender"
	],
	hard: {
		4: [
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		5: [
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		6: [
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		7: [
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		8: [
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		9: [
			"H",
			"D",
			"D",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		10: [
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"H",
			"H"
		],
		11: [
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"D",
			"H"
		],
		12: [
			"H",
			"H",
			"S",
			"S",
			"S",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		13: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		14: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		15: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"H",
			"H",
			"H",
			"R",
			"H"
		],
		16: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"H",
			"H",
			"R",
			"R",
			"R"
		],
		17: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		],
		18: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		],
		19: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		],
		20: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		]
	},
	soft: {
		12: [
			"H",
			"H",
			"H",
			"H",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		13: [
			"H",
			"H",
			"H",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		14: [
			"H",
			"H",
			"H",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		15: [
			"H",
			"H",
			"D",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		16: [
			"H",
			"H",
			"D",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		17: [
			"H",
			"D",
			"D",
			"D",
			"D",
			"H",
			"H",
			"H",
			"H",
			"H"
		],
		18: [
			"S",
			"Ds",
			"Ds",
			"Ds",
			"Ds",
			"S",
			"S",
			"H",
			"H",
			"H"
		],
		19: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		],
		20: [
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S",
			"S"
		]
	},
	pair: {
		1: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P"
		],
		2: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"N",
			"N",
			"N",
			"N"
		],
		3: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"N",
			"N",
			"N",
			"N"
		],
		4: [
			"N",
			"N",
			"N",
			"P",
			"P",
			"N",
			"N",
			"N",
			"N",
			"N"
		],
		5: [
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N"
		],
		6: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"N",
			"N",
			"N",
			"N",
			"N"
		],
		7: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"N",
			"N",
			"N",
			"N"
		],
		8: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P",
			"P"
		],
		9: [
			"P",
			"P",
			"P",
			"P",
			"P",
			"N",
			"P",
			"P",
			"N",
			"N"
		],
		10: [
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N",
			"N"
		]
	},
	values: /* @__PURE__ */ JSON.parse("{\"hard\":{\"4\":[[-0.292,-0.114,-0.584,-0.085,-0.5],[-0.251,-0.082,-0.503,-0.021,-0.5],[-0.207,-0.046,-0.414,0.053,-0.5],[-0.158,-0.005,-0.316,0.148,-0.5],[-0.148,0.015,-0.297,0.209,-0.5],[-0.475,-0.09,-0.951,-0.006,-0.5],[-0.512,-0.157,-1.023,-0.175,-0.5],[-0.541,-0.238,-1.082,-0.365,-0.5],[-0.542,-0.287,-1.085,-0.471,-0.5],[-0.667,-0.254,-1.335,-0.409,-0.5]],\"5\":[[-0.292,-0.128,-0.584,null,-0.5],[-0.251,-0.095,-0.502,null,-0.5],[-0.205,-0.058,-0.41,null,-0.5],[-0.158,-0.017,-0.316,null,-0.5],[-0.148,0.003,-0.296,null,-0.5],[-0.475,-0.12,-0.95,null,-0.5],[-0.511,-0.188,-1.023,null,-0.5],[-0.542,-0.266,-1.085,null,-0.5],[-0.542,-0.313,-1.084,null,-0.5],[-0.667,-0.281,-1.334,null,-0.5]],\"6\":[[-0.292,-0.142,-0.562,null,-0.5],[-0.249,-0.107,-0.477,null,-0.5],[-0.204,-0.07,-0.389,null,-0.5],[-0.157,-0.028,-0.296,null,-0.5],[-0.148,-0.008,-0.27,null,-0.5],[-0.475,-0.155,-0.892,null,-0.5],[-0.513,-0.22,-1.005,null,-0.5],[-0.542,-0.295,-1.066,null,-0.5],[-0.542,-0.339,-1.065,null,-0.5],[-0.667,-0.309,-1.306,null,-0.5]],\"7\":[[-0.291,-0.109,-0.431,null,-0.5],[-0.248,-0.076,-0.352,null,-0.5],[-0.203,-0.038,-0.267,null,-0.5],[-0.157,0.002,-0.182,null,-0.5],[-0.147,0.036,-0.124,null,-0.5],[-0.475,-0.069,-0.584,null,-0.5],[-0.512,-0.213,-0.849,null,-0.5],[-0.543,-0.287,-0.956,null,-0.5],[-0.542,-0.321,-0.953,null,-0.5],[-0.667,-0.314,-1.132,null,-0.5]],\"8\":[[-0.29,-0.021,-0.198,null,-0.5],[-0.248,0.01,-0.127,null,-0.5],[-0.203,0.046,-0.051,null,-0.5],[-0.157,0.081,0.024,null,-0.5],[-0.149,0.121,0.099,null,-0.5],[-0.476,0.084,-0.179,null,-0.5],[-0.513,-0.059,-0.449,null,-0.5],[-0.543,-0.212,-0.718,null,-0.5],[-0.542,-0.25,-0.748,null,-0.5],[-0.665,-0.201,-0.812,null,-0.5]],\"9\":[[-0.29,0.077,0.07,null,-0.5],[-0.248,0.106,0.132,null,-0.5],[-0.203,0.137,0.198,null,-0.5],[-0.158,0.168,0.263,null,-0.5],[-0.15,0.202,0.33,null,-0.5],[-0.476,0.176,0.116,null,-0.5],[-0.514,0.102,-0.019,null,-0.5],[-0.544,-0.052,-0.299,null,-0.5],[-0.541,-0.153,-0.466,null,-0.5],[-0.665,-0.068,-0.432,null,-0.5]],\"10\":[[-0.29,0.187,0.369,null,-0.5],[-0.248,0.212,0.421,null,-0.5],[-0.205,0.237,0.475,null,-0.5],[-0.16,0.265,0.529,null,-0.5],[-0.152,0.293,0.585,null,-0.5],[-0.477,0.26,0.401,null,-0.5],[-0.514,0.201,0.291,null,-0.5],[-0.543,0.118,0.149,null,-0.5],[-0.541,0.026,-0.007,null,-0.5],[-0.665,0.081,-0.012,null,-0.5]],\"11\":[[-0.29,0.243,0.48,null,-0.5],[-0.249,0.265,0.527,null,-0.5],[-0.205,0.289,0.578,null,-0.5],[-0.161,0.315,0.629,null,-0.5],[-0.152,0.338,0.675,null,-0.5],[-0.478,0.293,0.464,null,-0.5],[-0.514,0.229,0.349,null,-0.5],[-0.543,0.157,0.227,null,-0.5],[-0.541,0.119,0.179,null,-0.5],[-0.665,0.147,0.12,null,-0.5]],\"12\":[[-0.293,-0.253,-0.507,null,-0.5],[-0.252,-0.234,-0.468,null,-0.5],[-0.208,-0.213,-0.425,null,-0.5],[-0.163,-0.192,-0.383,null,-0.5],[-0.153,-0.172,-0.343,null,-0.5],[-0.477,-0.215,-0.512,null,-0.5],[-0.513,-0.275,-0.624,null,-0.5],[-0.542,-0.344,-0.745,null,-0.5],[-0.54,-0.378,-0.792,null,-0.5],[-0.668,-0.35,-0.828,null,-0.5]],\"13\":[[-0.293,-0.308,-0.616,null,-0.5],[-0.252,-0.292,-0.583,null,-0.5],[-0.207,-0.274,-0.548,null,-0.5],[-0.163,-0.257,-0.513,null,-0.5],[-0.154,-0.238,-0.475,null,-0.5],[-0.477,-0.272,-0.594,null,-0.5],[-0.513,-0.327,-0.7,null,-0.5],[-0.543,-0.385,-0.805,null,-0.5],[-0.541,-0.422,-0.863,null,-0.5],[-0.667,-0.397,-0.879,null,-0.5]],\"14\":[[-0.293,-0.363,-0.725,null,-0.5],[-0.251,-0.35,-0.699,null,-0.5],[-0.208,-0.336,-0.671,null,-0.5],[-0.163,-0.322,-0.643,null,-0.5],[-0.154,-0.303,-0.607,null,-0.5],[-0.477,-0.325,-0.677,null,-0.5],[-0.513,-0.37,-0.764,null,-0.5],[-0.543,-0.429,-0.875,null,-0.5],[-0.541,-0.464,-0.933,null,-0.5],[-0.667,-0.44,-0.931,null,-0.5]],\"15\":[[-0.292,-0.418,-0.836,null,-0.5],[-0.251,-0.409,-0.817,null,-0.5],[-0.207,-0.398,-0.796,null,-0.5],[-0.163,-0.388,-0.775,null,-0.5],[-0.154,-0.37,-0.74,null,-0.5],[-0.478,-0.368,-0.747,null,-0.5],[-0.514,-0.416,-0.841,null,-0.5],[-0.543,-0.472,-0.948,null,-0.5],[-0.54,-0.503,-1.007,null,-0.5],[-0.667,-0.481,-0.984,null,-0.5]],\"16\":[[-0.293,-0.47,-0.939,null,-0.5],[-0.252,-0.463,-0.926,null,-0.5],[-0.208,-0.456,-0.911,null,-0.5],[-0.164,-0.449,-0.898,null,-0.5],[-0.157,-0.426,-0.851,null,-0.5],[-0.478,-0.409,-0.819,null,-0.5],[-0.514,-0.454,-0.907,null,-0.5],[-0.543,-0.505,-1.01,null,-0.5],[-0.541,-0.535,-1.069,null,-0.5],[-0.666,-0.515,-1.029,null,-0.5]],\"17\":[[-0.153,-0.536,-1.072,null,-0.5],[-0.117,-0.532,-1.065,null,-0.5],[-0.078,-0.528,-1.056,null,-0.5],[-0.044,-0.518,-1.036,null,-0.5],[0.009,-0.504,-1.008,null,-0.5],[-0.11,-0.479,-0.957,null,-0.5],[-0.385,-0.501,-1.003,null,-0.5],[-0.423,-0.55,-1.1,null,-0.5],[-0.418,-0.58,-1.16,null,-0.5],[-0.477,-0.556,-1.112,null,-0.5]],\"18\":[[0.122,-0.624,-1.248,null,-0.5],[0.148,-0.622,-1.244,null,-0.5],[0.175,-0.614,-1.228,null,-0.5],[0.201,-0.611,-1.223,null,-0.5],[0.281,-0.604,-1.208,null,-0.5],[0.397,-0.587,-1.175,null,-0.5],[0.104,-0.587,-1.174,null,-0.5],[-0.186,-0.613,-1.227,null,-0.5],[-0.175,-0.644,-1.288,null,-0.5],[-0.098,-0.627,-1.254,null,-0.5]],\"19\":[[0.387,-0.732,-1.465,null,-0.5],[0.402,-0.726,-1.451,null,-0.5],[0.421,-0.724,-1.449,null,-0.5],[0.441,-0.723,-1.447,null,-0.5],[0.495,-0.72,-1.44,null,-0.5],[0.615,-0.713,-1.425,null,-0.5],[0.591,-0.711,-1.422,null,-0.5],[0.284,-0.713,-1.426,null,-0.5],[0.069,-0.727,-1.453,null,-0.5],[0.282,-0.727,-1.454,null,-0.5]],\"20\":[[0.638,-0.854,-1.708,0.355,-0.5],[0.648,-0.854,-1.707,0.403,-0.5],[0.659,-0.853,-1.707,0.454,-0.5],[0.671,-0.853,-1.706,0.508,-0.5],[0.703,-0.852,-1.704,0.566,-0.5],[0.772,-0.85,-1.701,0.509,-0.5],[0.791,-0.85,-1.7,0.39,-0.5],[0.756,-0.849,-1.699,0.227,-0.5],[0.559,-0.848,-1.695,0.052,-0.5],[0.654,-0.857,-1.714,0.15,-0.5]]},\"soft\":{\"12\":[[-0.289,0.084,-0.062,0.484,-0.5],[-0.249,0.105,0.002,0.531,-0.5],[-0.205,0.13,0.071,0.581,-0.5],[-0.161,0.161,0.14,0.632,-0.5],[-0.145,0.189,0.191,0.681,-0.5],[-0.472,0.163,-0.179,0.474,-0.5],[-0.509,0.094,-0.313,0.36,-0.5],[-0.539,-0.001,-0.452,0.238,-0.5],[-0.539,-0.066,-0.506,0.184,-0.5],[-0.668,-0.021,-0.619,0.122,-0.5]],\"13\":[[-0.291,0.048,-0.064,null,-0.5],[-0.25,0.075,-0.0,null,-0.5],[-0.206,0.105,0.068,null,-0.5],[-0.16,0.138,0.139,null,-0.5],[-0.147,0.164,0.188,null,-0.5],[-0.474,0.12,-0.182,null,-0.5],[-0.51,0.052,-0.316,null,-0.5],[-0.54,-0.034,-0.445,null,-0.5],[-0.541,-0.102,-0.509,null,-0.5],[-0.668,-0.058,-0.619,null,-0.5]],\"14\":[[-0.291,0.023,-0.065,null,-0.5],[-0.25,0.051,-0.002,null,-0.5],[-0.204,0.083,0.069,null,-0.5],[-0.159,0.116,0.138,null,-0.5],[-0.146,0.141,0.187,null,-0.5],[-0.474,0.076,-0.184,null,-0.5],[-0.51,0.016,-0.306,null,-0.5],[-0.541,-0.073,-0.448,null,-0.5],[-0.541,-0.137,-0.51,null,-0.5],[-0.667,-0.095,-0.62,null,-0.5]],\"15\":[[-0.29,-0.001,-0.069,null,-0.5],[-0.248,0.029,-0.004,null,-0.5],[-0.204,0.061,0.065,null,-0.5],[-0.159,0.095,0.135,null,-0.5],[-0.146,0.119,0.184,null,-0.5],[-0.473,0.036,-0.179,null,-0.5],[-0.511,-0.029,-0.315,null,-0.5],[-0.541,-0.112,-0.453,null,-0.5],[-0.541,-0.173,-0.512,null,-0.5],[-0.667,-0.133,-0.624,null,-0.5]],\"16\":[[-0.288,-0.022,-0.072,null,-0.5],[-0.247,0.008,-0.008,null,-0.5],[-0.203,0.041,0.061,null,-0.5],[-0.159,0.076,0.131,null,-0.5],[-0.146,0.103,0.188,null,-0.5],[-0.475,-0.009,-0.186,null,-0.5],[-0.511,-0.07,-0.318,null,-0.5],[-0.541,-0.152,-0.457,null,-0.5],[-0.541,-0.21,-0.519,null,-0.5],[-0.667,-0.171,-0.63,null,-0.5]],\"17\":[[-0.149,0.001,-0.003,null,-0.5],[-0.113,0.031,0.059,null,-0.5],[-0.073,0.063,0.126,null,-0.5],[-0.037,0.1,0.2,null,-0.5],[0.012,0.131,0.262,null,-0.5],[-0.104,0.055,-0.008,null,-0.5],[-0.383,-0.072,-0.253,null,-0.5],[-0.421,-0.147,-0.394,null,-0.5],[-0.42,-0.195,-0.456,null,-0.5],[-0.48,-0.181,-0.537,null,-0.5]],\"18\":[[0.124,0.063,0.121,null,-0.5],[0.151,0.091,0.179,null,-0.5],[0.181,0.125,0.25,null,-0.5],[0.204,0.152,0.305,null,-0.5],[0.281,0.192,0.385,null,-0.5],[0.402,0.173,0.225,null,-0.5],[0.108,0.041,-0.028,null,-0.5],[-0.183,-0.099,-0.288,null,-0.5],[-0.18,-0.143,-0.345,null,-0.5],[-0.101,-0.095,-0.365,null,-0.5]],\"19\":[[0.389,0.123,0.241,null,-0.5],[0.407,0.152,0.303,null,-0.5],[0.423,0.177,0.355,null,-0.5],[0.443,0.207,0.413,null,-0.5],[0.494,0.24,0.481,null,-0.5],[0.616,0.222,0.321,null,-0.5],[0.596,0.154,0.196,null,-0.5],[0.287,0.008,-0.072,null,-0.5],[0.063,-0.089,-0.237,null,-0.5],[0.279,-0.007,-0.193,null,-0.5]],\"20\":[[0.643,0.183,0.361,null,-0.5],[0.65,0.204,0.405,null,-0.5],[0.66,0.23,0.46,null,-0.5],[0.672,0.257,0.515,null,-0.5],[0.703,0.286,0.573,null,-0.5],[0.773,0.255,0.385,null,-0.5],[0.791,0.194,0.278,null,-0.5],[0.759,0.114,0.14,null,-0.5],[0.555,0.022,-0.017,null,-0.5],[0.659,0.078,-0.024,null,-0.5]]},\"pair\":{\"1\":[[-0.289,0.084,-0.062,0.484,-0.5],[-0.249,0.105,0.002,0.531,-0.5],[-0.205,0.13,0.071,0.581,-0.5],[-0.161,0.161,0.14,0.632,-0.5],[-0.145,0.189,0.191,0.681,-0.5],[-0.472,0.163,-0.179,0.474,-0.5],[-0.509,0.094,-0.313,0.36,-0.5],[-0.539,-0.001,-0.452,0.238,-0.5],[-0.539,-0.066,-0.506,0.184,-0.5],[-0.668,-0.021,-0.619,0.122,-0.5]],\"2\":[[-0.292,-0.114,-0.584,-0.085,-0.5],[-0.251,-0.082,-0.503,-0.021,-0.5],[-0.207,-0.046,-0.414,0.053,-0.5],[-0.158,-0.005,-0.316,0.148,-0.5],[-0.148,0.015,-0.297,0.209,-0.5],[-0.475,-0.09,-0.951,-0.006,-0.5],[-0.512,-0.157,-1.023,-0.175,-0.5],[-0.541,-0.238,-1.082,-0.365,-0.5],[-0.542,-0.287,-1.085,-0.471,-0.5],[-0.667,-0.254,-1.335,-0.409,-0.5]],\"3\":[[-0.292,-0.142,-0.562,-0.134,-0.5],[-0.251,-0.108,-0.481,-0.059,-0.5],[-0.203,-0.068,-0.385,0.032,-0.5],[-0.157,-0.028,-0.296,0.126,-0.5],[-0.148,-0.008,-0.27,0.184,-0.5],[-0.475,-0.155,-0.892,-0.067,-0.5],[-0.511,-0.22,-1.002,-0.23,-0.5],[-0.544,-0.296,-1.069,-0.413,-0.5],[-0.542,-0.339,-1.065,-0.518,-0.5],[-0.667,-0.309,-1.306,-0.458,-0.5]],\"4\":[[-0.291,-0.02,-0.2,-0.163,-0.5],[-0.246,0.011,-0.127,-0.081,-0.5],[-0.202,0.048,-0.049,0.007,-0.5],[-0.157,0.083,0.027,0.104,-0.5],[-0.147,0.125,0.104,0.16,-0.5],[-0.474,0.087,-0.174,-0.136,-0.5],[-0.514,-0.059,-0.451,-0.29,-0.5],[-0.544,-0.211,-0.719,-0.468,-0.5],[-0.542,-0.249,-0.748,-0.568,-0.5],[-0.666,-0.199,-0.811,-0.512,-0.5]],\"5\":[[-0.287,0.189,0.372,-0.188,-0.5],[-0.245,0.213,0.424,-0.108,-0.5],[-0.201,0.24,0.48,-0.017,-0.5],[-0.156,0.269,0.539,0.079,-0.5],[-0.146,0.299,0.598,0.135,-0.5],[-0.477,0.261,0.404,-0.201,-0.5],[-0.514,0.2,0.294,-0.355,-0.5],[-0.544,0.118,0.15,-0.529,-0.5],[-0.542,0.027,-0.005,-0.624,-0.5],[-0.666,0.082,-0.008,-0.57,-0.5]],\"6\":[[-0.288,-0.254,-0.508,-0.206,-0.5],[-0.246,-0.233,-0.467,-0.12,-0.5],[-0.202,-0.211,-0.422,-0.026,-0.5],[-0.157,-0.19,-0.38,0.072,-0.5],[-0.154,-0.175,-0.35,0.116,-0.5],[-0.478,-0.221,-0.522,-0.253,-0.5],[-0.515,-0.279,-0.631,-0.4,-0.5],[-0.545,-0.347,-0.75,-0.569,-0.5],[-0.544,-0.381,-0.798,-0.663,-0.5],[-0.661,-0.355,-0.83,-0.613,-0.5]],\"7\":[[-0.289,-0.369,-0.738,-0.144,-0.5],[-0.247,-0.355,-0.71,-0.061,-0.5],[-0.203,-0.341,-0.682,0.032,-0.5],[-0.165,-0.33,-0.661,0.114,-0.5],[-0.156,-0.312,-0.624,0.192,-0.5],[-0.48,-0.332,-0.694,-0.088,-0.5],[-0.516,-0.378,-0.782,-0.391,-0.5],[-0.546,-0.438,-0.895,-0.556,-0.5],[-0.536,-0.474,-0.953,-0.628,-0.5],[-0.663,-0.448,-0.947,-0.617,-0.5]],\"8\":[[-0.29,-0.468,-0.937,0.029,-0.5],[-0.249,-0.462,-0.923,0.097,-0.5],[-0.211,-0.457,-0.913,0.162,-0.5],[-0.167,-0.45,-0.899,0.237,-0.5],[-0.157,-0.426,-0.851,0.327,-0.5],[-0.481,-0.409,-0.818,0.218,-0.5],[-0.518,-0.454,-0.908,-0.086,-0.5],[-0.54,-0.506,-1.012,-0.408,-0.5],[-0.538,-0.535,-1.07,-0.485,-0.5],[-0.665,-0.513,-1.026,-0.385,-0.5]],\"9\":[[0.125,-0.623,-1.246,0.187,-0.5],[0.145,-0.623,-1.246,0.236,-0.5],[0.175,-0.614,-1.228,0.3,-0.5],[0.2,-0.611,-1.223,0.366,-0.5],[0.281,-0.604,-1.208,0.439,-0.5],[0.399,-0.587,-1.174,0.369,-0.5],[0.099,-0.587,-1.175,0.213,-0.5],[-0.186,-0.614,-1.227,-0.096,-0.5],[-0.172,-0.644,-1.288,-0.292,-0.5],[-0.094,-0.626,-1.251,-0.122,-0.5]],\"10\":[[0.638,-0.854,-1.708,0.355,-0.5],[0.648,-0.854,-1.707,0.403,-0.5],[0.659,-0.853,-1.707,0.454,-0.5],[0.671,-0.853,-1.706,0.508,-0.5],[0.703,-0.852,-1.704,0.566,-0.5],[0.772,-0.85,-1.701,0.509,-0.5],[0.791,-0.85,-1.7,0.39,-0.5],[0.756,-0.849,-1.699,0.227,-0.5],[0.559,-0.848,-1.695,0.052,-0.5],[0.654,-0.857,-1.714,0.15,-0.5]]}}"),
	indices: [
		{
			kind: "hard",
			row: 16,
			upcard: 10,
			at_or_above: "stand",
			below: "hit",
			index: 2,
			break_even: 1.6,
			published: 0
		},
		{
			kind: "hard",
			row: 15,
			upcard: 10,
			at_or_above: "stand",
			below: "hit",
			index: 4,
			break_even: 4.4,
			published: 4
		},
		{
			kind: "pair",
			row: 10,
			upcard: 5,
			at_or_above: "split",
			below: "stand",
			index: 5,
			break_even: 5.1,
			published: 5
		},
		{
			kind: "pair",
			row: 10,
			upcard: 6,
			at_or_above: "split",
			below: "stand",
			index: 5,
			break_even: 4.8,
			published: 4
		},
		{
			kind: "hard",
			row: 10,
			upcard: 10,
			at_or_above: "double",
			below: "hit",
			index: 4,
			break_even: 3.7,
			published: 4
		},
		{
			kind: "hard",
			row: 12,
			upcard: 3,
			at_or_above: "stand",
			below: "hit",
			index: 1,
			break_even: 1.4,
			published: 2
		},
		{
			kind: "hard",
			row: 12,
			upcard: 2,
			at_or_above: "stand",
			below: "hit",
			index: 3,
			break_even: 3.1,
			published: 3
		},
		{
			kind: "hard",
			row: 11,
			upcard: 1,
			at_or_above: "double",
			below: "hit",
			index: 1,
			break_even: .8,
			published: 1
		},
		{
			kind: "hard",
			row: 9,
			upcard: 2,
			at_or_above: "double",
			below: "hit",
			index: 0,
			break_even: .1,
			published: 1
		},
		{
			kind: "hard",
			row: 10,
			upcard: 1,
			at_or_above: "double",
			below: "hit",
			index: 4,
			break_even: 3.6,
			published: 4
		},
		{
			kind: "hard",
			row: 9,
			upcard: 7,
			at_or_above: "double",
			below: "hit",
			index: 3,
			break_even: 2.7,
			published: 3
		},
		{
			kind: "hard",
			row: 16,
			upcard: 9,
			at_or_above: "stand",
			below: "hit",
			index: 6,
			break_even: 5.8,
			published: 5
		},
		{
			kind: "hard",
			row: 13,
			upcard: 2,
			at_or_above: "stand",
			below: "hit",
			index: -1,
			break_even: -1,
			published: -1
		},
		{
			kind: "hard",
			row: 12,
			upcard: 4,
			at_or_above: "stand",
			below: "hit",
			index: 0,
			break_even: -.3,
			published: 0
		},
		{
			kind: "hard",
			row: 12,
			upcard: 5,
			at_or_above: "stand",
			below: "hit",
			index: -2,
			break_even: -1.9,
			published: -2
		},
		{
			kind: "hard",
			row: 12,
			upcard: 6,
			at_or_above: "stand",
			below: "hit",
			index: -1,
			break_even: -1.4,
			published: -1
		},
		{
			kind: "hard",
			row: 13,
			upcard: 3,
			at_or_above: "stand",
			below: "hit",
			index: -2,
			break_even: -2.5,
			published: -2
		},
		{
			kind: "hard",
			row: 14,
			upcard: 10,
			at_or_above: "surrender",
			below: "hit",
			index: 4,
			break_even: 3.5,
			published: 3
		},
		{
			kind: "hard",
			row: 15,
			upcard: 10,
			at_or_above: "surrender",
			below: "hit",
			index: 0,
			break_even: -.1,
			published: 0
		},
		{
			kind: "hard",
			row: 15,
			upcard: 9,
			at_or_above: "surrender",
			below: "hit",
			index: 2,
			break_even: 2.2,
			published: 2
		},
		{
			kind: "hard",
			row: 15,
			upcard: 1,
			at_or_above: "surrender",
			below: "hit",
			index: 2,
			break_even: 1.6,
			published: 1
		}
	],
	insurance_index: 3,
	insurance_break_even: 3.1,
	bet_ramp: [
		{
			from_count: -100,
			units: 1
		},
		{
			from_count: 2,
			units: 2
		},
		{
			from_count: 3,
			units: 4
		},
		{
			from_count: 4,
			units: 6
		},
		{
			from_count: 5,
			units: 8
		}
	]
};
// src/blackjack/hand.ts
function M(e) {
	let t = e.reduce((e, t) => e + t, 0);
	return e.includes(1) && t + 10 <= 21 ? {
		total: t + 10,
		soft: !0
	} : {
		total: t,
		soft: !1
	};
}
function N(e) {
	return e.length === 2 && e.includes(1) && e.includes(10);
}
function P(e, t) {
	let { total: n, soft: r } = M(e);
	return n > 17 || n === 17 && !(r && t);
}
// src/blackjack/strategy.ts
var F = j;
function I(e, t, n, r) {
	let i = e[t][String(n)]?.[e.upcards.indexOf(r)];
	if (i === void 0) throw RangeError(`no chart square for ${t} ${n} against ${r}`);
	return i;
}
function L(e, t, n, r, i) {
	for (let a of e.indices) {
		let e = a.at_or_above === "surrender";
		if (a.kind === t && a.row === n && a.upcard === r && e === i) return a;
	}
	return null;
}
function R(e, t) {
	return e === "D" || e === "Ds" ? t.canDouble ? "double" : e === "D" ? "hit" : "stand" : e === "R" || e === "Rs" ? t.canSurrender ? "surrender" : e === "R" ? "hit" : "stand" : e === "H" ? "hit" : "stand";
}
function oe(e, t) {
	return e === "double" ? t.canDouble : e === "split" ? t.canSplit : e !== "surrender" || t.canSurrender;
}
function z(e, t) {
	let n = t.trueCount >= e.index ? e.at_or_above : e.below;
	return oe(n, t) ? n : n === "double" ? "hit" : null;
}
function B(e, t, n) {
	let { ranks: r, upcard: i } = t;
	if (t.canSplit) {
		let a = r[0], o = n ? L(e, "pair", a, i, !1) : null;
		if (o !== null && t.trueCount >= o.index) return {
			action: "split",
			kind: "pair",
			row: a,
			index: o
		};
		let s = I(e, "pair", a, i);
		if (s === "P" && o === null) return {
			action: "split",
			kind: "pair",
			row: a,
			index: null
		};
		if (s === "Rp") return {
			action: t.canSurrender ? "surrender" : "split",
			kind: "pair",
			row: a,
			index: null
		};
	}
	let { total: a, soft: o } = M(r), s = o ? "soft" : "hard";
	if (a >= 21) return {
		action: "stand",
		kind: s,
		row: a,
		index: null
	};
	let c = Math.max(a, 4), l = I(e, s, c, i);
	if (t.canSurrender) {
		let r = n ? L(e, s, c, i, !0) : null;
		if (r !== null) return t.trueCount >= r.index ? {
			action: "surrender",
			kind: s,
			row: c,
			index: r
		} : B(e, {
			...t,
			canSurrender: !1
		}, n);
		if (l === "R" || l === "Rs") return {
			action: "surrender",
			kind: s,
			row: c,
			index: null
		};
	}
	if (n) {
		let n = L(e, s, c, i, !1);
		if (n !== null) {
			let e = z(n, t);
			if (e !== null) return {
				action: e,
				kind: s,
				row: c,
				index: n
			};
		}
	}
	return {
		action: R(l, t),
		kind: s,
		row: c,
		index: null
	};
}
function V(e, t, n) {
	return n && t >= e.insurance_index;
}
function se(e, t) {
	let n = Math.floor(t), r = e.bet_ramp[0].units;
	for (let t of e.bet_ramp) n >= t.from_count && (r = t.units);
	return r;
}
function H(e, t, n, r) {
	let i = e.values[t][String(n)]?.[e.upcards.indexOf(r)], a = {};
	return i === void 0 || e.moves.forEach((e, t) => {
		let n = i[t];
		n != null && (a[e] = n);
	}), a;
}
// src/blackjack/coach.ts
var U = [
	{
		id: "coach",
		name: "Coach",
		blurb: "The right move and the count are shown before you act."
	},
	{
		id: "hints",
		name: "Hints",
		blurb: "Ask for a hint when you want one. Each move is checked as you make it."
	},
	{
		id: "check",
		name: "Check",
		blurb: "No hints. After each round, every move is listed with the right one, and the count is quizzed now and then."
	},
	{
		id: "solo",
		name: "Solo",
		blurb: "No help at all until the shoe ends, then a full report."
	}
];
function ce(e) {
	return {
		showMoveBefore: e === "coach",
		hintButton: e === "hints",
		checkEachMove: e === "coach" || e === "hints",
		checkAfterRound: e === "check",
		countAlwaysShown: e === "coach",
		countOnRequest: e === "hints",
		countQuizChance: e === "check" ? .2 : 0
	};
}
var W = {
	hit: "hit",
	stand: "stand",
	double: "double",
	split: "split",
	surrender: "surrender"
}, le = [
	"",
	"an ace",
	"a 2",
	"a 3",
	"a 4",
	"a 5",
	"a 6",
	"a 7",
	"a 8",
	"a 9",
	"a 10"
];
function ue(e, t) {
	return e.kind === "pair" ? t[0] === 1 ? "a pair of aces" : `a pair of ${t[0]}s` : `${e.kind} ${e.row}`;
}
function G(e) {
	return le[e] ?? String(e);
}
function K(e, t = 0) {
	let n = e.toFixed(t);
	return e > 0 ? `+${n}` : n === "-0" || n === "-0.0" ? n.slice(1) : n;
}
function de(e, t, n, r) {
	let i = B(e, t, r), a = n === i.action, o = null;
	if (!a && i.index === null) {
		let r = H(e, i.kind, i.row, t.upcard), a = r[i.action], s = r[n];
		a !== void 0 && s !== void 0 && (o = Math.max(0, a - s));
	}
	return {
		chosen: n,
		advice: i,
		correct: a,
		cost: o,
		situation: `${ue(i, t.ranks)} against ${G(t.upcard)}`
	};
}
function fe(e, t) {
	let n = `${ue(e, t.ranks)} against ${G(t.upcard)}`, r = W[e.action];
	if (e.index !== null) {
		let i = e.index, a = t.trueCount >= i.index, o = `the index play says ${W[i.at_or_above]} from true count ${K(i.index)} up, ${W[i.below]} below it`;
		return `${J(n)}: ${r}. The true count is ${K(t.trueCount, 1)} and ${o}${a ? "" : ", so the chart move stands"}.`;
	}
	return `${J(n)}: ${r}, as the chart says.`;
}
function pe(e) {
	if (e.correct) return `Right: ${W[e.chosen]} on ${e.situation}.`;
	let t = W[e.advice.action], n = e.cost === null ? "" : ` That costs about ${q(e.cost)} of the bet on average.`, r = e.advice.index === null ? "" : ` The count switched this one: the index is ${K(e.advice.index.index)}.`;
	return `Not quite: ${e.situation} calls for a ${t}, not a ${W[e.chosen]}.${r}${n}`;
}
var me = {
	hit: "hit",
	stand: "stood",
	double: "doubled",
	split: "split",
	surrender: "surrendered"
};
function he(e) {
	let t = `${J(e.situation)}: you ${me[e.chosen]}.`;
	if (e.correct) return {
		text: `${t} Right.`,
		correct: !0
	};
	let n = e.cost === null ? "" : ` (yours costs ${q(e.cost)} of the bet)`, r = e.advice.index === null ? "" : `, by the index play at true count ${K(e.advice.index.index)}`;
	return {
		text: `${t} Right move: ${W[e.advice.action]}${r}${n}.`,
		correct: !1
	};
}
function ge(e, t, n) {
	let r = `Bet at true count ${K(n, 1)}: you bet ${e}.`;
	return e === t ? {
		text: `${r} Right.`,
		correct: !0
	} : {
		text: `${r} Right bet: ${t}.`,
		correct: !1
	};
}
function _e(e, t, n) {
	let r = `Insurance: you ${e ? "took it" : "refused it"}.`;
	return {
		text: t ? `${r} Right.` : `${r} Right move: ${e ? "refuse" : "take"} it. ${n}`,
		correct: t
	};
}
function q(e, t = 1) {
	return `${(e * 100).toFixed(t)}%`;
}
function J(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function ve(e) {
	return Math.max(.5, Math.round(e / 52 * 2) / 2);
}
// src/blackjack/drill.ts
var ye = [
	{
		cards: 13,
		name: "Quarter deck"
	},
	{
		cards: 26,
		name: "Half deck"
	},
	{
		cards: 52,
		name: "Whole deck"
	}
], be = [
	{
		ms: 2e3,
		name: "Slow (2 s)"
	},
	{
		ms: 1e3,
		name: "Steady (1 s)"
	},
	{
		ms: 600,
		name: "Quick (0.6 s)"
	},
	{
		ms: 350,
		name: "Casino (0.35 s)"
	}
];
function xe(e) {
	let t = 52, n = 1e3, r = !0, i = null, a = [], o = 0, s = [], c = p("div", { class: "bj-drill-card" }), l = p("p", { class: "ag-muted ag-numbers" }, "Press start. Count +1 for 2 to 6, 0 for 7 to 9, -1 for tens, faces and aces."), u = p("div", { class: "ag-row" }), d = p("p", {
		class: "bj-feedback",
		role: "status"
	}), f = m("Start", C, { class: "ag-button ag-primary" }), ee = p("div", { class: "bj-drill" }, c, l, u, d, p("div", { class: "ag-row" }, f)), g = p("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Cards in the drill"
	}), _ = p("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Pace"
	}), v = p("input", {
		type: "checkbox",
		id: "bj-drill-tags"
	});
	v.checked = r, v.addEventListener("change", () => {
		r = v.checked;
	});
	let y = p("ol", { class: "bj-history ag-numbers" }), b = p("div", { class: "bj-side" }, h("Drill", p("p", { class: "ag-muted" }, "How many cards"), g, p("p", { class: "ag-muted" }, "How fast"), _, p("label", {
		for: "bj-drill-tags",
		class: "bj-check"
	}, v, " Show each card's tag (turn off once you know them)")), h("Your drills", y));
	function x() {
		g.replaceChildren(...ye.map((e) => {
			let n = m(e.name, () => {
				t = e.cards, x();
			});
			return n.setAttribute("aria-pressed", String(e.cards === t)), n;
		})), _.replaceChildren(...be.map((e) => {
			let t = m(e.name, () => {
				n = e.ms, x();
			});
			return t.setAttribute("aria-pressed", String(e.ms === n)), t;
		}));
	}
	function S() {
		i !== null && clearTimeout(i), i = null;
	}
	function C() {
		S(), a = ie(1, crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0]).slice(0, t), o = 0, d.textContent = "", d.className = "bj-feedback", u.replaceChildren(), f.disabled = !0, w();
	}
	function w() {
		if (o >= a.length) {
			E();
			return;
		}
		let e = a[o];
		o += 1, c.replaceChildren(T(e, r ? K(A(k(e))) : void 0)), l.textContent = `Card ${o} of ${a.length}`, i = setTimeout(w, n);
	}
	function E() {
		i = null, c.replaceChildren(T(null)), l.textContent = `${a.length} cards shown. What is the running count?`, e.textContent = l.textContent;
		let t = p("input", {
			type: "number",
			inputmode: "numeric",
			"aria-label": "Running count",
			class: "bj-count-input"
		}), r = () => {
			let r = Number.parseInt(t.value, 10), i = a.reduce((e, t) => e + A(k(t)), 0), o = r === i;
			s.unshift({
				cards: a.length,
				pace: n,
				right: o
			}), d.textContent = o ? `Right: ${K(i)}.${a.length === 52 ? " A whole deck always counts back to 0." : ""}` : `The count was ${K(i)}, you said ${Number.isNaN(r) ? "nothing" : K(r)}.`, d.className = `bj-feedback ${o ? "bj-good" : "bj-bad"}`, e.textContent = d.textContent, u.replaceChildren(), f.disabled = !1, f.textContent = "Again", y.replaceChildren(...s.slice(0, 8).map((e) => p("li", {}, `${e.right ? "✓" : "✗"} ${e.cards} cards at ${(e.pace / 1e3).toFixed(2)} s`)));
		};
		t.addEventListener("keydown", (e) => {
			e.key === "Enter" && r();
		}), u.append(t, m("Check", r, { class: "ag-button ag-primary" })), setTimeout(() => t.focus(), 0);
	}
	return x(), c.append(T(null)), {
		stage: ee,
		side: b,
		stop: S
	};
}
// src/blackjack/round.ts
function Y(e) {
	return e.map(k);
}
var Se = class {
	constructor(e, t, n) {
		O(this, "shoe", void 0), O(this, "rules", void 0), O(this, "bet", void 0), O(this, "phase", void 0), O(this, "hands", void 0), O(this, "dealer", void 0), O(this, "moves", []), O(this, "index", 0), O(this, "insurance", 0), O(this, "net", 0), O(this, "wagered", 0), O(this, "endedAtDeal", !1), this.shoe = e, this.rules = t, this.bet = n;
		let r = e.draw(), i = e.draw(), a = e.draw(), o = e.draw(!1);
		this.hands = [{
			cards: [r, a],
			bet: n,
			fromSplit: !1,
			done: !1,
			surrendered: !1,
			net: 0
		}], this.dealer = [i, o], this.phase = k(i) === 1 ? "insurance" : "player", this.phase === "player" && this.afterInsurance();
	}
	get upcard() {
		return k(this.dealer[0]);
	}
	get hand() {
		return this.hands[this.index];
	}
	answerInsurance(e) {
		if (this.phase !== "insurance") throw Error("insurance is not on offer now");
		e && (this.insurance = this.bet / 2), this.phase = "player", this.afterInsurance();
	}
	afterInsurance() {
		let e = Y(this.dealer), t = Y(this.hands[0].cards);
		if (N(e) || N(t)) {
			this.shoe.turnOver(this.dealer[1]);
			let n = N(e) ? 2 * this.insurance : -this.insurance, r;
			r = N(e) ? N(t) ? 0 : -this.bet : this.bet * this.rules.blackjack_pays, this.hands[0].net = r, this.hands[0].done = !0, this.net = r + n, this.wagered = this.bet + this.insurance, this.endedAtDeal = !0, this.phase = "done";
		} else this.advance();
	}
	legal() {
		let e = this.hand, t = Y(e.cards), n = t.length === 2, r = t[0] === 1 && e.fromSplit && this.rules.split_aces_once;
		return {
			canDouble: n && (!e.fromSplit || this.rules.double_after_split),
			canSplit: n && t[0] === t[1] && this.hands.length < this.rules.max_hands && !r,
			canSurrender: n && this.rules.late_surrender && !e.fromSplit && this.hands.length === 1
		};
	}
	decision() {
		return {
			ranks: Y(this.hand.cards),
			upcard: this.upcard,
			...this.legal(),
			trueCount: this.shoe.trueCount()
		};
	}
	act(e) {
		if (this.phase !== "player") throw Error("no hand is waiting for a move");
		let t = this.hand, { canDouble: n, canSplit: r, canSurrender: i } = this.legal();
		if (this.moves.push(e), e === "hit") t.cards.push(this.shoe.draw());
		else if (e === "double" && n) t.bet *= 2, t.cards.push(this.shoe.draw()), t.done = !0;
		else if (e === "split" && r) {
			let e = t.cards.pop();
			t.fromSplit = !0, this.hands.splice(this.index + 1, 0, {
				cards: [e],
				bet: t.bet,
				fromSplit: !0,
				done: !1,
				surrendered: !1,
				net: 0
			}), t.cards.push(this.shoe.draw()), k(t.cards[0]) === 1 && this.rules.split_aces_once && (t.done = !0);
		} else if (e === "surrender" && i) t.surrendered = !0, t.done = !0;
		else if (e === "stand") t.done = !0;
		else throw this.moves.pop(), Error(`${e} is not allowed on this hand`);
		this.advance();
	}
	advance() {
		for (; this.index < this.hands.length;) {
			let e = this.hand;
			if (e.cards.length === 1 && (e.cards.push(this.shoe.draw()), k(e.cards[0]) === 1 && this.rules.split_aces_once && (e.done = !0)), !e.done && M(Y(e.cards)).total < 21) return;
			this.index += 1;
		}
		this.finish();
	}
	finish() {
		this.index = this.hands.length - 1, this.shoe.turnOver(this.dealer[1]);
		let e = this.hands.some((e) => !e.surrendered && M(Y(e.cards)).total <= 21);
		for (; e && !P(Y(this.dealer), this.rules.dealer_hits_soft_17);) this.dealer.push(this.shoe.draw());
		let t = M(Y(this.dealer)).total, n = 0;
		for (let e of this.hands) e.net = X(e, t), n += e.net;
		this.net = n - this.insurance, this.wagered = this.hands.reduce((e, t) => e + t.bet, 0) + this.insurance, this.phase = "done";
	}
};
function X(e, t) {
	if (e.surrendered) return -e.bet / 2;
	let n = M(Y(e.cards)).total;
	return n > 21 ? -e.bet : t > 21 || n > t ? e.bet : n === t ? 0 : -e.bet;
}
// src/blackjack/play.ts
var Ce = [
	{
		action: "hit",
		key: "h",
		label: "Hit"
	},
	{
		action: "stand",
		key: "s",
		label: "Stand"
	},
	{
		action: "double",
		key: "d",
		label: "Double"
	},
	{
		action: "split",
		key: "p",
		label: "Split"
	},
	{
		action: "surrender",
		key: "r",
		label: "Surrender"
	}
], we = [...new Set(F.bet_ramp.map((e) => e.units))], Te = "blackjack-trainer-settings";
function Ee() {
	try {
		let e = JSON.parse(localStorage.getItem(Te) ?? "{}");
		return {
			level: U.some((t) => t.id === e.level) ? e.level : "coach",
			counting: e.counting === !0
		};
	} catch {
		return {
			level: "coach",
			counting: !1
		};
	}
}
function De(e) {
	try {
		localStorage.setItem(Te, JSON.stringify(e));
	} catch {}
}
function Oe() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
function ke() {
	return {
		hands: 0,
		moves: 0,
		movesRight: 0,
		cost: 0,
		bets: 0,
		betsRight: 0,
		quizzes: 0,
		quizzesRight: 0,
		net: 0
	};
}
function Ae(e, t) {
	let n = Ee(), r = ce(n.level), i = F.rules, a = new ae(ie(i.decks, Oe()), i.penetration), o = null, s = "bet", c = "Choose your bet and deal.", l = null, u = [], d = [], f = ke(), g = ke(), _ = !1, v = !1, y = 1, b = p("div", { class: "bj-table" }), x = p("div", { class: "bj-controls ag-row" }), S = p("p", {
		class: "bj-feedback",
		role: "status"
	}), C = p("div", { class: "bj-play" }, b, S, x), w = p("div", {
		class: "ag-row bj-levels",
		role: "group",
		"aria-label": "Help level"
	}), E = p("p", { class: "ag-muted" }), D = p("input", {
		type: "checkbox",
		id: "bj-counting"
	});
	D.checked = n.counting;
	let te = p("label", {
		for: "bj-counting",
		class: "bj-check"
	}, D, " Practise counting too: bet by the count, use the index plays and take insurance only when it pays"), O = p("div", { class: "bj-coach" }), ne = p("dl", { class: "bj-stats ag-numbers" }), re = p("div", { class: "bj-side" }, h("Help", w, E, te), h("Coach", O), h("This visit", ne));
	for (let e of U) w.append(m(e.name, () => {
		n.level = e.id, r = ce(e.id), De(n), X();
	}));
	D.addEventListener("change", () => {
		n.counting = D.checked, De(n), X();
	});
	function j(e, n = null) {
		c = e, l = n, t.textContent = e;
	}
	function N() {
		return a.trueCount();
	}
	function P() {
		return n.counting ? se(F, N()) : 1;
	}
	function I(e) {
		y = e, u = [], d = [];
		let t = null;
		if (n.counting) {
			let n = e === P();
			g.bets += 1, f.bets += 1, n ? (g.betsRight += 1, f.betsRight += 1) : (t = `You bet ${e} at true count ${K(N(), 1)}; the ramp says ${P()}.`, u.push(t)), d.push(ge(e, P(), N()));
		}
		if (o = new Se(a, i, e), s = "round", v = !1, o.phase === "done") z();
		else {
			let e = o.phase === "insurance" ? "The dealer shows an ace. Insurance?" : "Your move.";
			r.checkEachMove && t !== null ? j(`${t} ${e}`, !1) : j(e);
		}
		X();
	}
	function L(e) {
		if (d.push(he(e)), g.moves += 1, f.moves += 1, e.correct) g.movesRight += 1, f.movesRight += 1;
		else {
			let t = (e.cost ?? 0) * (o?.bet ?? 1);
			g.cost += t, f.cost += t, u.push(pe(e));
		}
		r.checkEachMove && j(pe(e), e.correct);
	}
	function R(e) {
		if (o === null || o.phase !== "insurance") return;
		let t = e === V(F, N(), n.counting);
		g.moves += 1, f.moves += 1, t && (g.movesRight += 1, f.movesRight += 1);
		let i = n.counting ? `Insurance pays from true count ${K(F.insurance_index)} up; it is ${K(N(), 1)}.` : "Without a count, insurance always loses money in the long run.", a = t ? `Right. ${i}` : `Not quite. ${i}`;
		t || u.push(a), d.push(_e(e, t, i)), r.checkEachMove && j(a, t), o.answerInsurance(e), o.phase === "done" && z(), v = !1, X();
	}
	function oe(e) {
		if (o === null || o.phase !== "player") return;
		let t = o.decision();
		(e === "hit" || e === "stand" || e === "double" && t.canDouble || e === "split" && t.canSplit || e === "surrender" && t.canSurrender) && (L(de(F, t, e, n.counting)), o.act(e), v = !1, o.phase === "done" && z(), X());
	}
	function z() {
		if (o === null) return;
		g.hands += 1, f.hands += 1, g.net += o.net, f.net += o.net;
		let e = `${o.endedAtDeal && o.net > 0 && o.insurance === 0 ? "Blackjack! " : ""}${o.net > 0 ? "You win" : o.net < 0 ? "You lose" : "Push"}: ${K(o.net, o.net % 1 ? 1 : 0)} units.`, t = e, i = null;
		if (r.checkAfterRound) {
			let n = d.filter((e) => !e.correct).length;
			t = `${e} ${d.length ? `${d.length - n} of ${d.length} decisions right; the right move for each is listed under Coach.` : "No decisions this round."}`, i = d.length ? n === 0 : null;
		} else r.checkEachMove && l === !1 && (t = `${c} ${e}`, i = !1);
		_ = !1, a.needsShuffle() ? (s = "shoe-end", n.level === "solo" ? (t = n.counting ? `${t} The cut card is out. Before the report: what is the running count?` : `${t} ${le()}`, n.counting || (s = "report")) : t = `${t} That was the cut card, so a new shoe comes next.`) : n.counting && r.countQuizChance > 0 && Math.random() < r.countQuizChance ? (s = "quiz", t = `${t} Count check: what is the running count now?`) : s = "bet", j(t, i);
	}
	function H(e) {
		let t = Number.parseInt(e.value, 10), n = t === a.runningCount;
		g.quizzes += 1, f.quizzes += 1, n && (g.quizzesRight += 1, f.quizzesRight += 1);
		let r = `true count ${K(N(), 1)} with ${ve(a.cardsLeft())} decks left`;
		j(n ? `Right, the running count is ${K(a.runningCount)} (${r}).` : `The running count is ${K(a.runningCount)}, not ${Number.isNaN(t) ? "blank" : K(t)} (${r}).`, n);
	}
	function W() {
		a = new ae(ie(i.decks, Oe()), i.penetration), f = ke(), o = null, s = "bet", j("New shoe shuffled. The count starts again at 0."), X();
	}
	function le() {
		let e = f.moves ? `${f.movesRight} of ${f.moves} decisions right` : "no decisions", t = f.cost > 0 ? `, mistakes cost about ${f.cost.toFixed(2)} units on average` : "", r = n.counting && f.bets ? `, ${f.betsRight} of ${f.bets} bets matched the count` : "";
		return `Shoe over after ${f.hands} rounds: ${e}${t}${r}, result ${K(f.net, 1)} units.`;
	}
	function ue(e, t, n, r = !1) {
		let i = p("div", { class: "bj-cards" });
		e.cards.forEach((e) => i.append(T(e, G(e))));
		let { total: a, soft: o } = M(Y(e.cards)), s = a > 21 ? `Bust (${a})` : `${o ? "Soft " : ""}${a}`;
		n && !r && (e.surrendered && (s = "Surrendered"), s += ` · ${e.net > 0 ? "won" : e.net < 0 ? "lost" : "push"} ${Math.abs(e.net)}`);
		let c = r ? "" : ` · bet ${e.bet}`;
		return p("div", { class: `bj-hand${t ? " bj-active" : ""}` }, i, p("p", { class: "bj-total ag-numbers" }, s + c));
	}
	function G(e) {
		if (n.counting && r.countAlwaysShown) return K(A(k(e)));
	}
	function me() {
		b.replaceChildren();
		let e = p("div", { class: "bj-cards" }), t = "Dealer";
		if (o !== null) {
			let n = o.phase === "done";
			o.dealer.forEach((t, r) => e.append(r === 1 && !n ? T(null) : T(t, G(t))));
			let { total: r, soft: i } = M(n ? Y(o.dealer) : [o.upcard]);
			t = n ? `Dealer ${r > 21 ? `busts (${r})` : `${i ? "soft " : ""}${r}`}` : `Dealer shows ${r}`;
		}
		b.append(p("div", { class: "bj-dealer" }, e, p("p", { class: "bj-total ag-numbers" }, t)));
		let n = p("div", { class: "bj-hands" });
		o === null ? n.append(p("p", { class: "ag-muted" }, "Cards appear here once you deal.")) : o.hands.forEach((e, t) => n.append(ue(e, o.phase === "player" && t === o.index && o.hands.length > 1, o.phase === "done"))), b.append(n), b.append(p("p", { class: "bj-shoe ag-muted ag-numbers" }, `${a.cardsLeft()} cards left in the shoe; the cut card comes out with ${a.cards.length - a.cut} left`));
	}
	function J() {
		return !r.showMoveBefore && !v ? null : s === "bet" ? P() : o === null ? null : o.phase === "insurance" ? V(F, N(), n.counting) ? "insure" : "no-insure" : o.phase === "player" ? B(F, o.decision(), n.counting).action : null;
	}
	function ye() {
		x.replaceChildren();
		let e = J(), t = (e, t) => (t && e.classList.add("bj-suggest"), e);
		if (s === "shoe-end" && n.counting && n.level === "solo") {
			let e = p("input", {
				type: "number",
				inputmode: "numeric",
				"aria-label": "Running count",
				class: "bj-count-input"
			});
			x.append(e, m("Check my count", () => {
				H(e), j(`${c} ${le()}`, null), s = "report", X();
			}, { class: "ag-button ag-primary" })), setTimeout(() => e.focus(), 0);
			return;
		}
		if (s === "shoe-end" || s === "report") {
			x.append(m("New shoe", W, { class: "ag-button ag-primary" }));
			return;
		}
		if (s === "quiz") {
			let e = p("input", {
				type: "number",
				inputmode: "numeric",
				"aria-label": "Running count",
				class: "bj-count-input"
			});
			x.append(e, m("Check my count", () => {
				H(e), s = "bet", X();
			}, { class: "ag-button ag-primary" })), setTimeout(() => e.focus(), 0);
			return;
		}
		if (s === "bet" || o?.phase === "done") {
			if (n.counting) {
				x.append(p("span", { class: "ag-muted" }, "Bet:"));
				for (let n of we) x.append(t(m(`${n}`, () => I(n), {
					class: "ag-button",
					"aria-label": `Bet ${n} units and deal`
				}), e === n));
			} else x.append(m("Deal", () => I(1), { class: "ag-button ag-primary" }));
			return;
		}
		if (o === null) return;
		if (o.phase === "insurance") {
			x.append(t(m("Insure", () => R(!0)), e === "insure"), t(m("No insurance", () => R(!1)), e === "no-insure"));
			return;
		}
		let r = o.legal();
		for (let { action: n, label: i, key: a } of Ce) {
			let o = n === "hit" || n === "stand" || n === "double" && r.canDouble || n === "split" && r.canSplit || n === "surrender" && r.canSurrender, s = t(m(i, () => oe(n), { "aria-keyshortcuts": a }), e === n);
			s.disabled = !o, x.append(s);
		}
	}
	function be() {
		O.replaceChildren();
		let e = [];
		if (r.checkAfterRound && o !== null && s !== "round" && d.length && e.push(p("p", { class: "bj-review-title" }, "This round"), p("ol", { class: "bj-review" }, ...d.map((e) => p("li", { class: e.correct ? "bj-good" : "bj-bad" }, `${e.correct ? "✓" : "✗"} ${e.text}`)))), n.counting) {
			let t = ve(a.cardsLeft());
			r.countAlwaysShown || _ ? (e.push(p("p", { class: "ag-numbers" }, `Running count ${K(a.runningCount)} · about ${t} decks left · true count ${K(N(), 1)}`)), r.countAlwaysShown && e.push(p("p", { class: "ag-muted" }, "Count +1 for every 2 to 6, -1 for every 10, face card and ace. Divide by the decks left for the true count. The hole card counts once it is turned over."))) : r.countOnRequest && e.push(m("Show the count", () => {
				_ = !0, be();
			}));
		}
		o !== null && o.phase === "player" && (r.showMoveBefore || v) ? e.push(p("p", {}, fe(B(F, o.decision(), n.counting), o.decision()))) : s === "bet" && n.counting && (r.showMoveBefore || v) ? e.push(p("p", {}, `True count ${K(N(), 1)}: bet ${P()} unit${P() > 1 ? "s" : ""}. The ramp goes up from true count +2.`)) : o !== null && o.phase === "insurance" && (r.showMoveBefore || v) && e.push(p("p", {}, V(F, N(), n.counting) ? "Take insurance: the count is high enough that the hole card is a ten more than a third of the time." : "Refuse insurance.")), r.hintButton && !v && (s === "bet" ? n.counting : o?.phase === "player" || o?.phase === "insurance") && e.push(m("Hint", () => {
			v = !0, X();
		}));
		let t = e.filter((e) => e instanceof HTMLButtonElement);
		if (t.length > 1) {
			let n = p("div", { class: "ag-row" }, ...t);
			e.splice(e.indexOf(t[0]), t.length, n);
		}
		e.length || e.push(p("p", { class: "ag-muted" }, n.level === "solo" ? "You are on your own until the shoe ends." : n.level === "check" ? "Your moves are checked when the round ends." : "Make a move.")), O.append(...e);
	}
	function xe() {
		let e = [
			["Rounds", String(g.hands)],
			["Decisions right", g.moves ? `${g.movesRight} of ${g.moves} (${q(g.movesRight / g.moves, 0)})` : "none yet"],
			["Cost of mistakes", `${g.cost.toFixed(2)} units`],
			["Result", `${K(g.net, 1)} units`]
		];
		n.counting && (e.push(["Bets by the count", g.bets ? `${g.betsRight} of ${g.bets}` : "none yet"]), g.quizzes && e.push(["Count checks right", `${g.quizzesRight} of ${g.quizzes}`])), ne.replaceChildren(...e.flatMap(([e, t]) => [p("dt", {}, e), p("dd", {}, t)]));
	}
	function X() {
		for (let [e, t] of [...w.children].entries()) t.setAttribute("aria-pressed", String(U[e].id === n.level));
		E.textContent = U.find((e) => e.id === n.level).blurb, me(), ye(), be(), xe(), S.textContent = c, S.className = `bj-feedback${l === !0 ? " bj-good" : l === !1 ? " bj-bad" : ""}`;
	}
	function Te(t) {
		if (t.ctrlKey || t.metaKey || t.altKey) return;
		let r = t.key.toLowerCase(), i = e.ownerDocument.activeElement, a = i instanceof HTMLButtonElement && e.contains(i), c = r.length === 1 && r !== " ";
		if (ee(e) || a && c) {
			if (o !== null && o.phase === "player") {
				let e = Ce.find((e) => e.key === r);
				e && (t.preventDefault(), oe(e.action));
			} else o !== null && o.phase === "insurance" && (r === "i" || r === "n") ? (t.preventDefault(), R(r === "i")) : (r === "enter" || r === " ") && s === "bet" ? (t.preventDefault(), I(n.counting ? y : 1)) : r !== "enter" && r !== " " || s !== "report" && (s !== "shoe-end" || n.counting && n.level === "solo") || (t.preventDefault(), W());
		}
	}
	return X(), {
		stage: C,
		side: re,
		onKey: Te
	};
}
// src/blackjack/reference.ts
var je = { results: [
	{
		method: "basic_flat",
		shoes: 1e6,
		hands: 43559676,
		edge: -.0033057483969353924,
		edge_se: .00015216635240574843,
		units_per_100_hands: -.37415911908986654,
		units_per_100_hands_se: .017222278019955975,
		average_bet: 1.1318439099501107,
		hand_sd: 1.1408034288493247,
		by_true_count: [
			{
				true_count: -6,
				share_of_hands: .02685678837464264,
				edge: -.038122485268635924
			},
			{
				true_count: -5,
				share_of_hands: .021290241001792574,
				edge: -.02580392603852417
			},
			{
				true_count: -4,
				share_of_hands: .03897983538720536,
				edge: -.020177389389241598
			},
			{
				true_count: -3,
				share_of_hands: .06740454176013615,
				edge: -.015359170985196291
			},
			{
				true_count: -2,
				share_of_hands: .12421439957450556,
				edge: -.010369922404524844
			},
			{
				true_count: -1,
				share_of_hands: .18979362931900595,
				edge: -.005059240750672987
			},
			{
				true_count: 0,
				share_of_hands: .26594922331378223,
				edge: -.001289727957764017
			},
			{
				true_count: 1,
				share_of_hands: .11785597303340824,
				edge: .005362002054332575
			},
			{
				true_count: 2,
				share_of_hands: .0647806241717684,
				edge: .008954822162234905
			},
			{
				true_count: 3,
				share_of_hands: .03659988196422765,
				edge: .014462102964680458
			},
			{
				true_count: 4,
				share_of_hands: .02078507195508066,
				edge: .019238385225429616
			},
			{
				true_count: 5,
				share_of_hands: .011767511769371287,
				edge: .021751134837982362
			},
			{
				true_count: 6,
				share_of_hands: .006418619826281536,
				edge: .025547599194053385
			},
			{
				true_count: 7,
				share_of_hands: .003552896031641741,
				edge: .026313620683565467
			},
			{
				true_count: 8,
				share_of_hands: .003750762517150036,
				edge: .03880702661101405
			}
		]
	},
	{
		method: "basic_spread",
		shoes: 1e6,
		hands: 43559676,
		edge: .003644438958692898,
		edge_se: .00020792627008084494,
		units_per_100_hands: .5971773068284529,
		units_per_100_hands_se: .034076405484006964,
		average_bet: 1.6385987352155695,
		hand_sd: 2.2586780421082775,
		by_true_count: [
			{
				true_count: -6,
				share_of_hands: .02685678837464264,
				edge: -.038122485268635924
			},
			{
				true_count: -5,
				share_of_hands: .021290241001792574,
				edge: -.02580392603852417
			},
			{
				true_count: -4,
				share_of_hands: .03897983538720536,
				edge: -.020177389389241598
			},
			{
				true_count: -3,
				share_of_hands: .06740454176013615,
				edge: -.015359170985196291
			},
			{
				true_count: -2,
				share_of_hands: .12421439957450556,
				edge: -.010369922404524844
			},
			{
				true_count: -1,
				share_of_hands: .18979362931900595,
				edge: -.005059240750672987
			},
			{
				true_count: 0,
				share_of_hands: .26594922331378223,
				edge: -.001289727957764017
			},
			{
				true_count: 1,
				share_of_hands: .11785597303340824,
				edge: .005362002054332575
			},
			{
				true_count: 2,
				share_of_hands: .0647806241717684,
				edge: .008954822162234905
			},
			{
				true_count: 3,
				share_of_hands: .03659988196422765,
				edge: .014462102964680458
			},
			{
				true_count: 4,
				share_of_hands: .02078507195508066,
				edge: .019238385225429616
			},
			{
				true_count: 5,
				share_of_hands: .011767511769371287,
				edge: .021751134837982362
			},
			{
				true_count: 6,
				share_of_hands: .006418619826281536,
				edge: .025547599194053385
			},
			{
				true_count: 7,
				share_of_hands: .003552896031641741,
				edge: .026313620683565467
			},
			{
				true_count: 8,
				share_of_hands: .003750762517150036,
				edge: .03880702661101405
			}
		]
	},
	{
		method: "count_spread",
		shoes: 1e6,
		hands: 43465283,
		edge: .005491272725986391,
		edge_se: .00020761987190855431,
		units_per_100_hands: .9214319391409461,
		units_per_100_hands_se: .034847595685602584,
		average_bet: 1.677993399927938,
		hand_sd: 2.3104509977460377,
		by_true_count: [
			{
				true_count: -6,
				share_of_hands: .02668345677169524,
				edge: -.03372299833517739
			},
			{
				true_count: -5,
				share_of_hands: .021168802697085855,
				edge: -.024157159483391775
			},
			{
				true_count: -4,
				share_of_hands: .03873318850817099,
				edge: -.018109865361887106
			},
			{
				true_count: -3,
				share_of_hands: .06699197150056517,
				edge: -.014302415627138586
			},
			{
				true_count: -2,
				share_of_hands: .12359015354852285,
				edge: -.009417995538917317
			},
			{
				true_count: -1,
				share_of_hands: .1891336126811828,
				edge: -.005152393050635415
			},
			{
				true_count: 0,
				share_of_hands: .2663910873420518,
				edge: -.0012783848205926774
			},
			{
				true_count: 1,
				share_of_hands: .11826314348396168,
				edge: .005424715145837065
			},
			{
				true_count: 2,
				share_of_hands: .06528200909217594,
				edge: .009871059914529447
			},
			{
				true_count: 3,
				share_of_hands: .036935063784123985,
				edge: .014980135526687017
			},
			{
				true_count: 4,
				share_of_hands: .021104291441056532,
				edge: .021198875661344877
			},
			{
				true_count: 5,
				share_of_hands: .011874764510333454,
				edge: .024276109866699827
			},
			{
				true_count: 6,
				share_of_hands: .006468955925123046,
				edge: .02937195713506792
			},
			{
				true_count: 7,
				share_of_hands: .0035937647064209844,
				edge: .03627699021458308
			},
			{
				true_count: 8,
				share_of_hands: .0037857340075296416,
				edge: .05312358724053116
			}
		]
	}
] }.results, Me = {
	basic_flat: "Chart, flat bet",
	basic_spread: "Chart, bet by the count",
	count_spread: "Count: bets and index plays"
}, Ne = {
	H: "Hit",
	S: "Stand",
	D: "Double, or hit if you cannot",
	Ds: "Double, or stand if you cannot",
	P: "Split",
	N: "Do not split: play the total",
	R: "Surrender, or hit if you cannot",
	Rs: "Surrender, or stand if you cannot",
	Rp: "Surrender, or split if you cannot"
}, Pe = {
	hard: "Hard totals",
	soft: "Soft totals (an ace counted as 11)",
	pair: "Pairs"
};
function Z(e, t) {
	return e === "pair" ? t === 1 ? "A,A" : `${t},${t}` : e === "soft" ? t === 12 ? "A,A" : `A,${t - 11}` : String(t);
}
function Fe(e) {
	return e === 1 ? "A" : String(e);
}
function Ie() {
	let e = p("div", { class: "bj-detail" }, p("p", { class: "ag-muted" }, "Pick a square to see what every move is worth there.")), t = p("div", { class: "bj-charts" });
	for (let e of [
		"hard",
		"soft",
		"pair"
	]) {
		let n = p("table", { class: "bj-chart ag-numbers" }), r = p("tr", {}, p("th", { scope: "col" }, ""));
		for (let e of F.upcards) r.append(p("th", { scope: "col" }, Fe(e)));
		n.append(p("caption", {}, Pe[e]), p("thead", {}, r));
		let i = p("tbody");
		for (let [t, n] of Object.entries(F[e])) {
			let r = Number(t);
			if (e === "soft" && r === 12) continue;
			let a = p("tr", {}, p("th", { scope: "row" }, Z(e, r)));
			n.forEach((t, n) => {
				let i = F.upcards[n], o = F.indices.some((t) => t.kind === e && t.row === r && t.upcard === i), s = p("button", {
					type: "button",
					class: `bj-code bj-code-${t}${o ? " bj-has-index" : ""}`,
					"aria-label": `${Z(e, r)} against ${Fe(i)}: ${Ne[t] ?? t}${o ? ", with an index play" : ""}`
				}, t);
				s.addEventListener("click", () => c(e, r, i, t)), a.append(p("td", {}, s));
			}), i.append(a);
		}
		n.append(i), t.append(n);
	}
	let n = p("ul", { class: "bj-legend" }, ...Object.entries(Ne).map(([e, t]) => p("li", {}, p("span", { class: `bj-code bj-code-${e}` }, e), ` ${t}`)), p("li", {}, p("span", { class: "bj-code bj-has-index" }, ""), " A dot marks a square with an index play")), r = F.rules, i = p("div", { class: "bj-reference" }, p("p", { class: "ag-muted" }, `Rules: ${r.decks} decks, dealer ${r.dealer_hits_soft_17 ? "hits" : "stands on"} soft 17, blackjack pays 3 to 2, double any two cards${r.double_after_split ? " and after splitting" : ""}, split to ${r.max_hands} hands, aces split once, ${r.late_surrender ? "late surrender" : "no surrender"}, dealer checks for blackjack.`), t, n), a = p("table", { class: "bj-index-table ag-numbers" });
	a.append(p("thead", {}, p("tr", {}, p("th", {}, "Hand"), p("th", {}, "Play"), p("th", {}, "Ours"), p("th", {}, "Books"))));
	let o = p("tbody");
	o.append(p("tr", {}, p("td", {}, "Dealer ace"), p("td", {}, "insure"), p("td", {}, K(F.insurance_index)), p("td", {}, "+3")));
	for (let e of F.indices) o.append(p("tr", {}, p("td", {}, `${Z(e.kind, e.row)} v ${Fe(e.upcard)}`), p("td", {}, W[e.at_or_above]), p("td", {}, K(e.index)), p("td", {}, K(e.published))));
	a.append(o);
	let s = p("div", { class: "bj-side" }, h("Square", e), h("Index plays", p("p", { class: "ag-muted" }, "With the count on, make the play when the true count is at or above the index, and the chart move below it. Ours are worked out from exact values; the books' are shown to compare."), a));
	function c(t, n, r, i) {
		let a = H(F, t, n, r), o = Math.max(...Object.values(a)), s = p("ul", { class: "bj-values ag-numbers" });
		for (let [e, t] of Object.entries(a).sort((e, t) => t[1] - e[1])) {
			let n = o - t;
			s.append(p("li", {}, `${e.charAt(0).toUpperCase()}${e.slice(1)}: ${K(t * 100, 1)}%${n > 0 ? ` (costs ${q(n)})` : " (best)"}`));
		}
		let c = F.indices.find((e) => e.kind === t && e.row === n && e.upcard === r);
		e.replaceChildren(p("p", {}, `${Z(t, n)} against ${G(r)}: ${Ne[i] ?? i}.`), s, p("p", { class: "ag-muted" }, "Average result per unit bet, for a fresh shoe."), ...c ? [p("p", {}, `Index play: ${W[c.at_or_above]} at true count ${K(c.index)} or higher (break-even ${K(c.break_even, 1)}).`)] : []);
	}
	return {
		stage: i,
		side: s
	};
}
var Le = "http://www.w3.org/2000/svg";
function Q(e, t, n) {
	let r = document.createElementNS(Le, e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, String(n));
	return n !== void 0 && (r.textContent = n), r;
}
function Re(e, t) {
	let n = e.length * 22 + 18, r = Q("svg", {
		class: "ag-chart",
		viewBox: `0 0 340 ${n}`,
		role: "img"
	}), i = Math.max(...e.map((e) => Math.abs(e.value)), 1e-9);
	return r.append(Q("line", {
		x1: 215,
		y1: 0,
		x2: 215,
		y2: n - 16,
		stroke: "var(--ag-line)"
	})), e.forEach((e, t) => {
		let n = t * 22 + 2, a = Math.abs(e.value) / i * 65, o = e.value >= 0 ? 215 : 215 - a;
		r.append(Q("text", {
			x: 144,
			y: n + 14,
			"text-anchor": "end"
		}, e.label), Q("rect", {
			x: o,
			y: n + 3,
			width: Math.max(1, a),
			height: 14,
			rx: 2,
			fill: e.value >= 0 ? "var(--ag-good)" : "var(--ag-bad)"
		}), Q("text", {
			x: 338,
			y: n + 14,
			"text-anchor": "end"
		}, e.note));
	}), r.append(Q("text", {
		x: 215,
		y: n - 2,
		"text-anchor": "middle"
	}, `0 ${t}`)), r.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note}`).join(", ")), r;
}
function ze() {
	let e = new Map(je.map((e) => [e.method, e])), t = e.get("basic_flat"), n = e.get("count_spread"), r = [];
	if (t && n) {
		let e = (t.hands / 1e6).toFixed(1);
		r.push(p("p", {}, `Played by the chart with the same bet every hand, this table keeps ${q(-t.units_per_100_hands / 100, 2)} of each starting bet (plus or minus ${q(2 * t.units_per_100_hands_se / 100, 2)}, ${e} million hands). Counting, betting 1 to 8 units by the true count and using the index plays turns it around: ${K(n.units_per_100_hands, 2)} units per 100 hands, a ${q(n.edge, 2)} edge on all money bet.`));
	}
	r.push(p("h4", {}, "Result per 100 hands, same shoes for every method"), Re(je.map((e) => ({
		label: Me[e.method] ?? e.method,
		value: e.units_per_100_hands,
		note: `${K(e.units_per_100_hands, 2)} u`
	})), "units")), t && r.push(p("h4", {}, "Edge of a flat bet by the true count at the deal"), Re(t.by_true_count.filter((e) => e.share_of_hands >= .002).map((e) => ({
		label: `${e.true_count === -6 ? "≤ " : e.true_count === 8 ? "≥ " : ""}${K(e.true_count)} (${q(e.share_of_hands, 1)} of hands)`,
		value: e.edge,
		note: q(e.edge, 1)
	})), "edge"), p("p", { class: "ag-muted" }, "This is why counting works: the player has the edge only when the count is high, so that is when the bet goes up."));
	let i = F.indices.filter((e) => e.index === e.published).length;
	return {
		stage: p("div", { class: "bj-numbers" }, ...r),
		side: p("div", { class: "bj-side" }, h("How these were made", p("p", {}, "The chart is worked out from exact expected values for these rules, not copied, and a test checks it against the chart printed in the counting books: every square agrees."), p("p", {}, `The index plays come from the same values at each true count. ${i} of ${F.indices.length} match the books exactly; the rest are within one or two.`), p("p", {}, `The simulation plays ${t ? (t.shoes / 1e6).toFixed(1) : "?"} million shoes per method to the cut card, the same shoes for each, so the methods are compared on the same cards.`)))
	};
}
// src/blackjack/view.ts
var $ = "blackjack", Be = "\n.ai-game--blackjack .bj-table {\n  display: flex; flex-direction: column; gap: 14px; padding: 14px; border-radius: var(--ag-radius);\n  background: radial-gradient(ellipse at 50% 0%, #1d5a48 0%, #123c31 70%); border: 1px solid #0d2b23; min-height: 300px;\n}\n.ai-game--blackjack .bj-cards { display: flex; flex-wrap: wrap; gap: 6px; }\n.ai-game--blackjack .bj-card { width: 60px; height: 84px; flex: none; filter: drop-shadow(0 2px 2px #0006); }\n.ai-game--blackjack .bj-hands { display: flex; flex-wrap: wrap; gap: 16px; }\n.ai-game--blackjack .bj-hand { padding: 6px; border-radius: var(--ag-radius); border: 2px solid transparent; }\n.ai-game--blackjack .bj-hand.bj-active { border-color: var(--ag-warn); }\n.ai-game--blackjack .bj-total { margin-top: 4px; color: #e9f3ee; font-weight: 600; }\n.ai-game--blackjack .bj-shoe { color: #b7d3c7; font-size: 13px; }\n.ai-game--blackjack .bj-feedback { min-height: 1.4em; }\n.ai-game--blackjack .bj-review-title { font-weight: 600; }\n.ai-game--blackjack .bj-review { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }\n.ai-game--blackjack .bj-good { color: var(--ag-good); }\n.ai-game--blackjack .bj-bad { color: var(--ag-bad); }\n.ai-game--blackjack .bj-controls { min-height: 40px; }\n.ai-game--blackjack .ag-button.bj-suggest { outline: 3px solid var(--ag-warn); outline-offset: 1px; }\n.ai-game--blackjack .bj-count-input { width: 6em; }\n.ai-game--blackjack .bj-check { display: flex; gap: 6px; align-items: flex-start; font-size: 14px; }\n.ai-game--blackjack .bj-side { display: flex; flex-direction: column; gap: var(--ag-gap); }\n.ai-game--blackjack .bj-stats { display: grid; grid-template-columns: auto 1fr; gap: 2px 10px; margin: 0; }\n.ai-game--blackjack .bj-stats dt { color: var(--ag-muted); }\n.ai-game--blackjack .bj-stats dd { margin: 0; text-align: right; }\n.ai-game--blackjack .bj-drill { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }\n.ai-game--blackjack .bj-drill-card .bj-card { width: 120px; height: 168px; }\n.ai-game--blackjack .bj-history { margin: 0; padding-left: 1.4em; }\n.ai-game--blackjack .bj-charts { display: flex; flex-wrap: wrap; gap: 14px; }\n.ai-game--blackjack .bj-chart { border-collapse: collapse; font-size: 12px; }\n.ai-game--blackjack .bj-chart caption { text-align: left; font-weight: 600; padding-bottom: 4px; }\n.ai-game--blackjack .bj-chart th { padding: 1px 4px; color: var(--ag-muted); font-weight: 400; }\n.ai-game--blackjack .bj-chart td { padding: 1px; }\n.ai-game--blackjack .bj-code {\n  display: inline-block; position: relative; width: 26px; height: 20px; padding: 0; border: 0; border-radius: 3px;\n  font: 600 11px/20px var(--ag-font); text-align: center; color: #0d141d; background: var(--ag-raised); cursor: pointer;\n}\n.ai-game--blackjack .bj-code-H { background: #e8e2d4; }\n.ai-game--blackjack .bj-code-S { background: #e0a43a; }\n.ai-game--blackjack .bj-code-D, .ai-game--blackjack .bj-code-Ds { background: #3fb59f; }\n.ai-game--blackjack .bj-code-P { background: #8fb5e4; }\n.ai-game--blackjack .bj-code-N { background: #4a5d72; color: #e4ebf3; }\n.ai-game--blackjack .bj-code-R, .ai-game--blackjack .bj-code-Rs, .ai-game--blackjack .bj-code-Rp { background: #c27bd6; }\n.ai-game--blackjack .bj-has-index::after {\n  content: \"\"; position: absolute; top: 2px; right: 2px; width: 5px; height: 5px; border-radius: 50%; background: #c23a4b;\n}\n.ai-game--blackjack .bj-legend { list-style: none; padding: 0; margin: 10px 0 0; display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 13px; }\n.ai-game--blackjack .bj-legend .bj-code { cursor: default; }\n.ai-game--blackjack .bj-values { margin: 0; padding-left: 1.2em; }\n.ai-game--blackjack .bj-index-table { border-collapse: collapse; font-size: 13px; }\n.ai-game--blackjack .bj-index-table th, .ai-game--blackjack .bj-index-table td { padding: 2px 6px; text-align: left; }\n.ai-game--blackjack .bj-numbers { display: flex; flex-direction: column; gap: 10px; }\n.ai-game--blackjack .bj-numbers h4 { margin: 6px 0 0; font-size: 14px; }\n.ai-game--blackjack .bj-numbers .ag-chart { max-width: 520px; }\n@container (max-width: 420px) {\n  .ai-game--blackjack .bj-card { width: 48px; height: 67px; }\n}\n", Ve = [
	{
		id: "play",
		name: "Play"
	},
	{
		id: "drill",
		name: "Count drill"
	},
	{
		id: "chart",
		name: "Chart"
	},
	{
		id: "numbers",
		name: "Numbers"
	}
];
function He(e) {
	s(e.ownerDocument, $, Be);
	let t = g(e, $), n = Ae(e, t.live), r = xe(t.live), i = null, a = null, o = "play", c = p("div", {
		class: "ag-tabs",
		role: "tablist"
	}), l = p("p", { class: "ag-muted" }, "Learn the best way to play, then learn to count.");
	t.top.append(c, l);
	function u(e) {
		o = e, r.stop();
		let s;
		s = e === "play" ? n : e === "drill" ? r : e === "chart" ? i ??= Ie() : a ??= ze(), t.stage.replaceChildren(s.stage), t.side.replaceChildren(s.side), c.replaceChildren(...Ve.map((e) => {
			let t = p("button", {
				type: "button",
				class: "ag-tab",
				role: "tab",
				"aria-selected": String(e.id === o)
			}, e.name);
			return t.addEventListener("click", () => u(e.id)), t;
		}));
	}
	let d = (e) => {
		o === "play" && n.onKey(e);
	};
	return e.ownerDocument.addEventListener("keydown", d), u("play"), { destroy() {
		r.stop(), e.ownerDocument.removeEventListener("keydown", d), _(e, $);
	} };
}
// src/games/blackjack.ts
var Ue = u($, (e) => He(e));
export { Ue as mount };
