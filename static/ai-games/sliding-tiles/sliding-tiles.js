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
], ee = class {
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
}, te = {
	u: "U",
	d: "D",
	l: "L",
	r: "R"
}, ne = class {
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
}, re = class {
	constructor(t, n, r) {
		e(this, "puzzle", void 0), e(this, "optimal", void 0), e(this, "game", void 0), e(this, "painter", void 0), e(this, "title", void 0), e(this, "hint", "Bring the red block to the dashed goal. Drag a block, or click it and use the arrow keys. Space picks the next block."), e(this, "touchHint", "Bring the red block to the dashed goal. Drag a block to slide it."), this.puzzle = t, this.optimal = n, this.game = new ee(t), this.painter = new ne(t.board, r), this.title = t.title;
	}
	move(e, t, n) {
		if (t < 0) return null;
		let r = this.puzzle.board.pieces[t].letter + te[n];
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
function b(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
// src/shell/dom.ts
function x(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function S(e, t, n = {}) {
	let r = x("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var ie = 0;
function ae(e) {
	return ie += 1, `${e}-${ie}`;
}
function C(e, t, n, r) {
	let i = ae("ag-field"), a = x("input", {
		id: i,
		type: "number",
		inputmode: "numeric",
		min: String(n),
		max: String(r),
		step: "1",
		value: String(t)
	});
	return {
		wrap: x("div", { class: "ag-field" }, x("label", { for: i }, e), a),
		input: a
	};
}
function w(e, ...t) {
	return x("section", { class: "ag-panel" }, x("h3", { class: "ag-panel-title" }, e), ...t);
}
function oe(e, ...t) {
	return x("figure", { class: "ag-figure" }, x("h4", { class: "ag-figure-title" }, e), ...t);
}
// src/shell/models.ts
var se = class {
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
function T(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function E(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return E(t);
		return 0;
	}
	return e.x ?? 0;
}
function ce(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(E(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function le() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		ce(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var D = "#3b74b8", ue = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": D,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": D,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function de() {
	return Object.entries(ue).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var fe = `
.ai-game {
  ${de()}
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
function pe(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function me(e) {
	pe(e, "base", fe);
}
// src/shell/mount.ts
var O = /* @__PURE__ */ new WeakMap();
function he(e, t) {
	let n = (e, n = {}) => {
		let r = O.get(e);
		if (r) return r;
		le(), me(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw ge(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), O.delete(e);
		} };
		return O.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function ge(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function _e(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function ve(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (O.has(n) && _e(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function ye(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: x("div", { class: "ag-top" }),
		stage: x("div", { class: "ag-stage" }),
		side: x("div", { class: "ag-side" }),
		wide: x("div", { class: "ag-wide" }),
		live: x("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, x("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function be(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/core/heap.ts
var xe = class {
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
function Se(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var Ce = class {
	constructor(t, n, r = 1) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "frontier", new xe((e, t) => {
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
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", Se(t));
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
function we(e) {
	let t = /* @__PURE__ */ new Map();
	return e.pieces.forEach((e, n) => {
		if (n === 0) return;
		let r = `${e.width}x${e.height}`;
		t.has(r) || t.set(r, []), t.get(r).push(n);
	}), [[0], ...t.values()];
}
function Te(e, t) {
	let n = t[0];
	return Math.abs(Math.floor(e.goal / e.width) - Math.floor(n / e.width)) + Math.abs(e.goal % e.width - n % e.width);
}
var Ee = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "game", void 0), e(this, "board", void 0), e(this, "groups", void 0), this.puzzle = t, this.game = new ee(t), this.board = t.board, this.groups = we(t.board);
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
		return Te(this.board, e);
	}
}, De = [
	"u",
	"d",
	"l",
	"r"
], Oe = {
	u: "d",
	d: "u",
	l: "r",
	r: "l"
}, k = class extends Error {
	constructor(t, n) {
		super(n), e(this, "code", void 0), this.code = t;
	}
};
function A(e) {
	return e.width * e.height;
}
function j(e) {
	let t = A(e);
	return Array.from({ length: t }, (e, n) => n === t - 1 ? 0 : n + 1);
}
function ke(e) {
	let t = e.filter((e) => e !== 0), n = 0;
	for (let e = 0; e < t.length; e++) for (let r = e + 1; r < t.length; r++) t[e] > t[r] && n++;
	return n;
}
function M(e, t) {
	let n = ke(t);
	return e.width % 2 == 0 && (n += e.height - 1 - Math.floor(t.indexOf(0) / e.width)), n % 2 == 0;
}
function Ae(e) {
	let t = e.split("\n").map((e) => e.split(/\s+/).filter((e) => e !== ""));
	for (; t.length && t[0].length === 0;) t.shift();
	for (; t.length && t[t.length - 1].length === 0;) t.pop();
	if (t.length === 0) throw new k("empty", "The board has no rows.");
	return t;
}
function je(e) {
	let t = e[0].length;
	if (e.some((e) => e.length !== t) || t === 0) throw new k("ragged", "Every row needs the same number of tiles.");
	let n = {
		width: t,
		height: e.length
	};
	if (Math.min(n.width, n.height) < 2 || Math.max(n.width, n.height) > 6) throw new k("size", `Boards are 2 to 6 tiles a side, not ${t} by ${e.length}.`);
	return n;
}
function Me(e) {
	if (e === ".") return 0;
	if (!/^[0-9]+$/.test(e) || e.startsWith("0")) throw new k("token", `'${e}' is not a tile: write whole numbers from 1, and '.' for the gap.`);
	return Number(e);
}
function Ne(e, t = "") {
	let n = Ae(e), r = je(n), i = n.flat().map(Me);
	if (i.filter((e) => e === 0).length !== 1) throw new k("gap", "The board needs exactly one gap, written '.'.");
	if ([...i].sort((e, t) => e - t).some((e, t) => e !== t)) throw new k("tiles", `The tiles must be the numbers 1 to ${A(r) - 1}, each once.`);
	if (!M(r, i)) throw new k("unsolvable", "No slides can solve this board: swap any two tiles to fix it.");
	return {
		size: r,
		start: i,
		title: t
	};
}
function Pe(e, t) {
	let n = String(A(e) - 1).length, r = t.map((e) => (e === 0 ? "." : String(e)).padStart(n)), i = [];
	for (let t = 0; t < e.height; t++) i.push(r.slice(t * e.width, (t + 1) * e.width).join(" "));
	return i.join("\n");
}
function Fe(e, t, n) {
	let r = Math.floor(t / e.width), i = t % e.width;
	return n === "u" ? r < e.height - 1 ? t + e.width : null : n === "d" ? r > 0 ? t - e.width : null : n === "l" ? i < e.width - 1 ? t + 1 : null : i > 0 ? t - 1 : null;
}
function N(e, t, n) {
	let r = t.indexOf(0), i = Fe(e, r, n);
	if (i === null) return null;
	let a = [...t];
	return a[r] = a[i], a[i] = 0, a;
}
function Ie(e, t) {
	return De.filter((n) => N(e, t, n) !== null);
}
function Le(e) {
	return e[e.length - 1] === 0 && e.slice(0, -1).every((e, t) => e === t + 1);
}
function Re(e) {
	return 1 + 2 * (2 * e + 1);
}
var ze = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "size", void 0), this.puzzle = t, this.size = t.size;
	}
	start() {
		return this.puzzle.start;
	}
	moves(e) {
		return Ie(this.size, e);
	}
	apply(e, t) {
		let n = N(this.size, e, t);
		if (n === null) throw Error(`No tile can slide '${t}' here.`);
		return n;
	}
	isSolved(e) {
		return Le(e);
	}
	key(e) {
		return e.join(",");
	}
	encode(e) {
		let { width: t, height: n } = this.size, r = t * n, i = Re(5), a = new Float32Array(i * r), o = (e) => Math.max(-5, Math.min(5, e));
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
function Be(e) {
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
function Ve(e, t) {
	let n = 0;
	return t.forEach((t, r) => {
		t !== 0 && (n += Math.abs(Math.floor((t - 1) / e.width) - Math.floor(r / e.width)) + Math.abs((t - 1) % e.width - r % e.width));
	}), n;
}
function He(e, t) {
	let { width: n, height: r } = e, i = 0;
	for (let e = 0; e < r; e++) {
		let r = [];
		for (let i = 0; i < n; i++) {
			let a = t[e * n + i];
			a !== 0 && Math.floor((a - 1) / n) === e && r.push((a - 1) % n);
		}
		i += r.length - Be(r);
	}
	for (let e = 0; e < n; e++) {
		let a = [];
		for (let i = 0; i < r; i++) {
			let r = t[i * n + e];
			r !== 0 && (r - 1) % n === e && a.push(Math.floor((r - 1) / n));
		}
		i += a.length - Be(a);
	}
	return 2 * i;
}
var Ue = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "game", void 0), this.puzzle = t, this.game = new ze(t);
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
		return Ve(this.puzzle.size, e) + He(this.puzzle.size, e);
	}
}, We = {
	u: [1, 0],
	d: [-1, 0],
	l: [0, 1],
	r: [0, -1]
};
function P(e, t) {
	let n = e.rows * e.cols, r = e.channels + 1 + +!!t, i = new Float32Array(r * n);
	return i.fill(1, 0, n), i.set(e.data, n), t && i.set(t, (e.channels + 1) * n), {
		channels: r,
		rows: e.rows,
		cols: e.cols,
		data: i
	};
}
var F = class {
	constructor(t) {
		e(this, "problem", void 0), e(this, "channels", void 0), e(this, "width", void 0), this.problem = new Ue(t), this.width = t.size.width, this.channels = this.problem.game.encode(t.start).channels + 1;
	}
	planes(e) {
		return P(this.problem.game.encode(e), null);
	}
	action(e, t) {
		let n = e.indexOf(0), [r, i] = We[t];
		return (n + r * this.width + i) * 4 + De.indexOf(t);
	}
}, Ge = class {
	constructor(t) {
		e(this, "problem", void 0), e(this, "channels", void 0), e(this, "numbers", void 0), this.problem = new Ee(t), this.numbers = new Map(t.board.pieces.map((e, t) => [e.letter, t])), this.channels = this.problem.game.encode(t.start).channels + 2;
	}
	planes(e) {
		let t = this.problem.game.encode(e), n = t.rows * t.cols, r = new Float32Array(n), { data: i } = t;
		for (let e = 0; e < n; e++) r[e] = 1 - i[e] - i[2 * n + e] - i[3 * n + e];
		return P(t, r);
	}
	action(e, t) {
		return e[this.numbers.get(t[0])] * 4 + i.indexOf(t[1]);
	}
}, I = class {
	constructor(t, n, r) {
		e(this, "search", void 0), this.search = new Ce(t, n, r);
	}
	get positionsExamined() {
		return this.search.positionsExamined;
	}
	get lastExamined() {
		return this.search.lastExamined;
	}
	run(e = 1e400) {
		let t = this.search.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.actions,
			positionsExamined: t.positionsExamined
		};
	}
};
function Ke(e, t, n = 1) {
	return new I(e.problem, t, n);
}
var qe = class {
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
function Je(e, t, n, r) {
	return new I(new qe(e, t), n, r);
}
function Ye(e, t, n, r) {
	let i = e.forward(t.planes(n));
	return r.map((e) => i[t.action(n, e)]);
}
var Xe = class {
	constructor(t, n, r) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "state", void 0), e(this, "seen", /* @__PURE__ */ new Set()), e(this, "moves", []), e(this, "result", null), this.adapter = t, this.net = n, this.budget = r, this.state = t.problem.start(), this.seen.add(t.problem.key(this.state));
	}
	get positionsExamined() {
		return this.seen.size;
	}
	get lastExamined() {
		return this.state;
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
		let n = Ye(this.net, this.adapter, this.state, t.map(([e]) => e)), r = 0;
		for (let e = 1; e < n.length; e++) n[e] > n[r] && (r = e);
		let [i, a] = t[r];
		this.state = a, this.seen.add(e.key(a)), this.moves.push(i);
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
function Ze(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var Qe = class {
	constructor(t, n, r, i) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "settings", void 0), e(this, "nodes", /* @__PURE__ */ new Map()), e(this, "examined", 0), e(this, "latest", null), e(this, "solution", null), e(this, "result", null), e(this, "simulations", 0), e(this, "start", void 0), this.adapter = t, this.net = n, this.budget = r, this.settings = i, this.start = t.problem.start();
	}
	get positionsExamined() {
		return this.examined;
	}
	get lastExamined() {
		return this.latest;
	}
	rootValue() {
		return this.node(this.start).value;
	}
	node(e, t = this.adapter.problem.key(e)) {
		let n = this.nodes.get(t);
		if (n) return n;
		let r = this.adapter.problem;
		this.examined += 1, this.latest = e;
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
			l.prior = Ze(a.map((n) => t[this.adapter.action(e, n)])), l.value = 1 / (1 + Math.exp(-n));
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
		t.terminal && t.value === 1 && this.solution === null && (this.solution = i);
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
		this.adapter.problem.isGoal(this.start) && (this.solution = []);
		let n = this.examined + e, r = t.terminal;
		for (; !r && this.solution === null && this.examined < this.budget && this.examined < n;) {
			if (this.simulations >= 4 * this.budget) return this.finish("budget");
			this.simulations += 1;
			let e = this.examined;
			this.simulate(), r = this.examined === e && this.exhausted();
		}
		return this.solution === null ? r ? this.finish("unsolvable") : this.examined >= this.budget ? this.finish(this.exhausted() ? "unsolvable" : "budget") : null : this.finish("solved");
	}
	finish(e) {
		return this.result = {
			status: e,
			moves: e === "solved" ? [...this.solution ?? []] : [],
			positionsExamined: this.examined
		}, this.result;
	}
}, $e = .6, L = {
	exploration: 1.5,
	gamma: .98
}, R = [
	{
		id: "classical",
		name: "Classical A*",
		about: "A* with a lower bound on the moves left. Its solution is always the shortest, however long that takes.",
		create: (e, t) => Ke(e, t)
	},
	{
		id: "learned",
		name: "Learned heuristic",
		about: "The same A*, with a small net's correction to the lower bound, trusted over the moves made so far. Far fewer positions, a few moves longer.",
		model: "heuristic",
		create(e, t, n) {
			if (!n.heuristic) throw Error("The learned heuristic needs its model loaded first.");
			return Je(e, n.heuristic, t, n.costWeight);
		}
	},
	{
		id: "policy",
		name: "Policy, no search",
		about: "No search: a net trained on shortest solutions picks one move at a time and never goes back. Fewest positions, longest solutions.",
		model: "policy",
		create(e, t, n) {
			if (!n.policy) throw Error("The policy needs its model loaded first.");
			return new Xe(e, n.policy, t);
		}
	},
	{
		id: "zero",
		name: "Self-play tree search",
		about: "Tree search guided by a net that learned only by playing against the puzzle, with no solved examples and no lower bound.",
		model: "zero",
		create(e, t, n) {
			if (!n.zero) throw Error("The tree search needs its model loaded first.");
			return new Qe(e, n.zero, t, n.search);
		}
	}
];
function z(e, t) {
	return `${e}-${t}`;
}
async function B(e, t, n, r) {
	let i = {
		costWeight: $e,
		search: L
	};
	if (!e.model) return i;
	let a = z(t, e.model), o = (await n.entry(a)).settings ?? {};
	i.costWeight = o.costWeight ?? .6, i.search = {
		exploration: o.exploration ?? L.exploration,
		gamma: o.gamma ?? L.gamma
	};
	let s = () => import("./chunks/nets-DP-7cUx0.js");
	return e.model === "heuristic" ? i.heuristic = await n.load(a, async (e) => (await s()).parseHeuristic(e), r) : e.model === "policy" ? i.policy = await n.load(a, async (e) => (await s()).parsePolicy(e), r) : i.zero = await n.load(a, async (e) => (await s()).parseZero(e), r), i;
}
// src/sliding-learned/race.ts
var V = 2e4, H = 2e5, U = 8, et = 14, W = 22;
function G(e, t) {
	for (let n of e) n.done === null && n.run && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function K(e, t, n) {
	let r = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": {
			let t = e.moves.length;
			return `Solved in ${t} moves${n === null ? "" : t === n ? ", the shortest" : `, ${t - n} over the shortest`}, after ${r} positions.`;
		}
		case "unsolvable": return `No solution exists (${r} positions).`;
		case "budget": return e.positionsExamined >= t ? `Out of budget: all ${t.toLocaleString("en")} positions used.` : `Out of budget: stopped after ${r} positions and ${(4 * t).toLocaleString("en")} tries.`;
		case "stuck": return `Stuck after ${r} positions: every move left leads back.`;
	}
}
function tt(e, t) {
	return e === null ? t?.status === "solved" ? t.moves.length : null : e;
}
var nt = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "element", void 0), e(this, "lanes", void 0), e(this, "budget", void 0), e(this, "startButton", void 0), e(this, "stopButton", void 0), e(this, "message", x("p", { class: "ag-muted st-race-message" })), e(this, "table", x("div", { class: "st-race-table" })), e(this, "cancel", null), e(this, "generation", 0), this.host = t, this.loader = n;
		let r = C("Budget for each (positions examined)", V, 1, H);
		this.budget = r.input, this.startButton = S("Race all four", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = S("Stop", () => this.reset()), this.stopButton.disabled = !0, this.lanes = R.map((e) => ({
			entry: e,
			canvas: x("canvas", { "aria-hidden": "true" }),
			meter: x("span"),
			result: x("p", { class: "st-lane-result" }),
			run: null,
			done: null
		})), this.element = w("Race", x("p", { class: "ag-muted" }, "The four solvers on this board with the same budget of positions examined. Each lane shows the position its solver looked at last. Searching more finds shorter solutions; knowing where to look needs fewer positions."), x("div", { class: "st-race-controls" }, r.wrap, x("div", { class: "ag-row" }, this.startButton, this.stopButton)), x("div", { class: "st-race" }, ...this.lanes.map((e) => x("div", { class: "st-lane" }, x("span", { class: "st-lane-name" }, e.entry.name), e.canvas, x("div", { class: "ag-meter" }, e.meter), e.result))), this.message, this.table);
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.table.replaceChildren();
		let { playable: e } = this.host.board(), t = e.game.start();
		for (let n of this.lanes) n.run = null, n.done = null, n.result.textContent = "", n.result.classList.remove("st-won"), n.meter.style.width = "0", this.drawLane(n, e, t);
	}
	destroy() {
		this.generation += 1, this.cancel?.();
	}
	drawLane(e, t, n) {
		let { columns: r, rows: i } = t.painter, a = e.canvas.ownerDocument.defaultView?.devicePixelRatio ?? 1;
		e.canvas.width = Math.round(r * W * a), e.canvas.height = Math.round(i * W * a), e.canvas.style.width = `${r * W}px`, e.canvas.style.height = `${i * W}px`;
		let o = e.canvas.getContext("2d");
		o !== null && (o.setTransform(a, 0, 0, a, 0, 0), t.painter.draw(o, W, n, n, 1, -1));
	}
	async start() {
		this.reset();
		let e = this.generation, t = b(this.budget.value, 1, H, V);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.board();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				if (i && !this.loader.isLoaded(z(n.game, i))) {
					let e = T((await this.loader.entry(z(n.game, i))).bytes);
					this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${e}).`;
				}
				let a = await B(r.entry, n.game, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(n.adapter, t, a);
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.";
		let r = () => {
			this.cancel = null;
			let e = performance.now(), i = G(this.lanes, U);
			for (; !i && performance.now() - e < et;) i = G(this.lanes, U);
			for (let e of this.lanes) this.update(e, n, t);
			if (i) this.finish(n, t);
			else {
				let e = requestAnimationFrame(r);
				this.cancel = () => cancelAnimationFrame(e);
			}
		}, i = requestAnimationFrame(r);
		this.cancel = () => cancelAnimationFrame(i);
	}
	update(e, t, n) {
		let r = e.run;
		e.meter.style.width = `${Math.min(100, r.positionsExamined / n * 100)}%`, r.lastExamined && this.drawLane(e, t.playable, r.lastExamined), e.done === null && (e.result.textContent = `${r.positionsExamined.toLocaleString("en")} positions examined`);
	}
	finish(e, t) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let n = this.lanes.find((e) => e.entry.id === "classical")?.done ?? null, r = tt(e.playable.optimal, n);
		for (let e of this.lanes) e.result.textContent = K(e.done, t, r);
		let i = this.lanes.filter((e) => e.done.status === "solved"), a = Math.min(...i.map((e) => e.done.positionsExamined));
		for (let e of i) e.done.positionsExamined === a && e.result.classList.add("st-won");
		let o = i.length ? `Fewest positions: ${i.filter((e) => e.done.positionsExamined === a).map((e) => e.entry.name).join(" and ")}.` : "No solver found a solution within the budget.";
		this.message.textContent = o, this.host.announce(o), this.table.replaceChildren(this.resultTable(t, r));
	}
	resultTable(e, t) {
		let n = x("tr", {}, ...[
			"Solver",
			"Moves",
			"Over the shortest",
			"Positions examined",
			""
		].map((e) => x("th", { scope: "col" }, e))), r = this.lanes.map((e) => {
			let n = e.done, r = n.status === "solved", i = {
				solved: "",
				budget: "Out of budget",
				stuck: "Stuck",
				unsolvable: "No solution"
			}[n.status], a = r && t !== null ? String(n.moves.length - t) : "", o = r ? S("Play", () => this.host.play(n.moves), { "aria-label": `Play ${e.entry.name}'s solution` }) : "";
			return x("tr", {}, x("th", { scope: "row" }, e.entry.name), x("td", {}, r ? String(n.moves.length) : i), x("td", {}, a), x("td", {}, n.positionsExamined.toLocaleString("en")), x("td", {}, o));
		});
		return x("table", { class: "st-table ag-numbers" }, x("caption", { class: "ag-muted" }, t === null ? `Budget ${e.toLocaleString("en")} positions each. The shortest length is unknown: classical A* ran out of budget.` : `Budget ${e.toLocaleString("en")} positions each. The shortest solution is ${t} moves.`), x("thead", {}, n), x("tbody", {}, ...r));
	}
}, rt = "http://www.w3.org/2000/svg", q = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, it = 6.2;
function at(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function ot(e) {
	return Math.ceil(e.length * it);
}
function J(e, t) {
	let n = document.createElementNS(rt, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function Y(e, t, n, r = "start") {
	let i = J("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function st(e, t) {
	let n = J("title", {});
	return n.textContent = t, e.append(n), e;
}
function ct(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + ot(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function lt(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = ct(e.map((e) => e.name), q.left, o - q.right), l = J("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - q.left - q.right, h = s - q.top - q.bottom, g = (e) => q.left + e / f * m, _ = (e) => q.top + h - e / p * h;
	return l.append(J("line", {
		x1: q.left,
		y1: q.top + h,
		x2: o - q.right,
		y2: q.top + h,
		stroke: "var(--ag-line)"
	}), J("line", {
		x1: q.left,
		y1: q.top,
		x2: q.left,
		y2: q.top + h,
		stroke: "var(--ag-line)"
	}), Y(q.left - 4, q.top + 8, String(Math.round(p)), "end"), Y(q.left - 4, q.top + h, "0", "end"), Y(o - q.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(Y(q.left + 4, q.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? at(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(J("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = J("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(st(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(J("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), Y(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function ut(e, t) {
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
// src/sliding-learned/results.ts
function dt(e, t) {
	let n = t === "blocks" ? e.blocks : e.tiles;
	return n ? {
		groups: t === "blocks" ? n.benchmark.groups : n.benchmark.groups.filter((e) => e.name.startsWith(t)),
		game: n
	} : {
		groups: [],
		game: null
	};
}
function ft(e) {
	return `${Math.round(e * 100)}%`;
}
function pt(e, t) {
	let n = x("tr", {}, ...[
		"Solver",
		"Solved",
		"Median positions",
		"Moves over the shortest",
		"Shortest found"
	].map((e) => x("th", { scope: "col" }, e))), r = Object.entries(t).map(([t, n]) => {
		let r = e.cells[t];
		if (!r) return x("tr", {}, x("th", { scope: "row" }, n));
		let i = r.solved > 0;
		return x("tr", {}, x("th", { scope: "row" }, n), x("td", {}, ft(r.solved)), x("td", {}, i ? r.median_examined.toLocaleString("en") : ""), x("td", {}, i ? `+${r.extra_moves.toFixed(1)}` : ""), x("td", {}, ft(r.optimal)));
	});
	return x("table", { class: "st-table ag-numbers" }, x("caption", { class: "ag-muted" }, `${e.name}: ${e.count} held-out boards, shortest solution ${e.mean_optimal.toFixed(1)} moves on average.`), x("thead", {}, n), x("tbody", {}, ...r));
}
var mt = class {
	constructor(t, n = (...e) => fetch(...e)) {
		e(this, "base", void 0), e(this, "fetcher", void 0), e(this, "element", void 0), e(this, "body", x("div", { class: "st-results" })), e(this, "loadButton", void 0), e(this, "results", null), e(this, "stops", []), e(this, "variant", "8-puzzle"), this.base = t, this.fetcher = n, this.loadButton = S("Show the benchmark", () => void this.load()), this.element = w("Benchmark", x("p", { class: "ag-muted" }, "Every solver on the same held-out boards, never trained on, with the same budget of positions examined. Each board's shortest solution is proven, so the extra moves are exact."), this.loadButton, this.body);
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
			this.loadButton.disabled = !1, this.body.replaceChildren(x("p", { class: "ag-error" }, e instanceof Error ? e.message : String(e)));
		}
	}
	render() {
		for (let e of this.stops) e();
		this.stops = [];
		let { groups: e, game: t } = dt(this.results ?? {}, this.variant);
		if (!t || e.length === 0) {
			this.body.replaceChildren(x("p", { class: "ag-muted" }, "No benchmark for this puzzle yet."));
			return;
		}
		let n = t.benchmark.budget.toLocaleString("en");
		this.body.replaceChildren(x("p", { class: "ag-muted" }, `Budget: ${n} positions examined per solver per board.`), ...e.map((e) => pt(e, t.benchmark.solvers)), this.curve(t));
	}
	curve(e) {
		let t = x("div"), n = [...new Set(e.selfPlay.flatMap((e) => Object.keys(e.solved)))].slice(-4).map((t) => ({
			name: t,
			points: e.selfPlay.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
		})), r = (e) => lt(n, {
			width: e,
			height: 200,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		});
		return requestAnimationFrame(() => this.stops.push(ut(t, r))), oe("Self-play: share of its own games solved, per round", t);
	}
};
// src/tiles/playable.ts
function ht(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a), e.fill();
}
var gt = class {
	constructor(t, n) {
		e(this, "size", void 0), e(this, "colours", void 0), e(this, "columns", void 0), e(this, "rows", void 0), this.size = t, this.colours = n, this.columns = t.width, this.rows = t.height;
	}
	draw(e, t, n, r, i) {
		let a = this.colours(), { width: o } = this.size;
		e.fillStyle = a.board, e.fillRect(0, 0, this.columns * t, this.rows * t);
		let s = new Map(n.map((e, t) => [e, t])), c = Math.max(2, t * .04);
		e.textAlign = "center", e.textBaseline = "middle", e.font = `600 ${Math.round(t * .4)}px system-ui, sans-serif`, r.forEach((n, r) => {
			if (n === 0) return;
			let l = s.get(n) ?? r, u = l % o + (r % o - l % o) * i, d = Math.floor(l / o) + (Math.floor(r / o) - Math.floor(l / o)) * i, f = n - 1 === r && i >= 1;
			e.fillStyle = f ? a.tileHome : a.tile, ht(e, u * t + c, d * t + c, t - 2 * c, t - 2 * c, t * .12), e.fillStyle = f ? a.inkHome : a.ink, e.fillText(String(n), (u + .5) * t, (d + .53) * t);
		});
	}
}, _t = {
	u: [-1, 0],
	d: [1, 0],
	l: [0, -1],
	r: [0, 1]
}, vt = class {
	constructor(t, n, r) {
		e(this, "puzzle", void 0), e(this, "optimal", void 0), e(this, "game", void 0), e(this, "painter", void 0), e(this, "title", void 0), e(this, "hint", "Arrow keys or WASD slide a tile into the gap. Click a tile in the gap's row or column to slide it."), e(this, "touchHint", "Tap a tile in the gap's row or column to slide it."), this.puzzle = t, this.optimal = n, this.game = new ze(t), this.painter = new gt(t.size, r), this.title = t.title;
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
		let [r, i] = _t[n], { width: a } = this.puzzle.size, o = t + r * a + i, s = r !== 0 || Math.floor(o / a) === Math.floor(t / a);
		return e[o] === 0 && s ? n : null;
	}
	nextPiece() {
		return -1;
	}
	text(e) {
		return Pe(this.puzzle.size, e);
	}
}, yt = class {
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
function bt(e, t, n) {
	let r = j(e), i = null;
	for (let a = 0; a < t; a++) {
		let t = Ie(e, r).filter((e) => i === null || e !== Oe[i]);
		i = t[n.below(t.length)], r = N(e, r, i);
	}
	return r;
}
function xt(e, t) {
	let n = [...j(e)];
	for (let e = n.length - 1; e > 0; e--) {
		let r = t.below(e + 1);
		[n[e], n[r]] = [n[r], n[e]];
	}
	if (!M(e, n)) {
		let [e, t] = n.flatMap((e, t) => e === 0 ? [] : [t]).slice(0, 2);
		[n[e], n[t]] = [n[t], n[e]];
	}
	return n;
}
function St(e) {
	let t = {
		width: e.width,
		height: e.height
	}, n = new yt(e.seed), r = e.scramble === 0 ? xt(t, n) : bt(t, e.scramble, n), i = e.scramble === 0 ? "random" : `${e.scramble} slides`;
	return {
		size: t,
		start: r,
		title: `${t.width}x${t.height}, ${i}, seed ${e.seed}`
	};
}
// src/core/collection.ts
function Ct(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split(/\r?\n/), ""]) i.startsWith(";") ? n.length === 0 && !r && (r = i.slice(1).trim()) : i.trim() ? n.push(i) : (n.length && (t.push({
		title: r,
		text: n.join("\n")
	}), n = []), r = "");
	return t;
}
// src/sliding/showcase.ts
function wt(e, t, n) {
	let r = {
		"8-puzzle": [],
		"15-puzzle": [],
		blocks: []
	}, i = [], a = new Map(n.tiles.map((e) => [e.title, e.length])), o = new Map(n.blocks.map((e) => [e.title, e.length]));
	for (let t of Ct(e)) try {
		let e = Ne(t.text, t.title), n = e.size.width === 3 && e.size.height === 3 ? "8-puzzle" : "15-puzzle";
		if (n === "15-puzzle" && (e.size.width !== 4 || e.size.height !== 4)) continue;
		r[n].push({
			kind: "tiles",
			puzzle: e,
			optimal: a.get(t.title) ?? null
		});
	} catch (e) {
		i.push(`${t.title}: ${e instanceof Error ? e.message : String(e)}`);
	}
	for (let e of Ct(t)) try {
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
var Tt = "\n.ai-game--sliding-tiles {\n  --st-board: var(--ag-bg);\n  --st-tile: #2c4f7c;\n  --st-tile-home: var(--ag-accent);\n  --st-tile-ink: var(--ag-ink);\n  --st-target: var(--ag-bad);\n  --st-goal: var(--ag-warn);\n  --st-wall: var(--ag-raised);\n  --st-selected: #f2d27a;\n}\n.ai-game--sliding-tiles .st-title { font-weight: 600; }\n.ai-game--sliding-tiles .st-board {\n  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;\n  border-radius: var(--ag-radius); background: var(--st-board); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--sliding-tiles .st-board.st-solved { outline-color: var(--ag-good); }\n.ai-game--sliding-tiles canvas { display: block; max-width: 100%; touch-action: none; cursor: pointer; }\n.ai-game--sliding-tiles .st-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--sliding-tiles .st-board.st-solved .st-badge { display: block; }\n.ai-game--sliding-tiles .st-stats {\n  display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums;\n}\n.ai-game--sliding-tiles .st-hint { font-size: 13px; color: var(--ag-muted); }\n.ai-game--sliding-tiles .st-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sliding-tiles .st-progress:empty { display: none; }\n.ai-game--sliding-tiles .st-race-controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: end; }\n.ai-game--sliding-tiles .st-race {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px;\n}\n.ai-game--sliding-tiles .st-lane { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.ai-game--sliding-tiles .st-lane canvas { cursor: default; align-self: flex-start; }\n.ai-game--sliding-tiles .st-lane-name { font-weight: 600; }\n.ai-game--sliding-tiles .st-lane-result { margin: 0; font-size: 13px; color: var(--ag-muted); }\n.ai-game--sliding-tiles .st-lane-result.st-won { color: var(--ag-good); font-weight: 600; }\n.ai-game--sliding-tiles .st-race-message:empty { display: none; }\n.ai-game--sliding-tiles .st-race-table, .ai-game--sliding-tiles .st-results { overflow-x: auto; }\n.ai-game--sliding-tiles .st-table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }\n.ai-game--sliding-tiles .st-table caption { white-space: normal; text-align: left; caption-side: top; padding-bottom: 4px; font-size: 13px; }\n.ai-game--sliding-tiles .st-table th, .ai-game--sliding-tiles .st-table td {\n  padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--ag-line); white-space: nowrap;\n}\n.ai-game--sliding-tiles .st-table th[scope=\"row\"], .ai-game--sliding-tiles .st-table thead th:first-child {\n  text-align: left; font-weight: 600;\n}\n.ai-game--sliding-tiles .st-table thead th { color: var(--ag-muted); font-weight: 400; white-space: normal; vertical-align: bottom; }\n@media (max-width: 480px) {\n  .ai-game--sliding-tiles .st-table { font-size: 13px; }\n  .ai-game--sliding-tiles .st-table button { padding: 2px 6px; font-size: 12px; }\n  .ai-game--sliding-tiles .st-table th, .ai-game--sliding-tiles .st-table td { padding: 4px 3px; white-space: normal; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--sliding-tiles .st-board { transition: none; }\n}\n";
function Et(e) {
	pe(e, "sliding-tiles", Tt);
}
// src/sliding/page.ts
var X = "sliding-tiles", Z = 90, Dt = 140, Q = 2e5, Ot = 1e6, kt = 500, $ = 2 ** 31 - 1, At = 12, jt = 500, Mt = 72, Nt = [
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
], Pt = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function Ft(e) {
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
var It = class {
	constructor(i, a) {
		e(this, "root", void 0), e(this, "showcase", void 0), e(this, "colours", void 0), e(this, "variant", "8-puzzle"), e(this, "playable", void 0), e(this, "history", []), e(this, "index", 0), e(this, "selected", 0), e(this, "animation", null), e(this, "queue", []), e(this, "queueMs", Z), e(this, "frame", 0), e(this, "solveFrame", 0), e(this, "drag", null), e(this, "solving", void 0), e(this, "solveRun", 0), e(this, "loader", void 0), e(this, "race", void 0), e(this, "results", void 0), e(this, "live", void 0), e(this, "variantButtons", /* @__PURE__ */ new Map()), e(this, "picker", x("select", {
			class: "ag-select",
			"aria-label": "Board"
		})), e(this, "title", x("p", { class: "st-title" })), e(this, "canvas", x("canvas", {
			tabindex: "0",
			"aria-label": "Puzzle board"
		})), e(this, "board", x("div", { class: "st-board" }, this.canvas, x("span", { class: "st-badge" }, "Solved"))), e(this, "moves", x("span")), e(this, "shortest", x("span")), e(this, "status", x("p", {
			class: "ag-status",
			role: "status"
		})), e(this, "hint", x("p", { class: "st-hint" })), e(this, "undoButton", S("Undo", () => this.undo(), {})), e(this, "redoButton", S("Redo", () => this.redo(), {})), e(this, "generator", void 0), e(this, "scramble", C("Random slides (0 = shuffle)", 40, 0, kt)), e(this, "seed", C("Seed", 1, 0, $)), e(this, "budget", C("Positions to examine", Q, 1, Ot)), e(this, "solverPicker", x("select", {
			class: "ag-select",
			"aria-label": "Solver"
		}, ...R.map((e) => x("option", { value: e.id }, e.name)))), e(this, "solverAbout", x("p", { class: "st-hint" })), e(this, "solveButton", S("Solve", () => void this.solve(), { class: "ag-button ag-primary" })), e(this, "playButton", S("Play solution", () => this.playSolution(), {})), e(this, "progress", x("p", {
			class: "st-progress",
			"aria-live": "polite"
		})), e(this, "solution", []), e(this, "onKey", (e) => {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select")) return;
			let n = this.root.ownerDocument.activeElement;
			if (!(n !== null && this.root.contains(n)) && !ve(this.root)) return;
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
			let i = Pt[r];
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
		}), this.root = i, this.loader = new se(a);
		let o = wt(r, t, n);
		this.showcase = o.showcase, this.colours = Ft(i);
		let s = x("div", {
			class: "ag-row",
			role: "group",
			"aria-label": "Puzzle"
		});
		for (let { id: e, label: t } of Nt) {
			let n = S(t, () => this.setVariant(e), { "aria-pressed": "false" });
			this.variantButtons.set(e, n), s.append(n);
		}
		this.picker.addEventListener("change", () => this.pickShowcase(Number(this.picker.value)));
		let c = x("div", { class: "st-stats" }, this.moves, this.shortest), l = x("div", { class: "ag-row" }, this.undoButton, this.redoButton, S("Restart", () => this.restart(), {})), u = [
			this.title,
			this.board,
			c,
			this.status,
			l,
			this.hint
		];
		this.generator = w("New board", x("div", { class: "ag-fields" }, this.scramble.wrap, this.seed.wrap), S("Make board", () => this.makeBoard(), {})), this.solverPicker.addEventListener("change", () => this.pickSolver());
		let d = w("Solve", this.solverPicker, this.solverAbout, this.budget.wrap, x("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress);
		this.race = new nt({
			board: () => ({
				...this.solving,
				playable: this.playable
			}),
			play: (e) => this.playMoves(e),
			announce: (e) => {
				this.live.textContent = e;
			}
		}, this.loader), this.results = new mt(a);
		let f = ye(i, X);
		this.live = f.live, f.top.append(s, this.picker), f.stage.append(...u), f.side.append(d, this.generator), f.wide.append(this.race.element, this.results.element), this.pickSolver(), this.canvas.addEventListener("pointerdown", this.onPointerDown), this.canvas.addEventListener("pointermove", this.onPointerMove), this.canvas.addEventListener("pointerup", this.onPointerUp), i.ownerDocument.addEventListener("keydown", this.onKey), i.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.setVariant("8-puzzle"), o.errors.length && this.setStatus(`Some boards could not be read: ${o.errors.join("; ")}`, !0);
	}
	destroy() {
		this.stopSolver(), this.race.destroy(), cancelAnimationFrame(this.frame), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), be(this.root, X);
	}
	setVariant(e) {
		this.variant = e;
		for (let [t, n] of this.variantButtons) n.setAttribute("aria-pressed", String(t === e));
		this.generator.hidden = e === "blocks", this.results.show(e), this.picker.replaceChildren(...this.showcase[e].map((e, t) => x("option", { value: String(t) }, `${t + 1}. ${e.puzzle.title}`))), this.showcase[e].length ? this.pickShowcase(0) : this.makeBoard();
	}
	pickShowcase(e) {
		let t = this.showcase[this.variant][e];
		t && (this.picker.value = String(e), this.load(this.playableFor(t)));
	}
	playableFor(e) {
		return e.kind === "tiles" ? (this.solving = {
			game: "tiles",
			adapter: new F(e.puzzle)
		}, new vt(e.puzzle, e.optimal, this.colours)) : (this.solving = {
			game: "blocks",
			adapter: new Ge(e.puzzle)
		}, new re(e.puzzle, e.optimal, this.colours));
	}
	makeBoard() {
		let e = this.variant === "15-puzzle" ? 4 : 3, t = b(this.scramble.input.value, 0, kt, 40), n = b(this.seed.input.value, 0, $, 1);
		this.scramble.input.value = String(t);
		let r = St({
			width: e,
			height: e,
			scramble: t,
			seed: n
		});
		this.picker.value = "", this.solving = {
			game: "tiles",
			adapter: new F(r)
		}, this.load(new vt(r, null, this.colours)), this.seed.input.value = String(n === $ ? 0 : n + 1);
	}
	load(e) {
		this.stopSolver(), this.queue = [], this.animation = null, this.playable = e, this.history = [e.game.start()], this.index = 0, this.selected = 0, this.solution = [], this.title.textContent = e.title || "Untitled board", this.hint.replaceChildren(x("span", { class: "ag-keys-only" }, e.hint), x("span", { class: "ag-touch-only" }, e.touchHint)), this.progress.textContent = "", this.setStatus("", !1), this.resize(), this.update(), this.race.reset();
	}
	get state() {
		return this.history[this.index];
	}
	get solved() {
		return this.playable.game.isSolved(this.state);
	}
	apply(e, t = Z) {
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
		this.index !== 0 && (this.queue = [], --this.index, this.animate(this.history[this.index + 1], this.state, Z), this.update());
	}
	redo() {
		this.index >= this.history.length - 1 || (this.queue = [], this.index += 1, this.animate(this.history[this.index - 1], this.state, Z), this.update());
	}
	restart() {
		this.queue = [], this.animation = null, this.history = [this.history[0]], this.index = 0, this.update(), this.draw(this.state, this.state, 1);
	}
	cellAt(e) {
		let t = this.canvas.getBoundingClientRect(), { columns: n, rows: r } = this.playable.painter, i = Math.floor((e.clientX - t.left) / t.width * n), a = Math.floor((e.clientY - t.top) / t.height * r);
		return i < 0 || a < 0 || i >= n || a >= r ? -1 : a * n + i;
	}
	cellSize() {
		let { columns: e, rows: t } = this.playable.painter, n = Math.max(120, (this.board.clientWidth || 360) - 16);
		return Math.max(24, Math.min(Mt, Math.floor(n / e), Math.floor(n * 1.2 / t)));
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
		let e = R.find((e) => e.id === this.solverPicker.value) ?? R[0];
		this.solverAbout.textContent = e.about;
	}
	async solve() {
		this.stopSolver();
		let e = ++this.solveRun, t = R.find((e) => e.id === this.solverPicker.value) ?? R[0], n = b(this.budget.input.value, 1, Ot, Q);
		this.budget.input.value = String(n), this.restart(), this.solution = [], this.playButton.disabled = !0, this.solveButton.disabled = !0;
		let { game: r, adapter: i } = this.solving, a;
		try {
			if (t.model && !this.loader.isLoaded(z(r, t.model))) {
				let n = (await this.loader.entry(z(r, t.model))).bytes;
				if (e !== this.solveRun) return;
				this.progress.textContent = `Loading the model (${T(n)})...`;
			}
			a = await B(t, r, this.loader);
		} catch (t) {
			if (e !== this.solveRun) return;
			this.solveButton.disabled = !1, this.progress.textContent = t instanceof Error ? t.message : String(t);
			return;
		}
		if (e !== this.solveRun) return;
		let o = t.create(i, n, a), s = () => {
			let e = performance.now(), t = null;
			for (; t === null && performance.now() - e < At;) t = o.run(jt);
			t === null ? (this.progress.textContent = `Examined ${o.positionsExamined.toLocaleString("en")} positions...`, this.solveFrame = requestAnimationFrame(s)) : this.finishSolve(t, n);
		};
		this.solveFrame = requestAnimationFrame(s);
	}
	finishSolve(e, t) {
		this.solveButton.disabled = !1, e.status === "solved" && (this.solution = e.moves, this.playButton.disabled = !1), this.progress.textContent = K(e, t, this.playable.optimal);
	}
	stopSolver() {
		this.solveRun += 1, cancelAnimationFrame(this.solveFrame), this.solveButton.disabled = !1, this.playButton.disabled = this.solution.length === 0;
	}
	playMoves(e) {
		this.restart(), this.enqueue([...e], Dt);
	}
	playSolution() {
		this.solution.length && this.playMoves(this.solution);
	}
};
function Lt(e, t) {
	Et(e.ownerDocument);
	let n = new It(e, t);
	return { destroy: () => n.destroy() };
}
// src/games/sliding-tiles.ts
var Rt = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), zt = he(X, (e, t) => Lt(e, t.modelBase ?? Rt));
export { zt as mount };
