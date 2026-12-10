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
function te(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/puzzle/tiles.ts
var _ = [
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
function v(e) {
	let t = _[e];
	if (t === void 0) throw RangeError(`no group ${e}`);
	return t;
}
function y(e, t, n) {
	let r = [...e];
	return r[t] = n, r;
}
function b(e, t) {
	return e.every((e, n) => e === t[n]);
}
// src/puzzle/explain.ts
var x = [
	"The outline",
	"The dot",
	"The bars",
	"The edge ticks",
	"The corner marks"
], S = [
	["gains a side at each step", "loses a side at each step"],
	["moves one place down at each step", "moves one place up at each step"],
	["gains a bar at each step", "loses a bar at each step"]
], C = [
	"Each row holds the same three outlines, in a different order.",
	"Each row puts the dot in the same three places, in a different order.",
	"Each row holds the same three numbers of bars, in a different order."
], w = {
	xor: "in the third tile are the ones in exactly one of the first two",
	or: "in the third tile are all the ones in either of the first two",
	and: "in the third tile are only the ones in both of the first two",
	rotate: "turn a quarter clockwise at each step"
};
function T(e, t) {
	let n = e.rules[t] ?? "constant", r = x[t] ?? v(t).name;
	if (n === "constant") return `${r} ${t < 3 ? "stays" : "stay"} the same along each row.`;
	if (n === "progression") {
		let n = e.context[0]?.[t] ?? 0, i = e.context[1]?.[t] ?? 0, [a, o] = S[t] ?? ["steps up", "steps down"];
		return `${r} ${i > n ? a : o}.`;
	}
	return n === "distribute_three" ? C[t] ?? `${r} spreads three values over each row.` : `${r} ${w[n] ?? n}.`;
}
function E(e) {
	let t = e.rules.flatMap((t, n) => t === "constant" ? [] : [T(e, n)]), n = e.rules.flatMap((e, t) => e === "constant" ? [x[t]?.toLowerCase().slice(4) ?? ""] : []);
	return n.length > 0 && t.push(`Everything else (${n.join(", ")}) stays the same along each row.`), t;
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
// src/puzzle/rng.ts
var j = class {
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
}, ne = [
	"constant",
	"progression",
	"distribute_three"
], re = [
	"constant",
	"xor",
	"or",
	"and",
	"rotate"
];
function M(e) {
	return e.kind === "ordered" ? ne : re;
}
function N(e) {
	return (e << 1 | e >> 3) & 15;
}
function P(e, t, n) {
	if (e === "xor") return t ^ n;
	if (e === "or") return t | n;
	if (e === "and") return t & n;
	throw Error(`${e} is not a set operation`);
}
function F(e, t) {
	let n = e[t];
	if (n === void 0) throw RangeError(`no value ${t} in a row of ${e.length}`);
	return n;
}
function ie(e, t) {
	return e.every((e) => F(e, 0) === F(e, 1) && F(e, 1) === F(e, 2)) && F(t, 0) === F(t, 1) ? F(t, 0) : null;
}
function ae(e, t, n) {
	let r = new Set(e.ordered);
	if ([...t.flat(), ...n].some((e) => !r.has(e))) return null;
	for (let e of [1, -1]) if (t.every((t) => F(t, 1) - F(t, 0) === e && F(t, 2) - F(t, 1) === e) && F(n, 1) - F(n, 0) === e && r.has(F(n, 1) + e)) return F(n, 1) + e;
	return null;
}
function oe(e, t, n) {
	let [r, i] = [t[0] ?? [], t[1] ?? []], a = new Set(r);
	if (a.size !== 3 || ![...a].every((t) => e.ordered.includes(t))) return null;
	let o = new Set(i);
	if (o.size !== a.size || ![...o].every((e) => a.has(e)) || F(n, 0) === F(n, 1) || !n.every((e) => a.has(e))) return null;
	let s = [...a].find((e) => !n.includes(e));
	return s === void 0 ? null : (/* @__PURE__ */ new Set([
		r.join(","),
		i.join(","),
		[
			F(n, 0),
			F(n, 1),
			s
		].join(",")
	])).size === 3 ? s : null;
}
function se(e, t, n) {
	return t.every((t) => F(t, 2) === P(e, F(t, 0), F(t, 1))) ? P(e, F(n, 0), F(n, 1)) : null;
}
function ce(e, t) {
	return e.every((e) => F(e, 1) === N(F(e, 0)) && F(e, 2) === N(F(e, 1))) && F(t, 1) === N(F(t, 0)) ? N(F(t, 1)) : null;
}
function le(e, t, n) {
	if (n.length !== 8) throw RangeError(`a matrix has eight known cells, got ${n.length}`);
	if (!M(t).includes(e)) throw Error(`${e} does not apply to the ${t.kind} group ${t.name}`);
	let r = [n.slice(0, 3), n.slice(3, 6)], i = n.slice(6, 8);
	return e === "constant" ? ie(r, i) : e === "progression" ? ae(t, r, i) : e === "distribute_three" ? oe(t, r, i) : e === "rotate" ? ce(r, i) : se(e, r, i);
}
function I(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of M(e)) {
		let i = le(r, e, t);
		i !== null && n.set(r, i);
	}
	return n;
}
// src/puzzle/generator.ts
function L(e, t) {
	return `${e}/${t}`;
}
var R = {
	choiceGroups: 3,
	alternativeDraws: 16,
	maxAttempts: 2e3
};
function z(e = [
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
function B(e, t) {
	let n = t[e.below(t.length)];
	if (n === void 0) throw RangeError("pick from an empty list");
	return n;
}
function V(e, t) {
	let n = B(e, t.ruleCounts), r = new Set(e.sample([
		0,
		1,
		2,
		3,
		4
	], n)), i = [];
	for (let [n, a] of _.entries()) {
		if (!r.has(n)) {
			i.push("constant");
			continue;
		}
		let o = M(a).slice(1).filter((e) => !t.excluded.has(L(e, a.name)));
		if (o.length === 0) return null;
		i.push(B(e, o));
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
			let t = B(e, i);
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
			N(t),
			N(N(t))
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
			P(n, t, r)
		];
	});
}
function W(e, t, n, r) {
	let i = I(e, n);
	return new Set(i.values()).size === 1 ? t === "constant" || i.size === 1 && i.has(t) && !r.excluded.has(L(t, e.name)) : !1;
}
function ue(e, t, n, r) {
	for (let i = 0; i < R.alternativeDraws; i += 1) {
		let i = U(e, t, n)[2]?.[2];
		if (i !== void 0 && i !== r) return i;
	}
	return t.kind === "set" ? r ^ 1 << e.below(4) : (r + 1 + e.below(t.size - 1)) % t.size;
}
function de(e, t, n) {
	let r = n.flatMap((e, t) => e === "constant" ? [] : [t]), i = n.flatMap((e, t) => e === "constant" ? [t] : []), a = [...e.shuffle(r), ...e.shuffle(i)].slice(0, R.choiceGroups), o = /* @__PURE__ */ new Map();
	for (let r of a) o.set(r, ue(e, v(r), n[r] ?? "constant", t[r] ?? 0));
	let s = [];
	for (let e = 0; e < 1 << a.length; e += 1) {
		let n = t;
		a.forEach((t, r) => {
			e >> a.length - 1 - r & 1 && (n = y(n, t, o.get(t) ?? 0));
		}), s.push(n);
	}
	let c = e.shuffle(s);
	return {
		choices: c,
		answer: c.findIndex((e) => b(e, t))
	};
}
function fe(e) {
	let t = [];
	for (let n = 0; n < 3; n += 1) for (let r = 0; r < 3; r += 1) t.push(e.map((e) => e[n]?.[r] ?? 0));
	return t;
}
function pe(e, t, n) {
	let r = V(e, n);
	if (r === null || n.required.size > 0 && !r.some((e, t) => n.required.has(L(e, v(t).name)))) return null;
	let i = _.map((t, n) => U(e, t, r[n] ?? "constant"));
	for (let [e, t] of _.entries()) {
		let a = (i[e] ?? []).flat().slice(0, 8);
		if (!W(t, r[e] ?? "constant", a, n)) return null;
	}
	let a = fe(i), o = a[8];
	if (o === void 0) throw Error("a grid without a ninth tile");
	let s = de(e, o, r);
	return {
		seed: t,
		context: a.slice(0, 8),
		choices: s.choices,
		answer: s.answer,
		rules: r
	};
}
function me(e, t) {
	let n = new j(e);
	for (let r = 1; r <= R.maxAttempts; r += 1) {
		let i = pe(n, e, t);
		if (i !== null) return {
			puzzle: i,
			attempts: r
		};
	}
	throw Error(`no well-posed puzzle for seed ${e} in ${R.maxAttempts} attempts`);
}
function G(e, t) {
	return me(e, t).puzzle;
}
// src/puzzle/regimes.ts
var he = [
	L("progression", "dot"),
	L("distribute_three", "bars"),
	L("xor", "corners"),
	L("rotate", "ticks")
], ge = 2 ** 28, _e = 2 ** 26, ve = 2, ye = 1e4;
function K(e, t, n) {
	return {
		name: e,
		test: n,
		firstTestSeed: t * ge + ve * _e,
		testSize: ye
	};
}
var q = {
	same: K("same", 0, z()),
	novel_pairs: K("novel_pairs", 1, z([
		1,
		2,
		3
	], [], [...he])),
	more_rules: K("more_rules", 2, z([3]))
};
// src/puzzle/ruleSearch.ts
function be(e, t) {
	if (e.length !== 8) throw RangeError(`a matrix has eight known tiles, got ${e.length}`);
	let n = [], r = [];
	if (_.forEach((t, i) => {
		let a = I(t, e.map((e) => e[i] ?? 0));
		n.push([...a.keys()]);
		let o = new Set(a.values());
		o.size === 1 && r.push(...o);
	}), r.length !== _.length) return {
		rules: n,
		predicted: null,
		matching: []
	};
	let i = r;
	return {
		rules: n,
		predicted: i,
		matching: t.flatMap((e, t) => b(e, i) ? [t] : [])
	};
}
function xe(e) {
	return e.matching.length === 1 ? e.matching[0] ?? null : null;
}
// src/puzzle/sprites.ts
var J = {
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
function Se(e) {
	let t = J.sprites[e];
	if (t === void 0) throw Error(`no sprite called ${e}`);
	return t;
}
function Y(e, t) {
	let n = _[e], r = n === void 0 ? void 0 : J.groups[n.name];
	if (n === void 0 || r === void 0) throw Error(`no sprites for group ${e}`);
	if (r.kind === "ordered" && r.values !== void 0) return r.values[t] ?? [];
	if (r.kind === "set" && r.bits !== void 0) return r.bits.filter((e, n) => t >> n & 1);
	throw Error(`group ${n.name} in the sprite file has neither values nor bits`);
}
function Ce(e) {
	return e.flatMap((e, t) => Y(t, e).map(Se));
}
// src/puzzle/svg.ts
var we = "http://www.w3.org/2000/svg";
function X(e, t) {
	let n = document.createElementNS(we, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function Z(e) {
	let t = J.size, n = X("svg", {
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
		"stroke-width": 2 * J.stroke_radius,
		"stroke-linecap": "round"
	}), i = X("g", { fill: "currentColor" });
	for (let { segments: t, discs: n } of Ce(e)) {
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
		about: "Any mix of one to three rules, drawn the same way as the puzzles the models trained on."
	},
	{
		regime: "novel_pairs",
		label: "New pairings",
		about: "Each puzzle uses a rule on a part it was never paired with in training: a moving dot, spread bars, corner marks that combine, or ticks that turn."
	},
	{
		regime: "more_rules",
		label: "Three rules",
		about: "Three parts change at once. The models in this regime trained on puzzles with one or two."
	}
], Te = `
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
.ai-game--${Q} .pp-rules { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; }
`;
function Ee(e) {
	return Math.floor(Math.random() * e);
}
function De(e) {
	s(e.ownerDocument, Q, Te);
	let t = g(e, Q), n = new Map($.map(({ regime: e }) => [e, {
		right: 0,
		tried: 0
	}])), r = "same", i = 0, a = G(q.same.firstTestSeed, q.same.test), o = null, c = !1, l = $.map((e) => p("button", {
		type: "button",
		class: "ag-tab",
		role: "tab",
		"aria-selected": "false"
	}, e.label)), u = p("div", {
		class: "ag-tabs",
		role: "tablist",
		"aria-label": "Puzzle set"
	}, ...l), d = m("Next puzzle", () => T(), { "aria-keyshortcuts": "N" }), f = m("Show the rules", () => {
		c = !0, O();
	});
	t.top.append(u, p("div", { class: "ag-row" }, f, d));
	let _ = p("p", { class: "ag-muted" }), v = p("div", {
		class: "pp-matrix",
		role: "img"
	}), y = p("p", {
		class: "pp-verdict",
		"aria-hidden": "true"
	}), b = p("div", {
		class: "pp-choices",
		role: "group",
		"aria-label": "Answer choices, keys 1 to 8"
	});
	t.stage.append(_, p("div", { class: "pp-board" }, v, y, b));
	let x = p("div"), S = p("p", { class: "ag-numbers" }), C = p("p", { class: "ag-muted ag-numbers" });
	t.side.append(h("The rules", x), h("This visit", S, C), h("How to play", p("p", {}, "Each row follows the same rules. Work out the missing tile and pick it from the eight below, or press 1 to 8.")));
	function w(e) {
		if (o !== null) return;
		o = e;
		let i = n.get(r) ?? {
			right: 0,
			tried: 0
		};
		i.tried += 1, e === a.answer && (i.right += 1), n.set(r, i), t.live.textContent = e === a.answer ? "Right." : `Not this one. The answer is choice ${a.answer + 1}.`, O();
	}
	function T() {
		let { firstTestSeed: e, testSize: n, test: s } = q[r];
		i = Ee(n), a = G(e + i, s), o = null, c = !1, t.live.textContent = "New puzzle.", O();
	}
	function D(e) {
		r = e, T();
	}
	l.forEach((e, t) => {
		let n = $[t]?.regime ?? "same";
		e.addEventListener("click", () => D(n));
	});
	function O() {
		let e = $.find((e) => e.regime === r) ?? $[0];
		l.forEach((e, t) => e.setAttribute("aria-selected", String($[t]?.regime === r))), _.textContent = e?.about ?? "";
		let t = o !== null;
		if (v.setAttribute("aria-label", "A three by three grid of line drawings; the last tile is missing."), v.replaceChildren(...a.context.map((e) => p("div", { class: "pp-cell" }, Z(e))), p("div", { class: "pp-cell pp-gap" }, Z(t ? a.choices[a.answer] ?? null : null))), b.replaceChildren(...a.choices.map((e, n) => {
			let r = ["pp-choice"];
			t && n === a.answer ? r.push("pp-right") : t && n === o ? r.push("pp-wrong") : t && r.push("pp-faded");
			let i = p("button", {
				type: "button",
				class: r.join(" "),
				"aria-label": `Choice ${n + 1}`
			}, Z(e), p("span", {
				class: "pp-number",
				"aria-hidden": "true"
			}, String(n + 1)));
			return i.disabled = t, i.addEventListener("click", () => w(n)), i;
		})), y.className = "pp-verdict", t ? o === a.answer ? (y.textContent = "Right.", y.classList.add("pp-good")) : (y.textContent = `Not this one. The answer is choice ${a.answer + 1}.`, y.classList.add("pp-bad")) : y.textContent = "", f.disabled = t || c, t || c) {
			let e = xe(be(a.context, a.choices));
			x.replaceChildren(p("ul", { class: "pp-rules" }, ...E(a).map((e) => p("li", {}, e))), p("p", { class: "ag-muted" }, e === null ? "The rule search finds no single answer here." : `A search that tries every rule on every part finds choice ${e + 1}, and no other.`));
		} else x.replaceChildren(p("p", { class: "ag-muted" }, "Pick an answer, or press Show the rules."));
		let s = n.get(r) ?? {
			right: 0,
			tried: 0
		};
		S.textContent = `${e?.label ?? ""}: ${s.right} right out of ${s.tried}.`, C.textContent = `Puzzle ${(i + 1).toLocaleString("en")} of ${q[r].testSize.toLocaleString("en")} in this set.`;
	}
	function k(t) {
		if (t.altKey || t.ctrlKey || t.metaKey || !e.contains(e.ownerDocument.activeElement) && !ee(e)) return;
		let n = t.target;
		n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement || (t.key >= "1" && t.key <= "8" ? (w(Number(t.key) - 1), t.preventDefault()) : (t.key === "n" || t.key === "N") && (T(), t.preventDefault()));
	}
	return e.ownerDocument.addEventListener("keydown", k), D("same"), { destroy() {
		e.ownerDocument.removeEventListener("keydown", k), te(e, Q);
	} };
}
// src/games/pattern-puzzles.ts
var Oe = u(Q, (e) => De(e));
export { Oe as mount };
