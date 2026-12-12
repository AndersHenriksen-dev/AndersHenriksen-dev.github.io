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
// src/shell/compat.ts
function r(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return r(t);
		return 0;
	}
	return e.x ?? 0;
}
function i(e, t, n, i, a, o) {
	let s = Math.max(0, Math.min(r(o), Math.abs(i) / 2, Math.abs(a) / 2));
	e.moveTo(t + s, n), e.arcTo(t + i, n, t + i, n + a, s), e.arcTo(t + i, n + a, t, n + a, s), e.arcTo(t, n + a, t, n, s), e.arcTo(t, n, t + i, n, s), e.closePath();
}
function a() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, a) {
		i(this, e, t, n, r, a);
	});
}
// src/shell/theme.ts
var o = "#3b74b8", s = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": o,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": o,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function c() {
	return Object.entries(s).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var l = `
.ai-game {
  ${c()}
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
function u(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function d(e) {
	u(e, "base", l);
}
// src/shell/mount.ts
var f = /* @__PURE__ */ new WeakMap();
function p(e, t) {
	let n = (e, n = {}) => {
		let r = f.get(e);
		if (r) return r;
		a(), d(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw m(e, t), t;
		}
		let o = { destroy: () => {
			i.destroy(), f.delete(e);
		} };
		return f.set(e, o), o;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function m(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function h(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function g(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (f.has(n) && h(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function _(t, n) {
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
function v(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/puzzle/tiles.ts
var y = [
	{
		name: "shape",
		kind: "ordered",
		size: 5,
		ordered: [
			1,
			2,
			3,
			4
		]
	},
	{
		name: "dot",
		kind: "ordered",
		size: 4,
		ordered: [
			1,
			2,
			3
		]
	},
	{
		name: "bars",
		kind: "ordered",
		size: 4,
		ordered: [
			0,
			1,
			2,
			3
		]
	},
	{
		name: "ticks",
		kind: "set",
		size: 16,
		ordered: []
	},
	{
		name: "corners",
		kind: "set",
		size: 16,
		ordered: []
	}
];
function b(e) {
	let t = y[e];
	if (t === void 0) throw RangeError(`no group ${e}`);
	return t;
}
function x(e, t, n) {
	let r = [...e];
	return r[t] = n, r;
}
function S(e, t) {
	return e.every((e, n) => e === t[n]);
}
// src/puzzle/explain.ts
var C = [
	"The outline",
	"The dot",
	"The bars",
	"The edge ticks",
	"The corner marks"
], w = [
	["gains a side at each step", "loses a side at each step"],
	["moves one place down at each step", "moves one place up at each step"],
	["gains a bar at each step", "loses a bar at each step"]
], T = [
	"Each row holds the same three outlines, in a different order.",
	"Each row puts the dot in the same three places, in a different order.",
	"Each row holds the same three numbers of bars, in a different order."
], E = {
	xor: "in the third tile are the ones in exactly one of the first two",
	or: "in the third tile are all the ones in either of the first two",
	and: "in the third tile are only the ones in both of the first two",
	rotate: "turn a quarter clockwise at each step"
};
function D(e, t) {
	let n = e.rules[t] ?? "constant", r = C[t] ?? b(t).name;
	if (n === "constant") return `${r} ${t < 3 ? "stays" : "stay"} the same along each row.`;
	if (n === "progression") {
		let n = e.context[0]?.[t] ?? 0, i = e.context[1]?.[t] ?? 0, [a, o] = w[t] ?? ["steps up", "steps down"];
		return `${r} ${i > n ? a : o}.`;
	}
	return n === "distribute_three" ? T[t] ?? `${r} spreads three values over each row.` : `${r} ${E[n] ?? n}.`;
}
function ee(e) {
	let t = e.rules.flatMap((t, n) => t === "constant" ? [] : [D(e, n)]), n = e.rules.flatMap((e, t) => e === "constant" ? [C[t]?.toLowerCase().slice(4) ?? ""] : []);
	return n.length > 0 && t.push(`Everything else (${n.join(", ")}) stays the same along each row.`), t;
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
function A(e) {
	var t = k(e, "string");
	return O(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function j(e, t, n) {
	return (t = A(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/puzzle/rng.ts
var M = class {
	constructor(e) {
		j(this, "state", void 0), this.state = e >>> 0;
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
}, te = [
	"constant",
	"progression",
	"distribute_three"
], ne = [
	"constant",
	"xor",
	"or",
	"and",
	"rotate"
];
function N(e) {
	return e.kind === "ordered" ? te : ne;
}
function P(e) {
	return (e << 1 | e >> 3) & 15;
}
function F(e, t, n) {
	if (e === "xor") return t ^ n;
	if (e === "or") return t | n;
	if (e === "and") return t & n;
	throw Error(`${e} is not a set operation`);
}
function I(e, t) {
	let n = e[t];
	if (n === void 0) throw RangeError(`no value ${t} in a row of ${e.length}`);
	return n;
}
function re(e, t) {
	return e.every((e) => I(e, 0) === I(e, 1) && I(e, 1) === I(e, 2)) && I(t, 0) === I(t, 1) ? I(t, 0) : null;
}
function ie(e, t, n) {
	let r = new Set(e.ordered);
	if ([...t.flat(), ...n].some((e) => !r.has(e))) return null;
	for (let e of [1, -1]) if (t.every((t) => I(t, 1) - I(t, 0) === e && I(t, 2) - I(t, 1) === e) && I(n, 1) - I(n, 0) === e && r.has(I(n, 1) + e)) return I(n, 1) + e;
	return null;
}
function ae(e, t, n) {
	let [r, i] = [t[0] ?? [], t[1] ?? []], a = new Set(r);
	if (a.size !== 3 || ![...a].every((t) => e.ordered.includes(t))) return null;
	let o = new Set(i);
	if (o.size !== a.size || ![...o].every((e) => a.has(e)) || I(n, 0) === I(n, 1) || !n.every((e) => a.has(e))) return null;
	let s = [...a].find((e) => !n.includes(e));
	return s === void 0 ? null : (/* @__PURE__ */ new Set([
		r.join(","),
		i.join(","),
		[
			I(n, 0),
			I(n, 1),
			s
		].join(",")
	])).size === 3 ? s : null;
}
function oe(e, t, n) {
	return t.every((t) => I(t, 2) === F(e, I(t, 0), I(t, 1))) ? F(e, I(n, 0), I(n, 1)) : null;
}
function se(e, t) {
	return e.every((e) => I(e, 1) === P(I(e, 0)) && I(e, 2) === P(I(e, 1))) && I(t, 1) === P(I(t, 0)) ? P(I(t, 1)) : null;
}
function ce(e, t, n) {
	if (n.length !== 8) throw RangeError(`a matrix has eight known cells, got ${n.length}`);
	if (!N(t).includes(e)) throw Error(`${e} does not apply to the ${t.kind} group ${t.name}`);
	let r = [n.slice(0, 3), n.slice(3, 6)], i = n.slice(6, 8);
	return e === "constant" ? re(r, i) : e === "progression" ? ie(t, r, i) : e === "distribute_three" ? ae(t, r, i) : e === "rotate" ? se(r, i) : oe(e, r, i);
}
function L(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of N(e)) {
		let i = ce(r, e, t);
		i !== null && n.set(r, i);
	}
	return n;
}
// src/puzzle/generator.ts
function R(e, t) {
	return `${e}/${t}`;
}
var z = {
	choiceGroups: 3,
	alternativeDraws: 16,
	maxAttempts: 2e3
};
function B(e = [
	1,
	2,
	3
], t = [], n = []) {
	return {
		ruleCounts: e,
		excluded: new Set(t),
		required: new Set(n)
	};
}
function V(e, t) {
	let n = t[e.below(t.length)];
	if (n === void 0) throw RangeError("pick from an empty list");
	return n;
}
function le(e, t) {
	let n = V(e, t.ruleCounts), r = new Set(e.sample([
		0,
		1,
		2,
		3,
		4
	], n)), i = [];
	for (let [n, a] of y.entries()) {
		if (!r.has(n)) {
			i.push("constant");
			continue;
		}
		let o = N(a).slice(1).filter((e) => !t.excluded.has(R(e, a.name)));
		if (o.length === 0) return null;
		i.push(V(e, o));
	}
	return i;
}
function H(e) {
	return e.length <= 1 ? [[...e]] : e.flatMap((t, n) => H([...e.slice(0, n), ...e.slice(n + 1)]).map((e) => [t, ...e]));
}
function U(e, t, n) {
	if (n === "constant") return [
		0,
		1,
		2
	].map(() => {
		let n = e.below(t.size);
		return [
			n,
			n,
			n
		];
	});
	if (n === "progression") {
		let n = e.below(2) === 0 ? 1 : -1, r = t.ordered, i = r.filter((e) => r.includes(e + n) && r.includes(e + 2 * n));
		return [
			0,
			1,
			2
		].map(() => {
			let t = V(e, i);
			return [
				t,
				t + n,
				t + 2 * n
			];
		});
	}
	if (n === "distribute_three") {
		let n = e.sample(t.ordered, 3);
		return e.sample(H(n), 3);
	}
	return n === "rotate" ? [
		0,
		1,
		2
	].map(() => {
		let t = e.below(16);
		return [
			t,
			P(t),
			P(P(t))
		];
	}) : [
		0,
		1,
		2
	].map(() => {
		let t = e.below(16), r = e.below(16);
		return [
			t,
			r,
			F(n, t, r)
		];
	});
}
function ue(e, t, n, r) {
	let i = L(e, n);
	return new Set(i.values()).size === 1 ? t === "constant" || i.size === 1 && i.has(t) && !r.excluded.has(R(t, e.name)) : !1;
}
function de(e, t, n, r) {
	for (let i = 0; i < z.alternativeDraws; i += 1) {
		let i = U(e, t, n)[2]?.[2];
		if (i !== void 0 && i !== r) return i;
	}
	return t.kind === "set" ? r ^ 1 << e.below(4) : (r + 1 + e.below(t.size - 1)) % t.size;
}
function fe(e, t, n) {
	let r = n.flatMap((e, t) => e === "constant" ? [] : [t]), i = n.flatMap((e, t) => e === "constant" ? [t] : []), a = [...e.shuffle(r), ...e.shuffle(i)].slice(0, z.choiceGroups), o = /* @__PURE__ */ new Map();
	for (let r of a) o.set(r, de(e, b(r), n[r] ?? "constant", t[r] ?? 0));
	let s = [];
	for (let e = 0; e < 1 << a.length; e += 1) {
		let n = t;
		a.forEach((t, r) => {
			e >> a.length - 1 - r & 1 && (n = x(n, t, o.get(t) ?? 0));
		}), s.push(n);
	}
	let c = e.shuffle(s);
	return {
		choices: c,
		answer: c.findIndex((e) => S(e, t))
	};
}
function pe(e) {
	let t = [];
	for (let n = 0; n < 3; n += 1) for (let r = 0; r < 3; r += 1) t.push(e.map((e) => e[n]?.[r] ?? 0));
	return t;
}
function me(e, t, n) {
	let r = le(e, n);
	if (r === null || n.required.size > 0 && !r.some((e, t) => n.required.has(R(e, b(t).name)))) return null;
	let i = y.map((t, n) => U(e, t, r[n] ?? "constant"));
	for (let [e, t] of y.entries()) {
		let a = (i[e] ?? []).flat().slice(0, 8);
		if (!ue(t, r[e] ?? "constant", a, n)) return null;
	}
	let a = pe(i), o = a[8];
	if (o === void 0) throw Error("a grid without a ninth tile");
	let s = fe(e, o, r);
	return {
		seed: t,
		context: a.slice(0, 8),
		choices: s.choices,
		answer: s.answer,
		rules: r
	};
}
function he(e, t) {
	let n = new M(e);
	for (let r = 1; r <= z.maxAttempts; r += 1) {
		let i = me(n, e, t);
		if (i !== null) return {
			puzzle: i,
			attempts: r
		};
	}
	throw Error(`no well-posed puzzle for seed ${e} in ${z.maxAttempts} attempts`);
}
function W(e, t) {
	return he(e, t).puzzle;
}
// src/shell/models.ts
var ge = class {
	constructor(e, t = (...e) => fetch(...e)) {
		j(this, "base", void 0), j(this, "fetcher", void 0), j(this, "manifestPromise", null), j(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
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
function _e(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/puzzle/sprites.ts
var G = {
	size: 48,
	stroke_radius: 1,
	sprites: {
		triangle: {
			segments: [
				[
					24,
					12,
					36,
					35
				],
				[
					36,
					35,
					12,
					35
				],
				[
					12,
					35,
					24,
					12
				]
			],
			discs: []
		},
		square: {
			segments: [
				[
					13,
					14,
					35,
					14
				],
				[
					35,
					14,
					35,
					36
				],
				[
					35,
					36,
					13,
					36
				],
				[
					13,
					36,
					13,
					14
				]
			],
			discs: []
		},
		pentagon: {
			segments: [
				[
					24,
					12,
					36.5,
					21
				],
				[
					36.5,
					21,
					31.5,
					35.5
				],
				[
					31.5,
					35.5,
					16.5,
					35.5
				],
				[
					16.5,
					35.5,
					11.5,
					21
				],
				[
					11.5,
					21,
					24,
					12
				]
			],
			discs: []
		},
		hexagon: {
			segments: [
				[
					37,
					25,
					30.5,
					36.5
				],
				[
					30.5,
					36.5,
					17.5,
					36.5
				],
				[
					17.5,
					36.5,
					11,
					25
				],
				[
					11,
					25,
					17.5,
					13.5
				],
				[
					17.5,
					13.5,
					30.5,
					13.5
				],
				[
					30.5,
					13.5,
					37,
					25
				]
			],
			discs: []
		},
		dot_top: {
			discs: [[
				24,
				19.5,
				3
			]],
			segments: []
		},
		dot_centre: {
			discs: [[
				24,
				26,
				3
			]],
			segments: []
		},
		dot_bottom: {
			discs: [[
				24,
				32,
				3
			]],
			segments: []
		},
		bar_centre: {
			segments: [[
				24,
				21,
				24,
				30
			]],
			discs: []
		},
		bar_inner_left: {
			segments: [[
				21,
				21,
				21,
				30
			]],
			discs: []
		},
		bar_inner_right: {
			segments: [[
				27,
				21,
				27,
				30
			]],
			discs: []
		},
		bar_outer_left: {
			segments: [[
				19,
				21,
				19,
				30
			]],
			discs: []
		},
		bar_outer_right: {
			segments: [[
				29,
				21,
				29,
				30
			]],
			discs: []
		},
		tick_top: {
			segments: [[
				24,
				1,
				24,
				7
			]],
			discs: []
		},
		tick_right: {
			segments: [[
				47,
				24,
				41,
				24
			]],
			discs: []
		},
		tick_bottom: {
			segments: [[
				24,
				47,
				24,
				41
			]],
			discs: []
		},
		tick_left: {
			segments: [[
				1,
				24,
				7,
				24
			]],
			discs: []
		},
		corner_top_left: {
			segments: [[
				1,
				9,
				9,
				1
			]],
			discs: []
		},
		corner_top_right: {
			segments: [[
				39,
				1,
				47,
				9
			]],
			discs: []
		},
		corner_bottom_right: {
			segments: [[
				47,
				39,
				39,
				47
			]],
			discs: []
		},
		corner_bottom_left: {
			segments: [[
				9,
				47,
				1,
				39
			]],
			discs: []
		}
	},
	groups: {
		shape: {
			kind: "ordered",
			values: [
				[],
				["triangle"],
				["square"],
				["pentagon"],
				["hexagon"]
			]
		},
		dot: {
			kind: "ordered",
			values: [
				[],
				["dot_top"],
				["dot_centre"],
				["dot_bottom"]
			]
		},
		bars: {
			kind: "ordered",
			values: [
				[],
				["bar_centre"],
				["bar_inner_left", "bar_inner_right"],
				[
					"bar_outer_left",
					"bar_centre",
					"bar_outer_right"
				]
			]
		},
		ticks: {
			kind: "set",
			bits: [
				"tick_top",
				"tick_right",
				"tick_bottom",
				"tick_left"
			]
		},
		corners: {
			kind: "set",
			bits: [
				"corner_top_left",
				"corner_top_right",
				"corner_bottom_right",
				"corner_bottom_left"
			]
		}
	}
};
function K(e) {
	let t = G.sprites[e];
	if (t === void 0) throw Error(`no sprite called ${e}`);
	return t;
}
function ve(e, t) {
	let n = y[e], r = n === void 0 ? void 0 : G.groups[n.name];
	if (n === void 0 || r === void 0) throw Error(`no sprites for group ${e}`);
	if (r.kind === "ordered" && r.values !== void 0) return r.values[t] ?? [];
	if (r.kind === "set" && r.bits !== void 0) return r.bits.filter((e, n) => t >> n & 1);
	throw Error(`group ${n.name} in the sprite file has neither values nor bits`);
}
function ye(e) {
	return e.flatMap((e, t) => ve(t, e).map(K));
}
// src/puzzle/raster.ts
function be(e, [t, n, r, i], a, o) {
	let s = r - t, c = i - n, l = s * s + c * c;
	for (let r = 0; r < a; r += 1) {
		let i = r + .5;
		for (let u = 0; u < a; u += 1) {
			let d = u + .5, f = Math.min(Math.max(((d - t) * s + (i - n) * c) / l, 0), 1), p = d - (t + f * s), m = i - (n + f * c);
			p * p + m * m <= o * o && (e[r * a + u] = 1);
		}
	}
}
function xe(e, [t, n, r], i) {
	for (let a = 0; a < i; a += 1) {
		let o = a + .5 - n;
		for (let n = 0; n < i; n += 1) {
			let s = n + .5 - t;
			s * s + o * o <= r * r && (e[a * i + n] = 1);
		}
	}
}
function Se(e) {
	let t = new Uint8Array(G.size * G.size), { segments: n, discs: r } = K(e);
	for (let e of n) be(t, e, G.size, G.stroke_radius);
	for (let e of r) xe(t, e, G.size);
	return t;
}
var Ce = /* @__PURE__ */ new Map();
function we(e) {
	let t = Ce.get(e);
	return t === void 0 && (t = Se(e), Ce.set(e, t)), t;
}
function Te(e) {
	let t = new Uint8Array(G.size * G.size);
	return e.forEach((e, n) => {
		for (let r of ve(n, e)) {
			let e = we(r);
			for (let n = 0; n < t.length; n += 1) t[n] = (t[n] ?? 0) | (e[n] ?? 0);
		}
	}), t;
}
function Ee(e) {
	return [...e.context, ...e.choices].map(Te);
}
// src/puzzle/modelsPanel.ts
var q = [{
	kind: "flat_cnn",
	label: "Whole-grid network",
	about: "looks at all nine tiles at once"
}, {
	kind: "row_relation",
	label: "Row-by-row network",
	about: "reads each row in the same way and compares the rows"
}];
function De(r) {
	let i = new ge(r), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = null, c = !1, l = e("div", { class: "pp-models" }), u = e("p", {
		class: "ag-muted",
		role: "status"
	}), d = e("span"), f = e("div", {
		class: "ag-meter",
		hidden: ""
	}, d), p = t("Ask the trained networks", () => void g(), { class: "ag-button ag-primary" }), m = n("The trained networks", l, p, f, u);
	function h(e) {
		return q.map(({ kind: t }) => `${e}-${t}`);
	}
	async function g() {
		if (s === null || c) return;
		let { regime: e } = s;
		c = !0, p.disabled = !0;
		try {
			let t = await i.manifest(), n = h(e).map((e) => t.models.find((t) => t.name === e));
			if (n.some((e) => e === void 0)) {
				u.textContent = "The networks for this set are still training, but you can try them on the New pairings tab now.";
				return;
			}
			let r = n.reduce((e, t) => e + (t?.bytes ?? 0), 0);
			u.textContent = `Downloading ${_e(r)}.`, f.hidden = !1;
			let o = 0, s = [];
			for (let [e, { kind: t, label: a }] of q.entries()) {
				let c = n[e];
				if (c === void 0) continue;
				let l = await i.load(c.name, async (e) => (await import("./chunks/infer-4u7HQAaH.js")).parseModel(t, e), (e) => {
					d.style.width = `${Math.round((o + e) / r * 100)}%`;
				});
				o += c.bytes;
				let u = c.settings ?? {};
				s.push({
					kind: t,
					label: a,
					model: l,
					accuracy: u.test_accuracy ?? 0,
					budget: u.budget ?? 0
				});
			}
			a.set(e, s), u.textContent = "";
		} catch (e) {
			u.textContent = e instanceof Error ? e.message : "The networks could not be loaded.", u.classList.add("ag-error");
		} finally {
			c = !1, f.hidden = !0, v();
		}
	}
	async function _(e, t) {
		let n = `${e.kind}|${t.seed}`, r = o.get(n);
		if (r !== void 0) return r;
		let { bestChoice: i, scorePuzzle: a } = await import("./chunks/infer-4u7HQAaH.js"), s = i(a(e.model, Ee(t)));
		return o.set(n, s), s;
	}
	function v() {
		if (s === null) return;
		let { regime: t, puzzle: n, open: r } = s, i = a.get(t);
		p.hidden = i !== void 0, p.disabled = c, i === void 0 ? l.replaceChildren(e("p", {}, "Two small networks, each made of about 87,000 numbers, learned these puzzles from a million examples, and they answer here in your browser once you have picked your own answer.")) : l.replaceChildren(...i.map((t) => {
			let i = q.find((e) => e.kind === t.kind)?.about ?? "", a = e("p", { class: "pp-pick" }, r ? "Thinking..." : "Answer first to see what it picks.");
			r && window.setTimeout(() => {
				_(t, n).then((e) => {
					if (s?.puzzle !== n) return;
					let t = e === n.answer;
					a.textContent = `It picks choice ${e + 1}, which is ${t ? "right" : "wrong"}.`, a.className = `pp-pick ${t ? "pp-good" : "pp-bad"}`;
				});
			}, 30);
			let o = `This is the best of my three training runs on practice puzzles, and it got ${Math.round(t.accuracy * 100)}% of this set's test puzzles right after training on ${t.budget.toLocaleString("en")} puzzles.`;
			return e("div", { class: "pp-model" }, e("p", {}, e("strong", {}, t.label), ` (${i})`), a, e("p", { class: "ag-muted" }, o));
		}));
	}
	return {
		element: m,
		show(e, t, n) {
			s = {
				regime: e,
				puzzle: t,
				open: n
			}, c || (u.textContent = "", u.classList.remove("ag-error")), v();
		}
	};
}
// src/puzzle/regimes.ts
var Oe = [
	R("progression", "dot"),
	R("distribute_three", "bars"),
	R("xor", "corners"),
	R("rotate", "ticks")
], ke = 2 ** 28, Ae = 2 ** 26, je = 2, Me = 1e4;
function J(e, t, n) {
	return {
		name: e,
		test: n,
		firstTestSeed: t * ke + je * Ae,
		testSize: Me
	};
}
var Y = {
	same: J("same", 0, B()),
	novel_pairs: J("novel_pairs", 1, B([
		1,
		2,
		3
	], [], [...Oe])),
	more_rules: J("more_rules", 2, B([3]))
};
// src/puzzle/ruleSearch.ts
function Ne(e, t) {
	if (e.length !== 8) throw RangeError(`a matrix has eight known tiles, got ${e.length}`);
	let n = [], r = [];
	if (y.forEach((t, i) => {
		let a = L(t, e.map((e) => e[i] ?? 0));
		n.push([...a.keys()]);
		let o = new Set(a.values());
		o.size === 1 && r.push(...o);
	}), r.length !== y.length) return {
		rules: n,
		predicted: null,
		matching: []
	};
	let i = r;
	return {
		rules: n,
		predicted: i,
		matching: t.flatMap((e, t) => S(e, i) ? [t] : [])
	};
}
function Pe(e) {
	return e.matching.length === 1 ? e.matching[0] ?? null : null;
}
// src/puzzle/svg.ts
var Fe = "http://www.w3.org/2000/svg";
function X(e, t) {
	let n = document.createElementNS(Fe, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function Z(e) {
	let t = G.size, n = X("svg", {
		viewBox: `0 0 ${t} ${t}`,
		class: "pp-tile",
		"aria-hidden": "true",
		focusable: "false"
	});
	if (e === null) {
		let e = X("text", {
			x: t / 2,
			y: t / 2,
			class: "pp-missing",
			"text-anchor": "middle",
			"dominant-baseline": "central"
		});
		return e.textContent = "?", n.append(e), n;
	}
	let r = X("g", {
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 2 * G.stroke_radius,
		"stroke-linecap": "round"
	}), i = X("g", { fill: "currentColor" });
	for (let { segments: t, discs: n } of ye(e)) {
		for (let [e, n, i, a] of t) r.append(X("line", {
			x1: e,
			y1: n,
			x2: i,
			y2: a
		}));
		for (let [e, t, r] of n) i.append(X("circle", {
			cx: e,
			cy: t,
			r
		}));
	}
	return n.append(r, i), n;
}
// src/puzzle/view.ts
var Q = "pattern-puzzles", $ = [
	{
		regime: "same",
		label: "Familiar",
		about: "These puzzles use any mix of one to three rules and are drawn in the same way as the puzzles the networks trained on."
	},
	{
		regime: "novel_pairs",
		label: "New pairings",
		about: "Each puzzle puts a rule on a part of the drawing that the networks never saw it on in training, such as a dot that moves, bars spread over a row, corner marks that combine or edge ticks that turn, so it tests whether they learned the rule itself or only the pairs they were shown."
	},
	{
		regime: "more_rules",
		label: "Three rules",
		about: "Three parts of the drawing change at once here, while the networks for this set only ever trained on puzzles where one or two parts change."
	}
], Ie = `
.ai-game--${Q} .pp-board { display: flex; flex-direction: column; gap: 14px; align-items: center; }
.ai-game--${Q} .pp-matrix {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: min(100%, 360px);
}
.ai-game--${Q} .pp-cell {
  aspect-ratio: 1; border: 1px solid var(--ag-line); border-radius: 6px; background: var(--ag-bg);
  color: var(--ag-ink); display: flex;
}
.ai-game--${Q} .pp-cell.pp-gap { border-style: dashed; border-color: var(--ag-accent-ink); }
.ai-game--${Q} .pp-tile { width: 100%; height: 100%; display: block; }
.ai-game--${Q} .pp-missing { fill: var(--ag-accent-ink); font: 600 20px var(--ag-font); }
.ai-game--${Q} .pp-choices {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: min(100%, 480px);
}
.ai-game--${Q} .pp-choice {
  display: flex; flex-direction: column; align-items: stretch; padding: 0 0 2px; border: 2px solid var(--ag-line);
  border-radius: 8px; background: var(--ag-bg); color: var(--ag-ink); cursor: pointer; touch-action: manipulation;
  font: inherit;
}
.ai-game--${Q} .pp-choice:hover:not(:disabled) { border-color: var(--ag-accent-ink); }
.ai-game--${Q} .pp-choice:disabled { cursor: default; }
.ai-game--${Q} .pp-choice .pp-tile { aspect-ratio: 1; height: auto; }
.ai-game--${Q} .pp-choice .pp-number { font-size: 12px; line-height: 1.2; color: var(--ag-muted); }
.ai-game--${Q} .pp-choice.pp-right { border-color: var(--ag-good); }
.ai-game--${Q} .pp-choice.pp-wrong { border-color: var(--ag-bad); }
.ai-game--${Q} .pp-choice.pp-faded { opacity: 0.45; }
.ai-game--${Q} .pp-verdict { min-height: 1.4em; font-weight: 600; text-align: center; }
.ai-game--${Q} .pp-verdict.pp-good { color: var(--ag-good); }
.ai-game--${Q} .pp-verdict.pp-bad { color: var(--ag-bad); }
.ai-game--${Q} .pp-model { display: flex; flex-direction: column; gap: 2px; }
.ai-game--${Q} .pp-pick { font-weight: 600; }
.ai-game--${Q} .pp-pick.pp-good { color: var(--ag-good); }
.ai-game--${Q} .pp-pick.pp-bad { color: var(--ag-bad); }
.ai-game--${Q} .pp-models { display: flex; flex-direction: column; gap: 10px; }
.ai-game--${Q} .pp-rules { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; }
`;
function Le(e) {
	return Math.floor(Math.random() * e);
}
function Re(r, i) {
	u(r.ownerDocument, Q, Ie);
	let a = _(r, Q), o = new Map($.map(({ regime: e }) => [e, {
		right: 0,
		tried: 0
	}])), s = "same", c = 0, l = W(Y.same.firstTestSeed, Y.same.test), d = null, f = !1, p = $.map((t) => e("button", {
		type: "button",
		class: "ag-tab",
		role: "tab",
		"aria-selected": "false"
	}, t.label)), m = e("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Puzzle set"
	}, ...p), h = t("Next puzzle", () => k(), { "aria-keyshortcuts": "N" }), y = t("Show the rules", () => {
		f = !0, j();
	});
	a.top.append(m, e("div", { class: "ag-row" }, y, h));
	let b = e("p", { class: "ag-muted" }), x = e("div", {
		class: "pp-matrix",
		role: "img"
	}), S = e("p", {
		class: "pp-verdict",
		"aria-hidden": "true"
	}), C = e("div", {
		class: "pp-choices",
		role: "group",
		"aria-label": "Answer choices, keys 1 to 8"
	});
	a.stage.append(b, e("div", { class: "pp-board" }, x, S, C));
	let w = e("div"), T = e("p", { class: "ag-numbers" }), E = e("p", { class: "ag-muted ag-numbers" }), D = De(i);
	a.side.append(n("The rules", w), D.element, n("This visit", T, E), n("How to play", e("p", {}, "Every row of the grid follows the same rules, so work out what the missing tile must look like and pick it from the eight choices below, by clicking it or by pressing 1 to 8. Press N for a new puzzle.")));
	function O(e) {
		if (d !== null) return;
		d = e;
		let t = o.get(s) ?? {
			right: 0,
			tried: 0
		};
		t.tried += 1, e === l.answer && (t.right += 1), o.set(s, t), a.live.textContent = e === l.answer ? "Right." : `Not this one. The answer is choice ${l.answer + 1}.`, j();
	}
	function k() {
		let { firstTestSeed: e, testSize: t, test: n } = Y[s];
		c = Le(t), l = W(e + c, n), d = null, f = !1, a.live.textContent = "New puzzle.", j();
	}
	function A(e) {
		s = e, k();
	}
	p.forEach((e, t) => {
		let n = $[t]?.regime ?? "same";
		e.addEventListener("click", () => A(n));
	});
	function j() {
		let t = $.find((e) => e.regime === s) ?? $[0];
		p.forEach((e, t) => e.setAttribute("aria-selected", String($[t]?.regime === s))), b.textContent = t?.about ?? "";
		let n = d !== null;
		if (x.setAttribute("aria-label", "A three by three grid of line drawings with the last tile missing."), x.replaceChildren(...l.context.map((t) => e("div", { class: "pp-cell" }, Z(t))), e("div", { class: "pp-cell pp-gap" }, Z(n ? l.choices[l.answer] ?? null : null))), C.replaceChildren(...l.choices.map((t, r) => {
			let i = ["pp-choice"];
			n && r === l.answer ? i.push("pp-right") : n && r === d ? i.push("pp-wrong") : n && i.push("pp-faded");
			let a = e("button", {
				type: "button",
				class: i.join(" "),
				"aria-label": `Choice ${r + 1}`
			}, Z(t), e("span", {
				class: "pp-number",
				"aria-hidden": "true"
			}, String(r + 1)));
			return a.disabled = n, a.addEventListener("click", () => O(r)), a;
		})), S.className = "pp-verdict", n ? d === l.answer ? (S.textContent = "Right.", S.classList.add("pp-good")) : (S.textContent = `Not this one. The answer is choice ${l.answer + 1}.`, S.classList.add("pp-bad")) : S.textContent = "", y.disabled = n || f, n || f) {
			let t = Pe(Ne(l.context, l.choices));
			w.replaceChildren(e("ul", { class: "pp-rules" }, ...ee(l).map((t) => e("li", {}, t))), e("p", { class: "ag-muted" }, t === null ? "A search that tries every rule on every part of the drawing does not find a single answer here." : `A search that tries every rule on every part of the drawing finds choice ${t + 1} and no other, which is how I check that each puzzle has exactly one answer.`));
		} else w.replaceChildren(e("p", { class: "ag-muted" }, "Pick an answer, or press Show the rules to see them before you answer."));
		D.show(s, l, n || f);
		let r = o.get(s) ?? {
			right: 0,
			tried: 0
		};
		T.textContent = `You have ${r.right} right out of ${r.tried} in the ${t?.label ?? ""} set.`, E.textContent = `This is puzzle ${(c + 1).toLocaleString("en")} of the ${Y[s].testSize.toLocaleString("en")} test puzzles in this set.`;
	}
	function M(e) {
		if (e.altKey || e.ctrlKey || e.metaKey || !r.contains(r.ownerDocument.activeElement) && !g(r)) return;
		let t = e.target;
		t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || (e.key >= "1" && e.key <= "8" ? (O(Number(e.key) - 1), e.preventDefault()) : (e.key === "n" || e.key === "N") && (k(), e.preventDefault()));
	}
	return r.ownerDocument.addEventListener("keydown", M), A("same"), { destroy() {
		r.ownerDocument.removeEventListener("keydown", M), v(r, Q);
	} };
}
// src/games/pattern-puzzles.ts
var ze = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Be = p(Q, (e, t) => Re(e, t.modelBase ?? ze));
export { Be as mount };
