// ../shared/levels/blocks.txt?raw
var e = {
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
}, t = "; Showcase boards for the tile puzzle: the 8-puzzle, then the 15-puzzle, from easy to hard.\n; Each board is made by `uv run sliding generate-tiles` with the settings in its note line.\n\n; First slides\n; 3x3, 8 slides, seed 1\n1 6 .\n4 3 2\n7 5 8\n\n; Halfway there\n; 3x3, random, seed 4\n4 5 6\n8 7 1\n2 3 .\n\n; The long way round\n; 3x3, random, seed 11\n2 6 1\n3 7 4\n8 . 5\n\n; Fifteen, gently\n; 4x4, 25 slides, seed 1\n 1 12  3  .\n 5  2  4  7\n 9  6 15 11\n13 10 14  8\n\n; Deep scramble\n; 4x4, 60 slides, seed 2\n 4  9  6  2\n10  1  7  5\n . 13 15  8\n11  3 14 12\n\n; Any shuffle\n; 4x4, random, seed 2\n 9  8  3  6\n 2 10  1  .\n14 15 13 11\n 7  4  5 12\n\n; Past the budget\n; 4x4, random, seed 1\n 5 14  2 15\n 6  3  9  .\n10  7  4 12\n13  8  1 11\n\n; Fifty-eight\n; 4x4, random, seed 4\n10 11 14 12\n13  7  8  .\n 9  1  6  3\n 2  4  5 15\n", n = [
	"U",
	"D",
	"L",
	"R"
], r = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e;
	}
};
function i(e) {
	let t = e.split("\n").map((e) => e.replace(/\r$/, ""));
	for (; t.length && !t[0];) t.shift();
	for (; t.length && !t[t.length - 1];) t.pop();
	if (t.length === 0) throw new r("empty", "The board has no rows.");
	let n = Math.max(...t.map((e) => e.length));
	return t.map((e) => e.padEnd(n, "#"));
}
function a(e, t, n) {
	let i = t.map((e) => Math.floor(e / n)), a = t.map((e) => e % n), o = Math.min(...i), s = Math.min(...a), c = {
		letter: e,
		width: Math.max(...a) - s + 1,
		height: Math.max(...i) - o + 1
	};
	if (c.width * c.height !== t.length) throw new r("shape", `Piece '${e}' is not a filled rectangle.`);
	return [c, o * n + s];
}
function o(e, t, n) {
	let r = [];
	for (let i = 0; i < t.height; i++) for (let a = 0; a < t.width; a++) r.push(n + i * e.width + a);
	return r;
}
function s(e, t = "") {
	let n = i(e), s = n[0].length, c = n.length, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
	if (n.forEach((e, t) => {
		[...e].forEach((e, n) => {
			let i = t * s + n;
			if (e === "#") l.add(i);
			else if (e === ".") u.add(i);
			else if (/^[A-Za-z]$/.test(e)) {
				let t = e.toLowerCase();
				d.has(t) || d.set(t, []), d.get(t).push(i), e !== t && u.add(i);
			} else if (e !== " " && e !== "-") throw new r("char", `'${e}' is not part of a board: use #, space, -, . and letters.`);
		});
	}), !d.has("a")) throw new r("no-target", "The board needs a target piece, written 'a'.");
	let f = [...d.keys()].sort().map((e) => a(e, d.get(e), s)), p = f.map(([e]) => e), m = f.map(([, e]) => e), h = p[0], g = u.size ? Math.min(...u) : -1, _ = {
		width: s,
		height: c,
		walls: l,
		pieces: p,
		goal: g,
		goals: u
	}, v = u.size && g % s + h.width <= s ? o(_, h, g) : [];
	if (v.length !== u.size || v.some((e) => !u.has(e)) || u.size === 0) throw new r("goal", "The goal cells must have exactly the target piece's shape.");
	if ([...u].some((e) => l.has(e))) throw new r("goal", "A goal cell cannot be a wall.");
	return {
		board: _,
		start: m,
		title: t
	};
}
function c(e, t) {
	let n = Array.from({ length: e.width * e.height }, (t, n) => e.walls.has(n) ? "#" : "-");
	for (let t of e.goals) n[t] = ".";
	e.pieces.forEach((r, i) => {
		for (let a of o(e, r, t[i])) n[a] = e.goals.has(a) ? r.letter.toUpperCase() : r.letter;
	});
	let r = [];
	for (let t = 0; t < e.height; t++) r.push(n.slice(t * e.width, (t + 1) * e.width).join(""));
	return r.join("\n");
}
function l(e, t) {
	return {
		U: -e.width,
		D: e.width,
		L: -1,
		R: 1
	}[t];
}
function u(e, t) {
	let n = /* @__PURE__ */ new Map();
	return e.pieces.forEach((r, i) => {
		for (let a of o(e, r, t[i])) n.set(a, i);
	}), n;
}
function d(e, t, n, r) {
	let i = Math.floor(n / e.width), a = n % e.width;
	return r === "U" ? i > 0 : r === "D" ? i + t.height < e.height : r === "L" ? a > 0 : a + t.width < e.width;
}
function f(e, t, n, r, i = u(e, t)) {
	let a = e.pieces[n], s = t[n];
	if (!d(e, a, s, r)) return null;
	let c = s + l(e, r);
	for (let t of o(e, a, c)) if (e.walls.has(t) || (i.get(t) ?? n) !== n) return null;
	let f = [...t];
	return f[n] = c, f;
}
function p(e, t) {
	let r = u(e, t), i = [];
	return e.pieces.forEach((a, o) => {
		for (let s of n) f(e, t, o, s, r) !== null && i.push(a.letter + s);
	}), i;
}
function m(e, t) {
	return t[0] === e.goal;
}
function h(e) {
	return n.includes(e);
}
function g(e, t, n) {
	let r = new Map(e.pieces.map((e, t) => [e.letter, t]));
	if (n.length % 2) throw Error("Moves come in pairs: a piece letter, then U, D, L or R.");
	let i = "";
	for (let a = 0; a < n.length; a += 2) {
		let o = n[a], s = n[a + 1], c = r.get(o);
		if (c === void 0 || !h(s)) throw Error(`Unknown move '${o + s}': write a piece letter, then U, D, L or R.`);
		let l = f(e, t, c, s);
		l !== null && (t = l, i += o + s);
	}
	return {
		state: t,
		applied: i
	};
}
// src/blocks/game.ts
var _ = [
	"wall",
	"goal",
	"target",
	"piece",
	"joins_right",
	"joins_down"
], v = class {
	puzzle;
	board;
	constructor(e) {
		this.puzzle = e, this.board = e.board;
	}
	start() {
		return this.puzzle.start;
	}
	moves(e) {
		return p(this.board, e);
	}
	apply(e, t) {
		let n = g(this.board, e, t);
		if (n.applied !== t) throw Error(`The move '${t}' is blocked here.`);
		return n.state;
	}
	isSolved(e) {
		return m(this.board, e);
	}
	key(e) {
		return e.join(",");
	}
	encode(e) {
		let { board: t } = this, n = t.width * t.height, r = new Float32Array(_.length * n);
		for (let e of t.walls) r[e] = 1;
		for (let e of t.goals) r[n + e] = 1;
		return t.pieces.forEach((i, a) => {
			let s = e[a];
			for (let e of o(t, i, s)) {
				r[(a === 0 ? 2 : 3) * n + e] = 1;
				let o = Math.floor((e - s) / t.width);
				(e - s) % t.width < i.width - 1 && (r[4 * n + e] = 1), o < i.height - 1 && (r[5 * n + e] = 1);
			}
		}), {
			channels: _.length,
			rows: t.height,
			cols: t.width,
			data: r
		};
	}
}, ee = class {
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
function te(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var y = class {
	problem;
	budget;
	costWeight;
	frontier = new ee((e, t) => {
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
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", te(t));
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
function b(e) {
	let t = /* @__PURE__ */ new Map();
	return e.pieces.forEach((e, n) => {
		if (n === 0) return;
		let r = `${e.width}x${e.height}`;
		t.has(r) || t.set(r, []), t.get(r).push(n);
	}), [[0], ...t.values()];
}
function ne(e, t) {
	let n = t[0];
	return Math.abs(Math.floor(e.goal / e.width) - Math.floor(n / e.width)) + Math.abs(e.goal % e.width - n % e.width);
}
var x = class {
	puzzle;
	game;
	board;
	groups;
	constructor(e) {
		this.puzzle = e, this.game = new v(e), this.board = e.board, this.groups = b(e.board);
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
		let t = u(this.board, e);
		for (let r = 0; r < this.board.pieces.length; r++) for (let i of n) {
			let n = f(this.board, e, r, i, t);
			n !== null && (yield [this.board.pieces[r].letter + i, n]);
		}
	}
	heuristic(e) {
		return ne(this.board, e);
	}
}, S = class {
	search;
	constructor(e, t) {
		this.search = new y(new x(e), t);
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.actions.join(""),
			positionsExamined: t.positionsExamined,
			positionsGenerated: t.positionsGenerated
		};
	}
}, re = {
	u: "U",
	d: "D",
	l: "L",
	r: "R"
}, ie = class {
	board;
	colours;
	columns;
	rows;
	constructor(e, t) {
		this.board = e, this.colours = t, this.columns = e.width, this.rows = e.height;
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
}, ae = class {
	puzzle;
	optimal;
	game;
	painter;
	title;
	hint = "Bring the red block to the dashed goal. Drag a block, or click it and use the arrow keys. Space picks the next block.";
	constructor(e, t, n) {
		this.puzzle = e, this.optimal = t, this.game = new v(e), this.painter = new ie(e.board, n), this.title = e.title;
	}
	move(e, t, n) {
		if (t < 0) return null;
		let r = this.puzzle.board.pieces[t].letter + re[n];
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
		return u(this.puzzle.board, e).get(t) ?? -1;
	}
	dragMove(e, t, n) {
		return this.move(e, t, n);
	}
	nextPiece(e) {
		return (e + 1) % this.puzzle.board.pieces.length;
	}
	createSolver(e) {
		let t = new S(this.puzzle, e);
		return {
			run(e) {
				let n = t.run(e);
				return n && {
					status: n.status,
					moves: n.moves.match(/../g) ?? [],
					positionsExamined: n.positionsExamined
				};
			},
			get positionsExamined() {
				return t.search.positionsExamined;
			}
		};
	}
	text(e) {
		return c(this.puzzle.board, e);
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
var E = 0;
function oe(e) {
	return E += 1, `${e}-${E}`;
}
function D(e, t, n, r) {
	let i = oe("ag-field"), a = w("input", {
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
function O(e, ...t) {
	return w("section", { class: "ag-panel" }, w("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/shell/theme.ts
var k = "#3b74b8", A = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": k,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": k,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function se() {
	return Object.entries(A).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var ce = `
.ai-game {
  ${se()}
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
@container (min-width: 760px) {
  .ai-game .ag-main { grid-template-columns: minmax(0, 1fr) 320px; align-items: start; }
}
`;
function j(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function le(e) {
	j(e, "base", ce);
}
// src/shell/mount.ts
var M = /* @__PURE__ */ new WeakMap();
function ue(e, t) {
	let n = (e, n = {}) => {
		let r = M.get(e);
		if (r) return r;
		le(e.ownerDocument);
		let i = t(e, n), a = { destroy: () => {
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
function de(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function fe(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (M.has(n) && de(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function pe(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: w("div", { class: "ag-top" }),
		stage: w("div", { class: "ag-stage" }),
		side: w("div", { class: "ag-side" }),
		live: w("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, w("div", { class: "ag-main" }, n.stage, n.side), n.live), n;
}
function N(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
var P = [
	"u",
	"d",
	"l",
	"r"
], F = {
	u: "d",
	d: "u",
	l: "r",
	r: "l"
}, I = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e;
	}
};
function L(e) {
	return e.width * e.height;
}
function R(e) {
	let t = L(e);
	return Array.from({ length: t }, (e, n) => n === t - 1 ? 0 : n + 1);
}
function z(e) {
	let t = e.filter((e) => e !== 0), n = 0;
	for (let e = 0; e < t.length; e++) for (let r = e + 1; r < t.length; r++) t[e] > t[r] && n++;
	return n;
}
function B(e, t) {
	let n = z(t);
	return e.width % 2 == 0 && (n += e.height - 1 - Math.floor(t.indexOf(0) / e.width)), n % 2 == 0;
}
function me(e) {
	let t = e.split("\n").map((e) => e.split(/\s+/).filter((e) => e !== ""));
	for (; t.length && t[0].length === 0;) t.shift();
	for (; t.length && t[t.length - 1].length === 0;) t.pop();
	if (t.length === 0) throw new I("empty", "The board has no rows.");
	return t;
}
function he(e) {
	let t = e[0].length;
	if (e.some((e) => e.length !== t) || t === 0) throw new I("ragged", "Every row needs the same number of tiles.");
	let n = {
		width: t,
		height: e.length
	};
	if (Math.min(n.width, n.height) < 2 || Math.max(n.width, n.height) > 6) throw new I("size", `Boards are 2 to 6 tiles a side, not ${t} by ${e.length}.`);
	return n;
}
function ge(e) {
	if (e === ".") return 0;
	if (!/^[0-9]+$/.test(e) || e.startsWith("0")) throw new I("token", `'${e}' is not a tile: write whole numbers from 1, and '.' for the gap.`);
	return Number(e);
}
function _e(e, t = "") {
	let n = me(e), r = he(n), i = n.flat().map(ge);
	if (i.filter((e) => e === 0).length !== 1) throw new I("gap", "The board needs exactly one gap, written '.'.");
	if ([...i].sort((e, t) => e - t).some((e, t) => e !== t)) throw new I("tiles", `The tiles must be the numbers 1 to ${L(r) - 1}, each once.`);
	if (!B(r, i)) throw new I("unsolvable", "No slides can solve this board: swap any two tiles to fix it.");
	return {
		size: r,
		start: i,
		title: t
	};
}
function ve(e, t) {
	let n = String(L(e) - 1).length, r = t.map((e) => (e === 0 ? "." : String(e)).padStart(n)), i = [];
	for (let t = 0; t < e.height; t++) i.push(r.slice(t * e.width, (t + 1) * e.width).join(" "));
	return i.join("\n");
}
function ye(e, t, n) {
	let r = Math.floor(t / e.width), i = t % e.width;
	return n === "u" ? r < e.height - 1 ? t + e.width : null : n === "d" ? r > 0 ? t - e.width : null : n === "l" ? i < e.width - 1 ? t + 1 : null : i > 0 ? t - 1 : null;
}
function V(e, t, n) {
	let r = t.indexOf(0), i = ye(e, r, n);
	if (i === null) return null;
	let a = [...t];
	return a[r] = a[i], a[i] = 0, a;
}
function H(e, t) {
	return P.filter((n) => V(e, t, n) !== null);
}
function be(e) {
	return e[e.length - 1] === 0 && e.slice(0, -1).every((e, t) => e === t + 1);
}
function xe(e) {
	return 1 + 2 * (2 * e + 1);
}
var U = class {
	puzzle;
	size;
	constructor(e) {
		this.puzzle = e, this.size = e.size;
	}
	start() {
		return this.puzzle.start;
	}
	moves(e) {
		return H(this.size, e);
	}
	apply(e, t) {
		let n = V(this.size, e, t);
		if (n === null) throw Error(`No tile can slide '${t}' here.`);
		return n;
	}
	isSolved(e) {
		return be(e);
	}
	key(e) {
		return e.join(",");
	}
	encode(e) {
		let { width: t, height: n } = this.size, r = t * n, i = xe(5), a = new Float32Array(i * r), o = (e) => Math.max(-5, Math.min(5, e));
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
function W(e) {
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
function Se(e, t) {
	let n = 0;
	return t.forEach((t, r) => {
		t !== 0 && (n += Math.abs(Math.floor((t - 1) / e.width) - Math.floor(r / e.width)) + Math.abs((t - 1) % e.width - r % e.width));
	}), n;
}
function Ce(e, t) {
	let { width: n, height: r } = e, i = 0;
	for (let e = 0; e < r; e++) {
		let r = [];
		for (let i = 0; i < n; i++) {
			let a = t[e * n + i];
			a !== 0 && Math.floor((a - 1) / n) === e && r.push((a - 1) % n);
		}
		i += r.length - W(r);
	}
	for (let e = 0; e < n; e++) {
		let a = [];
		for (let i = 0; i < r; i++) {
			let r = t[i * n + e];
			r !== 0 && (r - 1) % n === e && a.push(Math.floor((r - 1) / n));
		}
		i += a.length - W(a);
	}
	return 2 * i;
}
var we = class {
	puzzle;
	game;
	constructor(e) {
		this.puzzle = e, this.game = new U(e);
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
		return Se(this.puzzle.size, e) + Ce(this.puzzle.size, e);
	}
}, Te = class {
	search;
	constructor(e, t) {
		this.search = new y(new we(e), t);
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.actions.join(""),
			positionsExamined: t.positionsExamined,
			positionsGenerated: t.positionsGenerated
		};
	}
};
// src/tiles/playable.ts
function Ee(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a), e.fill();
}
var De = class {
	size;
	colours;
	columns;
	rows;
	constructor(e, t) {
		this.size = e, this.colours = t, this.columns = e.width, this.rows = e.height;
	}
	draw(e, t, n, r, i) {
		let a = this.colours(), { width: o } = this.size;
		e.fillStyle = a.board, e.fillRect(0, 0, this.columns * t, this.rows * t);
		let s = new Map(n.map((e, t) => [e, t])), c = Math.max(2, t * .04);
		e.textAlign = "center", e.textBaseline = "middle", e.font = `600 ${Math.round(t * .4)}px system-ui, sans-serif`, r.forEach((n, r) => {
			if (n === 0) return;
			let l = s.get(n) ?? r, u = l % o + (r % o - l % o) * i, d = Math.floor(l / o) + (Math.floor(r / o) - Math.floor(l / o)) * i, f = n - 1 === r && i >= 1;
			e.fillStyle = f ? a.tileHome : a.tile, Ee(e, u * t + c, d * t + c, t - 2 * c, t - 2 * c, t * .12), e.fillStyle = f ? a.inkHome : a.ink, e.fillText(String(n), (u + .5) * t, (d + .53) * t);
		});
	}
}, Oe = {
	u: [-1, 0],
	d: [1, 0],
	l: [0, -1],
	r: [0, 1]
}, G = class {
	puzzle;
	optimal;
	game;
	painter;
	title;
	hint = "Arrow keys or WASD slide a tile into the gap. Click a tile in the gap's row or column to slide it.";
	constructor(e, t, n) {
		this.puzzle = e, this.optimal = t, this.game = new U(e), this.painter = new De(e.size, n), this.title = e.title;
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
		let [r, i] = Oe[n], { width: a } = this.puzzle.size, o = t + r * a + i, s = r !== 0 || Math.floor(o / a) === Math.floor(t / a);
		return e[o] === 0 && s ? n : null;
	}
	nextPiece() {
		return -1;
	}
	createSolver(e) {
		let t = new Te(this.puzzle, e);
		return {
			run(e) {
				let n = t.run(e);
				return n && {
					status: n.status,
					moves: [...n.moves],
					positionsExamined: n.positionsExamined
				};
			},
			get positionsExamined() {
				return t.search.positionsExamined;
			}
		};
	}
	text(e) {
		return ve(this.puzzle.size, e);
	}
}, ke = class {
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
};
// src/tiles/generator.ts
function Ae(e, t, n) {
	let r = R(e), i = null;
	for (let a = 0; a < t; a++) {
		let t = H(e, r).filter((e) => i === null || e !== F[i]);
		i = t[n.below(t.length)], r = V(e, r, i);
	}
	return r;
}
function je(e, t) {
	let n = [...R(e)];
	for (let e = n.length - 1; e > 0; e--) {
		let r = t.below(e + 1);
		[n[e], n[r]] = [n[r], n[e]];
	}
	if (!B(e, n)) {
		let [e, t] = n.flatMap((e, t) => e === 0 ? [] : [t]).slice(0, 2);
		[n[e], n[t]] = [n[t], n[e]];
	}
	return n;
}
function Me(e) {
	let t = {
		width: e.width,
		height: e.height
	}, n = new ke(e.seed), r = e.scramble === 0 ? je(t, n) : Ae(t, e.scramble, n), i = e.scramble === 0 ? "random" : `${e.scramble} slides`;
	return {
		size: t,
		start: r,
		title: `${t.width}x${t.height}, ${i}, seed ${e.seed}`
	};
}
// src/core/collection.ts
function K(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split(/\r?\n/), ""]) i.startsWith(";") ? n.length === 0 && !r && (r = i.slice(1).trim()) : i.trim() ? n.push(i) : (n.length && (t.push({
		title: r,
		text: n.join("\n")
	}), n = []), r = "");
	return t;
}
// src/sliding/showcase.ts
function Ne(e, t, n) {
	let r = {
		"8-puzzle": [],
		"15-puzzle": [],
		blocks: []
	}, i = [], a = new Map(n.tiles.map((e) => [e.title, e.length])), o = new Map(n.blocks.map((e) => [e.title, e.length]));
	for (let t of K(e)) try {
		let e = _e(t.text, t.title), n = e.size.width === 3 && e.size.height === 3 ? "8-puzzle" : "15-puzzle";
		if (n === "15-puzzle" && (e.size.width !== 4 || e.size.height !== 4)) continue;
		r[n].push({
			kind: "tiles",
			puzzle: e,
			optimal: a.get(t.title) ?? null
		});
	} catch (e) {
		i.push(`${t.title}: ${e instanceof Error ? e.message : String(e)}`);
	}
	for (let e of K(t)) try {
		let t = s(e.text, e.title);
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
var Pe = "\n.ai-game--sliding-tiles {\n  --st-board: var(--ag-bg);\n  --st-tile: #2c4f7c;\n  --st-tile-home: var(--ag-accent);\n  --st-tile-ink: var(--ag-ink);\n  --st-target: var(--ag-bad);\n  --st-goal: var(--ag-warn);\n  --st-wall: var(--ag-raised);\n  --st-selected: #f2d27a;\n}\n.ai-game--sliding-tiles .st-title { font-weight: 600; }\n.ai-game--sliding-tiles .st-board {\n  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;\n  border-radius: var(--ag-radius); background: var(--st-board); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--sliding-tiles .st-board.st-solved { outline-color: var(--ag-good); }\n.ai-game--sliding-tiles canvas { display: block; max-width: 100%; touch-action: none; cursor: pointer; }\n.ai-game--sliding-tiles .st-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--sliding-tiles .st-board.st-solved .st-badge { display: block; }\n.ai-game--sliding-tiles .st-stats {\n  display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums;\n}\n.ai-game--sliding-tiles .st-hint { font-size: 13px; color: var(--ag-muted); }\n.ai-game--sliding-tiles .st-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sliding-tiles .st-progress:empty { display: none; }\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--sliding-tiles .st-board { transition: none; }\n}\n";
function Fe(e) {
	j(e, "sliding-tiles", Pe);
}
// src/sliding/page.ts
var q = "sliding-tiles", J = 90, Ie = 140, Y = 2e5, X = 1e6, Z = 500, Q = 2 ** 31 - 1, Le = 12, Re = 500, ze = 72, Be = [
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
], $ = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function Ve(e) {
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
var He = class {
	root;
	showcase;
	colours;
	variant = "8-puzzle";
	playable;
	history = [];
	index = 0;
	selected = 0;
	animation = null;
	queue = [];
	queueMs = J;
	frame = 0;
	solveFrame = 0;
	drag = null;
	variantButtons = /* @__PURE__ */ new Map();
	picker = w("select", {
		class: "ag-select",
		"aria-label": "Board"
	});
	title = w("p", { class: "st-title" });
	canvas = w("canvas", {
		tabindex: "0",
		"aria-label": "Puzzle board"
	});
	board = w("div", { class: "st-board" }, this.canvas, w("span", { class: "st-badge" }, "Solved"));
	moves = w("span");
	shortest = w("span");
	status = w("p", {
		class: "ag-status",
		role: "status"
	});
	hint = w("p", { class: "st-hint" });
	undoButton = T("Undo", () => this.undo(), {});
	redoButton = T("Redo", () => this.redo(), {});
	generator;
	scramble = D("Random slides (0 = shuffle)", 40, 0, Z);
	seed = D("Seed", 1, 0, Q);
	budget = D("Positions to examine", Y, 1, X);
	solveButton = T("Solve", () => this.solve(), { class: "ag-button ag-primary" });
	playButton = T("Play solution", () => this.playSolution(), {});
	progress = w("p", {
		class: "st-progress",
		"aria-live": "polite"
	});
	solution = [];
	constructor(n) {
		this.root = n;
		let r = Ne(t, "; Showcase boards for the sliding blocks, from easy to hard. Every layout is original: each was made by\n; `uv run sliding generate-blocks` with the settings in its note line, which picks the position farthest from solved.\n; Bring block a to the goal cells (the dots, or the capital letters of a block standing on them).\n\n; First shuffle\n; 3x4, target 2x1, pieces 1x2 1x1 1x1 1x1 2x1, seed 1\nffc\ndaa\neb-\n.B-\n\n; Square peg\n; 4x4, target 2x2, pieces 1x2 1x2 2x1 1x1 1x1, seed 1\necb-\n-cbf\ndDAa\n-.Aa\n\n; Four bars\n; 4x5, target 2x2, pieces 2x1 2x1 2x1 2x1 1x2 1x1 1x1, seed 1\n-ccg\nbbaa\n-haa\neEF-\ndDF-\n\n; Tight squeeze\n; 4x5, target 2x2, pieces 1x2 1x2 1x2 2x1 2x1 1x1 1x1 1x1, seed 1\nbaai\nbaa-\neeff\n-CDg\n-CDh\n\n; Wide load\n; 5x4, target 2x2, pieces 1x2 1x2 1x2 2x1 2x1 1x1 1x1 1x1 1x1, seed 1\nbdcff\nbdci-\ngEEaa\nhJ.aa\n", e);
		this.showcase = r.showcase, this.colours = Ve(n);
		let i = w("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Puzzle"
		});
		for (let { id: e, label: t } of Be) {
			let n = T(t, () => this.setVariant(e), { "aria-pressed": "false" });
			this.variantButtons.set(e, n), i.append(n);
		}
		this.picker.addEventListener("change", () => this.pickShowcase(Number(this.picker.value)));
		let a = w("div", { class: "st-stats" }, this.moves, this.shortest), o = w("div", { class: "ag-row" }, this.undoButton, this.redoButton, T("Restart", () => this.restart(), {})), s = [
			this.title,
			this.board,
			a,
			this.status,
			o,
			this.hint
		];
		this.generator = O("New board", w("div", { class: "ag-fields" }, this.scramble.wrap, this.seed.wrap), T("Make board", () => this.makeBoard(), {}));
		let c = O("Classical solver", w("p", { class: "st-hint" }, "A* with a lower bound on the moves left. Its budget is positions examined, the unit every solver here is compared in."), this.budget.wrap, w("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress), l = pe(n, q);
		l.top.append(i, this.picker), l.stage.append(...s), l.side.append(this.generator, c), this.canvas.addEventListener("pointerdown", this.onPointerDown), this.canvas.addEventListener("pointermove", this.onPointerMove), this.canvas.addEventListener("pointerup", this.onPointerUp), n.ownerDocument.addEventListener("keydown", this.onKey), n.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.setVariant("8-puzzle"), r.errors.length && this.setStatus(`Some boards could not be read: ${r.errors.join("; ")}`, !0);
	}
	destroy() {
		this.stopSolver(), cancelAnimationFrame(this.frame), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), N(this.root, q);
	}
	setVariant(e) {
		this.variant = e;
		for (let [t, n] of this.variantButtons) n.setAttribute("aria-pressed", String(t === e));
		this.generator.hidden = e === "blocks", this.picker.replaceChildren(...this.showcase[e].map((e, t) => w("option", { value: String(t) }, `${t + 1}. ${e.puzzle.title}`))), this.showcase[e].length ? this.pickShowcase(0) : this.makeBoard();
	}
	pickShowcase(e) {
		let t = this.showcase[this.variant][e];
		t && (this.picker.value = String(e), this.load(this.playableFor(t)));
	}
	playableFor(e) {
		return e.kind === "tiles" ? new G(e.puzzle, e.optimal, this.colours) : new ae(e.puzzle, e.optimal, this.colours);
	}
	makeBoard() {
		let e = this.variant === "15-puzzle" ? 4 : 3, t = C(this.scramble.input.value, 0, Z, 40), n = C(this.seed.input.value, 0, Q, 1);
		this.scramble.input.value = String(t);
		let r = Me({
			width: e,
			height: e,
			scramble: t,
			seed: n
		});
		this.picker.value = "", this.load(new G(r, null, this.colours)), this.seed.input.value = String(n === Q ? 0 : n + 1);
	}
	load(e) {
		this.stopSolver(), this.queue = [], this.animation = null, this.playable = e, this.history = [e.game.start()], this.index = 0, this.selected = 0, this.solution = [], this.title.textContent = e.title || "Untitled board", this.hint.textContent = e.hint, this.progress.textContent = "", this.setStatus("", !1), this.resize(), this.update();
	}
	get state() {
		return this.history[this.index];
	}
	get solved() {
		return this.playable.game.isSolved(this.state);
	}
	apply(e, t = J) {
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
		this.index !== 0 && (this.queue = [], --this.index, this.animate(this.history[this.index + 1], this.state, J), this.update());
	}
	redo() {
		this.index >= this.history.length - 1 || (this.queue = [], this.index += 1, this.animate(this.history[this.index - 1], this.state, J), this.update());
	}
	restart() {
		this.queue = [], this.animation = null, this.history = [this.history[0]], this.index = 0, this.update(), this.draw(this.state, this.state, 1);
	}
	onKey = (e) => {
		if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
		let t = e.target;
		if (t instanceof Element && t.closest("input, textarea, select")) return;
		let n = this.root.ownerDocument.activeElement;
		if (!(n !== null && this.root.contains(n)) && !fe(this.root)) return;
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
		let i = $[r];
		if (i === void 0 || (e.preventDefault(), this.queue.length || this.animation)) return;
		let a = this.playable.arrowMove(this.state, i, this.selected);
		a !== null && this.apply(a);
	};
	cellAt(e) {
		let t = this.canvas.getBoundingClientRect(), { columns: n, rows: r } = this.playable.painter, i = Math.floor((e.clientX - t.left) / t.width * n), a = Math.floor((e.clientY - t.top) / t.height * r);
		return i < 0 || a < 0 || i >= n || a >= r ? -1 : a * n + i;
	}
	onPointerDown = (e) => {
		let t = this.cellAt(e);
		if (t < 0 || this.queue.length || this.animation) return;
		let n = this.playable.click(this.state, t, this.selected);
		this.selected = n.select;
		let r = this.playable.pieceAt(this.state, t);
		r >= 0 && n.moves.length === 0 && (this.drag = {
			piece: r,
			x: e.clientX,
			y: e.clientY
		}, this.canvas.setPointerCapture(e.pointerId)), n.moves.length ? this.enqueue(n.moves, J / 2) : this.draw(this.state, this.state, 1);
	};
	onPointerMove = (e) => {
		let t = this.drag;
		if (t === null || this.animation) return;
		let n = this.canvas.getBoundingClientRect().width / this.playable.painter.columns, r = e.clientX - t.x, i = e.clientY - t.y;
		if (Math.max(Math.abs(r), Math.abs(i)) < n * .6) return;
		let a = Math.abs(r) > Math.abs(i) ? r > 0 ? "r" : "l" : i > 0 ? "d" : "u", o = this.playable.dragMove(this.state, t.piece, a);
		if (o === null) return;
		let s = this.playable.game.apply(this.state, o), c = {
			u: [0, -1],
			d: [0, 1],
			l: [-1, 0],
			r: [1, 0]
		}[a];
		t.x += c[0] * n, t.y += c[1] * n, this.playable.nextPiece(0) < 0 && (t.piece += c[1] * this.playable.painter.columns + c[0]), this.history = [...this.history.slice(0, this.index + 1), s], this.index += 1, this.animate(this.history[this.index - 1], s, J / 2), this.update();
	};
	onPointerUp = () => {
		this.drag = null;
	};
	onResize = () => {
		this.resize(), this.draw(this.state, this.state, 1);
	};
	cellSize() {
		let { columns: e, rows: t } = this.playable.painter, n = Math.max(120, (this.board.clientWidth || 360) - 16);
		return Math.max(24, Math.min(ze, Math.floor(n / e), Math.floor(n * 1.2 / t)));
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
	solve() {
		this.stopSolver();
		let e = C(this.budget.input.value, 1, X, Y);
		this.budget.input.value = String(e), this.restart();
		let t = this.playable.createSolver(e);
		this.solution = [], this.playButton.disabled = !0, this.solveButton.disabled = !0;
		let n = () => {
			let r = performance.now(), i = null;
			for (; i === null && performance.now() - r < Le;) i = t.run(Re);
			i === null ? (this.progress.textContent = `Examined ${t.positionsExamined.toLocaleString("en")} positions...`, this.solveFrame = requestAnimationFrame(n)) : this.finishSolve(i, e);
		};
		this.solveFrame = requestAnimationFrame(n);
	}
	finishSolve(e, t) {
		this.solveButton.disabled = !1;
		let n = e.positionsExamined.toLocaleString("en");
		if (e.status === "solved") {
			this.solution = e.moves, this.playButton.disabled = !1;
			let t = this.playable.optimal, r = t === null ? "" : e.moves.length === t ? ", the proven shortest" : `, ${e.moves.length - t} over the shortest`;
			this.progress.textContent = `Solved in ${e.moves.length} moves${r}, after examining ${n} positions.`;
		} else e.status === "budget" ? this.progress.textContent = `Out of budget: ${t.toLocaleString("en")} positions examined without a solution.` : this.progress.textContent = `No solution exists (${n} positions examined).`;
	}
	stopSolver() {
		cancelAnimationFrame(this.solveFrame), this.solveButton.disabled = !1, this.playButton.disabled = this.solution.length === 0;
	}
	playSolution() {
		this.solution.length && (this.restart(), this.enqueue([...this.solution], Ie));
	}
};
function Ue(e) {
	Fe(e.ownerDocument);
	let t = new He(e);
	return { destroy: () => t.destroy() };
}
// src/games/sliding-tiles.ts
var We = ue(q, (e) => Ue(e));
export { We as mount };
