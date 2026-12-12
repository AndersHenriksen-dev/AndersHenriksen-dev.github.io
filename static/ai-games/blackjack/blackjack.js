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
function g(e, ...t) {
	return m("section", { class: "ag-panel" }, m("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/page.ts
function _(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: m("div", { class: "ag-top" }),
		stage: m("div", { class: "ag-stage" }),
		side: m("div", { class: "ag-side" }),
		live: m("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, m("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function v(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/blackjack/cardface.ts
var y = "http://www.w3.org/2000/svg", b = [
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
], x = [
	"♠",
	"♥",
	"♦",
	"♣"
], S = [
	"spades",
	"hearts",
	"diamonds",
	"clubs"
], C = [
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
function w(e, t, n) {
	let r = document.createElementNS(y, e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, String(n));
	return n !== void 0 && (r.textContent = n), r;
}
function T(e) {
	return `${C[e % 13]} of ${S[Math.floor(e / 13) % 4]}`;
}
function E(e, t) {
	let n = w("svg", {
		class: "bj-card",
		viewBox: "0 0 60 84",
		role: "img"
	});
	if (e === null) {
		n.setAttribute("aria-label", "face-down card"), n.append(w("rect", {
			x: 1,
			y: 1,
			width: 58,
			height: 82,
			rx: 6,
			fill: "#f4f1ea",
			stroke: "#c9c2b3"
		}), w("rect", {
			x: 5,
			y: 5,
			width: 50,
			height: 74,
			rx: 4,
			fill: "var(--ag-accent)"
		}));
		for (let e = -6; e < 12; e += 1) n.append(w("line", {
			x1: 5 + e * 8,
			y1: 5,
			x2: 5 + e * 8 + 74,
			y2: 79,
			stroke: "#ffffff33",
			"stroke-width": 1.5
		})), n.append(w("line", {
			x1: 55 - e * 8,
			y1: 5,
			x2: 55 - e * 8 - 74,
			y2: 79,
			stroke: "#ffffff33",
			"stroke-width": 1.5
		}));
		return n.append(w("rect", {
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
	let r = Math.floor(e / 13) % 4, i = r === 1 || r === 2 ? "#c23a4b" : "#1b2430", a = b[e % 13];
	return n.setAttribute("aria-label", T(e)), n.append(w("rect", {
		x: 1,
		y: 1,
		width: 58,
		height: 82,
		rx: 6,
		fill: "#f4f1ea",
		stroke: "#c9c2b3"
	}), w("text", {
		x: 6,
		y: 17,
		fill: i,
		"font-size": 15,
		"font-weight": 700,
		"font-family": "var(--ag-font)"
	}, a), w("text", {
		x: 6,
		y: 30,
		fill: i,
		"font-size": 12,
		"font-family": "var(--ag-font)"
	}, x[r]), w("text", {
		x: 30,
		y: 58,
		fill: i,
		"font-size": 30,
		"text-anchor": "middle",
		"font-family": "var(--ag-font)"
	}, x[r]), w("text", {
		x: 54,
		y: 78,
		fill: i,
		"font-size": 15,
		"font-weight": 700,
		"text-anchor": "end",
		"font-family": "var(--ag-font)"
	}, a)), t !== void 0 && n.append(w("rect", {
		x: 34,
		y: 4,
		width: 22,
		height: 15,
		rx: 4,
		fill: "#1b2430"
	}), w("text", {
		x: 45,
		y: 15.5,
		fill: "#ffffff",
		"font-size": 11,
		"text-anchor": "middle",
		"font-family": "var(--ag-font)"
	}, t)), n;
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
// src/blackjack/rng.ts
var ee = class {
	constructor(e) {
		A(this, "state", void 0), this.state = e >>> 0;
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
function j(e) {
	return Math.min(e % 13 + 1, 10);
}
function M(e) {
	return e === 1 || e === 10 ? -1 : +(e <= 6);
}
function te(e, t) {
	return e * 52 / Math.max(t, 1);
}
function ne(e, t) {
	return new ee(t).shuffle(Array.from({ length: e * 52 }, (e, t) => t));
}
var re = class {
	constructor(e, t) {
		A(this, "cards", void 0), A(this, "cut", void 0), A(this, "position", 0), A(this, "runningCount", 0), this.cards = e, this.cut = Math.trunc(e.length * t);
	}
	draw(e = !0) {
		let t = this.cards[this.position];
		if (t === void 0) throw RangeError("the shoe is empty");
		return this.position += 1, e && (this.runningCount += M(j(t))), t;
	}
	turnOver(e) {
		this.runningCount += M(j(e));
	}
	cardsLeft() {
		return this.cards.length - this.position;
	}
	trueCount() {
		return te(this.runningCount, this.cardsLeft());
	}
	needsShuffle() {
		return this.position >= this.cut;
	}
}, N = {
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
function P(e) {
	let t = e.reduce((e, t) => e + t, 0);
	return e.includes(1) && t + 10 <= 21 ? {
		total: t + 10,
		soft: !0
	} : {
		total: t,
		soft: !1
	};
}
function F(e) {
	return e.length === 2 && e.includes(1) && e.includes(10);
}
function I(e, t) {
	let { total: n, soft: r } = P(e);
	return n > 17 || n === 17 && !(r && t);
}
// src/blackjack/strategy.ts
var L = N;
function R(e, t, n, r) {
	let i = e[t][String(n)]?.[e.upcards.indexOf(r)];
	if (i === void 0) throw RangeError(`no chart square for ${t} ${n} against ${r}`);
	return i;
}
function z(e, t, n, r, i) {
	for (let a of e.indices) {
		let e = a.at_or_above === "surrender";
		if (a.kind === t && a.row === n && a.upcard === r && e === i) return a;
	}
	return null;
}
function B(e, t) {
	return e === "D" || e === "Ds" ? t.canDouble ? "double" : e === "D" ? "hit" : "stand" : e === "R" || e === "Rs" ? t.canSurrender ? "surrender" : e === "R" ? "hit" : "stand" : e === "H" ? "hit" : "stand";
}
function ie(e, t) {
	return e === "double" ? t.canDouble : e === "split" ? t.canSplit : e !== "surrender" || t.canSurrender;
}
function V(e, t) {
	let n = t.trueCount >= e.index ? e.at_or_above : e.below;
	return ie(n, t) ? n : n === "double" ? "hit" : null;
}
function H(e, t, n) {
	let { ranks: r, upcard: i } = t;
	if (t.canSplit) {
		let a = r[0], o = n ? z(e, "pair", a, i, !1) : null;
		if (o !== null && t.trueCount >= o.index) return {
			action: "split",
			kind: "pair",
			row: a,
			index: o
		};
		let s = R(e, "pair", a, i);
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
	let { total: a, soft: o } = P(r), s = o ? "soft" : "hard";
	if (a >= 21) return {
		action: "stand",
		kind: s,
		row: a,
		index: null
	};
	let c = Math.max(a, 4), l = R(e, s, c, i);
	if (t.canSurrender) {
		let r = n ? z(e, s, c, i, !0) : null;
		if (r !== null) return t.trueCount >= r.index ? {
			action: "surrender",
			kind: s,
			row: c,
			index: r
		} : H(e, {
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
		let n = z(e, s, c, i, !1);
		if (n !== null) {
			let e = V(n, t);
			if (e !== null) return {
				action: e,
				kind: s,
				row: c,
				index: n
			};
		}
	}
	return {
		action: B(l, t),
		kind: s,
		row: c,
		index: null
	};
}
function ae(e, t, n) {
	return n && t >= e.insurance_index;
}
function oe(e, t) {
	let n = Math.floor(t), r = e.bet_ramp[0].units;
	for (let t of e.bet_ramp) n >= t.from_count && (r = t.units);
	return r;
}
function U(e, t, n, r) {
	let i = e.values[t][String(n)]?.[e.upcards.indexOf(r)], a = {};
	return i === void 0 || e.moves.forEach((e, t) => {
		let n = i[t];
		n != null && (a[e] = n);
	}), a;
}
// src/blackjack/coach.ts
var W = [
	{
		id: "coach",
		name: "Coach",
		blurb: "The right move and the count are shown before you act, so you can learn the chart as you play."
	},
	{
		id: "hints",
		name: "Hints",
		blurb: "You can ask for a hint when you want one, and each move is checked as you make it."
	},
	{
		id: "check",
		name: "Check",
		blurb: "There are no hints, but after each round every move you made is listed next to the right one, and now and then you are asked for the count."
	},
	{
		id: "solo",
		name: "Solo",
		blurb: "There is no help at all until the shoe runs out, and then you get a full report."
	}
];
function se(e) {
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
var G = {
	hit: "hit",
	stand: "stand",
	double: "double",
	split: "split",
	surrender: "surrender"
}, ce = [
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
function le(e, t) {
	return e.kind === "pair" ? t[0] === 1 ? "a pair of aces" : `a pair of ${t[0]}s` : `${e.kind} ${e.row}`;
}
function K(e) {
	return ce[e] ?? String(e);
}
function q(e, t = 0) {
	let n = e.toFixed(t);
	return e > 0 ? `+${n}` : n === "-0" || n === "-0.0" ? n.slice(1) : n;
}
function ue(e, t, n, r) {
	let i = H(e, t, r), a = n === i.action, o = null;
	if (!a && i.index === null) {
		let r = U(e, i.kind, i.row, t.upcard), a = r[i.action], s = r[n];
		a !== void 0 && s !== void 0 && (o = Math.max(0, a - s));
	}
	return {
		chosen: n,
		advice: i,
		correct: a,
		cost: o,
		situation: `${le(i, t.ranks)} against ${K(t.upcard)}`
	};
}
function de(e, t) {
	let n = `${le(e, t.ranks)} against ${K(t.upcard)}`, r = G[e.action];
	if (e.index !== null) {
		let i = e.index, a = t.trueCount >= i.index, o = `the index play says ${G[i.at_or_above]} from true count ${q(i.index)} up, ${G[i.below]} below it`;
		return `${Y(n)}: ${r}. The true count is ${q(t.trueCount, 1)} and ${o}${a ? "" : ", so the chart move stands"}.`;
	}
	return `${Y(n)}: ${r}, as the chart says.`;
}
function fe(e) {
	if (e.correct) return `Right: ${G[e.chosen]} on ${e.situation}.`;
	let t = G[e.advice.action], n = e.cost === null ? "" : ` That costs about ${J(e.cost)} of the bet on average.`, r = e.advice.index === null ? "" : ` The count switched this one, since the index is ${q(e.advice.index.index)}.`;
	return `Not quite: ${e.situation} calls for a ${t}, not a ${G[e.chosen]}.${r}${n}`;
}
var pe = {
	hit: "hit",
	stand: "stood",
	double: "doubled",
	split: "split",
	surrender: "surrendered"
};
function me(e) {
	let t = `${Y(e.situation)}: you ${pe[e.chosen]}.`;
	if (e.correct) return {
		text: `${t} Right.`,
		correct: !0
	};
	let n = e.cost === null ? "" : ` (yours costs ${J(e.cost)} of the bet)`, r = e.advice.index === null ? "" : `, by the index play at true count ${q(e.advice.index.index)}`;
	return {
		text: `${t} Right move: ${G[e.advice.action]}${r}${n}.`,
		correct: !1
	};
}
function he(e, t, n) {
	let r = `Bet at true count ${q(n, 1)}: you bet ${e}.`;
	return e === t ? {
		text: `${r} Right.`,
		correct: !0
	} : {
		text: `${r} Right bet: ${t}.`,
		correct: !1
	};
}
function ge(e, t, n) {
	let r = `You ${e ? "took" : "refused"} insurance.`;
	return {
		text: t ? `${r} Right.` : `${r} Right move: ${e ? "refuse" : "take"} it. ${n}`,
		correct: t
	};
}
function J(e, t = 1) {
	return `${(e * 100).toFixed(t)}%`;
}
function Y(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function _e(e) {
	return Math.max(.5, Math.round(e / 52 * 2) / 2);
}
// src/blackjack/drill.ts
var ve = [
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
], ye = [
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
function be(e) {
	let t = 52, n = 1e3, r = !0, i = null, a = [], o = 0, s = [], c = m("div", { class: "bj-drill-card" }), l = m("p", { class: "ag-muted ag-numbers" }, "Press start and keep a running count, adding 1 for every 2 to 6, nothing for 7 to 9, and taking 1 off for every ten, face card and ace."), u = m("div", { class: "ag-row" }), d = m("p", {
		class: "bj-feedback",
		role: "status"
	}), f = h("Start", D, { class: "ag-button ag-primary" }), p = h("Stop and count", O);
	p.hidden = !0;
	let _ = m("div", { class: "bj-drill" }, c, l, u, d, m("div", { class: "ag-row" }, f, p)), v = m("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Cards in the drill"
	}), y = m("div", {
		class: "ag-row",
		role: "group",
		"aria-label": "Pace"
	}), b = m("input", {
		type: "checkbox",
		id: "bj-drill-tags"
	});
	b.checked = r, b.addEventListener("change", () => {
		r = b.checked;
	});
	let x = m("ol", { class: "bj-history ag-numbers" }), S = m("div", { class: "bj-side" }, g("Drill", m("p", { class: "ag-muted" }, "How many cards"), v, m("p", { class: "ag-muted" }, "How fast"), y, m("label", {
		for: "bj-drill-tags",
		class: "bj-check"
	}, b, " Show each card's tag (turn off once you know them)")), g("Your drills", x));
	function C() {
		v.replaceChildren(...ve.map((e) => {
			let n = h(e.name, () => {
				t = e.cards, C();
			});
			return n.setAttribute("aria-pressed", String(e.cards === t)), n;
		})), y.replaceChildren(...ye.map((e) => {
			let t = h(e.name, () => {
				n = e.ms, C();
			});
			return t.setAttribute("aria-pressed", String(e.ms === n)), t;
		}));
	}
	function w() {
		i !== null && clearTimeout(i), i = null;
	}
	function T() {
		i !== null && (w(), p.hidden = !0, f.disabled = !1, c.replaceChildren(E(null)), l.textContent = "The drill stopped when you left the tab, so press start for a new one.");
	}
	function D() {
		w(), a = ne(1, crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0]).slice(0, t), o = 0, d.textContent = "", d.className = "bj-feedback", u.replaceChildren(), f.disabled = !0, p.hidden = !1, k();
	}
	function O() {
		i !== null && (w(), a = a.slice(0, o), A());
	}
	function k() {
		if (o >= a.length) {
			A();
			return;
		}
		let e = a[o];
		o += 1, c.replaceChildren(E(e, r ? q(M(j(e))) : void 0)), l.textContent = `Card ${o} of ${a.length}`, i = setTimeout(k, n);
	}
	function A() {
		i = null, p.hidden = !0, c.replaceChildren(E(null)), l.textContent = `${a.length} cards shown. What is the running count?`, e.textContent = l.textContent;
		let t = m("input", {
			type: "number",
			inputmode: "numeric",
			"aria-label": "Running count",
			class: "bj-count-input"
		}), r = () => {
			let r = Number.parseInt(t.value, 10), i = a.reduce((e, t) => e + M(j(t)), 0), o = r === i;
			s.unshift({
				cards: a.length,
				pace: n,
				right: o
			}), d.textContent = o ? `Right: ${q(i)}.${a.length === 52 ? " A whole deck always counts back to 0." : ""}` : `The count was ${q(i)}, you said ${Number.isNaN(r) ? "nothing" : q(r)}.`, d.className = `bj-feedback ${o ? "bj-good" : "bj-bad"}`, e.textContent = d.textContent, u.replaceChildren(), f.disabled = !1, f.textContent = "Again", x.replaceChildren(...s.slice(0, 8).map((e) => m("li", {}, `${e.right ? "✓" : "✗"} ${e.cards} cards at ${(e.pace / 1e3).toFixed(2)} s`)));
		};
		t.addEventListener("keydown", (e) => {
			e.key === "Enter" && r();
		}), u.append(t, h("Check", r, { class: "ag-button ag-primary" })), setTimeout(() => t.focus(), 0);
	}
	return C(), c.append(E(null)), {
		stage: _,
		side: S,
		stop: T
	};
}
// src/blackjack/round.ts
function X(e) {
	return e.map(j);
}
var xe = class {
	constructor(e, t, n) {
		A(this, "shoe", void 0), A(this, "rules", void 0), A(this, "bet", void 0), A(this, "phase", void 0), A(this, "hands", void 0), A(this, "dealer", void 0), A(this, "moves", []), A(this, "index", 0), A(this, "insurance", 0), A(this, "net", 0), A(this, "wagered", 0), A(this, "endedAtDeal", !1), this.shoe = e, this.rules = t, this.bet = n;
		let r = e.draw(), i = e.draw(), a = e.draw(), o = e.draw(!1);
		this.hands = [{
			cards: [r, a],
			bet: n,
			fromSplit: !1,
			done: !1,
			surrendered: !1,
			net: 0
		}], this.dealer = [i, o], this.phase = j(i) === 1 ? "insurance" : "player", this.phase === "player" && this.afterInsurance();
	}
	get upcard() {
		return j(this.dealer[0]);
	}
	get hand() {
		return this.hands[this.index];
	}
	answerInsurance(e) {
		if (this.phase !== "insurance") throw Error("insurance is not on offer now");
		e && (this.insurance = this.bet / 2), this.phase = "player", this.afterInsurance();
	}
	afterInsurance() {
		let e = X(this.dealer), t = X(this.hands[0].cards);
		if (F(e) || F(t)) {
			this.shoe.turnOver(this.dealer[1]);
			let n = F(e) ? 2 * this.insurance : -this.insurance, r;
			r = F(e) ? F(t) ? 0 : -this.bet : this.bet * this.rules.blackjack_pays, this.hands[0].net = r, this.hands[0].done = !0, this.net = r + n, this.wagered = this.bet + this.insurance, this.endedAtDeal = !0, this.phase = "done";
		} else this.advance();
	}
	legal() {
		let e = this.hand, t = X(e.cards), n = t.length === 2, r = t[0] === 1 && e.fromSplit && this.rules.split_aces_once;
		return {
			canDouble: n && (!e.fromSplit || this.rules.double_after_split),
			canSplit: n && t[0] === t[1] && this.hands.length < this.rules.max_hands && !r,
			canSurrender: n && this.rules.late_surrender && !e.fromSplit && this.hands.length === 1
		};
	}
	decision() {
		return {
			ranks: X(this.hand.cards),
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
			}), t.cards.push(this.shoe.draw()), j(t.cards[0]) === 1 && this.rules.split_aces_once && (t.done = !0);
		} else if (e === "surrender" && i) t.surrendered = !0, t.done = !0;
		else if (e === "stand") t.done = !0;
		else throw this.moves.pop(), Error(`${e} is not allowed on this hand`);
		this.advance();
	}
	advance() {
		for (; this.index < this.hands.length;) {
			let e = this.hand;
			if (e.cards.length === 1 && (e.cards.push(this.shoe.draw()), j(e.cards[0]) === 1 && this.rules.split_aces_once && (e.done = !0)), !e.done && P(X(e.cards)).total < 21) return;
			this.index += 1;
		}
		this.finish();
	}
	finish() {
		this.index = this.hands.length - 1, this.shoe.turnOver(this.dealer[1]);
		let e = this.hands.some((e) => !e.surrendered && P(X(e.cards)).total <= 21);
		for (; e && !I(X(this.dealer), this.rules.dealer_hits_soft_17);) this.dealer.push(this.shoe.draw());
		let t = P(X(this.dealer)).total, n = 0;
		for (let e of this.hands) e.net = Z(e, t), n += e.net;
		this.net = n - this.insurance, this.wagered = this.hands.reduce((e, t) => e + t.bet, 0) + this.insurance, this.phase = "done";
	}
};
function Z(e, t) {
	if (e.surrendered) return -e.bet / 2;
	let n = P(X(e.cards)).total;
	return n > 21 ? -e.bet : t > 21 || n > t ? e.bet : n === t ? 0 : -e.bet;
}
// src/blackjack/play.ts
var Se = [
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
], Ce = [...new Set(L.bet_ramp.map((e) => e.units))], we = "blackjack-trainer-settings";
function Te() {
	try {
		let e = JSON.parse(localStorage.getItem(we) ?? "{}");
		return {
			level: W.some((t) => t.id === e.level) ? e.level : "coach",
			counting: e.counting === !0
		};
	} catch {
		return {
			level: "coach",
			counting: !1
		};
	}
}
function Ee(e) {
	try {
		localStorage.setItem(we, JSON.stringify(e));
	} catch {}
}
function De() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
function Oe() {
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
function ke(e, t) {
	let n = Te(), r = se(n.level), i = L.rules, a = new re(ne(i.decks, De()), i.penetration), o = null, s = "bet", c = "Choose your bet and deal.", l = null, u = [], d = [], f = Oe(), _ = Oe(), v = !1, y = !1, b = 1, x = m("div", { class: "bj-table" }), S = m("div", { class: "bj-controls ag-row" }), C = m("p", {
		class: "bj-feedback",
		role: "status"
	}), w = m("div", { class: "bj-play" }, x, C, S), T = m("div", {
		class: "ag-row bj-levels",
		role: "group",
		"aria-label": "Help level"
	}), D = m("p", { class: "ag-muted" }), O = m("input", {
		type: "checkbox",
		id: "bj-counting"
	});
	O.checked = n.counting;
	let k = m("label", {
		for: "bj-counting",
		class: "bj-check"
	}, O, " Practise counting too, which means betting by the count, using the index plays and only taking insurance when it pays"), A = m("div", { class: "bj-coach" }), ee = m("dl", { class: "bj-stats ag-numbers" }), te = m("div", { class: "bj-side" }, g("Help", T, D, k), g("Coach", A), g("This visit", ee));
	for (let e of W) T.append(h(e.name, () => {
		n.level = e.id, r = se(e.id), Ee(n), Z();
	}));
	O.addEventListener("change", () => {
		n.counting = O.checked, Ee(n), Z();
	});
	function N(e, n = null) {
		c = e, l = n, t.textContent = e;
	}
	function F() {
		return a.trueCount();
	}
	function I() {
		return n.counting ? oe(L, F()) : 1;
	}
	function R(e) {
		b = e, u = [], d = [];
		let t = null;
		if (n.counting) {
			let n = e === I();
			_.bets += 1, f.bets += 1, n ? (_.betsRight += 1, f.betsRight += 1) : (t = `You bet ${e} at a true count of ${q(F(), 1)}, and the betting ramp says ${I()}.`, u.push(t)), d.push(he(e, I(), F()));
		}
		if (o = new xe(a, i, e), s = "round", y = !1, o.phase === "done") V();
		else {
			let e = o.phase === "insurance" ? "The dealer shows an ace. Insurance?" : "Your move.";
			r.checkEachMove && t !== null ? N(`${t} ${e}`, !1) : N(e);
		}
		Z();
	}
	function z(e) {
		if (d.push(me(e)), _.moves += 1, f.moves += 1, e.correct) _.movesRight += 1, f.movesRight += 1;
		else {
			let t = (e.cost ?? 0) * (o?.bet ?? 1);
			_.cost += t, f.cost += t, u.push(fe(e));
		}
		r.checkEachMove && N(fe(e), e.correct);
	}
	function B(e) {
		if (o === null || o.phase !== "insurance") return;
		let t = e === ae(L, F(), n.counting);
		_.moves += 1, f.moves += 1, t && (_.movesRight += 1, f.movesRight += 1);
		let i = n.counting ? `Insurance pays once the true count is ${q(L.insurance_index)} or higher, and it is ${q(F(), 1)} now.` : "If you are not counting, insurance always loses money in the long run.", a = t ? `Right. ${i}` : `Not quite. ${i}`;
		t || u.push(a), d.push(ge(e, t, i)), r.checkEachMove && N(a, t), o.answerInsurance(e), o.phase === "done" && V(), y = !1, Z();
	}
	function ie(e) {
		if (o === null || o.phase !== "player") return;
		let t = o.decision();
		(e === "hit" || e === "stand" || e === "double" && t.canDouble || e === "split" && t.canSplit || e === "surrender" && t.canSurrender) && (z(ue(L, t, e, n.counting)), o.act(e), y = !1, o.phase === "done" && V(), Z());
	}
	function V() {
		if (o === null) return;
		_.hands += 1, f.hands += 1, _.net += o.net, f.net += o.net;
		let e = `${o.endedAtDeal && o.net > 0 && o.insurance === 0 ? "Blackjack! " : ""}${o.net > 0 ? "You win" : o.net < 0 ? "You lose" : "Push"}: ${q(o.net, o.net % 1 ? 1 : 0)} units.`, t = e, i = null;
		if (r.checkAfterRound) {
			let n = d.filter((e) => !e.correct).length;
			t = `${e} ${d.length ? `You got ${d.length - n} of ${d.length} decisions right, and the right move for each is listed under Coach.` : "No decisions this round."}`, i = d.length ? n === 0 : null;
		} else r.checkEachMove && l === !1 && (t = `${c} ${e}`, i = !1);
		v = !1, a.needsShuffle() ? (s = "shoe-end", n.level === "solo" ? (t = n.counting ? `${t} The cut card is out, so before the report, what is the running count?` : `${t} ${ce()}`, n.counting || (s = "report")) : t = `${t} That was the cut card, so a new shoe comes next.`) : n.counting && r.countQuizChance > 0 && Math.random() < r.countQuizChance ? (s = "quiz", t = `${t} Time for a count check. What is the running count now?`) : s = "bet", N(t, i);
	}
	function U(e) {
		let t = Number.parseInt(e.value, 10), n = t === a.runningCount;
		_.quizzes += 1, f.quizzes += 1, n && (_.quizzesRight += 1, f.quizzesRight += 1);
		let r = `true count ${q(F(), 1)} with ${_e(a.cardsLeft())} decks left`;
		N(n ? `Right, the running count is ${q(a.runningCount)} (${r}).` : `The running count is ${q(a.runningCount)}, not ${Number.isNaN(t) ? "blank" : q(t)} (${r}).`, n);
	}
	function G() {
		a = new re(ne(i.decks, De()), i.penetration), f = Oe(), o = null, s = "bet", N("New shoe shuffled. The count starts again at 0."), Z();
	}
	function ce() {
		let e = f.moves ? `${f.movesRight} of ${f.moves} decisions right` : "no decisions", t = f.cost > 0 ? `, mistakes cost about ${f.cost.toFixed(2)} units on average` : "", r = n.counting && f.bets ? `, ${f.betsRight} of ${f.bets} bets matched the count` : "";
		return `Shoe over after ${f.hands} rounds: ${e}${t}${r}, result ${q(f.net, 1)} units.`;
	}
	function le(e, t, n, r = !1) {
		let i = m("div", { class: "bj-cards" });
		e.cards.forEach((e) => i.append(E(e, K(e))));
		let { total: a, soft: o } = P(X(e.cards)), s = a > 21 ? `Bust (${a})` : `${o ? "Soft " : ""}${a}`;
		n && !r && (e.surrendered && (s = "Surrendered"), s += ` · ${e.net > 0 ? "won" : e.net < 0 ? "lost" : "push"} ${Math.abs(e.net)}`);
		let c = r ? "" : ` · bet ${e.bet}`;
		return m("div", { class: `bj-hand${t ? " bj-active" : ""}` }, i, m("p", { class: "bj-total ag-numbers" }, s + c));
	}
	function K(e) {
		if (n.counting && r.countAlwaysShown) return q(M(j(e)));
	}
	function pe() {
		x.replaceChildren();
		let e = m("div", { class: "bj-cards" }), t = "Dealer";
		if (o !== null) {
			let n = o.phase === "done";
			o.dealer.forEach((t, r) => e.append(r === 1 && !n ? E(null) : E(t, K(t))));
			let { total: r, soft: i } = P(n ? X(o.dealer) : [o.upcard]);
			t = n ? `Dealer ${r > 21 ? `busts (${r})` : `${i ? "soft " : ""}${r}`}` : `Dealer shows ${r}`;
		}
		x.append(m("div", { class: "bj-dealer" }, e, m("p", { class: "bj-total ag-numbers" }, t)));
		let n = m("div", { class: "bj-hands" });
		o === null ? n.append(m("p", { class: "ag-muted" }, "Cards appear here once you deal.")) : o.hands.forEach((e, t) => n.append(le(e, o.phase === "player" && t === o.index && o.hands.length > 1, o.phase === "done"))), x.append(n), x.append(m("p", { class: "bj-shoe ag-muted ag-numbers" }, `${a.cardsLeft()} cards left in the shoe, and the cut card comes out with ${a.cards.length - a.cut} left`));
	}
	function Y() {
		return !r.showMoveBefore && !y ? null : s === "bet" ? I() : o === null ? null : o.phase === "insurance" ? ae(L, F(), n.counting) ? "insure" : "no-insure" : o.phase === "player" ? H(L, o.decision(), n.counting).action : null;
	}
	function ve() {
		S.replaceChildren();
		let e = Y(), t = (e, t) => (t && e.classList.add("bj-suggest"), e);
		if (s === "shoe-end" && n.counting && n.level === "solo") {
			let e = m("input", {
				type: "number",
				inputmode: "numeric",
				"aria-label": "Running count",
				class: "bj-count-input"
			});
			S.append(e, h("Check my count", () => {
				U(e), N(`${c} ${ce()}`, null), s = "report", Z();
			}, { class: "ag-button ag-primary" })), setTimeout(() => e.focus(), 0);
			return;
		}
		if (s === "shoe-end" || s === "report") {
			S.append(h("New shoe", G, { class: "ag-button ag-primary" }));
			return;
		}
		if (s === "quiz") {
			let e = m("input", {
				type: "number",
				inputmode: "numeric",
				"aria-label": "Running count",
				class: "bj-count-input"
			});
			S.append(e, h("Check my count", () => {
				U(e), s = "bet", Z();
			}, { class: "ag-button ag-primary" })), setTimeout(() => e.focus(), 0);
			return;
		}
		if (s === "bet" || o?.phase === "done") {
			if (n.counting) {
				S.append(m("span", { class: "ag-muted" }, "Bet:"));
				for (let n of Ce) S.append(t(h(`${n}`, () => R(n), {
					class: "ag-button",
					"aria-label": `Bet ${n} units and deal`
				}), e === n));
			} else S.append(h("Deal", () => R(1), { class: "ag-button ag-primary" }));
			return;
		}
		if (o === null) return;
		if (o.phase === "insurance") {
			S.append(t(h("Insure", () => B(!0)), e === "insure"), t(h("No insurance", () => B(!1)), e === "no-insure"));
			return;
		}
		let r = o.legal();
		for (let { action: n, label: i, key: a } of Se) {
			let o = n === "hit" || n === "stand" || n === "double" && r.canDouble || n === "split" && r.canSplit || n === "surrender" && r.canSurrender, s = t(h(i, () => ie(n), { "aria-keyshortcuts": a }), e === n);
			s.disabled = !o, S.append(s);
		}
	}
	function ye() {
		A.replaceChildren();
		let e = [];
		if (r.checkAfterRound && o !== null && s !== "round" && d.length && e.push(m("p", { class: "bj-review-title" }, "This round"), m("ol", { class: "bj-review" }, ...d.map((e) => m("li", { class: e.correct ? "bj-good" : "bj-bad" }, `${e.correct ? "✓" : "✗"} ${e.text}`)))), n.counting) {
			let t = _e(a.cardsLeft());
			r.countAlwaysShown || v ? (e.push(m("p", { class: "ag-numbers" }, `The running count is ${q(a.runningCount)}, there are about ${t} decks left, so the true count is ${q(F(), 1)}.`)), r.countAlwaysShown && e.push(m("p", { class: "ag-muted" }, "Add 1 for every 2 to 6 you see and take 1 off for every 10, face card and ace, which gives the running count. Dividing it by the decks left gives the true count, and the dealer's hidden card only counts once it is turned over."))) : r.countOnRequest && e.push(h("Show the count", () => {
				v = !0, ye();
			}));
		}
		o !== null && o.phase === "player" && (r.showMoveBefore || y) ? e.push(m("p", {}, de(H(L, o.decision(), n.counting), o.decision()))) : s === "bet" && n.counting && (r.showMoveBefore || y) ? e.push(m("p", {}, `The true count is ${q(F(), 1)}, so bet ${I()} unit${I() > 1 ? "s" : ""}, since the betting ramp only goes up from a true count of +2.`)) : o !== null && o.phase === "insurance" && (r.showMoveBefore || y) && e.push(m("p", {}, ae(L, F(), n.counting) ? "Take insurance, since the count is high enough that the dealer's hidden card is a ten more than a third of the time, which is when insurance pays." : "Refuse insurance.")), r.hintButton && !y && (s === "bet" ? n.counting : o?.phase === "player" || o?.phase === "insurance") && e.push(h("Hint", () => {
			y = !0, Z();
		}));
		let t = e.filter((e) => e instanceof HTMLButtonElement);
		if (t.length > 1) {
			let n = m("div", { class: "ag-row" }, ...t);
			e.splice(e.indexOf(t[0]), t.length, n);
		}
		e.length || e.push(m("p", { class: "ag-muted" }, n.level === "solo" ? "You are on your own until the shoe ends." : n.level === "check" ? "Your moves are checked when the round ends." : "Make a move.")), A.append(...e);
	}
	function be() {
		let e = [
			["Rounds", String(_.hands)],
			["Decisions right", _.moves ? `${_.movesRight} of ${_.moves} (${J(_.movesRight / _.moves, 0)})` : "none yet"],
			["Cost of mistakes", `${_.cost.toFixed(2)} units`],
			["Result", `${q(_.net, 1)} units`]
		];
		n.counting && (e.push(["Bets by the count", _.bets ? `${_.betsRight} of ${_.bets}` : "none yet"]), _.quizzes && e.push(["Count checks right", `${_.quizzesRight} of ${_.quizzes}`])), ee.replaceChildren(...e.flatMap(([e, t]) => [m("dt", {}, e), m("dd", {}, t)]));
	}
	function Z() {
		for (let [e, t] of [...T.children].entries()) t.setAttribute("aria-pressed", String(W[e].id === n.level));
		D.textContent = W.find((e) => e.id === n.level).blurb, pe(), ve(), ye(), be(), C.textContent = c, C.className = `bj-feedback${l === !0 ? " bj-good" : l === !1 ? " bj-bad" : ""}`;
	}
	function we(t) {
		if (t.ctrlKey || t.metaKey || t.altKey) return;
		let r = t.key.toLowerCase(), i = e.ownerDocument.activeElement, a = i instanceof HTMLButtonElement && e.contains(i), c = r.length === 1 && r !== " ";
		if (p(e) || a && c) {
			if (o !== null && o.phase === "player") {
				let e = Se.find((e) => e.key === r);
				e && (t.preventDefault(), ie(e.action));
			} else o !== null && o.phase === "insurance" && (r === "i" || r === "n") ? (t.preventDefault(), B(r === "i")) : (r === "enter" || r === " ") && s === "bet" ? (t.preventDefault(), R(n.counting ? b : 1)) : r !== "enter" && r !== " " || s !== "report" && (s !== "shoe-end" || n.counting && n.level === "solo") || (t.preventDefault(), G());
		}
	}
	return Z(), {
		stage: w,
		side: te,
		onKey: we
	};
}
// src/blackjack/reference.ts
var Ae = { results: [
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
] }.results, je = {
	basic_flat: "Chart, flat bet",
	basic_spread: "Chart, bet by the count",
	count_spread: "Count, bets and index plays"
}, Me = {
	H: "Hit",
	S: "Stand",
	D: "Double, or hit if you cannot",
	Ds: "Double, or stand if you cannot",
	P: "Split",
	N: "Do not split: play the total",
	R: "Surrender, or hit if you cannot",
	Rs: "Surrender, or stand if you cannot",
	Rp: "Surrender, or split if you cannot"
}, Ne = {
	hard: "Hard totals",
	soft: "Soft totals (an ace counted as 11)",
	pair: "Pairs"
};
function Q(e, t) {
	return e === "pair" ? t === 1 ? "A,A" : `${t},${t}` : e === "soft" ? t === 12 ? "A,A" : `A,${t - 11}` : String(t);
}
function Pe(e) {
	return e === 1 ? "A" : String(e);
}
function Fe() {
	let e = m("div", { class: "bj-detail" }, m("p", { class: "ag-muted" }, "Pick a square to see what every move is worth there.")), t = m("div", { class: "bj-charts" });
	for (let e of [
		"hard",
		"soft",
		"pair"
	]) {
		let n = m("table", { class: "bj-chart ag-numbers" }), r = m("tr", {}, m("th", { scope: "col" }, ""));
		for (let e of L.upcards) r.append(m("th", { scope: "col" }, Pe(e)));
		n.append(m("caption", {}, Ne[e]), m("thead", {}, r));
		let i = m("tbody");
		for (let [t, n] of Object.entries(L[e])) {
			let r = Number(t);
			if (e === "soft" && r === 12) continue;
			let a = m("tr", {}, m("th", { scope: "row" }, Q(e, r)));
			n.forEach((t, n) => {
				let i = L.upcards[n], o = L.indices.some((t) => t.kind === e && t.row === r && t.upcard === i), s = m("button", {
					type: "button",
					class: `bj-code bj-code-${t}${o ? " bj-has-index" : ""}`,
					"aria-label": `${Q(e, r)} against ${Pe(i)}: ${Me[t] ?? t}${o ? ", with an index play" : ""}`
				}, t);
				s.addEventListener("click", () => c(e, r, i, t)), a.append(m("td", {}, s));
			}), i.append(a);
		}
		n.append(i), t.append(n);
	}
	let n = m("ul", { class: "bj-legend" }, ...Object.entries(Me).map(([e, t]) => m("li", {}, m("span", { class: `bj-code bj-code-${e}` }, e), ` ${t}`)), m("li", {}, m("span", { class: "bj-code bj-has-index" }, ""), " A dot marks a square where the count can change the move")), r = L.rules, i = m("div", { class: "bj-reference" }, m("p", { class: "ag-muted" }, `Rules: ${r.decks} decks, dealer ${r.dealer_hits_soft_17 ? "hits" : "stands on"} soft 17, blackjack pays 3 to 2, double any two cards${r.double_after_split ? " and after splitting" : ""}, split to ${r.max_hands} hands, aces split once, ${r.late_surrender ? "late surrender" : "no surrender"}, dealer checks for blackjack.`), t, n), a = m("table", { class: "bj-index-table ag-numbers" });
	a.append(m("thead", {}, m("tr", {}, m("th", {}, "Hand"), m("th", {}, "Play"), m("th", {}, "Ours"), m("th", {}, "Books"))));
	let o = m("tbody");
	o.append(m("tr", {}, m("td", {}, "Dealer ace"), m("td", {}, "insure"), m("td", {}, q(L.insurance_index)), m("td", {}, "+3")));
	for (let e of L.indices) o.append(m("tr", {}, m("td", {}, `${Q(e.kind, e.row)} v ${Pe(e.upcard)}`), m("td", {}, G[e.at_or_above]), m("td", {}, q(e.index)), m("td", {}, q(e.published))));
	a.append(o);
	let s = m("div", { class: "bj-side" }, g("Square", e), g("Index plays", m("p", { class: "ag-muted" }, "An index play is a square where the count changes the best move, so when you are counting you make the play in this table once the true count reaches the index, and the chart move while it is below. I worked my numbers out from exact values, and the numbers from the counting books are next to them so you can compare."), a));
	function c(t, n, r, i) {
		let a = U(L, t, n, r), o = Math.max(...Object.values(a)), s = m("ul", { class: "bj-values ag-numbers" });
		for (let [e, t] of Object.entries(a).sort((e, t) => t[1] - e[1])) {
			let n = o - t;
			s.append(m("li", {}, `${e.charAt(0).toUpperCase()}${e.slice(1)}: ${q(t * 100, 1)}%${n > 0 ? ` (costs ${J(n)})` : " (best)"}`));
		}
		let c = L.indices.find((e) => e.kind === t && e.row === n && e.upcard === r);
		e.replaceChildren(m("p", {}, `${Q(t, n)} against ${K(r)}: ${Me[i] ?? i}.`), s, m("p", { class: "ag-muted" }, "This is the average result of each move per unit you bet, from a freshly shuffled shoe."), ...c ? [m("p", {}, `When you count, the move here changes to ${G[c.at_or_above]} once the true count is ${q(c.index)} or higher, since the two moves are worth the same at a true count of ${q(c.break_even, 1)}.`)] : []);
	}
	return {
		stage: i,
		side: s
	};
}
var Ie = "http://www.w3.org/2000/svg";
function $(e, t, n) {
	let r = document.createElementNS(Ie, e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, String(n));
	return n !== void 0 && (r.textContent = n), r;
}
function Le(e, t) {
	let n = e.length * 22 + 18, r = $("svg", {
		class: "ag-chart",
		viewBox: `0 0 340 ${n}`,
		role: "img"
	}), i = Math.max(...e.map((e) => Math.abs(e.value)), 1e-9);
	return r.append($("line", {
		x1: 215,
		y1: 0,
		x2: 215,
		y2: n - 16,
		stroke: "var(--ag-line)"
	})), e.forEach((e, t) => {
		let n = t * 22 + 2, a = Math.abs(e.value) / i * 65, o = e.value >= 0 ? 215 : 215 - a;
		r.append($("text", {
			x: 144,
			y: n + 14,
			"text-anchor": "end"
		}, e.label), $("rect", {
			x: o,
			y: n + 3,
			width: Math.max(1, a),
			height: 14,
			rx: 2,
			fill: e.value >= 0 ? "var(--ag-good)" : "var(--ag-bad)"
		}), $("text", {
			x: 338,
			y: n + 14,
			"text-anchor": "end"
		}, e.note));
	}), r.append($("text", {
		x: 215,
		y: n - 2,
		"text-anchor": "middle"
	}, `0 ${t}`)), r.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note}`).join(", ")), r;
}
function Re() {
	let e = new Map(Ae.map((e) => [e.method, e])), t = e.get("basic_flat"), n = e.get("count_spread"), r = [];
	if (t && n) {
		let e = (t.hands / 1e6).toFixed(1);
		r.push(m("p", {}, `If you play by the chart and bet the same every hand, this table keeps ${J(-t.units_per_100_hands / 100, 2)} of each starting bet over ${e} million hands, give or take ${J(2 * t.units_per_100_hands_se / 100, 2)}. If you also count the cards, bet between 1 and 8 units depending on the true count and use the index plays, it turns around to ${q(n.units_per_100_hands, 2)} units per 100 hands, which is a ${J(n.edge, 2)} edge for you on all the money you bet.`));
	}
	r.push(m("h4", {}, "Units won or lost per 100 hands, with every method playing the same shoes"), Le(Ae.map((e) => ({
		label: je[e.method] ?? e.method,
		value: e.units_per_100_hands,
		note: `${q(e.units_per_100_hands, 2)} u`
	})), "units")), t && r.push(m("h4", {}, "Your edge on a fixed bet, by the true count when the cards are dealt"), Le(t.by_true_count.filter((e) => e.share_of_hands >= .002).map((e) => ({
		label: `${e.true_count === -6 ? "≤ " : e.true_count === 8 ? "≥ " : ""}${q(e.true_count)} (${J(e.share_of_hands, 1)} of hands)`,
		value: e.edge,
		note: J(e.edge, 1)
	})), "edge"), m("p", { class: "ag-muted" }, "This is why counting works, since you only have the edge when the true count is high, and so that is when a counter raises the bet."));
	let i = L.indices.filter((e) => e.index === e.published).length;
	return {
		stage: m("div", { class: "bj-numbers" }, ...r),
		side: m("div", { class: "bj-side" }, g("How these were made", m("p", {}, "I worked the chart out from the exact expected value of every move under these rules instead of copying it, and a test checks it against the chart printed in the counting books, where every square agrees."), m("p", {}, `The index plays come from the same values worked out at each true count, and ${i} of the ${L.indices.length} match the books exactly, while the rest are within one or two.`), m("p", {}, `The simulation plays ${t ? (t.shoes / 1e6).toFixed(1) : "?"} million shoes per method, each one up to the cut card, and every method gets the same shoes, so the methods are compared on exactly the same cards.`)))
	};
}
// src/blackjack/view.ts
var ze = "blackjack", Be = "\n.ai-game--blackjack .bj-table {\n  display: flex; flex-direction: column; gap: 14px; padding: 14px; border-radius: var(--ag-radius);\n  background: radial-gradient(ellipse at 50% 0%, #1d5a48 0%, #123c31 70%); border: 1px solid #0d2b23; min-height: 300px;\n}\n.ai-game--blackjack .bj-cards { display: flex; flex-wrap: wrap; gap: 6px; }\n.ai-game--blackjack .bj-card { width: 60px; height: 84px; flex: none; filter: drop-shadow(0 2px 2px #0006); }\n.ai-game--blackjack .bj-hands { display: flex; flex-wrap: wrap; gap: 16px; }\n.ai-game--blackjack .bj-hand { padding: 6px; border-radius: var(--ag-radius); border: 2px solid transparent; }\n.ai-game--blackjack .bj-hand.bj-active { border-color: var(--ag-warn); }\n.ai-game--blackjack .bj-total { margin-top: 4px; color: #e9f3ee; font-weight: 600; }\n.ai-game--blackjack .bj-shoe { color: #b7d3c7; font-size: 13px; }\n.ai-game--blackjack .bj-feedback { min-height: 1.4em; }\n.ai-game--blackjack .bj-review-title { font-weight: 600; }\n.ai-game--blackjack .bj-review { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }\n.ai-game--blackjack .bj-good { color: var(--ag-good); }\n.ai-game--blackjack .bj-bad { color: var(--ag-bad); }\n.ai-game--blackjack .bj-controls { min-height: 40px; }\n.ai-game--blackjack .ag-button.bj-suggest { outline: 3px solid var(--ag-warn); outline-offset: 1px; }\n.ai-game--blackjack .bj-count-input { width: 6em; }\n.ai-game--blackjack .bj-check { display: flex; gap: 6px; align-items: flex-start; font-size: 14px; }\n.ai-game--blackjack .bj-side { display: flex; flex-direction: column; gap: var(--ag-gap); }\n.ai-game--blackjack .bj-stats { display: grid; grid-template-columns: auto 1fr; gap: 2px 10px; margin: 0; }\n.ai-game--blackjack .bj-stats dt { color: var(--ag-muted); }\n.ai-game--blackjack .bj-stats dd { margin: 0; text-align: right; }\n.ai-game--blackjack .bj-drill { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }\n.ai-game--blackjack .bj-drill-card .bj-card { width: 120px; height: 168px; }\n.ai-game--blackjack .bj-history { margin: 0; padding-left: 1.4em; }\n.ai-game--blackjack .bj-charts { display: flex; flex-wrap: wrap; gap: 14px; }\n.ai-game--blackjack .bj-chart { border-collapse: collapse; font-size: 12px; }\n.ai-game--blackjack .bj-chart caption { text-align: left; font-weight: 600; padding-bottom: 4px; }\n.ai-game--blackjack .bj-chart th { padding: 1px 4px; color: var(--ag-muted); font-weight: 400; }\n.ai-game--blackjack .bj-chart td { padding: 1px; }\n.ai-game--blackjack .bj-code {\n  display: inline-block; position: relative; width: 26px; height: 20px; padding: 0; border: 0; border-radius: 3px;\n  font: 600 11px/20px var(--ag-font); text-align: center; color: #0d141d; background: var(--ag-raised); cursor: pointer;\n}\n.ai-game--blackjack .bj-code-H { background: #e8e2d4; }\n.ai-game--blackjack .bj-code-S { background: #e0a43a; }\n.ai-game--blackjack .bj-code-D, .ai-game--blackjack .bj-code-Ds { background: #3fb59f; }\n.ai-game--blackjack .bj-code-P { background: #8fb5e4; }\n.ai-game--blackjack .bj-code-N { background: #4a5d72; color: #e4ebf3; }\n.ai-game--blackjack .bj-code-R, .ai-game--blackjack .bj-code-Rs, .ai-game--blackjack .bj-code-Rp { background: #c27bd6; }\n.ai-game--blackjack .bj-has-index::after {\n  content: \"\"; position: absolute; top: 2px; right: 2px; width: 5px; height: 5px; border-radius: 50%; background: #c23a4b;\n}\n.ai-game--blackjack .bj-legend { list-style: none; padding: 0; margin: 10px 0 0; display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 13px; }\n.ai-game--blackjack .bj-legend .bj-code { cursor: default; }\n.ai-game--blackjack .bj-values { margin: 0; padding-left: 1.2em; }\n.ai-game--blackjack .bj-index-table { border-collapse: collapse; font-size: 13px; }\n.ai-game--blackjack .bj-index-table th, .ai-game--blackjack .bj-index-table td { padding: 2px 6px; text-align: left; }\n.ai-game--blackjack .bj-numbers { display: flex; flex-direction: column; gap: 10px; }\n.ai-game--blackjack .bj-numbers h4 { margin: 6px 0 0; font-size: 14px; }\n.ai-game--blackjack .bj-numbers .ag-chart { max-width: 520px; }\n@container (max-width: 420px) {\n  .ai-game--blackjack .bj-card { width: 48px; height: 67px; }\n}\n", Ve = [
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
	s(e.ownerDocument, ze, Be);
	let t = _(e, ze), n = ke(e, t.live), r = be(t.live), i = null, a = null, o = "play", c = m("div", {
		class: "ag-tabs",
		role: "tablist"
	}), l = m("p", { class: "ag-muted" }, "Learn the best way to play each hand first, and then learn to count the cards.");
	t.top.append(c, l);
	function u(e) {
		o = e, r.stop();
		let s;
		s = e === "play" ? n : e === "drill" ? r : e === "chart" ? i ??= Fe() : a ??= Re(), t.stage.replaceChildren(s.stage), t.side.replaceChildren(s.side), c.replaceChildren(...Ve.map((e) => {
			let t = m("button", {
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
		r.stop(), e.ownerDocument.removeEventListener("keydown", d), v(e, ze);
	} };
}
// src/games/blackjack.ts
var Ue = u(ze, (e) => He(e));
export { Ue as mount };
