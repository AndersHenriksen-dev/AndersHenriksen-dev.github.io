// ../shared/levels/race.xsb?raw
var e = class {
	state;
	constructor(e) {
		this.state = e >>> 0;
	}
	next() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state;
		return e = Math.imul(e ^ e >>> 15, e | 1), e = e + Math.imul(e ^ e >>> 7, e | 61) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	}
	below(e) {
		return Math.floor(this.next() * e);
	}
}, t = [
	"u",
	"d",
	"l",
	"r"
];
function n(e, t) {
	switch (t) {
		case "u": return -e.width;
		case "d": return e.width;
		case "l": return -1;
		case "r": return 1;
	}
}
function r(e, r, i) {
	let a = /* @__PURE__ */ new Set([i]), o = [i];
	for (; o.length;) {
		let i = o.pop();
		for (let s of t) {
			let t = i + n(e, s);
			a.has(t) || e.walls[t] || r.has(t) || (a.add(t), o.push(t));
		}
	}
	return a;
}
function i(e, t, r) {
	let i = n(e, r), a = t.player + i;
	if (e.walls[a]) return null;
	if (!t.boxes.includes(a)) return {
		state: {
			player: a,
			boxes: t.boxes
		},
		pushed: !1
	};
	let o = a + i;
	return e.walls[o] || t.boxes.includes(o) ? null : {
		state: {
			player: a,
			boxes: t.boxes.map((e) => e === a ? o : e).sort((e, t) => e - t)
		},
		pushed: !0
	};
}
function a(e, t) {
	return t.boxes.every((t) => e.goals[t] === 1);
}
function o(e) {
	return e === "u" || e === "d" || e === "l" || e === "r";
}
// src/sokoban/generator.ts
function s(e, t, n, r, i) {
	let a = Math.floor(t / 2), o = Math.floor(e / 2), s = /* @__PURE__ */ new Set([a * e + o]), c = [
		[-1, 0],
		[1, 0],
		[0, -1],
		[0, 1]
	], [l, u] = c[i.below(4)];
	for (let d = 0; d < n * 20 && !(s.size >= n); d++) i.next() < r && ([l, u] = c[i.below(4)]), a + l >= 1 && a + l <= t - 2 && o + u >= 1 && o + u <= e - 2 ? (a += l, o += u, s.add(a * e + o)) : [l, u] = c[i.below(4)];
	return [...s].sort((e, t) => e - t);
}
function c(e, t, n) {
	let r = [];
	for (let i = 0; i < t; i++) r.push(e.splice(n.below(e.length), 1)[0]);
	return r;
}
function l(e, i, a) {
	let o = new Set(i), s = r(e, o, a), c = [], l = i.map((e, t) => [t, e]).sort((e, t) => e[1] - t[1]);
	for (let [r, i] of l) for (let a of t) {
		let t = n(e, a);
		s.has(i + t) && !e.walls[i + 2 * t] && !o.has(i + 2 * t) && c.push([r, t]);
	}
	return c;
}
function u(e, t, n) {
	return Math.abs(Math.floor(t / e) - Math.floor(n / e)) + Math.abs(t % e - n % e);
}
function d(e, t, n, r, i) {
	let a = [...t], o = [], s = {
		player: n,
		boxes: [...a].sort((e, t) => e - t)
	}, c = 0, d = 0, f = -1;
	for (let p = 0; p < r; p++) {
		let r = l(e, a, n);
		if (!r.length) {
			let e = o.pop();
			if (e === void 0) break;
			[a, n, d, f] = e;
			continue;
		}
		o.push([
			[...a],
			n,
			d,
			f
		]);
		let [p, m] = r[i.below(r.length)];
		p !== f && (d += 1, f = p), n = a[p] + 2 * m, a[p] += m;
		let h = 0;
		a.forEach((n, r) => h += u(e.width, n, t[r]));
		let g = Math.min(d, 2 * t.length) * h;
		g > c && (s = {
			player: n,
			boxes: [...a].sort((e, t) => e - t)
		}, c = g);
	}
	return s;
}
function f(e, t, n) {
	let r = e * t, i = new Uint8Array(r);
	for (let e of n) i[e] = 1;
	let a = [
		[-1, -1],
		[-1, 0],
		[-1, 1],
		[0, -1],
		[0, 1],
		[1, -1],
		[1, 0],
		[1, 1]
	], o = new Uint8Array(r);
	for (let t of n) {
		let n = Math.floor(t / e), r = t % e;
		for (let [t, s] of a) {
			let a = (n + t) * e + r + s;
			i[a] || (o[a] = 1);
		}
	}
	let s = new Uint8Array(r), c = [];
	for (let n = 0; n < r; n++) {
		let r = Math.floor(n / e), a = n % e;
		r !== 0 && r !== t - 1 && a !== 0 && a !== e - 1 || o[n] || i[n] || (s[n] = 1, c.push(n));
	}
	for (; c.length;) {
		let n = c.pop(), r = Math.floor(n / e), l = n % e;
		for (let [n, u] of [
			a[1],
			a[3],
			a[4],
			a[6]
		]) {
			let a = r + n, d = l + u, f = a * e + d;
			a >= 0 && a < t && d >= 0 && d < e && !s[f] && !o[f] && !i[f] && (s[f] = 1, c.push(f));
		}
	}
	let l = new Uint8Array(r);
	for (let e = 0; e < r; e++) l[e] = +(!i[e] && !s[e]);
	return l;
}
function p(t) {
	let { width: n, height: r } = t, i = t.attempts ?? 50, o = new e(t.seed);
	for (let e = 0; e < i; e++) {
		let e = s(n, r, t.floorCells, t.turnChance, o);
		if (e.length < t.boxes + 3) continue;
		let i = [...e], l = c(i, t.boxes, o), u = i[o.below(i.length)], p = new Uint8Array(n * r);
		for (let e of l) p[e] = 1;
		let m = new Uint8Array(n * r);
		for (let t of e) m[t] = 1;
		let h = {
			width: n,
			height: r,
			walls: f(n, r, e),
			goals: p,
			inside: m,
			title: ""
		}, g = d(h, l, u, t.pulls, o);
		if (!a(h, g)) return {
			level: h,
			start: g
		};
	}
	throw Error(`No usable level in ${i} attempts with these settings.`);
}
// src/sokoban/level.ts
var m = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e;
	}
}, h = /* @__PURE__ */ new Set([
	.../* @__PURE__ */ new Set([
		" ",
		"-",
		"_"
	]),
	"#",
	".",
	"$",
	"*",
	"@",
	"+"
]);
function g(e) {
	let t = e.split("\n").map((e) => e.replace(/\r$/, ""));
	for (; t.length && !t[0].trim();) t.shift();
	for (; t.length && !t[t.length - 1].trim();) t.pop();
	if (!t.length) throw new m("empty", "The level has no rows.");
	let n = Math.max(...t.map((e) => e.length));
	return t.map((e) => e.padEnd(n, " "));
}
function _(e, t) {
	let n = e.length, r = e[0].length, i = new Uint8Array(r * n);
	i[t] = 1;
	let a = [t];
	for (; a.length;) {
		let t = a.pop(), o = Math.floor(t / r), s = t % r;
		if (o === 0 || o === n - 1 || s === 0 || s === r - 1) throw new m("not-enclosed", "The player can walk off the board: the walls do not close.");
		for (let n of [
			t - r,
			t + r,
			t - 1,
			t + 1
		]) {
			let t = Math.floor(n / r), o = n % r;
			!i[n] && e[t][o] !== "#" && (i[n] = 1, a.push(n));
		}
	}
	return i;
}
function v(e, t = "") {
	let n = g(e), r = n[0].length, i = n.length, a = r * i, o = new Uint8Array(a), s = new Uint8Array(a), c = [], l = [], u = 0;
	if (n.forEach((e, t) => {
		[...e].forEach((e, n) => {
			let i = t * r + n;
			if (!h.has(e)) throw new m("unknown-char", `Unknown character "${e}" at row ${t + 1}, column ${n + 1}.`);
			e === "#" && (o[i] = 1), (e === "." || e === "*" || e === "+") && (s[i] = 1, u += 1), (e === "$" || e === "*") && c.push(i), (e === "@" || e === "+") && l.push(i);
		});
	}), !l.length) throw new m("no-player", "The level has no player.");
	if (l.length > 1) throw new m("multiple-players", `The level has ${l.length} players.`);
	if (!c.length) throw new m("no-boxes", "The level has no boxes.");
	if (c.length !== u) throw new m("box-goal-mismatch", `The level has ${c.length} boxes and ${u} goals.`);
	let d = _(n, l[0]);
	for (let e = 0; e < a; e++) if ((s[e] || c.includes(e)) && !d[e]) throw new m("outside-object", "A box or goal is outside the walls the player can reach.");
	return {
		level: {
			width: r,
			height: i,
			walls: o,
			goals: s,
			inside: d,
			title: t
		},
		start: {
			player: l[0],
			boxes: c.sort((e, t) => e - t)
		}
	};
}
function ee(e, t) {
	let n = new Set(t.boxes), r = [];
	for (let i = 0; i < e.height; i++) {
		let a = "";
		for (let r = 0; r < e.width; r++) {
			let o = i * e.width + r, s = e.goals[o] === 1;
			e.walls[o] ? a += "#" : n.has(o) ? a += s ? "*" : "$" : o === t.player ? a += s ? "+" : "@" : a += s ? "." : " ";
		}
		r.push(a.trimEnd());
	}
	for (; r.length && !r[0];) r.shift();
	for (; r.length && !r[r.length - 1];) r.pop();
	return r.join("\n");
}
function y(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split("\n").map((e) => e.replace(/\r$/, "")), ""]) if (i.startsWith(";")) !n.length && !r && (r = i.slice(1).trim());
	else if (i.trim()) n.push(i);
	else if (n.length) {
		try {
			t.push(v(n.join("\n"), r));
		} catch (e) {
			throw e instanceof m ? new m(e.code, `Level ${t.length + 1} "${r}": ${e.message}`) : e;
		}
		n = [], r = "";
	} else r = "";
	return t;
}
// src/shell/dom.ts
function b(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function x(e, t, n = {}) {
	let r = b("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var te = 0;
function S(e) {
	return te += 1, `${e}-${te}`;
}
function C(e, t, n, r) {
	let i = S("ag-field"), a = b("input", {
		id: i,
		type: "number",
		inputmode: "numeric",
		min: String(n),
		max: String(r),
		step: "1",
		value: String(t)
	});
	return {
		wrap: b("div", { class: "ag-field" }, b("label", { for: i }, e), a),
		input: a
	};
}
function w(e, ...t) {
	return b("section", { class: "ag-panel" }, b("h3", { class: "ag-panel-title" }, e), ...t);
}
function ne(e, t) {
	return b("div", { class: "ag-stat" }, b("strong", {}, e), b("span", {}, t));
}
function T(e, ...t) {
	return b("figure", { class: "ag-figure" }, b("h4", { class: "ag-figure-title" }, e), ...t);
}
// src/shell/theme.ts
var re = "#3b74b8", ie = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": re,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": re,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function ae() {
	return Object.entries(ie).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var oe = `
.ai-game {
  ${ae()}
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
@container (min-width: 760px) {
  .ai-game .ag-main { grid-template-columns: minmax(0, 1fr) 320px; align-items: start; }
}
`;
function se(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function ce(e) {
	se(e, "base", oe);
}
// src/shell/mount.ts
var E = /* @__PURE__ */ new WeakMap();
function le(e, t) {
	let n = (e, n = {}) => {
		let r = E.get(e);
		if (r) return r;
		ce(e.ownerDocument);
		let i = t(e, n), a = { destroy: () => {
			i.destroy(), E.delete(e);
		} };
		return E.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function ue(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function de(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (E.has(n) && ue(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function fe(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: b("div", { class: "ag-top" }),
		stage: b("div", { class: "ag-stage" }),
		side: b("div", { class: "ag-side" }),
		wide: b("div", { class: "ag-wide" }),
		live: b("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, b("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function pe(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/lab/editor-grid.ts
var me = [
	{
		id: "wall",
		name: "Wall"
	},
	{
		id: "floor",
		name: "Floor"
	},
	{
		id: "goal",
		name: "Goal"
	},
	{
		id: "box",
		name: "Box"
	},
	{
		id: "player",
		name: "Player"
	},
	{
		id: "erase",
		name: "Erase"
	}
], D = {
	terrain: "empty",
	goal: !1,
	thing: "none"
}, O = class e {
	width;
	height;
	cells;
	constructor(e, t, n) {
		this.width = e, this.height = t, this.cells = n;
	}
	static room(t, n) {
		let r = [];
		for (let e = 0; e < n; e++) for (let i = 0; i < t; i++) {
			let a = e === 0 || i === 0 || e === n - 1 || i === t - 1;
			r.push({
				terrain: a ? "wall" : "floor",
				goal: !1,
				thing: "none"
			});
		}
		return new e(t, n, r);
	}
	static fromPuzzle({ level: t, start: n }) {
		let r = new Set(n.boxes), i = [];
		for (let e = 0; e < t.width * t.height; e++) {
			let a = t.walls[e] ? "wall" : t.inside[e] ? "floor" : "empty", o = r.has(e) ? "box" : e === n.player ? "player" : "none";
			i.push({
				terrain: a,
				goal: t.goals[e] === 1,
				thing: o
			});
		}
		return new e(t.width, t.height, i);
	}
	cell(e) {
		return this.cells[e] ?? D;
	}
	paint(e, t) {
		let n = this.cells[e];
		if (n === void 0) return !1;
		let r;
		switch (t) {
			case "wall":
				r = {
					terrain: "wall",
					goal: !1,
					thing: "none"
				};
				break;
			case "floor":
				r = {
					terrain: "floor",
					goal: !1,
					thing: "none"
				};
				break;
			case "erase":
				r = D;
				break;
			case "goal":
				r = {
					terrain: "floor",
					goal: !0,
					thing: n.terrain === "floor" ? n.thing : "none"
				};
				break;
			case "box":
				r = {
					terrain: "floor",
					goal: n.terrain === "floor" && n.goal,
					thing: "box"
				};
				break;
			case "player": r = {
				terrain: "floor",
				goal: n.terrain === "floor" && n.goal,
				thing: "player"
			};
		}
		return r.terrain === n.terrain && r.goal === n.goal && r.thing === n.thing ? !1 : (r.thing === "player" && (this.cells = this.cells.map((e) => e.thing === "player" ? {
			...e,
			thing: "none"
		} : e)), this.cells[e] = r, !0);
	}
	resize(e, t) {
		let n = [];
		for (let r = 0; r < t; r++) for (let t = 0; t < e; t++) n.push(r < this.height && t < this.width ? this.cell(r * this.width + t) : D);
		this.width = e, this.height = t, this.cells = n;
	}
	toText() {
		let e = [];
		for (let t = 0; t < this.height; t++) {
			let n = "";
			for (let e = 0; e < this.width; e++) n += he(this.cell(t * this.width + e));
			e.push(n.trimEnd());
		}
		return e.join("\n");
	}
	validate(e = "") {
		try {
			return {
				ok: !0,
				puzzle: v(this.toText(), e)
			};
		} catch (e) {
			return e instanceof m ? {
				ok: !1,
				code: e.code,
				message: e.message
			} : {
				ok: !1,
				code: "unknown",
				message: e instanceof Error ? e.message : String(e)
			};
		}
	}
};
function he({ terrain: e, goal: t, thing: n }) {
	return e === "wall" ? "#" : e === "empty" ? " " : n === "box" ? t ? "*" : "$" : n === "player" ? t ? "+" : "@" : t ? "." : " ";
}
// src/lab/numbers.ts
function k(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
// src/lab/editor-panel.ts
var ge = "Your own level", _e = 2e4;
function ve(e) {
	if (e.length > 2e4) throw new m("too-large", `The text is over ${_e.toLocaleString("en")} characters.`);
	let t = y(e)[0];
	if (t === void 0) throw new m("empty", "The level has no rows.");
	if (t.level.width > 50 || t.level.height > 50) throw new m("too-large", "Levels can be at most 50 by 50 cells.");
	return t;
}
var ye = class {
	host;
	element;
	grid = O.room(8, 8);
	tool = "wall";
	title = ge;
	validation = this.grid.validate();
	toolButtons = /* @__PURE__ */ new Map();
	width;
	height;
	status;
	playButton;
	text;
	textMessage;
	constructor(e) {
		this.host = e;
		let t = b("div", {
			class: "sl-tools",
			role: "group",
			"aria-label": "Tools"
		});
		for (let { id: e, name: n } of me) {
			let r = x(n, () => this.selectTool(e), { class: "ag-button sl-tool" });
			this.toolButtons.set(e, r), t.append(r);
		}
		let n = C("Width", 8, 5, 20), r = C("Height", 8, 5, 20);
		this.width = n.input, this.height = r.input;
		for (let e of [this.width, this.height]) e.addEventListener("change", () => this.resize());
		this.status = b("p", {
			class: "sl-message",
			"aria-live": "polite"
		}), this.playButton = x("Play this level", () => this.play(), { class: "ag-button ag-primary" });
		let i = S("sl-xsb");
		this.text = b("textarea", {
			id: i,
			class: "sl-xsb",
			rows: "8",
			spellcheck: "false",
			autocomplete: "off"
		}), this.textMessage = b("p", { class: "sl-message" }), this.element = w("Edit", t, b("div", { class: "ag-fields" }, n.wrap, r.wrap), b("div", { class: "ag-row" }, x("Clear", () => this.clear())), this.status, b("div", { class: "ag-row" }, this.playButton, x("Cancel", () => this.host.cancel())), b("label", {
			for: i,
			class: "sl-xsb-label"
		}, "XSB text"), this.text, b("div", { class: "ag-row" }, x("Export to text", () => this.exportText()), x("Import from text", () => this.importText())), this.textMessage), this.selectTool(this.tool);
	}
	start(e, t = ge) {
		this.grid = e, this.title = t, this.textMessage.textContent = "", this.syncSize(), this.changed(), this.exportText();
	}
	paint(e) {
		this.grid.paint(e, this.tool) && this.changed();
	}
	selectTool(e) {
		this.tool = e;
		for (let [t, n] of this.toolButtons) n.setAttribute("aria-pressed", String(t === e));
	}
	syncSize() {
		for (let e of [this.width, this.height]) e.max = String(Math.max(20, this.grid.width, this.grid.height));
		this.width.value = String(this.grid.width), this.height.value = String(this.grid.height);
	}
	resize() {
		let e = Number(this.width.max);
		this.grid.resize(k(this.width.value, 5, e, this.grid.width), k(this.height.value, 5, e, this.grid.height)), this.syncSize(), this.changed();
	}
	clear() {
		this.start(O.room(this.grid.width, this.grid.height));
	}
	changed() {
		this.validation = this.grid.validate(this.title);
		let e = this.validation.ok ? `Ready to play: ${this.validation.puzzle.start.boxes.length} boxes.` : `Not playable yet: ${this.validation.message}`;
		this.status.textContent !== e && (this.status.textContent = e), this.status.classList.toggle("ag-error", !this.validation.ok), this.playButton.disabled = !this.validation.ok, this.host.show(this.grid);
	}
	play() {
		this.validation.ok && this.host.play(this.validation.puzzle);
	}
	exportText() {
		let { validation: e } = this;
		this.text.value = e.ok ? ee(e.puzzle.level, e.puzzle.start) : this.grid.toText();
	}
	importText() {
		try {
			let e = ve(this.text.value);
			this.start(O.fromPuzzle(e), e.level.title || "Your own level"), this.textMessage.textContent = "Imported.", this.textMessage.classList.remove("ag-error");
		} catch (e) {
			let t = `Could not import: ${e instanceof Error ? e.message : String(e)}`;
			this.textMessage.textContent = t, this.textMessage.classList.add("ag-error"), this.host.announce(t);
		}
	}
}, A = {
	width: 12,
	height: 12,
	boxes: 5,
	seed: 3,
	floorShare: .45,
	turnChance: .4,
	pulls: 1500
}, be = [5, 20], j = [1, 10], M = 2 ** 31 - 1;
function N(e, t, n, r) {
	return {
		width: e,
		height: t,
		boxes: n,
		floorCells: Math.round((e - 2) * (t - 2) * A.floorShare),
		turnChance: A.turnChance,
		pulls: A.pulls,
		seed: r
	};
}
function xe(e, t) {
	let n = A, [r, i] = be, a = C("Width", n.width, r, i), o = C("Height", n.height, r, i), s = C("Boxes", n.boxes, j[0], j[1]), c = C("Seed", n.seed, 0, M), l = b("p", { class: "sl-message" }), u = x("Random seed", () => {
		c.input.value = String(Math.floor(Math.random() * M));
	}), d = x("Generate", () => {
		let u = k(a.input.value, r, i, n.width), d = k(o.input.value, r, i, n.height), f = k(s.input.value, j[0], j[1], n.boxes), m = k(c.input.value, 0, M, n.seed);
		a.input.value = String(u), o.input.value = String(d), s.input.value = String(f), c.input.value = String(m);
		try {
			let t = p(N(u, d, f, m));
			t.level.title = `Generated ${u} by ${d}, ${f} boxes, seed ${m}`, l.textContent = "", l.classList.remove("ag-error"), e(t);
		} catch (e) {
			let n = `Could not generate a level: ${e instanceof Error ? e.message : String(e)}`;
			l.textContent = n, l.classList.add("ag-error"), t(n);
		}
	}, { class: "ag-button ag-primary" });
	return w("Generate", b("div", { class: "ag-fields" }, a.wrap, o.wrap, s.wrap, c.wrap), b("div", { class: "ag-row" }, d, u), l);
}
// src/lab/keys.ts
var Se = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function Ce(e, t = !1) {
	if (t) return null;
	let n = e.length === 1 ? e.toLowerCase() : e, r = Se[n];
	return r ? {
		kind: "move",
		direction: r
	} : n === "z" || e === "Backspace" ? { kind: "undo" } : n === "y" ? { kind: "redo" } : n === "r" ? { kind: "restart" } : null;
}
// src/lab/picker.ts
var we = class {
	titles;
	element;
	select;
	custom;
	previous;
	next;
	index = 0;
	constructor(e, t) {
		this.titles = e;
		let n = S("sl-level");
		this.custom = b("option", {
			value: "-1",
			disabled: ""
		}, "Your own level"), this.select = b("select", {
			id: n,
			class: "ag-select"
		}), e.forEach((e, t) => this.select.append(b("option", { value: String(t) }, e))), this.select.append(this.custom), this.select.addEventListener("change", () => t(Number(this.select.value))), this.previous = x("Previous", () => t(Math.max(0, this.index - 1)), { "aria-label": "Previous level" }), this.next = x("Next", () => t(Math.min(e.length - 1, this.index + 1)), { "aria-label": "Next level" }), this.element = b("div", { class: "sl-picker" }, b("label", {
			for: n,
			class: "sl-picker-label"
		}, "Level"), this.select, this.previous, this.next);
	}
	show(e) {
		e !== null && (this.index = e), this.custom.hidden = e !== null, this.select.value = String(e ?? -1), this.previous.disabled = e === null ? this.titles.length === 0 : this.index <= 0, this.next.disabled = e === null ? this.titles.length === 0 : this.index >= this.titles.length - 1;
	}
}, Te = class {
	less;
	items = [];
	constructor(e) {
		this.less = e;
	}
	get size() {
		return this.items.length;
	}
	push(e) {
		let t = this.items;
		t.push(e);
		let n = t.length - 1;
		for (; n > 0;) {
			let e = n - 1 >> 1;
			if (!this.less(t[n], t[e])) break;
			[t[n], t[e]] = [t[e], t[n]], n = e;
		}
	}
	pop() {
		let e = this.items, t = e[0], n = e.pop();
		if (e.length === 0 || n === void 0) return t;
		e[0] = n;
		let r = 0;
		for (;;) {
			let t = 2 * r + 1, n = t + 1, i = r;
			if (t < e.length && this.less(e[t], e[i]) && (i = t), n < e.length && this.less(e[n], e[i]) && (i = n), i === r) break;
			[e[r], e[i]] = [e[i], e[r]], r = i;
		}
		return t;
	}
};
// src/core/astar.ts
function Ee(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var P = class {
	problem;
	budget;
	costWeight;
	frontier = new Te((e, t) => {
		let n = this.costWeight * e.cost + e.h, r = this.costWeight * t.cost + t.h;
		return n === r ? e.h === t.h ? e.sequence < t.sequence : e.h < t.h : n < r;
	});
	bestCost = /* @__PURE__ */ new Map();
	closed = /* @__PURE__ */ new Set();
	sequence = 0;
	examined = 0;
	latest = null;
	result = null;
	onExamine = null;
	constructor(e, t, n = 1) {
		this.problem = e, this.budget = t, this.costWeight = n;
		let r = e.start(), i = e.heuristic(r);
		i === null ? this.result = {
			status: "unsolvable",
			actions: [],
			positionsExamined: 0,
			positionsGenerated: 1
		} : (this.frontier.push({
			state: r,
			cost: 0,
			h: i,
			sequence: 0,
			action: null,
			parent: null
		}), this.bestCost.set(e.key(r), 0));
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	get done() {
		return this.result;
	}
	run(e = 1e400) {
		let t = this.examined + e;
		for (; this.result === null && this.examined < t;) this.step();
		return this.result;
	}
	finish(e, t = []) {
		this.result = {
			status: e,
			actions: t,
			positionsExamined: this.examined,
			positionsGenerated: this.sequence + 1
		};
	}
	step() {
		let { problem: e } = this;
		for (;;) {
			if (this.frontier.size === 0) return this.finish("unsolvable");
			if (this.examined >= this.budget) return this.finish("budget");
			let t = this.frontier.pop(), n = e.key(t.state);
			if (!this.closed.has(n)) {
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", Ee(t));
				for (let [n, r] of e.successors(t.state)) {
					let i = e.key(r), a = t.cost + 1;
					if (this.closed.has(i) || (this.bestCost.get(i) ?? a + 1) <= a) continue;
					let o = e.heuristic(r);
					o !== null && (this.bestCost.set(i, a), this.sequence += 1, this.frontier.push({
						state: r,
						cost: a,
						h: o,
						sequence: this.sequence,
						action: n,
						parent: t
					}));
				}
				return;
			}
		}
	}
};
// src/core/matching.ts
function De(e) {
	let t = e.length, n = 2 ** 50, r = Array(t + 1).fill(0), i = Array(t + 1).fill(0), a = Array(t + 1).fill(0), o = Array(t + 1).fill(0);
	for (let s = 1; s <= t; s++) {
		a[0] = s;
		let c = 0, l = Array(t + 1).fill(n), u = Array(t + 1).fill(!1);
		for (;;) {
			u[c] = !0;
			let s = a[c], d = n, f = 0;
			for (let n = 1; n <= t; n++) {
				if (u[n]) continue;
				let t = e[s - 1][n - 1] - r[s] - i[n];
				t < l[n] && (l[n] = t, o[n] = c), l[n] < d && (d = l[n], f = n);
			}
			for (let e = 0; e <= t; e++) u[e] ? (r[a[e]] += d, i[e] -= d) : l[e] -= d;
			if (c = f, a[c] === 0) break;
		}
		for (; c;) {
			let e = o[c];
			a[c] = a[e], c = e;
		}
	}
	let s = 0;
	for (let n = 1; n <= t; n++) s += e[a[n] - 1][n - 1];
	return s;
}
// src/sokoban/deadlocks.ts
function F(e, r) {
	let i = /* @__PURE__ */ new Map([[r, 0]]), a = [r];
	for (; a.length;) {
		let r = [];
		for (let o of a) for (let a of t) {
			let t = n(e, a), s = o + t, c = o + 2 * t;
			!i.has(s) && e.inside[s] && e.inside[c] && (i.set(s, i.get(o) + 1), r.push(s));
		}
		a = r;
	}
	return i;
}
function Oe(e) {
	let t = new Uint8Array(e.inside);
	for (let n = 0; n < e.goals.length; n++) if (e.goals[n]) for (let r of F(e, n).keys()) t[r] = 0;
	return t;
}
function I(e, t, n, r, i, a) {
	let o = r - i, s = r + i;
	return e.walls[o] || e.walls[s] || a.includes(o) || a.includes(s) || t[o] && t[s] ? !0 : [o, s].some((r) => n.has(r) && ke(e, t, n, r, a));
}
function ke(e, t, n, r, i) {
	let a = i.length;
	return i.push(r), I(e, t, n, r, 1, i) && I(e, t, n, r, e.width, i) ? !0 : (i.length = a, !1);
}
function Ae(e, t, n, r) {
	let i = [];
	return ke(e, t, new Set(n), r, i) ? i.some((t) => !e.goals[t]) : !1;
}
// src/sokoban/game.ts
var je = [
	"inside",
	"goal",
	"box",
	"player"
], Me = class {
	puzzle;
	level;
	constructor(e) {
		this.puzzle = e, this.level = e.level;
	}
	normalise(e, t) {
		let n = 1e400;
		for (let i of r(this.level, new Set(e), t)) n = Math.min(n, i);
		return {
			player: n,
			boxes: e
		};
	}
	start() {
		return this.normalise(this.puzzle.start.boxes, this.puzzle.start.player);
	}
	moves(e) {
		let { level: i } = this, a = new Set(e.boxes), o = r(i, a, e.player), s = [];
		for (let r of e.boxes) for (let e of t) {
			let t = n(i, e), c = r + t;
			o.has(r - t) && !i.walls[c] && !a.has(c) && s.push({
				box: r,
				direction: e
			});
		}
		return s;
	}
	apply(e, t) {
		let r = t.box + n(this.level, t.direction), i = e.boxes.map((e) => e === t.box ? r : e).sort((e, t) => e - t);
		return this.normalise(i, t.box);
	}
	isSolved(e) {
		return e.boxes.every((e) => this.level.goals[e] === 1);
	}
	key(e) {
		return `${e.player}:${e.boxes.join(",")}`;
	}
	encode(e) {
		let { level: t } = this, n = t.width * t.height, i = new Float32Array(je.length * n);
		for (let e = 0; e < n; e++) i[e] = t.inside[e], i[n + e] = t.goals[e];
		for (let t of e.boxes) i[2 * n + t] = 1;
		for (let a of r(t, new Set(e.boxes), e.player)) i[3 * n + a] = 1;
		return {
			channels: je.length,
			rows: t.height,
			cols: t.width,
			data: i
		};
	}
}, Ne = 1e6;
function Pe(e, r, i, a) {
	let o = /* @__PURE__ */ new Map(), s = [i], c = /* @__PURE__ */ new Set([i]);
	for (; s.length && !c.has(a);) {
		let i = [];
		for (let a of s) for (let s of t) {
			let t = a + n(e, s);
			c.has(t) || e.walls[t] || r.has(t) || (c.add(t), o.set(t, [a, s]), i.push(t));
		}
		s = i;
	}
	if (!c.has(a)) throw Error("The player cannot reach the cell it has to push from.");
	let l = [];
	for (let e = a; e !== i;) {
		let [t, n] = o.get(e);
		l.push(n), e = t;
	}
	return l.reverse().join("");
}
var L = class {
	puzzle;
	game;
	dead;
	distances;
	constructor(e) {
		this.puzzle = e;
		let { level: t } = e;
		this.game = new Me(e), this.dead = Oe(t);
		let n = [];
		t.goals.forEach((e, t) => e && n.push(t)), this.distances = n.map((e) => F(t, e));
	}
	start() {
		return this.game.start();
	}
	key(e) {
		return this.game.key(e);
	}
	isGoal(e) {
		return this.game.isSolved(e);
	}
	*successors(e) {
		let { level: t } = this.puzzle;
		for (let r of this.game.moves(e)) {
			let i = r.box + n(t, r.direction);
			if (this.dead[i]) continue;
			let a = this.game.apply(e, r);
			Ae(t, this.dead, a.boxes, i) || (yield [r, a]);
		}
	}
	heuristic(e) {
		let t = De(e.boxes.map((e) => this.distances.map((t) => t.get(e) ?? Ne)));
		return t >= Ne ? null : t;
	}
};
function R(e, t) {
	let { level: r } = e, i = e.start.player, a = e.start.boxes, o = "";
	for (let e of t) {
		let t = n(r, e.direction);
		o += Pe(r, new Set(a), i, e.box - t) + e.direction.toUpperCase(), i = e.box, a = a.map((n) => n === e.box ? n + t : n).sort((e, t) => e - t);
	}
	return o;
}
var Fe = class {
	puzzle;
	search;
	constructor(e, t) {
		this.puzzle = e, this.search = new P(new L(e), t);
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.status === "solved" ? R(this.puzzle, t.actions) : "",
			pushes: t.actions.length,
			positionsExamined: t.positionsExamined,
			positionsGenerated: t.positionsGenerated
		};
	}
}, Ie = class {
	puzzle;
	states;
	letters = [];
	cursor = 0;
	constructor(e) {
		this.puzzle = e, this.states = [e.start];
	}
	get state() {
		return this.states[this.cursor];
	}
	get moves() {
		return this.cursor;
	}
	get pushes() {
		let e = 0;
		for (let t = 0; t < this.cursor; t++) this.letters[t] !== this.letters[t].toLowerCase() && (e += 1);
		return e;
	}
	get lurd() {
		return this.letters.slice(0, this.cursor).join("");
	}
	get solved() {
		return a(this.puzzle.level, this.state);
	}
	get canUndo() {
		return this.cursor > 0;
	}
	get canRedo() {
		return this.cursor < this.letters.length;
	}
	step(e) {
		let t = i(this.puzzle.level, this.state, e);
		return t !== null && (this.states.length = this.cursor + 1, this.letters.length = this.cursor, this.states.push(t.state), this.letters.push(t.pushed ? e.toUpperCase() : e), this.cursor += 1, !0);
	}
	undo() {
		return this.canUndo ? (--this.cursor, !0) : !1;
	}
	redo() {
		return this.canRedo ? (this.cursor += 1, !0) : !1;
	}
	restart() {
		this.states.length = 1, this.letters.length = 0, this.cursor = 0;
	}
};
function Le(e, a, o) {
	if (o < 0 || o >= e.width * e.height || o === a.player) return null;
	let s = new Set(a.boxes);
	if (s.has(o)) {
		for (let r of t) if (a.player + n(e, r) === o && i(e, a, r)) return r;
		return null;
	}
	return e.walls[o] || !r(e, s, a.player).has(o) ? null : Pe(e, s, a.player, o);
}
var Re = class {
	index = 0;
	directions;
	constructor(e) {
		this.directions = [...e.toLowerCase()].map((e) => {
			if (!o(e)) throw Error(`Unknown move "${e}": moves are written with u, d, l and r.`);
			return e;
		});
	}
	get length() {
		return this.directions.length;
	}
	get position() {
		return this.index;
	}
	get done() {
		return this.index >= this.directions.length;
	}
	next() {
		let e = this.directions[this.index];
		return e === void 0 ? null : (this.index += 1, e);
	}
}, z = {
	floor: "#16233a",
	floorLine: "rgba(143, 181, 228, 0.07)",
	wall: "#2e4058",
	wallTop: "#3d5370",
	wallEdge: "#1b2636",
	goal: "#3fb59f",
	box: "#e0a04a",
	boxEdge: "#a8702a",
	boxDone: "#3fb59f",
	boxDoneEdge: "#257a6a",
	mark: "#f2f6fb",
	player: "#8fb5e4",
	playerEdge: "#3b74b8",
	empty: "rgba(143, 181, 228, 0.04)",
	grid: "rgba(143, 181, 228, 0.18)",
	heat: "#c2477d",
	harder: "#e0604a",
	easier: "#4a9be0",
	arrow: "#f2f6fb"
}, ze = {
	u: [0, -1],
	d: [0, 1],
	l: [-1, 0],
	r: [1, 0]
}, Be = 48, Ve = 10;
function He(e) {
	return 1 - (1 - e) * (1 - e);
}
var Ue = class {
	host;
	handlers;
	canvas;
	context;
	mode = "play";
	level = null;
	state = null;
	grid = null;
	tween = null;
	frame = 0;
	facing = "d";
	cellSize = 32;
	ratio = 1;
	lastWidth = -1;
	painting = !1;
	lastPainted = -1;
	overlay = null;
	overlayFor = null;
	overlayCache = null;
	observer;
	onWindowResize = () => this.layout();
	constructor(e, t) {
		this.host = e, this.handlers = t, this.canvas = document.createElement("canvas"), this.canvas.className = "sl-canvas", this.canvas.tabIndex = 0;
		let n = this.canvas.getContext("2d");
		if (n === null) throw Error("This browser cannot draw on a canvas.");
		this.context = n, e.append(this.canvas), this.bindPointer(), this.observer = new ResizeObserver(() => {
			e.clientWidth !== this.lastWidth && this.layout();
		}), this.observer.observe(e), window.addEventListener("resize", this.onWindowResize), this.setLabel();
	}
	showPlay(e, t) {
		this.mode = "play", this.level = e, this.state = t, this.grid = null, this.tween = null, this.facing = "d", this.setLabel(), this.layout();
	}
	moveTo(e, t) {
		let n = this.state;
		if (this.state = e, this.level === null || n === null) return this.draw();
		let r = this.directionBetween(n.player, e.player);
		if (r === null || t <= 0) return this.tween = null, this.draw();
		this.facing = r, this.tween = {
			from: n,
			start: performance.now(),
			duration: t
		}, this.frame === 0 && (this.frame = requestAnimationFrame(this.tick));
	}
	showEditor(e) {
		let t = this.mode !== "edit" || this.grid?.width !== e.width || this.grid.height !== e.height;
		this.mode = "edit", this.grid = e, this.tween = null, this.setLabel(), t ? this.layout() : this.draw();
	}
	setOverlay(e) {
		this.overlay = e, this.overlayFor = null, this.overlayCache = null, this.draw();
	}
	currentOverlay(e) {
		return this.overlay === null ? null : (this.overlayFor !== e && (this.overlayFor = e, this.overlayCache = this.overlay(e)), this.overlayCache);
	}
	redraw() {
		this.draw();
	}
	focus() {
		this.canvas.focus({ preventScroll: !0 });
	}
	destroy() {
		cancelAnimationFrame(this.frame), this.observer.disconnect(), window.removeEventListener("resize", this.onWindowResize), this.canvas.remove();
	}
	setLabel() {
		this.canvas.setAttribute("aria-label", this.mode === "play" ? "Sokoban board. Arrow keys or W, A, S, D move. Z or Backspace undoes, Y redoes, R restarts. Click a cell to walk there." : "Level editor grid. Click or drag to paint with the selected tool. The XSB text box below edits the same level."), this.canvas.style.touchAction = this.mode === "edit" ? "none" : "manipulation";
	}
	size() {
		return this.mode === "edit" && this.grid ? [this.grid.width, this.grid.height] : this.level ? [this.level.width, this.level.height] : [1, 1];
	}
	layout() {
		let [e, t] = this.size();
		this.lastWidth = this.host.clientWidth;
		let n = this.lastWidth || 320, r = Math.max(220, window.innerHeight * .62);
		this.cellSize = Math.max(Ve, Math.floor(Math.min(n / e, r / t, Be))), this.ratio = window.devicePixelRatio || 1;
		let i = this.cellSize * e, a = this.cellSize * t;
		this.canvas.style.width = `${i}px`, this.canvas.style.height = `${a}px`, this.canvas.width = Math.round(i * this.ratio), this.canvas.height = Math.round(a * this.ratio), this.draw();
	}
	tick = (e) => {
		this.frame = 0, this.draw(e), this.tween && e - this.tween.start < this.tween.duration ? this.frame = requestAnimationFrame(this.tick) : this.tween = null;
	};
	directionBetween(e, t) {
		let n = this.level?.width ?? 0;
		return t === e - n ? "u" : t === e + n ? "d" : t === e - 1 ? "l" : t === e + 1 ? "r" : null;
	}
	cellAt(e) {
		let [t, n] = this.size(), r = this.canvas.getBoundingClientRect(), i = Math.floor((e.clientX - r.left) / r.width * t), a = Math.floor((e.clientY - r.top) / r.height * n);
		return i < 0 || a < 0 || i >= t || a >= n ? null : a * t + i;
	}
	bindPointer() {
		this.canvas.addEventListener("click", (e) => {
			if (this.mode !== "play") return;
			let t = this.cellAt(e);
			t !== null && this.handlers.onCell(t);
		}), this.canvas.addEventListener("pointerdown", (e) => {
			if (this.mode !== "edit" || e.button !== 0) return;
			let t = this.cellAt(e);
			t !== null && (e.preventDefault(), this.painting = !0, this.lastPainted = t, this.canvas.setPointerCapture(e.pointerId), this.handlers.onPaint(t, !0));
		}), this.canvas.addEventListener("pointermove", (e) => {
			if (!this.painting) return;
			let t = this.cellAt(e);
			t !== null && t !== this.lastPainted && (this.lastPainted = t, this.handlers.onPaint(t, !1));
		});
		let e = () => {
			this.painting = !1, this.lastPainted = -1;
		};
		this.canvas.addEventListener("pointerup", e), this.canvas.addEventListener("pointercancel", e);
	}
	draw(e = performance.now()) {
		let { context: t } = this;
		t.setTransform(this.ratio, 0, 0, this.ratio, 0, 0), t.clearRect(0, 0, this.canvas.width, this.canvas.height), this.mode === "edit" ? this.drawEditor() : this.drawPlay(e);
	}
	origin(e, t) {
		return [e % t * this.cellSize, Math.floor(e / t) * this.cellSize];
	}
	drawPlay(e) {
		let { level: t, state: n } = this;
		if (t === null || n === null) return;
		let r = this.cellSize;
		for (let e = 0; e < t.width * t.height; e++) {
			let [n, i] = this.origin(e, t.width);
			t.walls[e] ? this.drawWall(n, i, r) : t.inside[e] && this.drawFloor(n, i, r), t.goals[e] && this.drawGoal(n, i, r);
		}
		let i = this.tween, a = i ? He(Math.min(1, Math.max(0, (e - i.start) / i.duration))) : 1, o = a >= 1 ? this.currentOverlay(n) : null;
		o?.shares && this.drawShares(t, o.shares);
		let s = (e, n) => {
			let [r, i] = this.origin(e, t.width), [o, s] = this.origin(n, t.width);
			return [r + (o - r) * a, i + (s - i) * a];
		}, c = -1, l = -1;
		if (i && a < 1) {
			let e = i.from.boxes.filter((e) => !n.boxes.includes(e)), t = n.boxes.filter((e) => !i.from.boxes.includes(e));
			e.length === 1 && t.length === 1 && this.directionBetween(e[0], t[0]) !== null && (c = e[0], l = t[0]);
		}
		for (let e of n.boxes) if (e === l) {
			let [e, n] = s(c, l);
			this.drawBox(e, n, r, t.goals[a < .5 ? c : l] === 1);
		} else {
			let [n, i] = this.origin(e, t.width);
			this.drawBox(n, i, r, t.goals[e] === 1);
		}
		let [u, d] = i && a < 1 ? s(i.from.player, n.player) : this.origin(n.player, t.width);
		this.drawPlayer(u, d, r), o && this.drawArrows(t, o.arrows);
	}
	drawShares(e, t) {
		let { context: n } = this, r = this.cellSize, i = 0;
		for (let e = 0; e < t.length; e++) i = Math.max(i, Math.abs(t[e]));
		if (i !== 0) {
			for (let a = 0; a < e.width * e.height; a++) {
				let o = t[a];
				if (!e.inside[a] || o === 0) continue;
				let [s, c] = this.origin(a, e.width);
				n.globalAlpha = .7 * Math.sqrt(Math.abs(o) / i), n.fillStyle = o > 0 ? z.harder : z.easier, n.fillRect(s, c, r, r);
			}
			n.globalAlpha = 1;
		}
	}
	drawArrows(e, t) {
		let { context: n } = this, r = this.cellSize;
		for (let { cell: i, direction: a, weight: o } of t) {
			let [t, s] = this.origin(i, e.width), [c, l] = ze[a], u = t + r / 2 + c * r * .5, d = s + r / 2 + l * r * .5, f = r * (.15 + .2 * o);
			n.globalAlpha = .35 + .65 * o, n.fillStyle = z.arrow, n.beginPath(), n.moveTo(u + c * f, d + l * f), n.lineTo(u - c * f * .6 - l * f, d - l * f * .6 + c * f), n.lineTo(u - c * f * .6 + l * f, d - l * f * .6 - c * f), n.closePath(), n.fill();
		}
		n.globalAlpha = 1;
	}
	drawEditor() {
		let { grid: e } = this;
		if (e === null) return;
		let { context: t } = this, n = this.cellSize;
		for (let r = 0; r < e.width * e.height; r++) {
			let [i, a] = this.origin(r, e.width), { terrain: o, goal: s, thing: c } = e.cell(r);
			o === "wall" ? this.drawWall(i, a, n) : o === "floor" ? this.drawFloor(i, a, n) : (t.fillStyle = z.empty, t.fillRect(i, a, n, n)), s && this.drawGoal(i, a, n), c === "box" && this.drawBox(i, a, n, s), c === "player" && this.drawPlayer(i, a, n);
		}
		t.strokeStyle = z.grid, t.lineWidth = 1, t.beginPath();
		for (let r = 0; r <= e.width; r++) {
			let i = Math.min(r * n + .5, e.width * n - .5);
			t.moveTo(i, 0), t.lineTo(i, e.height * n);
		}
		for (let r = 0; r <= e.height; r++) {
			let i = Math.min(r * n + .5, e.height * n - .5);
			t.moveTo(0, i), t.lineTo(e.width * n, i);
		}
		t.stroke();
	}
	drawFloor(e, t, n) {
		let { context: r } = this;
		r.fillStyle = z.floor, r.fillRect(e, t, n, n), r.strokeStyle = z.floorLine, r.lineWidth = 1, r.strokeRect(e + .5, t + .5, n - 1, n - 1);
	}
	drawWall(e, t, n) {
		let { context: r } = this;
		r.fillStyle = z.wallEdge, r.fillRect(e, t, n, n);
		let i = Math.max(1, n * .06);
		r.fillStyle = z.wall, r.beginPath(), r.roundRect(e + i, t + i, n - 2 * i, n - 2 * i, n * .12), r.fill(), r.fillStyle = z.wallTop, r.beginPath(), r.roundRect(e + i, t + i, n - 2 * i, (n - 2 * i) * .38, n * .12), r.fill();
	}
	drawGoal(e, t, n) {
		let { context: r } = this, i = e + n / 2, a = t + n / 2;
		r.strokeStyle = z.goal, r.lineWidth = Math.max(1.5, n * .07), r.beginPath(), r.arc(i, a, n * .2, 0, Math.PI * 2), r.stroke(), r.fillStyle = z.goal, r.beginPath(), r.arc(i, a, n * .07, 0, Math.PI * 2), r.fill();
	}
	drawBox(e, t, n, r) {
		let { context: i } = this, a = n * .11, o = n - 2 * a;
		i.fillStyle = r ? z.boxDone : z.box, i.strokeStyle = r ? z.boxDoneEdge : z.boxEdge, i.lineWidth = Math.max(1.5, n * .06), i.beginPath(), i.roundRect(e + a, t + a, o, o, n * .12), i.fill(), i.stroke(), i.strokeStyle = z.mark, i.globalAlpha = .55, i.lineWidth = Math.max(1, n * .045), i.beginPath(), i.roundRect(e + n * .24, t + n * .24, n * .52, n * .52, n * .06), i.stroke(), i.globalAlpha = 1, r && (i.strokeStyle = z.mark, i.lineWidth = Math.max(1.5, n * .08), i.lineCap = "round", i.lineJoin = "round", i.beginPath(), i.moveTo(e + n * .36, t + n * .52), i.lineTo(e + n * .46, t + n * .62), i.lineTo(e + n * .65, t + n * .4), i.stroke());
	}
	drawPlayer(e, t, n) {
		let { context: r } = this, i = e + n / 2, a = t + n / 2;
		r.fillStyle = z.player, r.strokeStyle = z.playerEdge, r.lineWidth = Math.max(1.5, n * .05), r.beginPath(), r.arc(i, a, n * .32, 0, Math.PI * 2), r.fill(), r.stroke();
		let [o, s] = ze[this.mode === "edit" ? "d" : this.facing];
		r.fillStyle = z.mark, r.beginPath(), r.arc(i + o * n * .14, a + s * n * .14, n * .085, 0, Math.PI * 2), r.fill();
	}
}, We = "http://www.w3.org/2000/svg", B = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, Ge = 6.2;
function V(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function H(e) {
	return Math.ceil(e.length * Ge);
}
function U(e, t) {
	let n = document.createElementNS(We, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function W(e, t, n, r = "start") {
	let i = U("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function Ke(e, t) {
	let n = U("title", {});
	return n.textContent = t, e.append(n), e;
}
function qe(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + H(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function Je(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = qe(e.map((e) => e.name), B.left, o - B.right), l = U("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - B.left - B.right, h = s - B.top - B.bottom, g = (e) => B.left + e / f * m, _ = (e) => B.top + h - e / p * h;
	return l.append(U("line", {
		x1: B.left,
		y1: B.top + h,
		x2: o - B.right,
		y2: B.top + h,
		stroke: "var(--ag-line)"
	}), U("line", {
		x1: B.left,
		y1: B.top,
		x2: B.left,
		y2: B.top + h,
		stroke: "var(--ag-line)"
	}), W(B.left - 4, B.top + 8, String(Math.round(p)), "end"), W(B.left - 4, B.top + h, "0", "end"), W(o - B.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(W(B.left + 4, B.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? V(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(U("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = U("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(Ke(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(U("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), W(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function Ye(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => H(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => H(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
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
function Xe(e, t, n = {}) {
	let r = n.width ?? 320, i = U("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = Ye(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? V(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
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
		i.append(W(a.labelEnd, n + 14, e.label, "end"), Ke(U("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), W(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function Ze(e, t) {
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
// src/shell/models.ts
var Qe = class {
	base;
	fetcher;
	manifestPromise = null;
	loaded = /* @__PURE__ */ new Map();
	constructor(e, t = (...e) => fetch(...e)) {
		this.base = e, this.fetcher = t;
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
function G(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/lab/colours.ts
var $e = [
	"classical",
	"learned",
	"policy",
	"zero"
];
function K(e) {
	if (e === "weighted") return {
		colour: V(0),
		outline: !0
	};
	let t = $e.indexOf(e);
	return {
		colour: V(t < 0 ? $e.length : t),
		outline: !1
	};
}
// src/lab/mini-board.ts
function et(e, t, n) {
	return n > 0 ? Math.sqrt(e[t] / n) : 0;
}
function q(e, t, n, r = 14, i = null) {
	let a = globalThis.devicePixelRatio || 1;
	e.width = t.width * r * a, e.height = t.height * r * a, e.style.aspectRatio = `${t.width} / ${t.height}`;
	let o = e.getContext("2d");
	if (!o) return;
	o.setTransform(a, 0, 0, a, 0, 0), o.clearRect(0, 0, t.width * r, t.height * r);
	let s = new Set(n.boxes), c = 0;
	if (i) for (let e = 0; e < i.length; e++) c = Math.max(c, i[e]);
	for (let e = 0; e < t.width * t.height; e++) {
		let n = e % t.width * r, a = Math.floor(e / t.width) * r;
		if (t.walls[e]) o.fillStyle = z.wallTop, o.fillRect(n, a, r, r);
		else if (t.inside[e]) {
			o.fillStyle = z.floor, o.fillRect(n, a, r, r);
			let t = i ? et(i, e, c) : 0;
			t > 0 && (o.fillStyle = z.heat, o.globalAlpha = .15 + .7 * t, o.fillRect(n, a, r, r), o.globalAlpha = 1);
		}
		t.goals[e] && (o.strokeStyle = z.goal, o.lineWidth = Math.max(1, r / 8), o.strokeRect(n + r * .3, a + r * .3, r * .4, r * .4)), s.has(e) && (o.fillStyle = t.goals[e] ? z.boxDone : z.box, o.fillRect(n + r * .12, a + r * .12, r * .76, r * .76));
	}
	o.fillStyle = z.player, o.beginPath();
	let l = n.player % t.width * r + r / 2, u = Math.floor(n.player / t.width) * r + r / 2;
	o.arc(l, u, r * .3, 0, Math.PI * 2), o.fill();
}
// src/learned/policy.ts
function tt(e, n, r, i) {
	let a = e.forward(n.game.encode(r));
	return i.map((e) => a[e.box * 4 + t.indexOf(e.direction)]);
}
var nt = class {
	puzzle;
	net;
	budget;
	problem;
	state;
	seen = /* @__PURE__ */ new Set();
	pushes = [];
	result = null;
	onExamine = null;
	constructor(e, t, n) {
		this.puzzle = e, this.net = t, this.budget = n, this.problem = new L(e), this.state = this.problem.start(), this.seen.add(this.problem.key(this.state));
	}
	get current() {
		return this.state;
	}
	get positionsExamined() {
		return this.seen.size;
	}
	run(e = 1e400) {
		for (let t = 0; this.result === null && t < e; t++) this.step();
		return this.result;
	}
	step() {
		if (this.seen.size > this.budget) return this.finish("budget");
		this.onExamine?.(this.state);
		let e = [...this.problem.successors(this.state)].filter(([, e]) => !this.seen.has(this.problem.key(e)));
		if (this.problem.isGoal(this.state)) return this.finish("solved");
		if (e.length === 0) return this.finish("stuck");
		let t = tt(this.net, this.problem, this.state, e.map(([e]) => e)), n = 0;
		for (let e = 1; e < t.length; e++) t[e] > t[n] && (n = e);
		let [r, i] = e[n];
		this.state = i, this.seen.add(this.problem.key(i)), this.pushes.push(r);
	}
	finish(e) {
		let t = e === "solved";
		this.result = {
			status: e,
			moves: t ? R(this.puzzle, this.pushes) : "",
			pushes: t ? this.pushes.length : 0,
			positionsExamined: this.seen.size,
			positionsGenerated: this.seen.size
		};
	}
};
// src/learned/zero.ts
function rt(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var it = class {
	problem;
	net;
	settings;
	nodes = /* @__PURE__ */ new Map();
	examined = 0;
	solution = null;
	onExamine = null;
	latest = null;
	constructor(e, t, n) {
		this.problem = e, this.net = t, this.settings = n;
	}
	node(e, n = this.problem.key(e)) {
		let r = this.nodes.get(n);
		if (r) return r;
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let i = [...this.problem.successors(e)], a = i.map(([e]) => e), o = i.map(([, e]) => e), s = o.map((e) => this.problem.key(e)), c = this.problem.isGoal(e), l = a.length, u = {
			pushes: a,
			children: o,
			keys: s,
			prior: new Float64Array(l),
			visits: new Float64Array(l),
			valueSum: new Float64Array(l),
			value: +!!c,
			terminal: c || l === 0
		};
		if (!u.terminal) {
			let { scores: n, logit: r } = this.net.forward(this.problem.game.encode(e));
			u.prior = rt(a.map((e) => n[e.box * 4 + t.indexOf(e.direction)])), u.value = 1 / (1 + Math.exp(-r));
		}
		return this.nodes.set(n, u), u;
	}
	choose(e, t) {
		let n = 0;
		for (let t of e.visits) n += t;
		let r = Math.sqrt(n + 1), i = e.value * this.settings.gamma, a = -1, o = -1e400;
		for (let n = 0; n < e.pushes.length; n++) {
			if (t.has(e.keys[n])) continue;
			let s = (e.visits[n] > 0 ? e.valueSum[n] / e.visits[n] : i) + this.settings.exploration * e.prior[n] * r / (1 + e.visits[n]);
			(a < 0 || s > o) && (a = n, o = s);
		}
		return a < 0 ? null : a;
	}
	simulate(e) {
		let t = this.problem.key(e), n = this.node(e, t), r = /* @__PURE__ */ new Set([t]), i = [], a = [], o;
		for (;;) {
			if (n.terminal) {
				o = n.value;
				break;
			}
			let e = this.choose(n, r);
			if (e === null) {
				o = 0;
				break;
			}
			let t = n.keys[e];
			i.push([n, e]), a.push(n.pushes[e]), r.add(t);
			let s = this.nodes.has(t);
			if (n = this.node(n.children[e], t), !s) {
				o = n.value;
				break;
			}
		}
		n.terminal && n.value === 1 && this.solution === null && (this.solution = a);
		for (let e = i.length - 1; e >= 0; e--) {
			let [t, n] = i[e];
			o *= this.settings.gamma, t.visits[n] += 1, t.valueSum[n] += o;
		}
	}
	exhausted(e) {
		let t = [this.problem.key(e)], n = new Set(t);
		for (; t.length > 0;) {
			let e = this.nodes.get(t.pop());
			if (!e) return !1;
			for (let r of e.keys) n.has(r) || (n.add(r), t.push(r));
		}
		return !0;
	}
}, at = class {
	puzzle;
	budget;
	tree;
	start;
	result = null;
	constructor(e, t, n, r) {
		this.puzzle = e, this.budget = n;
		let i = new L(e);
		this.tree = new it(i, t, r), this.start = i.start();
	}
	get positionsExamined() {
		return this.tree.examined;
	}
	run(e = 1e400) {
		let t = this.tree;
		if (this.result) return this.result;
		let n = t.node(this.start);
		t.problem.isGoal(this.start) && (t.solution = []);
		let r = t.examined + e, i = n.terminal;
		for (; !i && t.solution === null && t.examined < this.budget && t.examined < r;) {
			let e = t.examined;
			t.simulate(this.start), i = t.examined === e && t.exhausted(this.start);
		}
		return t.solution === null ? i ? this.finish("unsolvable") : t.examined >= this.budget ? this.finish(t.exhausted(this.start) ? "unsolvable" : "budget") : null : this.finish("solved");
	}
	finish(e) {
		let t = this.tree.solution ?? [];
		return this.result = {
			status: e,
			moves: e === "solved" ? R(this.puzzle, t) : "",
			pushes: t.length,
			positionsExamined: this.tree.examined,
			positionsGenerated: this.tree.examined
		}, this.result;
	}
}, ot = class {
	net;
	classical;
	children = /* @__PURE__ */ new Map();
	evaluations = 0;
	constructor(e, t) {
		this.net = t, this.classical = new L(e);
	}
	start() {
		return this.classical.start();
	}
	key(e) {
		return this.classical.key(e);
	}
	isGoal(e) {
		return this.classical.isGoal(e);
	}
	*successors(e) {
		let t = [...this.classical.successors(e)];
		this.children = new Map(t.map(([, e]) => [this.key(e), this.estimate(e)])), yield* t;
	}
	heuristic(e) {
		let t = this.children.get(this.key(e));
		return t === void 0 ? this.estimate(e) : t;
	}
	estimate(e) {
		let t = this.classical.heuristic(e);
		return t === null ? null : (this.evaluations += 1, Math.max(0, t + this.net.forward(this.classical.game.encode(e))));
	}
}, st = class {
	puzzle;
	search;
	problem;
	constructor(e, t, n, r) {
		this.puzzle = e, this.problem = new ot(e, t), this.search = new P(this.problem, n, r);
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.status === "solved" ? R(this.puzzle, t.actions) : "",
			pushes: t.actions.length,
			positionsExamined: t.positionsExamined,
			positionsGenerated: t.positionsGenerated
		};
	}
}, J = [
	{
		id: "classical",
		name: "Classical A*",
		create(e, t) {
			let n = new Fe(e, t);
			return {
				run: (e) => n.run(e),
				get positionsExamined() {
					return n.search.positionsExamined;
				},
				get lastExamined() {
					return n.search.lastExamined;
				},
				watch(e) {
					n.search.onExamine = e;
				}
			};
		}
	},
	{
		id: "learned",
		name: "Learned heuristic",
		model: "heuristic",
		create(e, t, n) {
			if (!n?.net) throw Error("The learned solver needs its model loaded first.");
			let r = new st(e, n.net, t, n.costWeight);
			return {
				run: (e) => r.run(e),
				get positionsExamined() {
					return r.search.positionsExamined;
				},
				get lastExamined() {
					return r.search.lastExamined;
				},
				watch(e) {
					r.search.onExamine = e;
				}
			};
		}
	},
	{
		id: "policy",
		name: "Policy, no search",
		model: "policy",
		create(e, t, n) {
			if (!n?.policy) throw Error("The policy solver needs its model loaded first.");
			let r = new nt(e, n.policy, t);
			return {
				run: (e) => r.run(e),
				get positionsExamined() {
					return r.positionsExamined;
				},
				get lastExamined() {
					return r.current;
				},
				watch(e) {
					r.onExamine = e;
				}
			};
		}
	},
	{
		id: "zero",
		name: "Self-play tree search",
		model: "zero",
		create(e, t, n) {
			if (!n?.zero || !n.search) throw Error("The tree search needs its model loaded first.");
			let r = new at(e, n.zero, t, n.search);
			return {
				run: (e) => r.run(e),
				get positionsExamined() {
					return r.positionsExamined;
				},
				get lastExamined() {
					return r.tree.latest;
				},
				watch(e) {
					r.tree.onExamine = e;
				}
			};
		}
	}
], ct = {
	exploration: 1.5,
	gamma: .98
};
async function lt(e, t, n) {
	if (!e.model) return { costWeight: 1 };
	let r = await t.entry(e.model), i = r.settings?.costWeight ?? .6;
	return e.model === "zero" ? {
		zero: await t.load(e.model, async (e) => (await import("./chunks/net-HprEkyQs.js")).parseZero(e), n),
		search: {
			exploration: r.settings?.exploration ?? ct.exploration,
			gamma: r.settings?.gamma ?? ct.gamma
		},
		costWeight: i
	} : e.model === "policy" ? {
		policy: await t.load(e.model, async (e) => (await import("./chunks/net-HprEkyQs.js")).parsePolicy(e), n),
		costWeight: i
	} : {
		net: await t.load(e.model, async (e) => (await import("./chunks/net-HprEkyQs.js")).parseWeights(e), n),
		costWeight: i
	};
}
var Y = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function ut(e, t, n, r = Y, i = 0, a = () => performance.now()) {
	let o = null, s = !1, c = () => {
		if (o = null, s) return;
		let l = a(), u = e.run(t);
		for (; u === null && a() - l < i;) u = e.run(t);
		u === null ? (n.onProgress(e.positionsExamined), o = r(c)) : (s = !0, n.onDone(u));
	};
	return o = r(c), () => {
		s = !0, o?.();
	};
}
// src/lab/race-panel.ts
var dt = 5e3, ft = 1e5, pt = 4, mt = 14;
function ht(e, t) {
	t.fill(0), e.watch((e) => {
		for (let n of e.boxes) t[n] += 1;
	});
}
function gt(e, t) {
	for (let n of e) n.done === null && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function _t(e, t) {
	let n = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": return `Solved in ${n} positions, ${e.pushes} pushes.`;
		case "unsolvable": return `No solution exists (${n} positions).`;
		case "budget": return `Out of budget: all ${t.toLocaleString("en")} positions used.`;
		case "stuck": return `Stuck after ${n} positions: every push left leads back or is lost.`;
	}
}
function vt(e) {
	switch (e.status) {
		case "solved": return e.positionsExamined.toLocaleString("en");
		case "stuck": return "stuck";
		case "unsolvable": return "no solution";
		case "budget": return "out of budget";
	}
}
var yt = class {
	host;
	loader;
	schedule;
	element;
	lanes;
	budget;
	startButton;
	stopButton;
	message = b("p", { class: "sl-message ag-muted" });
	chart = b("div", { class: "sl-race-chart" });
	stopChart = null;
	cancel = null;
	generation = 0;
	constructor(e, t, n = Y) {
		this.host = e, this.loader = t, this.schedule = n;
		let r = C("Budget for each (positions examined)", dt, 1, ft);
		this.budget = r.input, this.startButton = x("Race", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = x("Stop", () => this.reset()), this.stopButton.disabled = !0, this.lanes = J.map((e) => ({
			entry: e,
			canvas: b("canvas", { "aria-hidden": "true" }),
			meter: b("span"),
			result: b("p", { class: "sl-lane-result" }),
			run: null,
			solution: null,
			heat: /* @__PURE__ */ new Uint32Array()
		})), this.element = w("Race", b("p", { class: "ag-muted" }, "Every solver gets the same budget of positions examined on this board. The fewer positions a solver needs, the better it knows where to look. The policy does not search at all: it walks its favourite push each time. The pink tint shows where each solver put boxes in the positions it examined: the wider it spreads, the more it wandered."), b("div", { class: "sl-race-controls" }, r.wrap, b("div", { class: "ag-row" }, this.startButton, this.stopButton)), b("div", { class: "sl-race" }, ...this.lanes.map((e) => b("div", { class: "sl-lane" }, b("span", { class: "sl-lane-name" }, b("span", {
			class: "sl-swatch",
			style: `background: ${K(e.entry.id).colour}`
		}), e.entry.name), e.canvas, b("div", { class: "ag-meter" }, e.meter), e.result))), this.message, this.chart);
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.stopChart?.(), this.stopChart = null, this.chart.replaceChildren();
		let e = this.host.puzzle();
		for (let t of this.lanes) t.run = null, t.solution = null, t.result.textContent = "", t.result.classList.remove("sl-won"), t.meter.style.width = "0", t.heat = new Uint32Array(e.level.width * e.level.height), q(t.canvas, e.level, e.start);
	}
	async start() {
		this.reset();
		let e = this.generation, t = k(this.budget.value, 1, ft, dt);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.puzzle();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				i && !this.loader.isLoaded(i) && (this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${G((await this.loader.entry(i)).bytes)}).`);
				let a = await lt(r.entry, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(n, t, a), ht(r.run, r.heat);
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.";
		let r = this.lanes.map((e) => ({
			run: e.run,
			done: null
		})), i = () => {
			this.cancel = null;
			let e = performance.now(), a = gt(r, pt);
			for (; !a && performance.now() - e < mt;) a = gt(r, pt);
			this.lanes.forEach((e, i) => this.draw(e, r[i].done, n, t)), a ? this.finish(n, t) : this.cancel = this.schedule(i);
		};
		this.cancel = this.schedule(i);
	}
	draw(e, t, n, r) {
		let i = e.run;
		e.meter.style.width = `${Math.min(100, i.positionsExamined / r * 100)}%`;
		let a = i.lastExamined;
		a && q(e.canvas, n.level, a, 14, e.heat), t && !e.solution ? (e.solution = t, e.result.textContent = _t(t, r)) : t || (e.result.textContent = `${i.positionsExamined.toLocaleString("en")} positions examined`);
	}
	finish(e, t) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let n = this.lanes.filter((e) => e.solution?.status === "solved"), r = Math.min(...n.map((e) => e.solution.positionsExamined));
		if (n.length === 1) n[0].result.classList.add("sl-won");
		else for (let e of n) e.solution.positionsExamined === r && e.result.classList.add("sl-won");
		let i = n.filter((e) => e.solution.positionsExamined === r), a = i.length === 0 ? "No solver found a solution within the budget." : i.length > 1 ? "A tie: the fastest needed the same number of positions." : `${i[0].entry.name} needed the fewest positions.`;
		this.message.textContent = a, this.host.announce(a);
		let o = this.lanes.map((e) => ({
			label: e.entry.name,
			value: e.solution.positionsExamined,
			note: vt(e.solution),
			colour: K(e.entry.id).colour
		}));
		this.stopChart = Ze(this.chart, (e) => Xe(o, t, { width: e }));
		for (let t of this.lanes) q(t.canvas, e.level, t.run.lastExamined ?? e.start, 14, t.heat);
	}
}, bt = 2e5, xt = 1e6;
function St(e) {
	let t = `${e.positionsExamined.toLocaleString("en")} positions examined`;
	switch (e.status) {
		case "solved": return `Solved: ${e.moves.length} moves, ${e.pushes} pushes, ${t}.`;
		case "unsolvable": return `No solution exists: ${t}.`;
		case "budget": return `Budget used up with no solution: ${t}.`;
		case "stuck": return `Stuck with no fresh push left: ${t}.`;
	}
}
var Ct = class {
	host;
	loader;
	element;
	choice;
	budget;
	solveButton;
	stopButton;
	playButton;
	progress;
	result;
	stop = null;
	solution = null;
	playing = !1;
	generation = 0;
	constructor(e, t) {
		this.host = e, this.loader = t;
		let n = S("sl-solver");
		this.choice = b("select", {
			id: n,
			class: "ag-select"
		});
		for (let e of J) this.choice.append(b("option", { value: e.id }, e.name));
		let r = C("Budget (positions examined)", bt, 1, xt);
		r.input.step = "1000", this.budget = r.input, this.solveButton = x("Solve", () => void this.solve(), { class: "ag-button ag-primary" }), this.stopButton = x("Stop", () => {
			this.generation += 1, this.cancel("Stopped.");
		}), this.stopButton.disabled = !0, this.playButton = x("Play solution", () => this.togglePlayback()), this.playButton.hidden = !0, this.progress = b("p", { class: "sl-progress" }), this.result = b("p", { class: "sl-message" }), this.element = w("Solve", b("div", { class: "ag-fields" }, b("div", { class: "ag-field" }, b("label", { for: n }, "Solver"), this.choice), r.wrap), b("div", { class: "ag-row" }, this.solveButton, this.stopButton, this.playButton), this.progress, this.result);
	}
	reset() {
		this.generation += 1, this.stop?.(), this.stop = null, this.solution = null, this.setRunning(!1), this.setPlaying(!1), this.progress.textContent = "", this.result.textContent = "";
	}
	setPlaying(e) {
		this.playing = e, this.playButton.textContent = e ? "Stop playback" : "Play solution", this.playButton.hidden = this.solution?.status !== "solved";
	}
	async solve() {
		this.reset();
		let e = this.generation, t = J.find((e) => e.id === this.choice.value) ?? J[0], n = k(this.budget.value, 1, xt, bt);
		this.budget.value = String(n), this.setRunning(!0);
		let r;
		try {
			if (t.model && !this.loader.isLoaded(t.model)) {
				let e = (await this.loader.entry(t.model)).bytes;
				this.progress.textContent = `Loading the model (${G(e)}).`;
			}
			r = await lt(t, this.loader, (e, t) => {
				this.progress.textContent = `Loading the model: ${G(e)} of ${G(t)}.`;
			});
		} catch (t) {
			e === this.generation && this.cancel(t instanceof Error ? t.message : String(t));
			return;
		}
		if (e !== this.generation) return;
		let i = t.create(this.host.puzzle(), n, r);
		this.progress.textContent = "Starting.";
		let a = {
			onProgress: (e) => {
				this.progress.textContent = `${e.toLocaleString("en")} positions examined`;
			},
			onDone: (e) => {
				this.stop = null, this.solution = e, this.setRunning(!1), this.progress.textContent = "";
				let t = St(e);
				this.result.textContent = t, this.host.announce(t), this.setPlaying(!1);
			}
		};
		this.stop = ut(i, 200, a, Y, 12);
	}
	cancel(e) {
		this.stop?.(), this.stop = null, this.setRunning(!1), this.progress.textContent = "", this.result.textContent = e, this.host.announce(e);
	}
	setRunning(e) {
		this.solveButton.disabled = e, this.stopButton.disabled = !e;
	}
	togglePlayback() {
		this.playing ? this.host.stopPlayback() : this.solution?.status === "solved" && this.host.playSolution(this.solution.moves);
	}
};
// src/lab/insight.ts
function wt(e) {
	let t = Math.max(...e), n = e.map((e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
function Tt(e, t, n, r) {
	let i = e.heuristic(t), a = e.game.encode(t), o = null, s = null;
	n && i !== null && (o = n.maps(a), s = o.reduce((e, t) => e + t, 0));
	let c = [], l = null, u = 0, d = [...e.successors(t)].map(([e]) => e);
	if (r && d.length > 0) {
		let n = wt(tt(r, e, t, d)), i = n.indexOf(Math.max(...n));
		l = d[i], u = n[i], d.forEach((e, t) => c.push({
			cell: e.box,
			direction: e.direction,
			weight: n[t] / u
		}));
	}
	return {
		matching: i,
		correction: s,
		favourite: l,
		confidence: u,
		overlay: {
			shares: o,
			arrows: c
		}
	};
}
// src/lab/insight-panel.ts
var Et = {
	u: "up",
	d: "down",
	l: "left",
	r: "right"
};
function Dt(e, t) {
	if (e.matching === null) return "The matching proves this position lost: some box can never reach a goal.";
	let n = [];
	if (e.correction !== null) {
		let t = Math.max(0, e.matching + e.correction), r = e.correction >= 0 ? "+" : "-";
		n.push(`Heuristic: ${e.matching} pushes by the matching ${r} ${Math.abs(e.correction).toFixed(1)} from the net = about ${t.toFixed(1)} pushes left.`);
	}
	if (e.favourite) {
		let [r, i] = [Math.floor(e.favourite.box / t), e.favourite.box % t];
		n.push(`Policy: push the box at row ${r + 1}, column ${i + 1} ${Et[e.favourite.direction]} (${Math.round(e.confidence * 100)}% sure).`);
	} else e.correction === null && n.push("No push is left that the pruning keeps.");
	return n.join(" ");
}
var Ot = class {
	host;
	loader;
	element;
	toggle;
	text = b("p", {
		class: "sl-message ag-muted",
		"aria-live": "polite"
	});
	nets = null;
	on = !1;
	problem = null;
	problemFor = null;
	constructor(e, t) {
		this.host = e, this.loader = t, this.toggle = x("Show what the nets see", () => void this.flip(), { "aria-pressed": "false" }), this.element = w("Inside the nets", b("p", { class: "ag-muted" }, "Red cells add to the heuristic's estimate, blue cells take from it. Arrows are the pushes the policy would make, brighter for the ones it favours."), this.toggle, this.text);
	}
	reset() {
		this.on = !1, this.toggle.setAttribute("aria-pressed", "false"), this.toggle.textContent = "Show what the nets see", this.text.textContent = "", this.host.setOverlay(null);
	}
	async flip() {
		if (this.on) return this.reset();
		this.on = !0, this.toggle.setAttribute("aria-pressed", "true"), this.toggle.textContent = "Hide what the nets see";
		try {
			if (this.nets === null) {
				this.text.textContent = "Loading the models.";
				let e = await import("./chunks/net-HprEkyQs.js"), t = await this.loader.load("heuristic", async (t) => e.parseWeights(t)), n = await this.loader.load("policy", async (t) => e.parsePolicy(t));
				this.nets = {
					heuristic: t,
					policy: n
				};
			}
		} catch (e) {
			this.reset(), this.text.textContent = e instanceof Error ? e.message : String(e);
			return;
		}
		this.on && this.host.setOverlay((e) => this.look(e));
	}
	look(e) {
		if (this.nets === null) return null;
		let t = this.host.puzzle();
		this.problemFor !== t && (this.problem = new L(t), this.problemFor = t);
		let n = Tt(this.problem, e, this.nets.heuristic, this.nets.policy);
		return this.text.textContent = Dt(n, t.level.width), n.overlay;
	}
};
// src/lab/dashboard-panel.ts
function X(e) {
	return e.groups.find((e) => e.name.startsWith("classical fails"));
}
var Z = (e) => `${Math.round(e * 100)}%`;
function kt(e) {
	let t = [], n = e.budget.toLocaleString("en"), r = X(e), i = e.groups.find((e) => e.name === "all"), a = (t) => e.solvers[t] ?? t;
	if (r) {
		let [e] = Object.entries(r.cells).sort(([, e], [, t]) => t.solved - e.solved);
		if (e) {
			let i = r.cells.classical, o = i ? ` (classical A*: ${Z(i.solved)})` : "";
			t.push({
				value: Z(e[1].solved),
				label: `of the ${r.count} levels classical A* cannot finish in ${n} positions, solved by the ${a(e[0]).toLowerCase()}${o}`
			});
		}
	}
	return i && i.cells.learned && i.cells.classical && t.push({
		value: Z(i.cells.learned.solved),
		label: `of all ${i.count} test levels solved by the learned heuristic, against ${Z(i.cells.classical.solved)} for classical A*`
	}), e.optimal_gap !== null && t.push({
		value: `${(e.optimal_gap * 100).toFixed(1)}%`,
		label: `longer than optimal, in pushes, are the learned heuristic's solutions, over the ${e.both_solved} levels both solved`
	}), t;
}
function At(e, t) {
	return Object.entries(e.solvers).flatMap(([e, n]) => {
		let r = t.cells[e];
		return r ? [{
			label: n,
			value: Math.round(r.solved * 100),
			note: Z(r.solved),
			...K(e)
		}] : [];
	});
}
function jt(e) {
	return {
		head: ["Solver", ...e.groups.map((e) => `${e.name} (${e.count})`)],
		rows: Object.entries(e.solvers).map(([t, n]) => [n, ...e.groups.map((e) => {
			let n = e.cells[t];
			return [`${Math.round(n.solved * 100)}%`, n.solved > 0 ? `median ${n.median_examined.toLocaleString("en")}` : ""];
		})])
	};
}
function Mt(e) {
	let { head: t, rows: n } = jt(e);
	return b("div", { class: "sl-table-scroll" }, b("table", { class: "sl-table" }, b("thead", {}, b("tr", {}, ...t.map((e) => b("th", {}, e)))), b("tbody", {}, ...n.map(([e, ...t]) => b("tr", {}, b("th", { scope: "row" }, e), ...t.map(([e, t]) => b("td", {}, e, ...t ? [b("small", {}, t)] : [])))))));
}
function Nt(e) {
	return [...new Set(e.rounds.flatMap((e) => Object.keys(e.solved)))].map((t) => ({
		name: t,
		points: e.rounds.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
	}));
}
async function Q(e) {
	try {
		let t = await fetch(e);
		return t.ok ? await t.json() : null;
	} catch {
		return null;
	}
}
var Pt = class {
	host;
	base;
	element;
	body = b("div", { class: "sl-dashboard" });
	openButton;
	opened = !1;
	stops = [];
	constructor(e, t) {
		this.host = e, this.base = t, this.openButton = x("Show the results", () => void this.open()), this.element = w("Results", this.openButton, this.body), this.element.classList.add("sl-results");
		let n = this.element.ownerDocument.defaultView;
		if (n && "IntersectionObserver" in n) {
			let e = new n.IntersectionObserver((t) => {
				t.some((e) => e.isIntersecting) && (e.disconnect(), this.open());
			}, { rootMargin: "200px" });
			e.observe(this.element), this.stops.push(() => e.disconnect());
		}
	}
	destroy() {
		for (let e of this.stops.splice(0)) e();
	}
	chart(e) {
		let t = b("div", { class: "sl-chart" });
		return requestAnimationFrame(() => this.stops.push(Ze(t, e))), t;
	}
	async open() {
		if (this.opened) return;
		this.opened = !0, this.openButton.hidden = !0, this.body.textContent = "Loading the results.";
		let [e, t] = await Promise.all([Q(new URL("benchmark.json", this.base)), Q(new URL("zero-training.json", this.base))]);
		this.body.replaceChildren(), e && this.showBenchmark(e), t && t.rounds.length > 0 && this.showTraining(t), e && this.body.append(T("Every number", b("p", { class: "ag-muted" }, "Share solved, and under it the median positions examined on the levels that solver solved."), Mt(e))), !e && !t && (this.body.textContent = "No results are published yet.");
	}
	showBenchmark(e) {
		let t = e.budget.toLocaleString("en");
		this.body.append(b("p", { class: "ag-muted" }, `Every solver ran on the same held-out generated levels with the same budget: ${t} positions examined per level. None of these levels was used in training.`), b("div", { class: "ag-stats" }, ...kt(e).map(({ value: e, label: t }) => ne(e, t))), b("div", { class: "ag-grid sl-groups" }, ...Ft(e).map((n) => T(`${It(n.name, t)}: share solved (${n.count} levels)`, this.chart((t) => Xe(At(e, n), 100, { width: t }))))));
	}
	showTraining(e) {
		let t = Nt(e), n = e.rounds.flatMap((e) => e.replays), r = b("select", {
			class: "ag-select",
			"aria-label": "Replay"
		});
		n.forEach((e, t) => r.append(b("option", { value: String(t) }, `Round ${e.round}, ${e.tier}: ${e.solved ? "solved" : "failed"} in ${Lt(e.moves)} pushes`)));
		let i = x("Play on the board", () => {
			let e = n[Number(r.value)];
			e && this.host.replay(v(e.xsb), e.moves);
		});
		this.body.append(T(`Self-play: share of each round's games solved, per level size (${e.rounds.length} rounds)`, b("p", { class: "ag-muted" }, "The tree search net starts knowing nothing and learns only from its own games."), this.chart((e) => Je(t, {
			width: e,
			height: 220,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		})), b("div", { class: "ag-row" }, b("span", { class: "ag-muted" }, "Watch a game from any round:"), r, i)));
	}
};
function Ft(e) {
	let t = X(e);
	return t ? [t, ...e.groups.filter((e) => e !== t)] : e.groups;
}
function It(e, t) {
	return e === "all" ? "All levels" : e.startsWith("classical fails") ? `Levels classical A* cannot finish in ${t} positions` : `${e.charAt(0).toUpperCase()}${e.slice(1)} levels`;
}
function Lt(e) {
	let t = 0;
	for (let n of e) n !== n.toLowerCase() && (t += 1);
	return t;
}
// src/lab/styles.ts
var Rt = "\n.ai-game--sokoban .sl-picker { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\n.ai-game--sokoban .sl-picker-label { font-weight: 600; }\n.ai-game--sokoban .sl-title { font-weight: 600; }\n.ai-game--sokoban .sl-board {\n  position: relative; display: flex; justify-content: center; min-width: 0;\n  padding: 8px; border-radius: var(--ag-radius); background: var(--ag-bg); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--sokoban .sl-board.sl-solved { outline-color: var(--ag-good); }\n.ai-game--sokoban .sl-canvas { display: block; max-width: 100%; border-radius: 4px; }\n.ai-game--sokoban .sl-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #08130f; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--sokoban .sl-board.sl-solved .sl-badge { display: block; }\n.ai-game--sokoban .sl-stats { display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-hint { font-size: 13px; }\n.ai-game--sokoban .sl-message:empty, .ai-game--sokoban .sl-progress:empty { display: none; }\n.ai-game--sokoban .sl-controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }\n.ai-game--sokoban .sl-dpad {\n  display: grid; grid-template-columns: repeat(3, 48px); grid-template-rows: repeat(3, 44px); gap: 4px;\n}\n.ai-game--sokoban .sl-dpad .ag-button { padding: 0; font-size: 20px; min-height: 0; }\n.ai-game--sokoban .sl-dpad-u { grid-column: 2; grid-row: 1; }\n.ai-game--sokoban .sl-dpad-l { grid-column: 1; grid-row: 2; }\n.ai-game--sokoban .sl-dpad-r { grid-column: 3; grid-row: 2; }\n.ai-game--sokoban .sl-dpad-d { grid-column: 2; grid-row: 3; }\n.ai-game--sokoban .sl-tools { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }\n.ai-game--sokoban .sl-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-xsb-label { font-size: 13px; color: var(--ag-muted); }\n.ai-game--sokoban .sl-xsb {\n  width: 100%; font-family: var(--ag-mono); font-size: 13px; line-height: 1.2; white-space: pre; resize: vertical;\n}\n.ai-game--sokoban .sl-race { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr)); gap: 10px; }\n.ai-game--sokoban .sl-race-controls { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: end; }\n.ai-game--sokoban .sl-race-controls .ag-field { width: 16em; max-width: 100%; }\n.ai-game--sokoban .sl-race-chart { max-width: 720px; }\n.ai-game--sokoban .sl-swatch {\n  display: inline-block; width: 10px; height: 10px; margin-right: 6px; border-radius: 2px; vertical-align: baseline;\n}\n.ai-game--sokoban .sl-results .ag-panel-title + .ag-button { align-self: start; }\n.ai-game--sokoban .sl-dashboard { display: flex; flex-direction: column; gap: var(--ag-gap); }\n.ai-game--sokoban .sl-chart { min-width: 0; }\n.ai-game--sokoban .ag-grid.sl-groups { grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); }\n.ai-game--sokoban .sl-table { width: 100%; border-collapse: collapse; font-size: 12px; font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-table th, .ai-game--sokoban .sl-table td {\n  padding: 4px 6px; border-bottom: 1px solid var(--ag-line); text-align: left; vertical-align: top;\n}\n.ai-game--sokoban .sl-table thead th { color: var(--ag-muted); font-weight: 600; }\n.ai-game--sokoban .sl-table td small { display: block; color: var(--ag-muted); font-size: 11px; white-space: nowrap; }\n.ai-game--sokoban .sl-table-scroll { overflow-x: auto; }\n.ai-game--sokoban .sl-dashboard h4 { margin: 12px 0 4px; font-size: 14px; }\n.ai-game--sokoban .sl-lane { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.ai-game--sokoban .sl-lane-name { font-weight: 600; font-size: 14px; }\n.ai-game--sokoban .sl-lane canvas { width: 100%; height: auto; border-radius: 4px; background: var(--ag-bg); }\n.ai-game--sokoban .sl-lane-result { font-size: 13px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-lane-result.sl-won { color: var(--ag-good); font-weight: 600; }\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--sokoban .sl-board { transition: none; }\n}\n";
function zt(e) {
	se(e, "sokoban", Rt);
}
// src/lab/lab.ts
var $ = 100, Bt = 60, Vt = 110;
function Ht(e, t = {}) {
	zt(e.ownerDocument);
	let n = new Wt(e, t);
	return { destroy: () => n.destroy() };
}
function Ut() {
	try {
		let e = [...y("; Showcase levels for the sokoban-solvers lab. All original: the first six are hand-made teaching levels, the rest\n; come from the lab's own generator with the settings noted under each title. Ordered from easiest to hardest for the\n; classical solver.\n\n; First push\n#######\n#@ $ .#\n#######\n\n; Mind the corner\n ######\n #    #\n## $  #\n#@  # #\n# .   #\n#######\n\n; Round the pillar\n #######\n #  .  #\n##$# # #\n#  @   #\n#      #\n########\n\n; Two boxes, one door\n#########\n#.  #  .#\n#   #   #\n# $   $ #\n#   @   #\n#########\n\n; Side by side\n #######\n #  .  #\n## $$  #\n#   .  #\n#  @   #\n########\n\n; Swap places\n #######\n #. @ .#\n # $ $ #\n ## # ##\n  #   #\n  #####\n\n; Crossroads\n; Generated: 10x10, 4 boxes, 38 floor cells, turn chance 0.5, 1500 pulls, seed 100\n########\n#. .   #\n#    $##\n#  $  ###\n# ##  # #\n#@$  $ .#\n# .     #\n# ##### #\n# #   # #\n###   ###\n\n; Back rooms\n; Generated: 11x11, 5 boxes, 48 floor cells, turn chance 0.5, 2000 pulls, seed 136\n   #######\n   #  .  #\n   # ##  #\n#### ##  #\n#@$ .## .##\n# ### $   #\n# ### $ $ #\n#.       ##\n# $   ##.#\n# ###    #\n### ######\n\n; Warehouse\n; Generated: 13x11, 6 boxes, 60 floor cells, turn chance 0.45, 3000 pulls, seed 4610\n ############\n #          #\n # ##.$  $. #\n #      $   #\n ##### #    #\n     #     .#\n     # #    #\n    ##$* .# #\n    #@$.    #\n    ####    #\n       ######\n\n; Long gallery\n; Generated: 11x11, 5 boxes, 48 floor cells, turn chance 0.5, 2000 pulls, seed 2764\n###########\n#       . #\n# $ $  $@ #\n##      $.#\n ###$#  . #\n  ##      #\n  #  ..   #\n  ####### #\n       ## #\n       #  #\n       ####\n\n; The long haul\n; Generated: 13x11, 6 boxes, 60 floor cells, turn chance 0.45, 3000 pulls, seed 4357\n#############\n#     .     #\n# ## $..  . #\n# ## #.#  $ #\n# ##   ##.$@#\n# $  $ ##   #\n##### ### $ #\n   #  # # # #\n   #  # # # #\n   #  # #   #\n   #### #####\n"), ...y("; Race levels: held-out generated levels where classical A* runs out of its budget and the learned heuristic\n; does not. Written by `learned race-levels` from the benchmark results; do not edit by hand.\n\n; Race 1\n; crowded tier, seed 1000005: classical A* uses all 5000 positions, the learned heuristic solves it in 25 (24 pushes)\n##############\n#         .  #\n# $##*#  ..###\n#  ## #*$#.###\n# .          #\n# $      #$###\n#      $ #@#\n# . ###  #$#\n#.$ #### # #\n#   #### # #\n#.       # #\n# $ ###    #\n#        ###\n##########\n\n; Race 2\n; crowded tier, seed 1000006: classical A* uses all 5000 positions, the learned heuristic solves it in 31 (21 pushes)\n     #########\n     #       #\n #####$#$#$# #\n #   . . .   #\n##$#######   #\n# .#####   # #\n#   ####     #\n# $ ###   .  #\n#   ###  .   #\n#  .#   $ $  #\n#   #$##  @# #\n# # #.##$# * #\n#    .     # #\n##############\n\n; Race 3\n; crowded tier, seed 1000100: classical A* uses all 5000 positions, the learned heuristic solves it in 33 (32 pushes)\n    ###    ###\n##### ###### #\n# $     .  # #\n# . $ ###### #\n# $#  ###### #\n#    .###### #\n# *$# ##     #\n#.  # $     .#\n#.$ . $      #\n#     #  .   #\n# ###$########\n# ###@$      #\n#   .       ##\n#############\n\n; Race 4\n; crowded tier, seed 1000085: classical A* uses all 5000 positions, the learned heuristic solves it in 38 (22 pushes)\n############\n#  ##      #\n# .## ###  #\n#     ###  ###\n# $######   .#\n#    ####  # #\n# *$.####  # #\n#  .$   . $  #\n#   ####   #$#\n# ######     #\n# .  $@$   $ #\n# ######  .  #\n#     $. .   #\n##############\n\n; Race 5\n; crowded tier, seed 1000125: classical A* uses all 5000 positions, the learned heuristic solves it in 51 (30 pushes)\n #############\n #    .      #\n## $         #\n# . $  *.$   #\n#            #\n#       $ $..#\n# #. $.$    ##\n#   .      ##\n#### ###.  #\n   # ### # #\n   ##### #$#\n     #   $@#\n     #   ###\n     #####\n\n; Race 6\n; crowded tier, seed 1000156: classical A* uses all 5000 positions, the learned heuristic solves it in 74 (24 pushes)\n##############\n#        #   #\n#    $ $.$   #\n# # .##.### ##\n#    ## ###$#\n# #  ## ### ##\n# # ###.# .* #\n# #.   $$    #\n# # ### # #  #\n#          $.#\n######  .    #\n     ##  $@$ #\n     #      .#\n     #########\n\n; Race 7\n; crowded tier, seed 1000043: classical A* uses all 5000 positions, the learned heuristic solves it in 87 (29 pushes)\n###########\n#.        ####\n#.$          #\n#  #   $ $ $ #\n#  #  ..  .  #\n##*$ $  $   ##\n #@#..  .   ##\n #### $      #\n    ##.   #  #\n     # ##$#  #\n     # ## #  #\n     #       #\n     ####    #\n        ######\n\n; Race 8\n; large tier, seed 1000159: classical A* uses all 5000 positions, the learned heuristic solves it in 288 (22 pushes)\n############\n#          #\n#   $. $@  #\n#* #  # $  #\n# $#. $.  .#\n# .#####  ##\n## ###   .#\n # ##### ###\n## ##  $   #\n#.    $    #\n############\n")];
		return e.forEach((e, t) => {
			e.level.title || (e.level.title = `Level ${t + 1}`);
		}), {
			puzzles: e,
			error: null
		};
	} catch (e) {
		return {
			puzzles: [],
			error: `The level list could not be read: ${e instanceof Error ? e.message : String(e)}`
		};
	}
}
var Wt = class {
	root;
	puzzles;
	session;
	mode = "play";
	wasSolved = !1;
	timer = 0;
	sequenceEnd = null;
	view;
	picker;
	solver;
	race;
	insight;
	dashboard;
	editor;
	frame;
	title = b("p", { class: "sl-title" });
	board = b("div", { class: "sl-board" });
	badge = b("span", {
		class: "sl-badge",
		"aria-hidden": "true"
	}, "Solved");
	moves = b("span");
	pushes = b("span");
	status = b("p", { class: "sl-status" });
	undoButton = x("Undo", () => this.act({ kind: "undo" }));
	redoButton = x("Redo", () => this.act({ kind: "redo" }));
	editButton = x("Edit level", () => this.enterEdit());
	playOnly;
	onKey = (e) => this.handleKey(e);
	onPageKey = (e) => this.handlePageKey(e);
	constructor(e, t) {
		this.root = e;
		let n = t.modelBase ?? new URL(
			/* @vite-ignore */
			"./models/",
			import.meta.url
		), r = new Qe(n), { puzzles: i, error: a } = Ut();
		this.puzzles = i, this.picker = new we(i.map((e) => e.level.title), (e) => {
			let t = this.puzzles[e];
			t && this.load(t, e);
		}), this.view = new Ue(this.board, {
			onCell: (e) => this.walkTo(e),
			onPaint: (e) => this.editor.paint(e)
		}), this.solver = new Ct({
			puzzle: () => this.session.puzzle,
			playSolution: (e) => this.playSolution(e),
			stopPlayback: () => this.stopSequence(),
			announce: (e) => this.announce(e)
		}, r), this.race = new yt({
			puzzle: () => this.session.puzzle,
			announce: (e) => this.announce(e)
		}, r), this.dashboard = new Pt({ replay: (e, t) => {
			this.load(e, null), this.playSolution(t);
		} }, n), this.insight = new Ot({
			puzzle: () => this.session.puzzle,
			setOverlay: (e) => this.view.setOverlay(e)
		}, r), this.editor = new ye({
			show: (e) => this.view.showEditor(e),
			play: (e) => {
				this.exitEdit(), this.load(e, null);
			},
			cancel: () => {
				this.exitEdit(), this.view.showPlay(this.session.puzzle.level, this.session.state);
			},
			announce: (e) => this.announce(e)
		}), this.editor.element.hidden = !0;
		let o = xe((e) => this.load(e, null), (e) => this.announce(e)), s = b("div", { class: "ag-row" }, this.picker.element, this.editButton), c = b("p", { class: "sl-stats" }, this.moves, this.pushes, b("span", { class: "sl-hint" }, "Arrows or WASD to move, Z to undo, R to restart"));
		this.board.append(this.badge);
		let l = b("div", { class: "sl-controls" }, b("div", { class: "ag-row" }, this.undoButton, this.redoButton, x("Restart", () => this.act({ kind: "restart" }))), this.buildDpad());
		this.playOnly = [
			s,
			c,
			this.status,
			l,
			o,
			this.solver.element,
			this.race.element,
			this.insight.element,
			this.dashboard.element
		], this.frame = fe(e, "sokoban"), this.frame.top.append(s), this.frame.stage.append(this.title, this.board, c, this.status, l), this.frame.side.append(this.insight.element, this.solver.element, o, this.editor.element), this.frame.wide.append(this.race.element, this.dashboard.element), e.addEventListener("keydown", this.onKey), e.ownerDocument.addEventListener("keydown", this.onPageKey);
		let u = i[0];
		this.session = new Ie(u ?? this.fallbackPuzzle()), this.load(this.session.puzzle, u ? 0 : null), a && this.setStatus(a, !0);
	}
	destroy() {
		this.stopSequence(), this.solver.reset(), this.race.reset(), this.dashboard.destroy(), this.view.destroy(), this.root.removeEventListener("keydown", this.onKey), this.root.ownerDocument.removeEventListener("keydown", this.onPageKey), pe(this.root, "sokoban");
	}
	fallbackPuzzle() {
		let e = A;
		return p(N(e.width, e.height, e.boxes, e.seed));
	}
	buildDpad() {
		let e = b("div", {
			class: "sl-dpad",
			role: "group",
			"aria-label": "Move"
		});
		for (let [t, n, r] of [
			[
				"u",
				"↑",
				"Move up"
			],
			[
				"l",
				"←",
				"Move left"
			],
			[
				"r",
				"→",
				"Move right"
			],
			[
				"d",
				"↓",
				"Move down"
			]
		]) {
			let i = x(n, () => this.act({
				kind: "move",
				direction: t
			}), {
				class: `ag-button sl-dpad-${t}`,
				"aria-label": r
			});
			e.append(i);
		}
		return e;
	}
	load(e, t) {
		this.stopSequence(), this.solver.reset(), this.session = new Ie(e), this.race.reset(), this.wasSolved = this.session.solved, this.picker.show(t), this.title.textContent = e.level.title || "Untitled level", this.view.showPlay(e.level, e.start), this.setStatus("", !1), this.update();
	}
	handlePageKey(e) {
		!e.defaultPrevented && de(this.root) && this.handleKey(e);
	}
	handleKey(e) {
		if (this.mode !== "play") return;
		let t = e.target;
		if (t instanceof Element && t.closest("input, textarea, select")) return;
		let n = Ce(e.key, e.ctrlKey || e.metaKey || e.altKey);
		n !== null && (e.preventDefault(), this.act(n));
	}
	act(e) {
		this.stopSequence();
		let { session: t } = this;
		switch (e.kind) {
			case "move":
				this.step(e.direction, $);
				return;
			case "undo":
				t.undo() && this.view.moveTo(t.state, $);
				break;
			case "redo":
				t.redo() && this.view.moveTo(t.state, $);
				break;
			case "restart": t.restart(), this.view.showPlay(t.puzzle.level, t.state);
		}
		this.update();
	}
	step(e, t) {
		return this.session.solved || !this.session.step(e) ? !1 : (this.view.moveTo(this.session.state, t), this.update(), !0);
	}
	walkTo(e) {
		if (this.stopSequence(), this.session.solved) return;
		let { level: t } = this.session.puzzle, n = Le(t, this.session.state, e);
		n && this.sequence(n, n.length === 1 ? $ : Bt);
	}
	playSolution(e) {
		this.stopSequence(), this.session.restart(), this.view.showPlay(this.session.puzzle.level, this.session.state), this.update(), this.solver.setPlaying(!0), this.sequence(e, Vt, () => this.solver.setPlaying(!1)), this.view.focus();
	}
	sequence(e, t, n) {
		this.stopSequence(), this.sequenceEnd = n ?? null;
		let r = new Re(e), i = () => {
			this.timer = 0;
			let e = r.next();
			e === null || !this.step(e, t) || r.done ? this.stopSequence() : this.timer = window.setTimeout(i, t);
		};
		i();
	}
	stopSequence() {
		this.timer && window.clearTimeout(this.timer), this.timer = 0;
		let e = this.sequenceEnd;
		this.sequenceEnd = null, e?.();
	}
	enterEdit() {
		this.stopSequence(), this.solver.reset(), this.race.reset(), this.insight.reset(), this.mode = "edit";
		for (let e of this.playOnly) e.hidden = !0;
		this.editor.element.hidden = !1, this.title.textContent = "Editing", this.board.classList.remove("sl-solved"), this.editor.start(O.fromPuzzle(this.session.puzzle)), this.editor.element.querySelector("button")?.focus();
	}
	exitEdit() {
		this.mode = "play";
		for (let e of this.playOnly) e.hidden = !1;
		this.editor.element.hidden = !0, this.title.textContent = this.session.puzzle.level.title || "Untitled level", this.update(), this.view.focus();
	}
	update() {
		let { session: e } = this;
		this.moves.textContent = `Moves ${e.moves}`, this.pushes.textContent = `Pushes ${e.pushes}`, this.undoButton.disabled = !e.canUndo, this.redoButton.disabled = !e.canRedo;
		let t = e.solved;
		if (this.board.classList.toggle("sl-solved", t && this.mode === "play"), t && !this.wasSolved) {
			let t = `Solved in ${e.moves} moves and ${e.pushes} pushes.`;
			this.setStatus(t, !1), this.announce(t);
		} else !t && this.wasSolved && this.setStatus("", !1);
		this.wasSolved = t;
	}
	setStatus(e, t) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t);
	}
	announce(e) {
		this.frame.live.textContent = "", window.setTimeout(() => {
			this.frame.live.textContent = e;
		}, 50);
	}
}, Gt = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Kt = le("sokoban", (e, t) => Ht(e, {
	modelBase: Gt,
	...t
}));
export { Kt as mount };
