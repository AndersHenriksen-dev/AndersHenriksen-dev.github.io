import { t as e } from "./chunks/defineProperty-C0HyUsAO.js";
// ../shared/levels/blocks.txt?raw
var t = "; Showcase boards for the sliding blocks, from easy to hard. Every layout is original: each was made by\n; `uv run sliding generate-blocks` with the settings in its note line, which picks the position farthest from solved.\n; Bring block a to the goal cells (the dots, or the capital letters of a block standing on them).\n\n; First shuffle\n; 3x4, target 2x1, pieces 1x2 1x1 1x1 1x1 2x1, seed 1\nffc\ndaa\neb-\n.B-\n\n; Square peg\n; 4x4, target 2x2, pieces 1x2 1x2 2x1 1x1 1x1, seed 1\necb-\n-cbf\ndDAa\n-.Aa\n\n; Four bars\n; 4x5, target 2x2, pieces 2x1 2x1 2x1 2x1 1x2 1x1 1x1, seed 1\n-ccg\nbbaa\n-haa\neEF-\ndDF-\n\n; Tight squeeze\n; 4x5, target 2x2, pieces 1x2 1x2 1x2 2x1 2x1 1x1 1x1 1x1, seed 1\nbaai\nbaa-\neeff\n-CDg\n-CDh\n\n; Wide load\n; 5x4, target 2x2, pieces 1x2 1x2 1x2 2x1 2x1 1x1 1x1 1x1 1x1, seed 1\nbdcff\nbdci-\ngEEaa\nhJ.aa\n", n = {
	tiles: [
		{
			title: "First slides",
			length: 8,
			moves: "urdlurul"
		},
		{
			title: "Halfway there",
			length: 22,
			moves: "rdrulddluurddlurrdluul"
		},
		{
			title: "The long way round",
			length: 27,
			moves: "dlurddlurrdlurullddruruldlu"
		},
		{
			title: "Fifteen, gently",
			length: 23,
			moves: "rruuuldldrdluuurddlurul"
		},
		{
			title: "Deep scramble",
			length: 40,
			moves: "lurddldruluuldddrulldrrulldruurrdldlluuu"
		},
		{
			title: "Any shuffle",
			length: 48,
			moves: "drrrululurddluuldrrruldrdldrullluurdrrdlldlurulu"
		},
		{
			title: "Past the budget",
			length: 48,
			moves: "druuldruurdddllururddrulluurdrddlurdlluuulddruul"
		},
		{
			title: "Fifty-eight",
			length: 58,
			moves: "urddruuuldddruuruldrddluuruldldldrruruuldllddruuuldrrdlluu"
		}
	],
	blocks: [
		{
			title: "First shuffle",
			length: 16,
			moves: "eDdDaLbRdRdDaDbUdReRfDcLbUdUeRaD"
		},
		{
			title: "Square peg",
			length: 35,
			moves: "dDcDcLeReDeDbLfUfLaUdRdReDbDfLfLbUeUdLdLaDbRbReUeUcRfDeLcUcRdUeRfUdUaL"
		},
		{
			title: "Four bars",
			length: 54,
			moves: "cLfRdReRgLhLhDbDcDgLgLaUbRfUdRhUeLeDbDhRhRcDaLfUbRcDfUhRaDaLhLhUbUcRcRaDhLfLhLfLbUcUdUeReRaDbUcUdUdLdLeUeUaR"
		},
		{
			title: "Tight squeeze",
			length: 98,
			moves: "cLdLgLgDfDeRcUeRdUgLgLhLhLfDeDiDiDaRdUdUhUfLhUhRcRgUfLeDgUhDhRcRfUeLeLcDgRgRfUhDiDgRfRbDbDdLaLgUfRbRdDdDgUaLfUcUeRdDiUhUeRbDaDgLgLfUcUhLiDcRaRdUdUbLhLhDaDdUbUgDgRdRbUbUaLiLiUeUhRaDhRiLiLdDfLcUeUaR"
		},
		{
			title: "Wide load",
			length: 123,
			moves: "iRjRhRgDeLcDfLiUaUjRhRgRjRhRgReDbDdDfLfLiLiLaUhUgReRbDhRgUeRdDfDiLcUgLhLjUeRgDcDiRfUbUdUgLcDgLdDiDiLcUcUdRgRbDgUiLgUdLcDeLfRiUgLdUeLhDjDaDfRfRiRgUbUeLcDiRiDfLfLaUhUhRcReRbDgDfLiDaLhUhUjUjUcRiRiDaDfRhLjUcUiReRdDgRbUbUdLeLiLcDjDhRfRgUaLiUeRjLcUeRaD"
		}
	]
}, r = "; Showcase boards for the tile puzzle: the 8-puzzle, then the 15-puzzle, from easy to hard.\n; Each board is made by `uv run sliding generate-tiles` with the settings in its note line.\n\n; First slides\n; 3x3, 8 slides, seed 1\n1 6 .\n4 3 2\n7 5 8\n\n; Halfway there\n; 3x3, random, seed 4\n4 5 6\n8 7 1\n2 3 .\n\n; The long way round\n; 3x3, random, seed 11\n2 6 1\n3 7 4\n8 . 5\n\n; Fifteen, gently\n; 4x4, 25 slides, seed 1\n 1 12  3  .\n 5  2  4  7\n 9  6 15 11\n13 10 14  8\n\n; Deep scramble\n; 4x4, 60 slides, seed 2\n 4  9  6  2\n10  1  7  5\n . 13 15  8\n11  3 14 12\n\n; Any shuffle\n; 4x4, random, seed 2\n 9  8  3  6\n 2 10  1  .\n14 15 13 11\n 7  4  5 12\n\n; Past the budget\n; 4x4, random, seed 1\n 5 14  2 15\n 6  3  9  .\n10  7  4 12\n13  8  1 11\n\n; Fifty-eight\n; 4x4, random, seed 4\n10 11 14 12\n13  7  8  .\n 9  1  6  3\n 2  4  5 15\n", i = [
	"U",
	"D",
	"L",
	"R"
], a = class extends Error {
	constructor(t, n) {
		super(n), e(this, "code", void 0), this.code = t;
	}
};
function o(e) {
	let t = e.split("\n").map((e) => e.replace(/\r$/, ""));
	for (; t.length && !t[0];) t.shift();
	for (; t.length && !t[t.length - 1];) t.pop();
	if (t.length === 0) throw new a("empty", "The board has no rows.");
	let n = Math.max(...t.map((e) => e.length));
	return t.map((e) => e.padEnd(n, "#"));
}
function s(e, t, n) {
	let r = t.map((e) => Math.floor(e / n)), i = t.map((e) => e % n), o = Math.min(...r), s = Math.min(...i), c = {
		letter: e,
		width: Math.max(...i) - s + 1,
		height: Math.max(...r) - o + 1
	};
	if (c.width * c.height !== t.length) throw new a("shape", `Piece '${e}' is not a filled rectangle.`);
	return [c, o * n + s];
}
function c(e, t, n) {
	let r = [];
	for (let i = 0; i < t.height; i++) for (let a = 0; a < t.width; a++) r.push(n + i * e.width + a);
	return r;
}
function l(e, t = "") {
	let n = o(e), r = n[0].length, i = n.length, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
	if (n.forEach((e, t) => {
		[...e].forEach((e, n) => {
			let i = t * r + n;
			if (e === "#") l.add(i);
			else if (e === ".") u.add(i);
			else if (/^[A-Za-z]$/.test(e)) {
				let t = e.toLowerCase();
				d.has(t) || d.set(t, []), d.get(t).push(i), e !== t && u.add(i);
			} else if (e !== " " && e !== "-") throw new a("char", `'${e}' is not part of a board: use #, space, -, . and letters.`);
		});
	}), !d.has("a")) throw new a("no-target", "The board needs a target piece, written 'a'.");
	let f = [...d.keys()].sort().map((e) => s(e, d.get(e), r)), p = f.map(([e]) => e), m = f.map(([, e]) => e), h = p[0], g = u.size ? Math.min(...u) : -1, _ = {
		width: r,
		height: i,
		walls: l,
		pieces: p,
		goal: g,
		goals: u
	}, v = u.size && g % r + h.width <= r ? c(_, h, g) : [];
	if (v.length !== u.size || v.some((e) => !u.has(e)) || u.size === 0) throw new a("goal", "The goal cells must have exactly the target piece's shape.");
	if ([...u].some((e) => l.has(e))) throw new a("goal", "A goal cell cannot be a wall.");
	return {
		board: _,
		start: m,
		title: t
	};
}
function u(e, t) {
	let n = Array.from({ length: e.width * e.height }, (t, n) => e.walls.has(n) ? "#" : "-");
	for (let t of e.goals) n[t] = ".";
	e.pieces.forEach((r, i) => {
		for (let a of c(e, r, t[i])) n[a] = e.goals.has(a) ? r.letter.toUpperCase() : r.letter;
	});
	let r = [];
	for (let t = 0; t < e.height; t++) r.push(n.slice(t * e.width, (t + 1) * e.width).join(""));
	return r.join("\n");
}
function d(e, t) {
	return {
		U: -e.width,
		D: e.width,
		L: -1,
		R: 1
	}[t];
}
function f(e, t) {
	let n = /* @__PURE__ */ new Map();
	return e.pieces.forEach((r, i) => {
		for (let a of c(e, r, t[i])) n.set(a, i);
	}), n;
}
function p(e, t, n, r) {
	let i = Math.floor(n / e.width), a = n % e.width;
	return r === "U" ? i > 0 : r === "D" ? i + t.height < e.height : r === "L" ? a > 0 : a + t.width < e.width;
}
function m(e, t, n, r, i = f(e, t)) {
	let a = e.pieces[n], o = t[n];
	if (!p(e, a, o, r)) return null;
	let s = o + d(e, r);
	for (let t of c(e, a, s)) if (e.walls.has(t) || (i.get(t) ?? n) !== n) return null;
	let l = [...t];
	return l[n] = s, l;
}
function h(e, t) {
	let n = f(e, t), r = [];
	return e.pieces.forEach((a, o) => {
		for (let s of i) m(e, t, o, s, n) !== null && r.push(a.letter + s);
	}), r;
}
function g(e, t) {
	return t[0] === e.goal;
}
function _(e) {
	return i.includes(e);
}
function v(e, t, n) {
	let r = new Map(e.pieces.map((e, t) => [e.letter, t]));
	if (n.length % 2) throw Error("Moves come in pairs: a piece letter, then U, D, L or R.");
	let i = "";
	for (let a = 0; a < n.length; a += 2) {
		let o = n[a], s = n[a + 1], c = r.get(o);
		if (c === void 0 || !_(s)) throw Error(`Unknown move '${o + s}': write a piece letter, then U, D, L or R.`);
		let l = m(e, t, c, s);
		l !== null && (t = l, i += o + s);
	}
	return {
		state: t,
		applied: i
	};
}
// src/blocks/game.ts
var y = [
	"wall",
	"goal",
	"target",
	"piece",
	"joins_right",
	"joins_down"
], b = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "board", void 0), this.puzzle = t, this.board = t.board;
	}
	start() {
		return this.puzzle.start;
	}
	moves(e) {
		return h(this.board, e);
	}
	apply(e, t) {
		let n = v(this.board, e, t);
		if (n.applied !== t) throw Error(`The move '${t}' is blocked here.`);
		return n.state;
	}
	isSolved(e) {
		return g(this.board, e);
	}
	key(e) {
		return e.join(",");
	}
	encode(e) {
		let { board: t } = this, n = t.width * t.height, r = new Float32Array(y.length * n);
		for (let e of t.walls) r[e] = 1;
		for (let e of t.goals) r[n + e] = 1;
		return t.pieces.forEach((i, a) => {
			let o = e[a];
			for (let e of c(t, i, o)) {
				r[(a === 0 ? 2 : 3) * n + e] = 1;
				let s = Math.floor((e - o) / t.width);
				(e - o) % t.width < i.width - 1 && (r[4 * n + e] = 1), s < i.height - 1 && (r[5 * n + e] = 1);
			}
		}), {
			channels: y.length,
			rows: t.height,
			cols: t.width,
			data: r
		};
	}
}, x = {
	u: "U",
	d: "D",
	l: "L",
	r: "R"
}, S = class {
	constructor(t, n) {
		e(this, "board", void 0), e(this, "colours", void 0), e(this, "columns", void 0), e(this, "rows", void 0), this.board = t, this.colours = n, this.columns = t.width, this.rows = t.height;
	}
	draw(e, t, n, r, i, a) {
		let o = this.colours(), { board: s } = this;
		e.fillStyle = o.board, e.fillRect(0, 0, this.columns * t, this.rows * t);
		for (let n of s.walls) e.fillStyle = o.wall, e.fillRect(n % s.width * t, Math.floor(n / s.width) * t, t, t);
		let c = Math.max(2, t * .05);
		s.pieces.forEach((l, u) => {
			let d = n[u], f = r[u], p = d % s.width + (f % s.width - d % s.width) * i, m = Math.floor(d / s.width) + (Math.floor(f / s.width) - Math.floor(d / s.width)) * i;
			e.fillStyle = u === 0 ? o.target : o.tile, e.beginPath(), e.roundRect(p * t + c, m * t + c, l.width * t - 2 * c, l.height * t - 2 * c, t * .14), e.fill(), u === a && (e.strokeStyle = o.selected, e.lineWidth = Math.max(2, t * .07), e.stroke());
		});
		let l = Math.floor(s.goal / s.width), u = s.goal % s.width, d = s.pieces[0];
		e.strokeStyle = o.goal, e.lineWidth = Math.max(2, t * .06), e.setLineDash([t * .15, t * .1]);
		let f = t * .08;
		e.strokeRect(u * t + f, l * t + f, d.width * t - 2 * f, d.height * t - 2 * f), e.setLineDash([]);
	}
}, ee = class {
	constructor(t, n, r) {
		e(this, "puzzle", void 0), e(this, "optimal", void 0), e(this, "game", void 0), e(this, "painter", void 0), e(this, "title", void 0), e(this, "hint", "Bring the red block to the dashed goal. Drag a block, or click it and use the arrow keys. Space picks the next block."), e(this, "touchHint", "Bring the red block to the dashed goal. Drag a block to slide it."), this.puzzle = t, this.optimal = n, this.game = new b(t), this.painter = new S(t.board, r), this.title = t.title;
	}
	move(e, t, n) {
		if (t < 0) return null;
		let r = this.puzzle.board.pieces[t].letter + x[n];
		return this.game.moves(e).includes(r) ? r : null;
	}
	arrowMove(e, t, n) {
		return this.move(e, n, t);
	}
	click(e, t, n) {
		let r = this.pieceAt(e, t);
		return {
			moves: [],
			select: r >= 0 ? r : n
		};
	}
	pieceAt(e, t) {
		return f(this.puzzle.board, e).get(t) ?? -1;
	}
	dragMove(e, t, n) {
		return this.move(e, t, n);
	}
	nextPiece(e) {
		return (e + 1) % this.puzzle.board.pieces.length;
	}
	text(e) {
		return u(this.puzzle.board, e);
	}
};
// src/lab/numbers.ts
function C(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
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
var te = 0;
function ne(e) {
	return te += 1, `${e}-${te}`;
}
function E(e, t, n, r) {
	let i = ne("ag-field"), a = w("input", {
		id: i,
		type: "number",
		inputmode: "numeric",
		min: String(n),
		max: String(r),
		step: "1",
		value: String(t)
	});
	return {
		wrap: w("div", { class: "ag-field" }, w("label", { for: i }, e), a),
		input: a
	};
}
function re(e, t) {
	let n = ne("ag-check"), r = w("input", {
		id: n,
		type: "checkbox"
	});
	return r.checked = t, {
		wrap: w("div", { class: "ag-check" }, r, w("label", { for: n }, e)),
		input: r
	};
}
function D(e, ...t) {
	return w("section", { class: "ag-panel" }, w("h3", { class: "ag-panel-title" }, e), ...t);
}
function O(e, ...t) {
	return w("figure", { class: "ag-figure" }, w("h4", { class: "ag-figure-title" }, e), ...t);
}
function ie(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// src/shell/replay.ts
var ae = 8e3, oe = 90, se = 30, k = [
	.125,
	.25,
	.5,
	1,
	2,
	4
], ce = k.indexOf(1), le = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function ue(e) {
	return Math.min(oe, Math.max(se, ae / Math.max(1, e)));
}
function de(e) {
	return `${e === .125 ? "⅛" : String(e)}×`;
}
var fe = class {
	constructor(t, n) {
		e(this, "frames", void 0), e(this, "options", void 0), e(this, "current", 0), e(this, "shown", -1), e(this, "speedIndex", ce), e(this, "cancel", null), e(this, "anchor", {
			index: 0,
			time: null
		}), e(this, "step", void 0), e(this, "schedule", void 0), e(this, "now", void 0), this.frames = t, this.options = n, this.step = n.step ?? ue(t - 1), this.schedule = n.schedule ?? le, this.now = n.now ?? (() => performance.now());
	}
	get index() {
		return this.current;
	}
	get playing() {
		return this.cancel !== null;
	}
	get speed() {
		return k[this.speedIndex];
	}
	get atStart() {
		return this.current === 0;
	}
	get atEnd() {
		return this.current >= this.frames - 1;
	}
	play() {
		this.playing || (this.atEnd && this.shown >= 0 && this.show(0), this.anchor = {
			index: this.current,
			time: null
		}, this.cancel = this.schedule(() => this.tick()), this.options.onChange?.());
	}
	pause() {
		this.halt() && this.options.onChange?.();
	}
	toggle() {
		this.playing ? this.pause() : this.play();
	}
	stepBy(e) {
		this.halt(), this.show(Math.max(0, Math.min(this.frames - 1, this.current + e))), this.options.onChange?.();
	}
	faster() {
		this.setSpeed(this.speedIndex + 1);
	}
	slower() {
		this.setSpeed(this.speedIndex - 1);
	}
	get fastest() {
		return this.speedIndex === k.length - 1;
	}
	get slowest() {
		return this.speedIndex === 0;
	}
	stop() {
		this.halt();
	}
	setSpeed(e) {
		let t = Math.max(0, Math.min(k.length - 1, e));
		t !== this.speedIndex && (this.speedIndex = t, this.playing && (this.anchor = {
			index: this.current,
			time: this.now()
		}), this.options.onChange?.());
	}
	halt() {
		return this.cancel ? (this.cancel(), this.cancel = null, !0) : !1;
	}
	show(e) {
		this.current = e, e !== this.shown && (this.shown = e, this.options.show(e));
	}
	tick() {
		this.cancel = null;
		let e = this.now();
		this.anchor.time ??= e;
		let t = this.anchor.index + Math.floor((e - this.anchor.time) * this.speed / this.step);
		this.show(Math.min(this.frames - 1, t)), this.atEnd ? (this.options.onChange?.(), this.options.onEnd?.()) : (this.cancel = this.schedule(() => this.tick()), this.options.onChange?.());
	}
}, A = class {
	constructor() {
		e(this, "element", void 0), e(this, "player", null), e(this, "onClose", null), e(this, "unit", "Move"), e(this, "title", w("span", { class: "ag-playback-title" })), e(this, "position", w("span", { class: "ag-playback-position ag-numbers" })), e(this, "back", T("‹ Back", () => this.player?.stepBy(-1), { "aria-label": "Back one move" })), e(this, "playButton", T("Pause", () => this.player?.toggle(), { class: "ag-button ag-primary ag-playback-play" })), e(this, "next", T("Next ›", () => this.player?.stepBy(1), { "aria-label": "Forward one move" })), e(this, "slower", T("Slower", () => this.player?.slower())), e(this, "speed", w("span", {
			class: "ag-playback-speed ag-numbers",
			"aria-live": "polite"
		})), e(this, "faster", T("Faster", () => this.player?.faster())), e(this, "close", T("Stop replay", () => this.stop())), this.element = w("div", {
			class: "ag-playback",
			role: "group",
			"aria-label": "Replay controls",
			hidden: ""
		}, w("div", { class: "ag-playback-head" }, this.title, this.position), w("div", { class: "ag-playback-buttons" }, w("div", { class: "ag-row" }, this.back, this.playButton, this.next), w("div", { class: "ag-row" }, this.slower, this.speed, this.faster), this.close));
	}
	get active() {
		return this.player !== null;
	}
	start(e, t, n, r) {
		this.stop(), this.title.textContent = e, this.unit = n.unit ?? "Move";
		let i = new fe(t, {
			show: n.show,
			onChange: () => this.refresh(),
			...n.schedule ? { schedule: n.schedule } : {},
			...n.step ? { step: n.step } : {}
		});
		this.player = i, this.onClose = () => r?.(i.atEnd), this.element.hidden = !1, i.play(), this.refresh();
	}
	stop() {
		let e = this.player, t = this.onClose;
		this.player = null, this.onClose = null, this.element.hidden = !0, e && (e.stop(), t?.());
	}
	refresh() {
		let e = this.player;
		e && (this.position.textContent = `${this.unit} ${e.index} of ${e.frames - 1}`, this.playButton.textContent = e.playing ? "Pause" : e.atEnd ? "Play again" : "Play", this.back.disabled = e.atStart, this.next.disabled = e.atEnd, this.slower.disabled = e.slowest, this.faster.disabled = e.fastest, this.speed.textContent = de(e.speed));
	}
}, pe = class {
	constructor(t, n = (...e) => fetch(...e)) {
		e(this, "base", void 0), e(this, "fetcher", void 0), e(this, "manifestPromise", null), e(this, "loaded", /* @__PURE__ */ new Map()), this.base = t, this.fetcher = n;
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
function j(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function me(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return me(t);
		return 0;
	}
	return e.x ?? 0;
}
function he(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(me(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function ge() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		he(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var _e = "#3b74b8", ve = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": _e,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": _e,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function ye() {
	return Object.entries(ve).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var be = `
.ai-game {
  ${ye()}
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
function xe(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function Se(e) {
	xe(e, "base", be);
}
// src/shell/mount.ts
var M = /* @__PURE__ */ new WeakMap();
function Ce(e, t) {
	let n = (e, n = {}) => {
		let r = M.get(e);
		if (r) return r;
		ge(), Se(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw we(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), M.delete(e);
		} };
		return M.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function we(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function Te(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function Ee(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (M.has(n) && Te(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function De(e, t) {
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
function Oe(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/core/heap.ts
var ke = class {
	constructor(t) {
		e(this, "less", void 0), e(this, "items", []), this.less = t;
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
function Ae(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var je = class {
	constructor(t, n, r = 1) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "frontier", new ke((e, t) => {
			let n = this.costWeight * e.cost + e.h, r = this.costWeight * t.cost + t.h;
			return n === r ? e.h === t.h ? e.sequence < t.sequence : e.h < t.h : n < r;
		})), e(this, "bestCost", /* @__PURE__ */ new Map()), e(this, "closed", /* @__PURE__ */ new Set()), e(this, "sequence", 0), e(this, "examined", 0), e(this, "latest", null), e(this, "result", null), e(this, "onExamine", null), this.problem = t, this.budget = n, this.costWeight = r;
		let i = t.start(), a = t.heuristic(i);
		a === null ? this.result = {
			status: "unsolvable",
			actions: [],
			positionsExamined: 0,
			positionsGenerated: 1
		} : (this.frontier.push({
			state: i,
			cost: 0,
			h: a,
			sequence: 0,
			action: null,
			parent: null
		}), this.bestCost.set(t.key(i), 0));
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
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", Ae(t));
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
// src/blocks/solver.ts
function Me(e) {
	let t = /* @__PURE__ */ new Map();
	return e.pieces.forEach((e, n) => {
		if (n === 0) return;
		let r = `${e.width}x${e.height}`;
		t.has(r) || t.set(r, []), t.get(r).push(n);
	}), [[0], ...t.values()];
}
function Ne(e, t) {
	let n = t[0];
	return Math.abs(Math.floor(e.goal / e.width) - Math.floor(n / e.width)) + Math.abs(e.goal % e.width - n % e.width);
}
var Pe = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "game", void 0), e(this, "board", void 0), e(this, "groups", void 0), this.puzzle = t, this.game = new b(t), this.board = t.board, this.groups = Me(t.board);
	}
	start() {
		return this.game.start();
	}
	key(e) {
		return this.groups.map((t) => t.map((t) => e[t]).sort((e, t) => e - t)).join(";");
	}
	isGoal(e) {
		return this.game.isSolved(e);
	}
	*successors(e) {
		let t = f(this.board, e);
		for (let n = 0; n < this.board.pieces.length; n++) for (let r of i) {
			let i = m(this.board, e, n, r, t);
			i !== null && (yield [this.board.pieces[n].letter + r, i]);
		}
	}
	heuristic(e) {
		return Ne(this.board, e);
	}
}, Fe = [
	"u",
	"d",
	"l",
	"r"
], Ie = {
	u: "d",
	d: "u",
	l: "r",
	r: "l"
}, N = class extends Error {
	constructor(t, n) {
		super(n), e(this, "code", void 0), this.code = t;
	}
};
function P(e) {
	return e.width * e.height;
}
function Le(e) {
	let t = P(e);
	return Array.from({ length: t }, (e, n) => n === t - 1 ? 0 : n + 1);
}
function Re(e) {
	let t = e.filter((e) => e !== 0), n = 0;
	for (let e = 0; e < t.length; e++) for (let r = e + 1; r < t.length; r++) t[e] > t[r] && n++;
	return n;
}
function ze(e, t) {
	let n = Re(t);
	return e.width % 2 == 0 && (n += e.height - 1 - Math.floor(t.indexOf(0) / e.width)), n % 2 == 0;
}
function Be(e) {
	let t = e.split("\n").map((e) => e.split(/\s+/).filter((e) => e !== ""));
	for (; t.length && t[0].length === 0;) t.shift();
	for (; t.length && t[t.length - 1].length === 0;) t.pop();
	if (t.length === 0) throw new N("empty", "The board has no rows.");
	return t;
}
function Ve(e) {
	let t = e[0].length;
	if (e.some((e) => e.length !== t) || t === 0) throw new N("ragged", "Every row needs the same number of tiles.");
	let n = {
		width: t,
		height: e.length
	};
	if (Math.min(n.width, n.height) < 2 || Math.max(n.width, n.height) > 6) throw new N("size", `Boards are 2 to 6 tiles a side, not ${t} by ${e.length}.`);
	return n;
}
function He(e) {
	if (e === ".") return 0;
	if (!/^[0-9]+$/.test(e) || e.startsWith("0")) throw new N("token", `'${e}' is not a tile: write whole numbers from 1, and '.' for the gap.`);
	return Number(e);
}
function Ue(e, t = "") {
	let n = Be(e), r = Ve(n), i = n.flat().map(He);
	if (i.filter((e) => e === 0).length !== 1) throw new N("gap", "The board needs exactly one gap, written '.'.");
	if ([...i].sort((e, t) => e - t).some((e, t) => e !== t)) throw new N("tiles", `The tiles must be the numbers 1 to ${P(r) - 1}, each once.`);
	if (!ze(r, i)) throw new N("unsolvable", "No slides can solve this board: swap any two tiles to fix it.");
	return {
		size: r,
		start: i,
		title: t
	};
}
function We(e, t) {
	let n = String(P(e) - 1).length, r = t.map((e) => (e === 0 ? "." : String(e)).padStart(n)), i = [];
	for (let t = 0; t < e.height; t++) i.push(r.slice(t * e.width, (t + 1) * e.width).join(" "));
	return i.join("\n");
}
function Ge(e, t, n) {
	let r = Math.floor(t / e.width), i = t % e.width;
	return n === "u" ? r < e.height - 1 ? t + e.width : null : n === "d" ? r > 0 ? t - e.width : null : n === "l" ? i < e.width - 1 ? t + 1 : null : i > 0 ? t - 1 : null;
}
function F(e, t, n) {
	let r = t.indexOf(0), i = Ge(e, r, n);
	if (i === null) return null;
	let a = [...t];
	return a[r] = a[i], a[i] = 0, a;
}
function Ke(e, t) {
	return Fe.filter((n) => F(e, t, n) !== null);
}
function qe(e) {
	return e[e.length - 1] === 0 && e.slice(0, -1).every((e, t) => e === t + 1);
}
function Je(e) {
	return 1 + 2 * (2 * e + 1);
}
var Ye = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "size", void 0), this.puzzle = t, this.size = t.size;
	}
	start() {
		return this.puzzle.start;
	}
	moves(e) {
		return Ke(this.size, e);
	}
	apply(e, t) {
		let n = F(this.size, e, t);
		if (n === null) throw Error(`No tile can slide '${t}' here.`);
		return n;
	}
	isSolved(e) {
		return qe(e);
	}
	key(e) {
		return e.join(",");
	}
	encode(e) {
		let { width: t, height: n } = this.size, r = t * n, i = Je(5), a = new Float32Array(i * r), o = (e) => Math.max(-5, Math.min(5, e));
		return e.forEach((e, n) => {
			if (e === 0) {
				a[n] = 1;
				return;
			}
			let i = Math.floor(n / t), s = n % t, c = Math.floor((e - 1) / t), l = (e - 1) % t;
			a[(6 + o(c - i)) * r + n] = 1, a[(17 + o(l - s)) * r + n] = 1;
		}), {
			channels: i,
			rows: n,
			cols: t,
			data: a
		};
	}
};
// src/tiles/solver.ts
function Xe(e) {
	let t = [];
	for (let n of e) {
		let e = 0, r = t.length;
		for (; e < r;) {
			let i = e + r >> 1;
			t[i] < n ? e = i + 1 : r = i;
		}
		t[e] = n;
	}
	return t.length;
}
function Ze(e, t) {
	let n = 0;
	return t.forEach((t, r) => {
		t !== 0 && (n += Math.abs(Math.floor((t - 1) / e.width) - Math.floor(r / e.width)) + Math.abs((t - 1) % e.width - r % e.width));
	}), n;
}
function Qe(e, t) {
	let { width: n, height: r } = e, i = 0;
	for (let e = 0; e < r; e++) {
		let r = [];
		for (let i = 0; i < n; i++) {
			let a = t[e * n + i];
			a !== 0 && Math.floor((a - 1) / n) === e && r.push((a - 1) % n);
		}
		i += r.length - Xe(r);
	}
	for (let e = 0; e < n; e++) {
		let a = [];
		for (let i = 0; i < r; i++) {
			let r = t[i * n + e];
			r !== 0 && (r - 1) % n === e && a.push(Math.floor((r - 1) / n));
		}
		i += a.length - Xe(a);
	}
	return 2 * i;
}
var $e = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "game", void 0), this.puzzle = t, this.game = new Ye(t);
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
		for (let t of this.game.moves(e)) yield [t, this.game.apply(e, t)];
	}
	heuristic(e) {
		return Ze(this.puzzle.size, e) + Qe(this.puzzle.size, e);
	}
}, et = {
	u: [1, 0],
	d: [-1, 0],
	l: [0, 1],
	r: [0, -1]
};
function tt(e, t) {
	let n = e.rows * e.cols, r = e.channels + 1 + +!!t, i = new Float32Array(r * n);
	return i.fill(1, 0, n), i.set(e.data, n), t && i.set(t, (e.channels + 1) * n), {
		channels: r,
		rows: e.rows,
		cols: e.cols,
		data: i
	};
}
var nt = class {
	constructor(t) {
		e(this, "problem", void 0), e(this, "channels", void 0), e(this, "width", void 0), this.problem = new $e(t), this.width = t.size.width, this.channels = this.problem.game.encode(t.start).channels + 1;
	}
	planes(e) {
		return tt(this.problem.game.encode(e), null);
	}
	action(e, t) {
		let n = e.indexOf(0), [r, i] = et[t];
		return (n + r * this.width + i) * 4 + Fe.indexOf(t);
	}
	focus(e) {
		return [e.indexOf(0)];
	}
}, rt = class {
	constructor(t) {
		e(this, "problem", void 0), e(this, "channels", void 0), e(this, "numbers", void 0), e(this, "target", void 0), this.problem = new Pe(t);
		let { width: n, pieces: r } = t.board, i = r[0];
		this.target = [];
		for (let e = 0; e < i.height; e++) for (let t = 0; t < i.width; t++) this.target.push(e * n + t);
		this.numbers = new Map(t.board.pieces.map((e, t) => [e.letter, t])), this.channels = this.problem.game.encode(t.start).channels + 2;
	}
	planes(e) {
		let t = this.problem.game.encode(e), n = t.rows * t.cols, r = new Float32Array(n), { data: i } = t;
		for (let e = 0; e < n; e++) r[e] = 1 - i[e] - i[2 * n + e] - i[3 * n + e];
		return tt(t, r);
	}
	action(e, t) {
		return e[this.numbers.get(t[0])] * 4 + i.indexOf(t[1]);
	}
	focus(e) {
		return this.target.map((t) => e[0] + t);
	}
};
// src/core/anytime.ts
function I(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var it = class {
	constructor(t, n, r = 1, i) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "less", (e, t) => {
			let n = this.costWeight * e.cost + e.h, r = this.costWeight * t.cost + t.h;
			return n === r ? e.h === t.h ? e.sequence < t.sequence : e.h < t.h : n < r;
		}), e(this, "frontier", new ke(this.less)), e(this, "bestCost", /* @__PURE__ */ new Map()), e(this, "expanded", /* @__PURE__ */ new Map()), e(this, "deferred", []), e(this, "sequence", 0), e(this, "examined", 0), e(this, "best", null), e(this, "latest", null), e(this, "result", null), e(this, "lower", void 0), e(this, "improvements", []), e(this, "onExamine", null), this.problem = t, this.budget = n, this.costWeight = r, this.lower = i ?? ((e) => t.heuristic(e));
		let a = t.start(), o = t.heuristic(a);
		o === null ? this.result = {
			status: "unsolvable",
			actions: [],
			improvements: [],
			positionsExamined: 0,
			lowerBound: 0
		} : (this.frontier.push({
			state: a,
			cost: 0,
			h: o,
			sequence: 0,
			action: null,
			parent: null
		}), this.bestCost.set(t.key(a), 0));
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	get bestActions() {
		return this.best ? I(this.best) : null;
	}
	run(e = 1e400) {
		let t = this.examined + e;
		for (; this.result === null && this.examined < t;) this.step();
		return this.result;
	}
	hopeless(e, t) {
		if (this.best === null) return !1;
		let n = this.lower(t);
		return n === null || e + n >= this.best.cost;
	}
	step() {
		let { problem: e } = this;
		for (;;) {
			if (this.frontier.size === 0) return this.finish(!1);
			if (this.examined >= this.budget) return this.finish(!0);
			let t = this.frontier.pop(), n = e.key(t.state), r = this.expanded.get(n);
			if (this.best === null && r !== void 0) t.cost < r && this.deferred.push(t);
			else if (!(this.best !== null && (t.cost > this.bestCost.get(n) || r !== void 0 && r <= t.cost)) && !this.hopeless(t.cost, t.state)) {
				if (this.expanded.set(n, t.cost), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) {
					if (this.best === null) {
						for (let e of this.deferred) this.frontier.push(e);
						this.deferred = [];
					}
					(this.best === null || t.cost < this.best.cost) && (this.best = t, this.improvements.push({
						examined: this.examined,
						length: t.cost
					}));
					return;
				}
				for (let [n, r] of e.successors(t.state)) {
					let i = e.key(r), a = t.cost + 1;
					if ((this.bestCost.get(i) ?? a + 1) <= a || this.hopeless(a, r)) continue;
					let o = e.heuristic(r);
					if (o === null) continue;
					this.bestCost.set(i, a), this.sequence += 1;
					let s = {
						state: r,
						cost: a,
						h: o,
						sequence: this.sequence,
						action: n,
						parent: t
					};
					this.best === null && this.expanded.has(i) ? this.deferred.push(s) : this.frontier.push(s);
				}
				return;
			}
		}
	}
	provenBound() {
		let e = 1e400, t = [];
		for (; this.frontier.size > 0;) t.push(this.frontier.pop());
		for (let n of [...t, ...this.deferred]) {
			let t = this.lower(n.state);
			t !== null && (e = Math.min(e, n.cost + t));
		}
		return this.best ? Math.min(e, this.best.cost) : e;
	}
	finish(e) {
		let t = {
			actions: this.best ? I(this.best) : [],
			improvements: [...this.improvements],
			positionsExamined: this.examined
		};
		if (e) {
			let e = this.provenBound();
			if (this.best === null || e < this.best.cost) {
				this.result = {
					status: "budget",
					lowerBound: e,
					...t
				};
				return;
			}
		}
		this.result = this.best === null ? {
			status: "unsolvable",
			lowerBound: 0,
			...t
		} : {
			status: "optimal",
			lowerBound: this.best.cost,
			...t
		};
	}
}, L = class {
	constructor(t, n, r, i, a) {
		e(this, "plain", null), e(this, "anytime", null), e(this, "done", []), i ? this.anytime = new it(t, n, r, a) : this.plain = new je(t, n, r);
	}
	get positionsExamined() {
		return (this.anytime ?? this.plain).positionsExamined;
	}
	get lastExamined() {
		return (this.anytime ?? this.plain).lastExamined;
	}
	get improvements() {
		return this.anytime?.improvements ?? this.done;
	}
	watch(e) {
		(this.anytime ?? this.plain).onExamine = e;
	}
	run(e = 1e400) {
		if (this.anytime) {
			let t = this.anytime.run(e);
			if (t === null) return null;
			let n = t.improvements[0];
			return {
				status: n ? "solved" : t.status === "unsolvable" ? "unsolvable" : "budget",
				moves: t.actions,
				positionsExamined: n ? n.examined : t.positionsExamined,
				improvements: t.improvements,
				proven: t.status === "optimal"
			};
		}
		let t = this.plain.run(e);
		return t === null ? null : (t.status === "solved" && (this.done = [{
			examined: t.positionsExamined,
			length: t.actions.length
		}]), {
			status: t.status,
			moves: t.actions,
			positionsExamined: t.positionsExamined
		});
	}
};
function at(e, t, n = 1, r = !1) {
	let i = e.problem;
	return new L(i, t, n, r, (e) => i.heuristic(e));
}
var ot = class {
	constructor(t, n) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "children", /* @__PURE__ */ new Map()), this.adapter = t, this.net = n;
	}
	start() {
		return this.adapter.problem.start();
	}
	key(e) {
		return this.adapter.problem.key(e);
	}
	isGoal(e) {
		return this.adapter.problem.isGoal(e);
	}
	*successors(e) {
		let t = [...this.adapter.problem.successors(e)];
		this.children = new Map(t.map(([, e]) => [this.key(e), this.estimate(e)])), yield* t;
	}
	heuristic(e) {
		let t = this.children.get(this.key(e));
		return t === void 0 ? this.estimate(e) : t;
	}
	estimate(e) {
		let t = this.adapter.problem.heuristic(e);
		return t === null ? null : Math.max(0, t + this.net.forward(this.adapter.planes(e)));
	}
};
function st(e, t, n, r, i = !1) {
	let a = e.problem;
	return new L(new ot(e, t), n, r, i, (e) => a.heuristic(e));
}
function ct(e, t, n, r) {
	let i = e.forward(t.planes(n));
	return r.map((e) => i[t.action(n, e)]);
}
var lt = class {
	constructor(t, n, r) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "state", void 0), e(this, "seen", /* @__PURE__ */ new Set()), e(this, "moves", []), e(this, "result", null), e(this, "onExamine", null), this.adapter = t, this.net = n, this.budget = r, this.state = t.problem.start(), this.seen.add(t.problem.key(this.state));
	}
	get positionsExamined() {
		return this.seen.size;
	}
	get lastExamined() {
		return this.state;
	}
	get improvements() {
		let e = this.result;
		return e?.status === "solved" ? [{
			examined: e.positionsExamined,
			length: e.moves.length
		}] : [];
	}
	watch(e) {
		this.onExamine = e, this.moves.length === 0 && e(this.state);
	}
	run(e = 1e400) {
		for (let t = 0; this.result === null && t < e; t++) this.step();
		return this.result;
	}
	step() {
		let e = this.adapter.problem;
		if (this.seen.size > this.budget) return this.finish("budget");
		if (e.isGoal(this.state)) return this.finish("solved");
		let t = [...e.successors(this.state)].filter(([, t]) => !this.seen.has(e.key(t)));
		if (t.length === 0) return this.finish("stuck");
		let n = ct(this.net, this.adapter, this.state, t.map(([e]) => e)), r = 0;
		for (let e = 1; e < n.length; e++) n[e] > n[r] && (r = e);
		let [i, a] = t[r];
		this.state = a, this.seen.add(e.key(a)), this.moves.push(i), this.onExamine?.(a);
	}
	finish(e) {
		let t = e === "solved";
		this.result = {
			status: e,
			moves: t ? [...this.moves] : [],
			positionsExamined: this.seen.size
		};
	}
};
function ut(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var dt = class {
	constructor(t, n, r, i, a = !1) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "settings", void 0), e(this, "keepSearching", void 0), e(this, "nodes", /* @__PURE__ */ new Map()), e(this, "examined", 0), e(this, "latest", null), e(this, "solution", null), e(this, "found", []), e(this, "result", null), e(this, "simulations", 0), e(this, "start", void 0), e(this, "onExamine", null), this.adapter = t, this.net = n, this.budget = r, this.settings = i, this.keepSearching = a, this.start = t.problem.start();
	}
	get improvements() {
		return this.found;
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	watch(e) {
		this.onExamine = e;
	}
	rootValue() {
		return this.node(this.start).value;
	}
	node(e, t = this.adapter.problem.key(e)) {
		let n = this.nodes.get(t);
		if (n) return n;
		let r = this.adapter.problem;
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let i = [...r.successors(e)], a = i.map(([e]) => e), o = i.map(([, e]) => e), s = r.isGoal(e), c = a.length, l = {
			moves: a,
			children: o,
			keys: o.map((e) => r.key(e)),
			prior: new Float64Array(c),
			visits: new Float64Array(c),
			valueSum: new Float64Array(c),
			value: +!!s,
			terminal: s || c === 0
		};
		if (!l.terminal) {
			let { scores: t, logit: n } = this.net.forward(this.adapter.planes(e));
			l.prior = ut(a.map((n) => t[this.adapter.action(e, n)])), l.value = 1 / (1 + Math.exp(-n));
		}
		return this.nodes.set(t, l), l;
	}
	choose(e, t) {
		let n = 0;
		for (let t of e.visits) n += t;
		let r = Math.sqrt(n + 1), i = e.value * this.settings.gamma, a = -1, o = -1e400;
		for (let n = 0; n < e.moves.length; n++) {
			if (t.has(e.keys[n])) continue;
			let s = (e.visits[n] > 0 ? e.valueSum[n] / e.visits[n] : i) + this.settings.exploration * e.prior[n] * r / (1 + e.visits[n]);
			(a < 0 || s > o) && (a = n, o = s);
		}
		return a < 0 ? null : a;
	}
	simulate() {
		let e = this.adapter.problem.key(this.start), t = this.node(this.start, e), n = /* @__PURE__ */ new Set([e]), r = [], i = [], a;
		for (;;) {
			if (t.terminal) {
				a = t.value;
				break;
			}
			let e = this.choose(t, n);
			if (e === null) {
				a = 0;
				break;
			}
			let o = t.keys[e];
			r.push([t, e]), i.push(t.moves[e]), n.add(o);
			let s = this.nodes.has(o);
			if (t = this.node(t.children[e], o), !s) {
				a = t.value;
				break;
			}
		}
		t.terminal && t.value === 1 && (this.solution === null || i.length < this.solution.length) && (this.solution = i, this.found.push({
			examined: this.examined,
			length: i.length
		}));
		for (let e = r.length - 1; e >= 0; e--) {
			let [t, n] = r[e];
			a *= this.settings.gamma, t.visits[n] += 1, t.valueSum[n] += a;
		}
	}
	exhausted() {
		let e = [this.adapter.problem.key(this.start)], t = new Set(e);
		for (; e.length > 0;) {
			let n = this.nodes.get(e.pop());
			if (!n) return !1;
			for (let r of n.keys) t.has(r) || (t.add(r), e.push(r));
		}
		return !0;
	}
	run(e = 1e400) {
		if (this.result) return this.result;
		let t = this.node(this.start);
		this.adapter.problem.isGoal(this.start) && this.solution === null && (this.solution = [], this.found.push({
			examined: this.examined,
			length: 0
		}));
		let n = this.examined + e, r = this.simulations + 4 * e, i = t.terminal;
		for (; !i && (this.keepSearching || this.solution === null) && this.examined < this.budget && this.examined < n && this.simulations < r;) {
			if (this.simulations >= 4 * this.budget) return this.solution === null ? this.finish("budget") : this.finish("solved");
			this.simulations += 1;
			let e = this.examined;
			this.simulate(), i = this.examined === e && this.exhausted();
		}
		return this.keepSearching && !i && this.examined < this.budget ? null : this.solution === null ? i ? this.finish("unsolvable") : this.examined >= this.budget ? this.finish(this.exhausted() ? "unsolvable" : "budget") : null : this.finish("solved");
	}
	finish(e) {
		let t = this.found[0];
		return this.result = {
			status: e,
			moves: e === "solved" ? [...this.solution ?? []] : [],
			positionsExamined: t ? t.examined : this.examined,
			...this.keepSearching ? { improvements: [...this.found] } : {}
		}, this.result;
	}
}, ft = .6, R = {
	exploration: 1.5,
	gamma: .98
}, z = [
	{
		id: "classical",
		name: "Classical A*",
		about: "A* with a lower bound on the moves left, so its solution is always the shortest, however long that takes.",
		create: (e, t, n, r = !1) => at(e, t, 1, r)
	},
	{
		id: "learned",
		name: "Learned heuristic",
		about: "The same A* with a small net's correction to the lower bound, trusted over the moves made so far, which means far fewer positions for solutions a few moves longer.",
		model: "heuristic",
		create(e, t, n, r = !1) {
			if (!n.heuristic) throw Error("The learned heuristic needs its model loaded first.");
			return st(e, n.heuristic, t, n.costWeight, r);
		}
	},
	{
		id: "policy",
		name: "Policy, no search",
		about: "There is no search here, since a net trained on shortest solutions picks one move at a time and never goes back, which gives the fewest positions and the longest solutions.",
		model: "policy",
		create(e, t, n) {
			if (!n.policy) throw Error("The policy needs its model loaded first.");
			return new lt(e, n.policy, t);
		}
	},
	{
		id: "zero",
		name: "Self-play tree search",
		about: "Tree search guided by a net that learned only by playing against the puzzle, with no solved examples and no lower bound.",
		model: "zero",
		create(e, t, n, r = !1) {
			if (!n.zero) throw Error("The tree search needs its model loaded first.");
			return new dt(e, n.zero, t, n.search, r);
		}
	}
];
function B(e, t) {
	return `${e}-${t}`;
}
async function pt(e, t, n, r) {
	let i = {
		costWeight: ft,
		search: R
	};
	if (!e.model) return i;
	let a = B(t, e.model), o = (await n.entry(a)).settings ?? {};
	i.costWeight = o.costWeight ?? .6, i.search = {
		exploration: o.exploration ?? R.exploration,
		gamma: o.gamma ?? R.gamma
	};
	let s = () => import("./chunks/nets-DztBwyAu.js");
	return e.model === "heuristic" ? i.heuristic = await n.load(a, async (e) => (await s()).parseHeuristic(e), r) : e.model === "policy" ? i.policy = await n.load(a, async (e) => (await s()).parsePolicy(e), r) : i.zero = await n.load(a, async (e) => (await s()).parseZero(e), r), i;
}
// src/shell/chart.ts
var mt = "http://www.w3.org/2000/svg", V = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, ht = 6.2;
function H(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function U(e) {
	return Math.ceil(e.length * ht);
}
function W(e, t) {
	let n = document.createElementNS(mt, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function G(e, t, n, r = "start") {
	let i = W("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function gt(e, t) {
	let n = W("title", {});
	return n.textContent = t, e.append(n), e;
}
function _t(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + U(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function vt(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = _t(e.map((e) => e.name), V.left, o - V.right), l = W("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - V.left - V.right, h = s - V.top - V.bottom, g = (e) => V.left + e / f * m, _ = (e) => V.top + h - e / p * h;
	return l.append(W("line", {
		x1: V.left,
		y1: V.top + h,
		x2: o - V.right,
		y2: V.top + h,
		stroke: "var(--ag-line)"
	}), W("line", {
		x1: V.left,
		y1: V.top,
		x2: V.left,
		y2: V.top + h,
		stroke: "var(--ag-line)"
	}), G(V.left - 4, V.top + 8, String(Math.round(p)), "end"), G(V.left - 4, V.top + h, "0", "end"), G(o - V.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(G(V.left + 4, V.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? H(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(W("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = W("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(gt(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(W("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), G(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function yt(e, t) {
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
function bt(e, t, n, r, i) {
	return n ? r + Math.log10(Math.min(Math.max(1, e), t)) / Math.log10(Math.max(10, t)) * i : r + Math.min(e, t) / Math.max(1, t) * i;
}
function xt(e) {
	let t = [];
	for (let n = 1; n <= e; n *= 10) t.push(n);
	return t;
}
function St(e, t, n, r) {
	let i = Math.max(e[e.length - 1][0], t ?? 0), a = `M${n(e[0][0]).toFixed(1)},${r(e[0][1]).toFixed(1)}`;
	for (let [t, i] of e.slice(1)) a += `H${n(t).toFixed(1)}V${r(i).toFixed(1)}`;
	return `${a}H${n(i).toFixed(1)}`;
}
function K(e) {
	return e >= 1e3 && e % 1e3 == 0 ? `${e / 1e3}k` : String(Math.round(e * 10) / 10);
}
function Ct(e, t) {
	let { xMax: n, logX: r = !1, xLabel: i = "", yLabel: a = "", yUnit: o = "", reference: s } = t, c = t.width ?? 320, l = t.height ?? 160, u = _t(e.map((e) => e.name), V.left, c - V.right), d = W("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${c} ${l + 18 * Math.max(1, ...u.map((e) => e.row + 1))}`,
		role: "img"
	}), f = e.flatMap((e) => e.points.map(([, e]) => e));
	s && f.push(s.y);
	let p = t.yMin ?? (f.length ? Math.min(...f) : 0), m = Math.max(p + 1, ...f), h = (m - p) * .08, g = t.yMin ?? p - h, _ = m + h, v = c - V.left - V.right, y = l - V.top - V.bottom, b = (e) => bt(e, n, r, V.left, v), x = (e) => V.top + y - (e - g) / (_ - g) * y;
	d.append(W("line", {
		x1: V.left,
		y1: V.top + y,
		x2: c - V.right,
		y2: V.top + y,
		stroke: "var(--ag-line)"
	}), W("line", {
		x1: V.left,
		y1: V.top,
		x2: V.left,
		y2: V.top + y,
		stroke: "var(--ag-line)"
	}), G(V.left - 4, x(m) + 4, `${K(m)}${o}`, "end"), G(V.left - 4, Math.min(V.top + y, x(p) + 4), `${K(p)}${o}`, "end"));
	let S = `${K(n)}${i ? ` ${i}` : ""}`, ee = c - V.right - U(S) - 6, C = r ? xt(n).filter((e) => e < n) : [0];
	for (let e of C) {
		let t = b(e);
		d.append(W("line", {
			x1: t,
			y1: V.top + y,
			x2: t,
			y2: V.top + y + 3,
			stroke: "var(--ag-line)"
		}));
		let n = K(e), i = t + U(n) / 2 < ee;
		(e > 1 || !r) && i && d.append(G(t, l - 6, n, "middle"));
	}
	if (d.append(G(c - V.right, l - 6, S, "end")), a && d.append(G(V.left + 4, V.top + 8, a)), s) {
		let e = x(s.y).toFixed(1);
		d.append(W("line", {
			x1: V.left,
			y1: e,
			x2: c - V.right,
			y2: e,
			stroke: "var(--ag-muted)",
			"stroke-dasharray": "2 3"
		}));
		let t = G(V.left + 4, Number(e) - 3, s.label);
		d.append(t);
	}
	return e.forEach((e, t) => {
		let n = e.colour ?? H(t), r = [...e.points].sort((e, t) => e[0] - t[0]);
		if (r.length) {
			let t = {
				d: St(r, e.until, b, x),
				fill: "none",
				stroke: n,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			};
			e.dashed && (t["stroke-dasharray"] = "5 3"), d.append(W("path", t));
			let [a, s] = r[0];
			d.append(W("circle", {
				cx: b(a).toFixed(1),
				cy: x(s).toFixed(1),
				r: 3,
				fill: n
			}));
			for (let [t, n] of r) {
				let r = W("circle", {
					cx: b(t).toFixed(1),
					cy: x(n).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				d.append(gt(r, `${e.name}, ${K(t)}${i ? ` ${i}` : ""}: ${K(n)}${o}`));
			}
		}
		let { x: a, row: s } = u[t], c = l + 6 + s * 18, f = e.dashed ? W("rect", {
			x: a + .75,
			y: c + .75,
			width: 8.5,
			height: 8.5,
			fill: "none",
			stroke: n,
			"stroke-width": 1.5,
			rx: 2
		}) : W("rect", {
			x: a,
			y: c,
			width: 10,
			height: 10,
			fill: n,
			rx: 2
		});
		d.append(f, G(a + 14, c + 9, e.name));
	}), d.setAttribute("aria-label", e.map((e) => e.name).join(", ")), d;
}
// src/lab/colours.ts
var wt = [
	"classical",
	"learned",
	"policy",
	"zero"
];
function Tt(e) {
	if (e === "weighted") return {
		colour: H(0),
		outline: !0
	};
	let t = wt.indexOf(e);
	return {
		colour: H(t < 0 ? wt.length : t),
		outline: !1
	};
}
// src/shell/heat.ts
var Et = class {
	constructor(t, n) {
		e(this, "values", void 0), e(this, "growth", void 0), e(this, "weight", 1), this.values = new Float64Array(t), this.growth = 2 ** (1 / n);
	}
	add(e) {
		for (let t of e) this.values[t] += this.weight;
		if (this.weight *= this.growth, this.weight > 1e200) {
			for (let e = 0; e < this.values.length; e++) this.values[e] /= this.weight;
			this.weight = 1;
		}
	}
	clear() {
		this.values.fill(0), this.weight = 1;
	}
	shades() {
		let e = 0;
		for (let t of this.values) e = Math.max(e, t);
		return this.values.map((t) => e > 0 ? Math.sqrt(t / e) : 0);
	}
};
// src/shell/quality.ts
function q(e, t, n, r, i = 1) {
	return Object.entries(e.solvers).map(([a, o]) => {
		let { colour: s, outline: c } = n(a), l = r(o).flatMap((t, n) => t === null ? [] : [[e.budgets[n], Math.round(t * i * 10) / 10]]);
		return {
			name: t[a] ?? a,
			points: l,
			colour: s,
			dashed: c ?? !1
		};
	});
}
function Dt(e, t, n, r, i = "moves", a = "level") {
	let o = e.budgets[e.budgets.length - 1] ?? 1, s = (e, t, n, i) => {
		let a = w("div", { class: "ag-chart-box" }), s = {
			xMax: o,
			logX: !0,
			xLabel: "positions",
			yLabel: t,
			yUnit: n,
			...i === void 0 ? {} : { yMin: i }
		};
		return requestAnimationFrame(() => r(yt(a, (t) => Ct(e, {
			...s,
			width: t,
			height: 200
		})))), a;
	}, c = e.reference === "shortest" ? "the shortest" : "the best known";
	return [
		O(`Share of ${a}s solved, against the budget`, s(q(e, t, n, (e) => e.solved, 100), "% solved", "%", 0)),
		O(`Share solved in ${c} length`, s(q(e, t, n, (e) => e.optimal, 100), "% shortest", "%", 0)),
		O(`Extra ${i} over ${c}, on the ${a}s solved`, s(q(e, t, n, (e) => e.extra), "% longer", "%", 0))
	];
}
function Ot(e, t = "level") {
	return `A search that keeps looking after its first solution climbs towards its solved share in the middle chart; one that stops at its first answer stays flat. The right chart is like a loss curve: the mean of how much longer each solution is, lower is better, 0 is the shortest. A step down there is a shorter solution found by searching on; a step up is a harder ${t} solved for the first time.${e.unproven ? ` On ${e.unproven} ${t}s no solver proved the shortest length, so the best known stands in.` : ""}`;
}
var kt = class {
	constructor(t, n, r = 150) {
		e(this, "unit", void 0), e(this, "everyMs", void 0), e(this, "element", void 0), e(this, "box", w("div", { class: "ag-chart-box" })), e(this, "drawnAt", -1e400), this.unit = n, this.everyMs = r, this.element = O(t, this.box);
	}
	clear() {
		this.drawnAt = -1e400, this.box.replaceChildren();
	}
	draw(e, t, n, r = !1) {
		let i = performance.now();
		if (!r && i - this.drawnAt < this.everyMs) return;
		this.drawnAt = i;
		let a = e.map((e) => ({
			name: e.name,
			colour: e.colour,
			dashed: e.dashed ?? !1,
			points: e.improvements.map((e) => [e.examined, e.length]),
			until: e.examined
		})), o = n ? {
			y: n.length,
			label: At(n)
		} : void 0, s = Math.round(this.box.clientWidth) || 320;
		this.box.replaceChildren(Ct(a, {
			width: s,
			height: 180,
			xMax: t,
			logX: !0,
			xLabel: "positions",
			yLabel: this.unit,
			reference: o
		}));
	}
};
function At(e) {
	if (e.proven) return `shortest, ${e.length}`;
	let t = e.lowerBound;
	return t !== void 0 && t < e.length ? `best known ${e.length}, at least ${t}` : `best known, ${e.length}`;
}
// src/sliding-learned/race.ts
var jt = 2e4, Mt = 2e5, Nt = 8, Pt = 14, J = 22, Ft = "#c2477d";
function It(e, t) {
	let n = [e.game.start()];
	for (let r of t) n.push(e.game.apply(n[n.length - 1], r));
	return n;
}
function Lt(e, t) {
	for (let n of e) n.done === null && n.run && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function Y(e, t, n) {
	let r = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": {
			let t = e.improvements ?? [], i = t[0]?.length ?? e.moves.length, a = e.moves.length, o = (e) => n === null ? "" : e === n ? ", the shortest" : `, ${e - n} over the shortest`, s = `Solved in ${i} moves${a < i ? "" : o(i)}, after ${r} positions.`, c = t[t.length - 1];
			return c && a < i && (s += ` Then ${a} moves${o(a)}, after ${c.examined.toLocaleString("en")}.`), e.proven && (s += " Proven shortest."), s;
		}
		case "unsolvable": return `No solution exists (${r} positions).`;
		case "budget": return e.positionsExamined >= t ? `Out of budget, with all ${t.toLocaleString("en")} positions used.` : `Out of budget, so it stopped after ${r} positions and ${(4 * t).toLocaleString("en")} tries.`;
		case "stuck": return `Stuck after ${r} positions, since every move left leads back.`;
	}
}
function Rt(e, t) {
	return e === null ? t?.status === "solved" ? t.improvements?.[0]?.length ?? t.moves.length : null : e;
}
var zt = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "element", void 0), e(this, "lanes", void 0), e(this, "budget", void 0), e(this, "startButton", void 0), e(this, "stopButton", void 0), e(this, "message", w("p", { class: "ag-muted st-race-message" })), e(this, "table", w("div", { class: "st-race-table" })), e(this, "keepSearching", void 0), e(this, "curve", new kt("Best solution so far, in moves, against positions examined", "moves")), e(this, "playback", new A()), e(this, "cancel", null), e(this, "generation", 0), e(this, "finished", null), this.host = t, this.loader = n;
		let r = E("Budget for each (positions examined)", jt, 1, Mt);
		this.budget = r.input, this.startButton = T("Race all four", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = T("Stop", () => this.reset()), this.stopButton.disabled = !0;
		let i = re("Keep searching after the first solution, for shorter ones", !0);
		this.keepSearching = i.input, this.lanes = z.map((e) => ({
			entry: e,
			canvas: w("canvas", { "aria-hidden": "true" }),
			meter: w("span"),
			result: w("p", { class: "st-lane-result" }),
			run: null,
			done: null,
			heat: new Et(0, 400),
			replay: w("button", {
				type: "button",
				class: "ag-button st-lane-replay",
				hidden: ""
			}, "Replay solution"),
			replaying: !1
		}));
		for (let e of this.lanes) e.replay.addEventListener("click", () => this.toggleReplay(e));
		this.element = D("Race", w("p", { class: "ag-muted" }, "These are the four solvers on this board with the same budget of positions examined, and each lane shows the position its solver looked at last. The pink tint shows where it has been looking, with its latest positions counting most, which is where the gap went on the tiles and where the target block went on the blocks. Searching more finds shorter solutions, and knowing where to look needs fewer positions."), w("div", { class: "st-race-controls" }, r.wrap, i.wrap, w("div", { class: "ag-row" }, this.startButton, this.stopButton)), w("div", { class: "st-race" }, ...this.lanes.map((e) => w("div", { class: "st-lane" }, w("span", { class: "st-lane-name" }, e.entry.name), e.canvas, w("div", { class: "ag-meter" }, e.meter), e.result, e.replay))), this.playback.element, this.message, this.table, this.curve.element), this.curve.element.hidden = !0;
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.table.replaceChildren(), this.curve.clear(), this.curve.element.hidden = !0, this.finished = null;
		let { playable: e } = this.host.board(), t = e.game.start();
		for (let n of this.lanes) n.replay.hidden = !0, n.heat = new Et(e.painter.columns * e.painter.rows, 400), n.run = null, n.done = null, n.result.textContent = "", n.result.classList.remove("st-won"), n.meter.style.width = "0", this.drawLane(n, e, t);
		this.playback.stop();
	}
	destroy() {
		this.generation += 1, this.cancel?.(), this.playback.stop();
	}
	drawLane(e, t, n, r = null) {
		let { columns: i, rows: a } = t.painter, o = e.canvas.ownerDocument.defaultView?.devicePixelRatio ?? 1, s = Math.round(i * J * o), c = Math.round(a * J * o);
		e.canvas.width !== s && (e.canvas.width = s), e.canvas.height !== c && (e.canvas.height = c), e.canvas.style.width = `${i * J}px`, e.canvas.style.height = `${a * J}px`;
		let l = e.canvas.getContext("2d");
		if (l === null || (l.setTransform(o, 0, 0, o, 0, 0), t.painter.draw(l, J, n, n, 1, -1), r === null)) return;
		let u = r.shades();
		l.fillStyle = Ft, u.forEach((e, t) => {
			e !== 0 && (l.globalAlpha = .1 + .5 * e, l.fillRect(t % i * J, Math.floor(t / i) * J, J, J));
		}), l.globalAlpha = 1;
	}
	async start() {
		this.reset();
		let e = this.generation, t = C(this.budget.value, 1, Mt, jt);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.board();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				if (i && !this.loader.isLoaded(B(n.game, i))) {
					let e = j((await this.loader.entry(B(n.game, i))).bytes);
					this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${e}).`;
				}
				let a = await pt(r.entry, n.game, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(n.adapter, t, a, this.keepSearching.checked);
				let o = r.heat;
				r.run.watch((e) => o.add(n.adapter.focus(e)));
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.", this.curve.element.hidden = !this.keepSearching.checked;
		let r = () => {
			this.cancel = null;
			let e = performance.now(), i = Lt(this.lanes, Nt);
			for (; !i && performance.now() - e < Pt;) i = Lt(this.lanes, Nt);
			for (let e of this.lanes) this.update(e, n, t);
			if (this.drawCurve(n, t, i), i) this.finish(n, t);
			else {
				let e = requestAnimationFrame(r);
				this.cancel = () => cancelAnimationFrame(e);
			}
		}, i = requestAnimationFrame(r);
		this.cancel = () => cancelAnimationFrame(i);
	}
	update(e, t, n) {
		let r = e.run;
		if (e.meter.style.width = `${Math.min(100, r.positionsExamined / n * 100)}%`, r.lastExamined && this.drawLane(e, t.playable, r.lastExamined, e.heat), e.done !== null) return;
		let i = r.improvements[r.improvements.length - 1], a = i ? `, best ${i.length} moves` : "";
		e.result.textContent = `${r.positionsExamined.toLocaleString("en")} positions examined${a}`;
	}
	drawCurve(e, t, n) {
		if (this.curve.element.hidden) return;
		let r = this.lanes.find((e) => e.entry.id === "classical")?.run?.improvements[0], i = e.playable.optimal, a = i === null ? r?.length ?? null : i, o = this.lanes.flatMap((e) => {
			if (!e.run) return [];
			let { colour: t, outline: n } = Tt(e.entry.id);
			return [{
				name: e.entry.name,
				colour: t,
				dashed: n,
				improvements: e.run.improvements,
				examined: e.run.positionsExamined
			}];
		});
		this.curve.draw(o, t, a === null ? null : {
			length: a,
			proven: !0
		}, n);
	}
	finish(e, t) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let n = this.lanes.find((e) => e.entry.id === "classical")?.done ?? null, r = Rt(e.playable.optimal, n);
		for (let e of this.lanes) e.result.textContent = Y(e.done, t, r), e.replay.hidden = e.done.status !== "solved";
		this.finished = {
			budget: t,
			shortest: r
		};
		let i = this.lanes.filter((e) => e.done.status === "solved"), a = Math.min(...i.map((e) => e.done.positionsExamined));
		for (let e of i) e.done.positionsExamined === a && e.result.classList.add("st-won");
		let o = i.length ? `Fewest positions: ${i.filter((e) => e.done.positionsExamined === a).map((e) => e.entry.name).join(" and ")}.` : "No solver found a solution within the budget.";
		this.message.textContent = o, this.host.announce(o), this.table.replaceChildren(this.resultTable(t, r));
	}
	toggleReplay(e) {
		if (e.replaying) return this.playback.stop();
		let t = e.done;
		if (t?.status !== "solved") return;
		let { playable: n } = this.host.board(), r = It(n, t.moves);
		e.replaying = !0, e.replay.textContent = "Stop replay", e.canvas.parentElement?.after(this.playback.element), this.playback.start(`${e.entry.name}, ${t.moves.length} moves`, r.length, { show: (t) => {
			this.drawLane(e, n, r[t]), e.result.textContent = `Move ${t} of ${r.length - 1}.`;
		} }, (t) => this.endReplay(e, t)), ie(this.playback.element);
	}
	endReplay(e, t) {
		e.replaying = !1, e.replay.textContent = "Replay solution", e.done && e.run && this.finished && (e.result.textContent = Y(e.done, this.finished.budget, this.finished.shortest), !t && e.run.lastExamined && this.drawLane(e, this.host.board().playable, e.run.lastExamined, e.heat));
	}
	resultTable(e, t) {
		let n = w("tr", {}, ...[
			"Solver",
			"First solution",
			"Best",
			"Best over the shortest",
			"Positions to the first",
			""
		].map((e) => w("th", { scope: "col" }, e))), r = this.lanes.map((e) => {
			let n = e.done, r = n.status === "solved", i = {
				solved: "",
				budget: "Out of budget",
				stuck: "Stuck",
				unsolvable: "No solution"
			}[n.status], a = r && t !== null ? String(n.moves.length - t) : "", o = n.improvements?.[0]?.length ?? n.moves.length, s = r ? T("Play", () => this.host.play(n.moves), { "aria-label": `Play ${e.entry.name}'s solution` }) : "";
			return w("tr", {}, w("th", { scope: "row" }, e.entry.name), w("td", {}, r ? String(o) : i), w("td", {}, r ? String(n.moves.length) : ""), w("td", {}, a), w("td", {}, n.positionsExamined.toLocaleString("en")), w("td", {}, s));
		});
		return w("table", { class: "st-table ag-numbers" }, w("caption", { class: "ag-muted" }, t === null ? `Budget ${e.toLocaleString("en")} positions each. The shortest length is unknown, since classical A* ran out of budget.` : `Budget ${e.toLocaleString("en")} positions each. The shortest solution is ${t} moves.`), w("thead", {}, n), w("tbody", {}, ...r));
	}
};
// src/sliding-learned/results.ts
function Bt(e, t) {
	let n = t === "blocks" ? e.blocks : e.tiles;
	return n ? {
		groups: t === "blocks" ? n.benchmark.groups : n.benchmark.groups.filter((e) => e.name.startsWith(t)),
		game: n
	} : {
		groups: [],
		game: null
	};
}
function Vt(e) {
	return `${Math.round(e * 100)}%`;
}
function Ht(e, t) {
	let n = w("tr", {}, ...[
		"Solver",
		"Solved",
		"Median positions",
		"Moves over the shortest",
		"Shortest found"
	].map((e) => w("th", { scope: "col" }, e))), r = Object.entries(t).map(([t, n]) => {
		let r = e.cells[t];
		if (!r) return w("tr", {}, w("th", { scope: "row" }, n));
		let i = r.solved > 0;
		return w("tr", {}, w("th", { scope: "row" }, n), w("td", {}, Vt(r.solved)), w("td", {}, i ? r.median_examined.toLocaleString("en") : ""), w("td", {}, i ? `+${r.extra_moves.toFixed(1)}` : ""), w("td", {}, Vt(r.optimal)));
	});
	return w("table", { class: "st-table ag-numbers" }, w("caption", { class: "ag-muted" }, `${e.name}: ${e.count} held-out boards, shortest solution ${e.mean_optimal.toFixed(1)} moves on average.`), w("thead", {}, n), w("tbody", {}, ...r));
}
var Ut = class {
	constructor(t, n = (...e) => fetch(...e)) {
		e(this, "base", void 0), e(this, "fetcher", void 0), e(this, "element", void 0), e(this, "body", w("div", { class: "st-results" })), e(this, "loadButton", void 0), e(this, "results", null), e(this, "stops", []), e(this, "variant", "8-puzzle"), this.base = t, this.fetcher = n, this.loadButton = T("Show the benchmark", () => void this.load()), this.element = D("Benchmark", w("p", { class: "ag-muted" }, "Every solver ran on the same held-out boards, which none of them trained on, with the same budget of positions examined, and since each board's shortest solution is proven, the extra moves are exact."), this.loadButton, this.body);
	}
	show(e) {
		this.variant = e, this.results && this.render();
	}
	async load() {
		this.loadButton.disabled = !0;
		try {
			let e = await this.fetcher(new URL("results.json", this.base));
			if (!e.ok) throw Error(`The results could not be loaded (HTTP ${e.status}).`);
			this.results = await e.json(), this.loadButton.hidden = !0, this.render();
		} catch (e) {
			this.loadButton.disabled = !1, this.body.replaceChildren(w("p", { class: "ag-error" }, e instanceof Error ? e.message : String(e)));
		}
	}
	render() {
		for (let e of this.stops) e();
		this.stops = [];
		let { groups: e, game: t } = Bt(this.results ?? {}, this.variant);
		if (!t || e.length === 0) {
			this.body.replaceChildren(w("p", { class: "ag-muted" }, "No benchmark for this puzzle yet."));
			return;
		}
		let n = t.benchmark.budget.toLocaleString("en");
		this.body.replaceChildren(w("p", { class: "ag-muted" }, `Budget: ${n} positions examined per solver per board.`), ...e.map((e) => Ht(e, t.benchmark.solvers)), ...e.flatMap((e) => this.quality(t, e)), this.curve(t));
	}
	quality(e, t) {
		let n = e.benchmark.curves?.[t.name];
		return n ? [
			w("h4", { class: "st-subhead" }, `${t.name}: how good are the solutions?`),
			w("p", { class: "ag-muted" }, `The searches keep going after their first solution until the budget runs out or they prove a solution shortest. Classical A* finds the shortest first; the policy stops at its first answer. ${Ot(n, "board")}`),
			w("div", { class: "ag-grid" }, ...Dt(n, e.benchmark.solvers, Tt, (e) => void this.stops.push(e), "moves", "board"))
		] : [];
	}
	curve(e) {
		let t = w("div"), n = [...new Set(e.selfPlay.flatMap((e) => Object.keys(e.solved)))].slice(-4).map((t) => ({
			name: t,
			points: e.selfPlay.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
		})), r = (e) => vt(n, {
			width: e,
			height: 200,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		});
		return requestAnimationFrame(() => this.stops.push(yt(t, r))), O("Self-play: share of its own games solved, per round", t);
	}
};
// src/tiles/playable.ts
function Wt(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a), e.fill();
}
var Gt = class {
	constructor(t, n) {
		e(this, "size", void 0), e(this, "colours", void 0), e(this, "columns", void 0), e(this, "rows", void 0), this.size = t, this.colours = n, this.columns = t.width, this.rows = t.height;
	}
	draw(e, t, n, r, i) {
		let a = this.colours(), { width: o } = this.size;
		e.fillStyle = a.board, e.fillRect(0, 0, this.columns * t, this.rows * t);
		let s = new Map(n.map((e, t) => [e, t])), c = Math.max(2, t * .04);
		e.textAlign = "center", e.textBaseline = "middle", e.font = `600 ${Math.round(t * .4)}px system-ui, sans-serif`, r.forEach((n, r) => {
			if (n === 0) return;
			let l = s.get(n) ?? r, u = l % o + (r % o - l % o) * i, d = Math.floor(l / o) + (Math.floor(r / o) - Math.floor(l / o)) * i, f = n - 1 === r && (i >= 1 || l === r);
			e.fillStyle = f ? a.tileHome : a.tile, Wt(e, u * t + c, d * t + c, t - 2 * c, t - 2 * c, t * .12), e.fillStyle = f ? a.inkHome : a.ink, e.fillText(String(n), (u + .5) * t, (d + .53) * t);
		});
	}
}, Kt = {
	u: [-1, 0],
	d: [1, 0],
	l: [0, -1],
	r: [0, 1]
}, qt = class {
	constructor(t, n, r) {
		e(this, "puzzle", void 0), e(this, "optimal", void 0), e(this, "game", void 0), e(this, "painter", void 0), e(this, "title", void 0), e(this, "hint", "Arrow keys or WASD slide a tile into the gap. Click a tile in the gap's row or column to slide it."), e(this, "touchHint", "Tap a tile in the gap's row or column to slide it."), this.puzzle = t, this.optimal = n, this.game = new Ye(t), this.painter = new Gt(t.size, r), this.title = t.title;
	}
	arrowMove(e, t) {
		return this.game.moves(e).includes(t) ? t : null;
	}
	click(e, t, n) {
		let { width: r } = this.puzzle.size, i = e.indexOf(0), [a, o] = [Math.floor(i / r), i % r], [s, c] = [Math.floor(t / r), t % r], l = null, u = 0;
		return s === a && c !== o && ([l, u] = [c > o ? "l" : "r", Math.abs(c - o)]), c === o && s !== a && ([l, u] = [s > a ? "u" : "d", Math.abs(s - a)]), {
			moves: l === null ? [] : Array(u).fill(l),
			select: n
		};
	}
	pieceAt(e, t) {
		return e[t] === 0 ? -1 : t;
	}
	dragMove(e, t, n) {
		let [r, i] = Kt[n], { width: a } = this.puzzle.size, o = t + r * a + i, s = r !== 0 || Math.floor(o / a) === Math.floor(t / a);
		return e[o] === 0 && s ? n : null;
	}
	nextPiece() {
		return -1;
	}
	text(e) {
		return We(this.puzzle.size, e);
	}
}, Jt = class {
	constructor(t) {
		e(this, "state", void 0), this.state = t >>> 0;
	}
	next() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state;
		return e = Math.imul(e ^ e >>> 15, e | 1), e = e + Math.imul(e ^ e >>> 7, e | 61) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	}
	below(e) {
		return Math.floor(this.next() * e);
	}
};
// src/tiles/generator.ts
function Yt(e, t, n) {
	let r = Le(e), i = null;
	for (let a = 0; a < t; a++) {
		let t = Ke(e, r).filter((e) => i === null || e !== Ie[i]);
		i = t[n.below(t.length)], r = F(e, r, i);
	}
	return r;
}
function Xt(e, t) {
	let n = [...Le(e)];
	for (let e = n.length - 1; e > 0; e--) {
		let r = t.below(e + 1);
		[n[e], n[r]] = [n[r], n[e]];
	}
	if (!ze(e, n)) {
		let [e, t] = n.flatMap((e, t) => e === 0 ? [] : [t]).slice(0, 2);
		[n[e], n[t]] = [n[t], n[e]];
	}
	return n;
}
function Zt(e) {
	let t = {
		width: e.width,
		height: e.height
	}, n = new Jt(e.seed), r = e.scramble === 0 ? Xt(t, n) : Yt(t, e.scramble, n), i = e.scramble === 0 ? "random" : `${e.scramble} slides`;
	return {
		size: t,
		start: r,
		title: `${t.width}x${t.height}, ${i}, seed ${e.seed}`
	};
}
// src/core/collection.ts
function Qt(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split(/\r?\n/), ""]) i.startsWith(";") ? n.length === 0 && !r && (r = i.slice(1).trim()) : i.trim() ? n.push(i) : (n.length && (t.push({
		title: r,
		text: n.join("\n")
	}), n = []), r = "");
	return t;
}
// src/sliding/showcase.ts
function $t(e, t, n) {
	let r = {
		"8-puzzle": [],
		"15-puzzle": [],
		blocks: []
	}, i = [], a = new Map(n.tiles.map((e) => [e.title, e.length])), o = new Map(n.blocks.map((e) => [e.title, e.length]));
	for (let t of Qt(e)) try {
		let e = Ue(t.text, t.title), n = e.size.width === 3 && e.size.height === 3 ? "8-puzzle" : "15-puzzle";
		if (n === "15-puzzle" && (e.size.width !== 4 || e.size.height !== 4)) continue;
		r[n].push({
			kind: "tiles",
			puzzle: e,
			optimal: a.get(t.title) ?? null
		});
	} catch (e) {
		i.push(`${t.title}: ${e instanceof Error ? e.message : String(e)}`);
	}
	for (let e of Qt(t)) try {
		let t = l(e.text, e.title);
		r.blocks.push({
			kind: "blocks",
			puzzle: t,
			optimal: o.get(e.title) ?? null
		});
	} catch (t) {
		i.push(`${e.title}: ${t instanceof Error ? t.message : String(t)}`);
	}
	return {
		showcase: r,
		errors: i
	};
}
// src/sliding/styles.ts
var en = "\n.ai-game--sliding-tiles {\n  --st-board: var(--ag-bg);\n  --st-tile: #2c4f7c;\n  --st-tile-home: var(--ag-accent);\n  --st-tile-ink: var(--ag-ink);\n  --st-target: var(--ag-bad);\n  --st-goal: var(--ag-warn);\n  --st-wall: var(--ag-raised);\n  --st-selected: #f2d27a;\n}\n.ai-game--sliding-tiles .st-title { font-weight: 600; }\n.ai-game--sliding-tiles .st-board {\n  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;\n  border-radius: var(--ag-radius); background: var(--st-board); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--sliding-tiles .st-board.st-solved { outline-color: var(--ag-good); }\n.ai-game--sliding-tiles canvas { display: block; max-width: 100%; touch-action: none; cursor: pointer; }\n.ai-game--sliding-tiles .st-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--sliding-tiles .st-board.st-solved .st-badge { display: block; }\n.ai-game--sliding-tiles .st-stats {\n  display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums;\n}\n.ai-game--sliding-tiles .st-hint { font-size: 13px; color: var(--ag-muted); }\n.ai-game--sliding-tiles .st-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sliding-tiles .st-progress:empty { display: none; }\n.ai-game--sliding-tiles .st-race-controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: end; }\n.ai-game--sliding-tiles .st-race {\n  display: grid; grid-auto-flow: row dense; grid-template-columns: repeat(auto-fit, minmax(max(130px, (100% - 36px) / 4), 1fr)); gap: 12px;\n}\n.ai-game--sliding-tiles .st-lane { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.ai-game--sliding-tiles .st-lane canvas { cursor: default; align-self: flex-start; }\n.ai-game--sliding-tiles .st-lane-name { font-weight: 600; }\n.ai-game--sliding-tiles .st-lane-result { margin: 0; font-size: 13px; color: var(--ag-muted); }\n.ai-game--sliding-tiles .st-lane-result.st-won { color: var(--ag-good); font-weight: 600; }\n.ai-game--sliding-tiles .st-lane-replay { align-self: start; }\n.ai-game--sliding-tiles .st-race-message:empty { display: none; }\n.ai-game--sliding-tiles .st-race-table, .ai-game--sliding-tiles .st-results { overflow-x: auto; }\n.ai-game--sliding-tiles .st-table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }\n.ai-game--sliding-tiles .st-table caption { white-space: normal; text-align: left; caption-side: top; padding-bottom: 4px; font-size: 13px; }\n.ai-game--sliding-tiles .st-subhead { margin: var(--ag-gap) 0 0; font-size: 1rem; }\n.ai-game--sliding-tiles .st-table th, .ai-game--sliding-tiles .st-table td {\n  padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--ag-line); white-space: nowrap;\n}\n.ai-game--sliding-tiles .st-table th[scope=\"row\"], .ai-game--sliding-tiles .st-table thead th:first-child {\n  text-align: left; font-weight: 600;\n}\n.ai-game--sliding-tiles .st-table thead th { color: var(--ag-muted); font-weight: 400; white-space: normal; vertical-align: bottom; }\n@media (max-width: 480px) {\n  .ai-game--sliding-tiles .st-table { font-size: 13px; }\n  .ai-game--sliding-tiles .st-table button { padding: 2px 6px; font-size: 12px; }\n  .ai-game--sliding-tiles .st-table th, .ai-game--sliding-tiles .st-table td { padding: 4px 3px; white-space: normal; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--sliding-tiles .st-board { transition: none; }\n}\n";
function tn(e) {
	xe(e, "sliding-tiles", en);
}
// src/sliding/page.ts
var X = "sliding-tiles", Z = 90, nn = 140, rn = 2e5, Q = 1e6, an = 500, $ = 2 ** 31 - 1, on = 12, sn = 500, cn = 72, ln = [
	{
		id: "8-puzzle",
		label: "8-puzzle"
	},
	{
		id: "15-puzzle",
		label: "15-puzzle"
	},
	{
		id: "blocks",
		label: "Blocks"
	}
], un = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function dn(e) {
	let t = null;
	return () => {
		if (t) return t;
		let n = getComputedStyle(e), r = (e, t) => n.getPropertyValue(e).trim() || t;
		return t = {
			board: r("--st-board", "#0b121b"),
			tile: r("--st-tile", "#2c4f7c"),
			tileHome: r("--st-tile-home", "#3b74b8"),
			ink: r("--st-tile-ink", "#dfe8f3"),
			inkHome: r("--st-tile-ink", "#ffffff"),
			selected: r("--st-selected", "#f2d27a"),
			wall: r("--st-wall", "#22303f"),
			goal: r("--st-goal", "#e0a43a"),
			target: r("--st-target", "#c4505c"),
			targetInk: r("--st-tile-ink", "#ffffff")
		};
	};
}
var fn = class {
	constructor(i, a) {
		e(this, "root", void 0), e(this, "showcase", void 0), e(this, "colours", void 0), e(this, "variant", "8-puzzle"), e(this, "playable", void 0), e(this, "history", []), e(this, "index", 0), e(this, "selected", 0), e(this, "animation", null), e(this, "queue", []), e(this, "queueMs", Z), e(this, "frame", 0), e(this, "solveFrame", 0), e(this, "drag", null), e(this, "solving", void 0), e(this, "solveRun", 0), e(this, "loader", void 0), e(this, "race", void 0), e(this, "results", void 0), e(this, "live", void 0), e(this, "variantButtons", /* @__PURE__ */ new Map()), e(this, "picker", w("select", {
			class: "ag-select",
			"aria-label": "Board"
		})), e(this, "title", w("p", { class: "st-title" })), e(this, "canvas", w("canvas", {
			tabindex: "0",
			"aria-label": "Puzzle board"
		})), e(this, "board", w("div", { class: "st-board" }, this.canvas, w("span", { class: "st-badge" }, "Solved"))), e(this, "moves", w("span")), e(this, "shortest", w("span")), e(this, "status", w("p", {
			class: "ag-status",
			role: "status"
		})), e(this, "hint", w("p", { class: "st-hint" })), e(this, "undoButton", T("Undo", () => this.undo(), {})), e(this, "redoButton", T("Redo", () => this.redo(), {})), e(this, "generator", void 0), e(this, "scramble", E("Random slides (0 = shuffle)", 40, 0, an)), e(this, "seed", E("Seed", 1, 0, $)), e(this, "budget", E("Positions to examine", rn, 1, Q)), e(this, "solverPicker", w("select", {
			class: "ag-select",
			"aria-label": "Solver"
		}, ...z.map((e) => w("option", { value: e.id }, e.name)))), e(this, "solverAbout", w("p", { class: "st-hint" })), e(this, "solveButton", T("Solve", () => void this.solve(), { class: "ag-button ag-primary" })), e(this, "playButton", T("Play solution", () => this.playSolution(), {})), e(this, "progress", w("p", {
			class: "st-progress",
			"aria-live": "polite"
		})), e(this, "solution", []), e(this, "playback", new A()), e(this, "onKey", (e) => {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select")) return;
			let n = this.root.ownerDocument.activeElement;
			if (!(n !== null && this.root.contains(n)) && !Ee(this.root)) return;
			let r = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			if (r === " " && this.playable.nextPiece(this.selected) >= 0) {
				if (t instanceof HTMLButtonElement) return;
				e.preventDefault(), this.selected = this.playable.nextPiece(this.selected), this.draw(this.state, this.state, 1);
				return;
			}
			if (r === "z" || r === "Backspace") {
				e.preventDefault(), this.undo();
				return;
			}
			let i = un[r];
			if (i === void 0 || (e.preventDefault(), this.queue.length || this.animation)) return;
			let a = this.playable.arrowMove(this.state, i, this.selected);
			a !== null && this.apply(a);
		}), e(this, "onPointerDown", (e) => {
			let t = this.cellAt(e);
			if (t < 0 || this.queue.length || this.animation) return;
			let n = this.playable.click(this.state, t, this.selected);
			this.selected = n.select;
			let r = this.playable.pieceAt(this.state, t);
			r >= 0 && n.moves.length === 0 && (this.drag = {
				piece: r,
				x: e.clientX,
				y: e.clientY
			}, this.canvas.setPointerCapture(e.pointerId)), n.moves.length ? this.enqueue(n.moves, Z / 2) : this.draw(this.state, this.state, 1);
		}), e(this, "onPointerMove", (e) => {
			let t = this.drag;
			if (t === null || this.animation) return;
			let n = this.canvas.getBoundingClientRect().width / this.playable.painter.columns, r = e.clientX - t.x, i = e.clientY - t.y;
			if (Math.max(Math.abs(r), Math.abs(i)) < n * .6) return;
			let a = Math.abs(r) > Math.abs(i) ? r > 0 ? "r" : "l" : i > 0 ? "d" : "u", o = this.playable.dragMove(this.state, t.piece, a);
			if (o === null) return;
			this.playback.stop();
			let s = this.playable.game.apply(this.state, o), c = {
				u: [0, -1],
				d: [0, 1],
				l: [-1, 0],
				r: [1, 0]
			}[a];
			t.x += c[0] * n, t.y += c[1] * n, this.playable.nextPiece(0) < 0 && (t.piece += c[1] * this.playable.painter.columns + c[0]), this.history = [...this.history.slice(0, this.index + 1), s], this.index += 1, this.animate(this.history[this.index - 1], s, Z / 2), this.update();
		}), e(this, "onPointerUp", () => {
			this.drag = null;
		}), e(this, "onResize", () => {
			this.resize(), this.draw(this.state, this.state, 1);
		}), this.root = i, this.loader = new pe(a);
		let o = $t(r, t, n);
		this.showcase = o.showcase, this.colours = dn(i);
		let s = w("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Puzzle"
		});
		for (let { id: e, label: t } of ln) {
			let n = T(t, () => this.setVariant(e), { "aria-pressed": "false" });
			this.variantButtons.set(e, n), s.append(n);
		}
		this.picker.addEventListener("change", () => this.pickShowcase(Number(this.picker.value)));
		let c = w("div", { class: "st-stats" }, this.moves, this.shortest), l = w("div", { class: "ag-row" }, this.undoButton, this.redoButton, T("Restart", () => this.restart(), {})), u = [
			this.title,
			this.board,
			c,
			this.status,
			this.playback.element,
			l,
			this.hint
		];
		this.generator = D("New board", w("div", { class: "ag-fields" }, this.scramble.wrap, this.seed.wrap), T("Make board", () => this.makeBoard(), {})), this.solverPicker.addEventListener("change", () => this.pickSolver());
		let d = D("Solve", this.solverPicker, this.solverAbout, this.budget.wrap, w("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress);
		this.race = new zt({
			board: () => ({
				...this.solving,
				playable: this.playable
			}),
			play: (e) => this.playMoves(e),
			announce: (e) => {
				this.live.textContent = e;
			}
		}, this.loader), this.results = new Ut(a);
		let f = De(i, X);
		this.live = f.live, f.top.append(s, this.picker), f.stage.append(...u), f.side.append(d, this.generator), f.wide.append(this.race.element, this.results.element), this.pickSolver(), this.canvas.addEventListener("pointerdown", this.onPointerDown), this.canvas.addEventListener("pointermove", this.onPointerMove), this.canvas.addEventListener("pointerup", this.onPointerUp), i.ownerDocument.addEventListener("keydown", this.onKey), i.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.setVariant("8-puzzle"), o.errors.length && this.setStatus(`Some boards could not be read: ${o.errors.join("; ")}`, !0);
	}
	destroy() {
		this.stopSolver(), this.race.destroy(), cancelAnimationFrame(this.frame), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), Oe(this.root, X);
	}
	setVariant(e) {
		this.variant = e;
		for (let [t, n] of this.variantButtons) n.setAttribute("aria-pressed", String(t === e));
		this.generator.hidden = e === "blocks", this.results.show(e), this.picker.replaceChildren(...this.showcase[e].map((e, t) => w("option", { value: String(t) }, `${t + 1}. ${e.puzzle.title}`))), this.showcase[e].length ? this.pickShowcase(0) : this.makeBoard();
	}
	pickShowcase(e) {
		let t = this.showcase[this.variant][e];
		t && (this.picker.value = String(e), this.load(this.playableFor(t)));
	}
	playableFor(e) {
		return e.kind === "tiles" ? (this.solving = {
			game: "tiles",
			adapter: new nt(e.puzzle)
		}, new qt(e.puzzle, e.optimal, this.colours)) : (this.solving = {
			game: "blocks",
			adapter: new rt(e.puzzle)
		}, new ee(e.puzzle, e.optimal, this.colours));
	}
	makeBoard() {
		let e = this.variant === "15-puzzle" ? 4 : 3, t = C(this.scramble.input.value, 0, an, 40), n = C(this.seed.input.value, 0, $, 1);
		this.scramble.input.value = String(t);
		let r = Zt({
			width: e,
			height: e,
			scramble: t,
			seed: n
		});
		this.picker.value = "", this.solving = {
			game: "tiles",
			adapter: new nt(r)
		}, this.load(new qt(r, null, this.colours)), this.seed.input.value = String(n === $ ? 0 : n + 1);
	}
	load(e) {
		this.stopSolver(), this.playback.stop(), this.queue = [], this.animation = null, this.playable = e, this.history = [e.game.start()], this.index = 0, this.selected = 0, this.solution = [], this.title.textContent = e.title || "Untitled board", this.hint.replaceChildren(w("span", { class: "ag-keys-only" }, e.hint), w("span", { class: "ag-touch-only" }, e.touchHint)), this.progress.textContent = "", this.setStatus("", !1), this.resize(), this.update(), this.race.reset();
	}
	get state() {
		return this.history[this.index];
	}
	get solved() {
		return this.playable.game.isSolved(this.state);
	}
	apply(e, t = Z) {
		this.playback.stop();
		let n = this.state, r = this.playable.game.apply(n, e);
		this.history = [...this.history.slice(0, this.index + 1), r], this.index += 1, this.animate(n, r, t), this.update();
	}
	enqueue(e, t) {
		this.queue.push(...e), this.queueMs = t, this.animation === null && this.next();
	}
	next() {
		let e = this.queue.shift();
		e !== void 0 && this.apply(e, this.queueMs);
	}
	animate(e, t, n) {
		let r = this.root.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		this.animation = {
			from: e,
			to: t,
			started: performance.now(),
			duration: r ? 0 : n
		}, cancelAnimationFrame(this.frame);
		let i = (e) => {
			let t = this.animation;
			if (t === null) return;
			let n = t.duration ? Math.min(1, (e - t.started) / t.duration) : 1;
			this.draw(t.from, t.to, n), n < 1 ? this.frame = requestAnimationFrame(i) : (this.animation = null, this.next());
		};
		this.frame = requestAnimationFrame(i);
	}
	undo() {
		this.index !== 0 && (this.playback.stop(), this.queue = [], --this.index, this.animate(this.history[this.index + 1], this.state, Z), this.update());
	}
	redo() {
		this.index >= this.history.length - 1 || (this.playback.stop(), this.queue = [], this.index += 1, this.animate(this.history[this.index - 1], this.state, Z), this.update());
	}
	restart() {
		this.playback.stop(), this.queue = [], this.animation = null, this.history = [this.history[0]], this.index = 0, this.update(), this.draw(this.state, this.state, 1);
	}
	cellAt(e) {
		let t = this.canvas.getBoundingClientRect(), { columns: n, rows: r } = this.playable.painter, i = Math.floor((e.clientX - t.left) / t.width * n), a = Math.floor((e.clientY - t.top) / t.height * r);
		return i < 0 || a < 0 || i >= n || a >= r ? -1 : a * n + i;
	}
	cellSize() {
		let { columns: e, rows: t } = this.playable.painter, n = Math.max(120, (this.board.clientWidth || 360) - 16);
		return Math.max(24, Math.min(cn, Math.floor(n / e), Math.floor(n * 1.2 / t)));
	}
	resize() {
		let { columns: e, rows: t } = this.playable.painter, n = this.cellSize(), r = this.root.ownerDocument.defaultView?.devicePixelRatio ?? 1;
		this.canvas.width = Math.round(e * n * r), this.canvas.height = Math.round(t * n * r), this.canvas.style.width = `${e * n}px`, this.canvas.style.height = `${t * n}px`;
	}
	draw(e, t, n) {
		let r = this.canvas.getContext("2d");
		if (r === null) return;
		let i = this.canvas.width / Math.max(1, Number.parseFloat(this.canvas.style.width) || this.canvas.width), a = this.canvas.width / i / this.playable.painter.columns;
		r.setTransform(i, 0, 0, i, 0, 0), this.playable.painter.draw(r, a, e, t, n, this.selected);
	}
	update() {
		let e = this.index;
		this.moves.textContent = `Moves: ${e}`;
		let t = this.playable.optimal;
		this.shortest.textContent = t === null ? "" : `Shortest: ${t} (proven)`, this.undoButton.disabled = this.index === 0, this.redoButton.disabled = this.index >= this.history.length - 1;
		let n = this.solved;
		if (this.board.classList.toggle("st-solved", n), n && e > 0) {
			let n = t === null ? "" : e === t ? " That is the shortest possible." : ` ${e - t} more than the shortest.`;
			this.setStatus(`Solved in ${e} moves.${n}`, !1);
		} else this.status.classList.contains("ag-error") || this.setStatus("", !1);
		this.animation === null && this.draw(this.state, this.state, 1);
	}
	setStatus(e, t) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t);
	}
	pickSolver() {
		let e = z.find((e) => e.id === this.solverPicker.value) ?? z[0];
		this.solverAbout.textContent = e.about;
	}
	async solve() {
		this.stopSolver();
		let e = ++this.solveRun, t = z.find((e) => e.id === this.solverPicker.value) ?? z[0], n = C(this.budget.input.value, 1, Q, rn);
		this.budget.input.value = String(n), this.restart(), this.solution = [], this.playButton.disabled = !0, this.solveButton.disabled = !0;
		let { game: r, adapter: i } = this.solving, a;
		try {
			if (t.model && !this.loader.isLoaded(B(r, t.model))) {
				let n = (await this.loader.entry(B(r, t.model))).bytes;
				if (e !== this.solveRun) return;
				this.progress.textContent = `Loading the model (${j(n)})...`;
			}
			a = await pt(t, r, this.loader);
		} catch (t) {
			if (e !== this.solveRun) return;
			this.solveButton.disabled = !1, this.progress.textContent = t instanceof Error ? t.message : String(t);
			return;
		}
		if (e !== this.solveRun) return;
		let o = t.create(i, n, a), s = () => {
			let e = performance.now(), t = null;
			for (; t === null && performance.now() - e < on;) t = o.run(sn);
			t === null ? (this.progress.textContent = `Examined ${o.positionsExamined.toLocaleString("en")} positions...`, this.solveFrame = requestAnimationFrame(s)) : this.finishSolve(t, n);
		};
		this.solveFrame = requestAnimationFrame(s);
	}
	finishSolve(e, t) {
		this.solveButton.disabled = !1, e.status === "solved" && (this.solution = e.moves, this.playButton.disabled = !1), this.progress.textContent = Y(e, t, this.playable.optimal);
	}
	stopSolver() {
		this.solveRun += 1, cancelAnimationFrame(this.solveFrame), this.solveButton.disabled = !1, this.playButton.disabled = this.solution.length === 0;
	}
	playMoves(e) {
		this.restart();
		let t = [this.state];
		for (let n of e) t.push(this.playable.game.apply(t[t.length - 1], n));
		this.history = t, this.update(), this.playback.start(`Solution: ${e.length} moves`, t.length, {
			show: (e) => this.seek(e),
			step: nn
		}), ie(this.board);
	}
	seek(e) {
		let t = this.state;
		this.index = e, this.animate(t, this.state, nn), this.update();
	}
	playSolution() {
		this.solution.length && this.playMoves(this.solution);
	}
};
function pn(e, t) {
	tn(e.ownerDocument);
	let n = new fn(e, t);
	return { destroy: () => n.destroy() };
}
// src/games/sliding-tiles.ts
var mn = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), hn = Ce(X, (e, t) => pn(e, t.modelBase ?? mn));
export { hn as mount };
