import { t as e } from "./chunks/defineProperty-C0HyUsAO.js";
// ../shared/levels/showcase.txt?raw
var t = "; First gear\n..BB..\nA..F..\nAXXFCD\n....CD\n..EE..\nGGGHHH\n\n; Corner shop\n.EE..H\n....GH\nAFXXGH\nAFDBG.\n..DBCC\n......\n\n; Side street\n..G.CC\n..G...\nXXGH..\n...HB.\nEDDHB.\nEFFAA.\n\n; School run\n.BBKKK\n.IDD..\nAIXXF.\nAI..FJ\n..CHHJ\nGGCEEJ\n\n; Roadworks\n..FAA.\nHHF...\nIGXXEK\nIG..EK\nIDDBBK\nJJJCC.\n\n; Double parked\nDGGCC.\nD.BFI.\nXXBFI.\n.AEEI.\n.AJJJ.\n..HH..\n\n; Delivery van\nJJJ..K\nIGG..K\nIXX..K\nICAADD\n.CEHBB\nFFEH..\n\n; Market day\n..FF..\nBJJJKE\nBXX.KE\n.HCCKD\n.HAGGD\nIIA...\n\n; Stadium exit\nJJJEEC\n..ADDC\nXXAK.F\nI..KBF\nIHHKB.\n..GG..\n\n; The bollard\n..HKKK\nGGH.BF\nCXX.BF\nCII.DA\nJJ..DA\n...#EE\n\n; Car park level 2\nKKKDD.\n..HBCC\nXXHB.A\nG.II.A\nGFF.E.\n.JJ#E.\n\n; Gridlock\nLLLJC.\nKKKJCG\nXX.JDG\nA.EEDB\nA.IFFB\nHHI...\n", n = [
	{
		name: "Easy",
		width: 6,
		height: 6,
		cars: 6,
		trucks: 2,
		walls: 0,
		attempts: 4,
		max_positions: 6e4
	},
	{
		name: "Medium",
		width: 6,
		height: 6,
		cars: 8,
		trucks: 3,
		walls: 0,
		attempts: 8,
		max_positions: 6e4
	},
	{
		name: "Hard",
		width: 6,
		height: 6,
		cars: 9,
		trucks: 4,
		walls: 0,
		attempts: 16,
		max_positions: 6e4
	},
	{
		name: "Hard with a wall",
		width: 6,
		height: 6,
		cars: 10,
		trucks: 4,
		walls: 1,
		attempts: 16,
		max_positions: 6e4
	}
], r = class extends Error {};
function i(e, t, n) {
	return e.across ? e.line * n + t : t * n + e.line;
}
function a(e, t, n) {
	let r = [];
	for (let a = 0; a < e.length; a++) r.push(i(e, t + a, n));
	return r;
}
function o(e, t) {
	return t.across ? e.width : e.height;
}
function s(e, t) {
	let n = new Int16Array(e.width * e.height).fill(-1);
	for (let t of e.walls) n[t] = -2;
	return e.vehicles.forEach((r, i) => {
		for (let o of a(r, t[i], e.width)) n[o] = i;
	}), n;
}
function c(e) {
	return e.across ? ["l", "r"] : ["u", "d"];
}
function l(e, t, n) {
	let r = e.slice();
	return r[t] = n, r;
}
function u(e, t) {
	let n = s(e, t), r = [];
	return e.vehicles.forEach((a, s) => {
		let u = t[s], [d, f] = c(a);
		for (let o = 1; o <= u && n[i(a, u - o, e.width)] === -1; o++) r.push([`${a.letter}${d}${o}`, l(t, s, u - o)]);
		let p = u + a.length - 1;
		for (let c = 1; c < o(e, a) - p && n[i(a, p + c, e.width)] === -1; c++) r.push([`${a.letter}${f}${c}`, l(t, s, u + c)]);
	}), r;
}
function d(e, t, n) {
	for (let [r, i] of u(e, t)) if (r === n) return i;
	throw Error(`${n} is not a legal move here.`);
}
function f(e, t) {
	return t[0] === e.width - e.vehicles[0].length;
}
function p(e, t) {
	if (f(e, t)) return 0;
	let n = e.vehicles[0], r = s(e, t), a = /* @__PURE__ */ new Set();
	for (let o = t[0] + n.length; o < e.width; o++) {
		let t = r[i(n, o, e.width)];
		if (t === -2 || t !== -1 && e.vehicles[t].across) return null;
		t !== -1 && a.add(t);
	}
	return 1 + a.size;
}
function m(e, t) {
	let n = new Set(t.map(([e]) => e)), i = new Set(t.map(([, e]) => e));
	if (t.length < 2) throw new r(`Vehicle ${e} covers one cell; a vehicle covers at least two.`);
	let a = n.size === 1;
	if (!a && i.size !== 1) throw new r(`Vehicle ${e} is not in one straight line.`);
	let o = [...a ? i : n].sort((e, t) => e - t);
	if (o.some((e, t) => e !== o[0] + t) || o.length !== t.length) throw new r(`Vehicle ${e} has a gap in it.`);
	let s = a ? [...n][0] : [...i][0];
	return [{
		letter: e,
		length: t.length,
		across: a,
		line: s
	}, o[0]];
}
function h(e, t = "") {
	let n = e.replace(/^\n+|\n+$/g, "").split("\n").map((e) => e.replace(/\s+$/, ""));
	if (n.length === 0 || n[0] === "") throw new r("The level is empty.");
	let i = n[0].length, a = n.length;
	if (n.some((e) => e.length !== i)) throw new r("Every row must be the same length.");
	if (i < 3 || i > 12 || a < 3 || a > 12) throw new r("A board is 3 to 12 cells a side.");
	let o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	if (n.forEach((e, t) => {
		[...e].forEach((e, n) => {
			if (e === "#") o.add(t * i + n);
			else if (e >= "A" && e <= "Z") s.has(e) || s.set(e, []), s.get(e).push([t, n]);
			else if (e !== ".") throw new r(`Unknown character '${e}' at row ${t + 1}, column ${n + 1}.`);
		});
	}), !s.has("X")) throw new r("There is no target vehicle X.");
	let c = ["X", ...[...s.keys()].filter((e) => e !== "X").sort()].map((e) => m(e, s.get(e)));
	if (!c[0][0].across) throw new r("The target X must lie across the board, so it can drive out on the right.");
	return {
		title: t,
		board: {
			width: i,
			height: a,
			walls: o,
			vehicles: c.map(([e]) => e)
		},
		start: c.map(([, e]) => e)
	};
}
function g(e) {
	let t = [];
	for (let n of e.replace(/\r\n/g, "\n").split("\n\n")) {
		let e = n.split("\n").filter((e) => e.trim() !== "");
		if (e.length === 0) continue;
		let i = e.filter((e) => e.startsWith(";")).map((e) => e.replace(/^;+/, "").trim()).join(" "), a = e.filter((e) => !e.startsWith(";")).join("\n");
		try {
			t.push(h(a, i));
		} catch (e) {
			throw e instanceof r ? new r(`Level ${t.length + 1}: ${e.message}`) : e;
		}
	}
	return t;
}
// src/jam/game.ts
var _ = [
	"inside",
	"wall",
	"target",
	"across",
	"along",
	"first",
	"floor"
], ee = "udlr";
function te(e, t) {
	let { width: n, height: r } = e, a = n * r, o = new Float32Array(_.length * a);
	o.fill(1, 0, a);
	let c = s(e, t);
	for (let t = 0; t < a; t++) {
		let n = c[t], r;
		r = n === -2 ? 1 : n === -1 ? 6 : n === 0 ? 2 : e.vehicles[n].across ? 3 : 4, o[r * a + t] = 1;
	}
	return e.vehicles.forEach((e, r) => {
		o[5 * a + i(e, t[r], n)] = 1;
	}), {
		channels: _.length,
		rows: r,
		cols: n,
		data: o
	};
}
function ne(e, t, n) {
	let r = e.vehicles.findIndex((e) => e.letter === n[0]), a = e.vehicles[r], o = n[1], s = Number(n.slice(2)), c = o === "d" || o === "r", l = t[r] + (c ? s : -s);
	return i(a, c ? l + a.length - 1 : l, e.width) * 4 + ee.indexOf(o);
}
function v(e) {
	return e.join(",");
}
// src/core/heap.ts
var re = class {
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
function ie(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var ae = class {
	constructor(t, n, r = 1) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "frontier", new re((e, t) => {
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
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", ie(t));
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
}, y = class {
	constructor(t) {
		e(this, "puzzle", void 0), this.puzzle = t;
	}
	start() {
		return this.puzzle.start;
	}
	key(e) {
		return v(e);
	}
	isGoal(e) {
		return f(this.puzzle.board, e);
	}
	successors(e) {
		return u(this.puzzle.board, e);
	}
	heuristic(e) {
		return p(this.puzzle.board, e);
	}
}, oe = class {
	constructor(t, n, r = 1) {
		e(this, "search", void 0), this.search = new ae(t, n, r);
	}
	get positionsExamined() {
		return this.search.positionsExamined;
	}
	get lastExamined() {
		return this.search.lastExamined;
	}
	watch(e) {
		this.search.onExamine = e;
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
function se(e, t) {
	return new oe(new y(e), t);
}
var ce = class {
	constructor(t, n) {
		e(this, "puzzle", void 0), e(this, "budget", void 0), e(this, "parents", /* @__PURE__ */ new Map()), e(this, "queue", void 0), e(this, "head", 0), e(this, "examined", 0), e(this, "latest", null), e(this, "result", null), e(this, "onExamine", null), this.puzzle = t, this.budget = n, this.queue = [t.start], this.parents.set(v(t.start), null);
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
	run(e = 1e400) {
		let t = this.examined + e;
		for (; this.result === null && this.examined < t;) this.step();
		return this.result;
	}
	step() {
		if (this.head >= this.queue.length) return this.finish("unsolvable", []);
		if (this.examined >= this.budget) return this.finish("budget", []);
		let e = this.queue[this.head++];
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let t = this.puzzle.board;
		if (f(t, e)) {
			let t = [];
			for (let n = this.parents.get(v(e)); n; n = this.parents.get(v(n[0]))) t.push(n[1]);
			return this.finish("solved", t.reverse());
		}
		for (let [n, r] of u(t, e)) {
			let t = v(r);
			this.parents.has(t) || (this.parents.set(t, [e, n]), this.queue.push(r));
		}
	}
	finish(e, t) {
		this.result = {
			status: e,
			moves: t,
			positionsExamined: this.examined
		};
	}
};
function le(e, t, n) {
	let r = /* @__PURE__ */ new Set([v(t)]), i = [t];
	for (let t = 0; t < i.length; t++) for (let [, a] of u(e, i[t])) {
		let e = v(a);
		if (!r.has(e)) {
			if (r.size >= n) return null;
			r.add(e), i.push(a);
		}
	}
	return i;
}
function ue(e, t) {
	let n = t.filter((t) => f(e, t)), r = new Map(n.map((e) => [v(e), 0]));
	for (let t = 0; t < n.length; t++) {
		let i = n[t], a = r.get(v(i));
		for (let [, t] of u(e, i)) {
			let e = v(t);
			r.has(e) || (r.set(e, a + 1), n.push(t));
		}
	}
	return r;
}
// src/learned/solvers.ts
var de = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "problem", void 0), this.puzzle = t, this.problem = new y(t);
	}
	planes(e) {
		return te(this.puzzle.board, e);
	}
	action(e, t) {
		return ne(this.puzzle.board, e, t);
	}
}, fe = class {
	constructor(t, n) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "estimates", /* @__PURE__ */ new Map()), this.adapter = t, this.net = n;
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
	successors(e) {
		return this.adapter.problem.successors(e);
	}
	heuristic(e) {
		let t = this.key(e), n = this.estimates.get(t);
		return n === void 0 && (n = this.estimate(e), this.estimates.set(t, n)), n;
	}
	estimate(e) {
		let t = this.adapter.problem.heuristic(e);
		return t === null ? null : Math.max(0, t + this.net.forward(this.adapter.planes(e)));
	}
};
function pe(e, t, n, r) {
	return new oe(new fe(e, t), n, r);
}
function me(e, t, n, r) {
	let i = e.forward(t.planes(n));
	return r.map((e) => i[t.action(n, e)]);
}
var he = class {
	constructor(t, n, r) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "state", void 0), e(this, "seen", /* @__PURE__ */ new Set()), e(this, "moves", []), e(this, "result", null), e(this, "onExamine", null), this.adapter = t, this.net = n, this.budget = r, this.state = t.problem.start(), this.seen.add(t.problem.key(this.state));
	}
	get positionsExamined() {
		return this.seen.size;
	}
	get lastExamined() {
		return this.state;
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
		let n = me(this.net, this.adapter, this.state, t.map(([e]) => e)), r = 0;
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
function ge(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var _e = class {
	constructor(t, n, r, i) {
		e(this, "adapter", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "settings", void 0), e(this, "nodes", /* @__PURE__ */ new Map()), e(this, "examined", 0), e(this, "latest", null), e(this, "solution", null), e(this, "result", null), e(this, "simulations", 0), e(this, "start", void 0), e(this, "onExamine", null), this.adapter = t, this.net = n, this.budget = r, this.settings = i, this.start = t.problem.start();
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
			l.prior = ge(a.map((n) => t[this.adapter.action(e, n)])), l.value = 1 / (1 + Math.exp(-n));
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
};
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
var S = 0;
function ve(e) {
	return S += 1, `${e}-${S}`;
}
function C(e, t, n, r) {
	let i = ve("ag-field"), a = b("input", {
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
function ye(e, t) {
	return b("div", { class: "ag-stat" }, b("strong", {}, e), b("span", {}, t));
}
function T(e, ...t) {
	return b("figure", { class: "ag-figure" }, b("h4", { class: "ag-figure-title" }, e), ...t);
}
function E(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// src/shell/replay.ts
var be = 8e3, xe = 90, Se = 30, D = [
	.125,
	.25,
	.5,
	1,
	2,
	4
], Ce = D.indexOf(1), we = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function Te(e) {
	return Math.min(xe, Math.max(Se, be / Math.max(1, e)));
}
function Ee(e) {
	return `${e === .125 ? "⅛" : String(e)}×`;
}
var De = class {
	constructor(t, n) {
		e(this, "frames", void 0), e(this, "options", void 0), e(this, "current", 0), e(this, "shown", -1), e(this, "speedIndex", Ce), e(this, "cancel", null), e(this, "anchor", {
			index: 0,
			time: null
		}), e(this, "step", void 0), e(this, "schedule", void 0), e(this, "now", void 0), this.frames = t, this.options = n, this.step = n.step ?? Te(t - 1), this.schedule = n.schedule ?? we, this.now = n.now ?? (() => performance.now());
	}
	get index() {
		return this.current;
	}
	get playing() {
		return this.cancel !== null;
	}
	get speed() {
		return D[this.speedIndex];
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
		return this.speedIndex === D.length - 1;
	}
	get slowest() {
		return this.speedIndex === 0;
	}
	stop() {
		this.halt();
	}
	setSpeed(e) {
		let t = Math.max(0, Math.min(D.length - 1, e));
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
}, Oe = class {
	constructor() {
		e(this, "element", void 0), e(this, "player", null), e(this, "onClose", null), e(this, "unit", "Move"), e(this, "title", b("span", { class: "ag-playback-title" })), e(this, "position", b("span", { class: "ag-playback-position ag-numbers" })), e(this, "back", x("‹ Back", () => this.player?.stepBy(-1), { "aria-label": "Back one move" })), e(this, "playButton", x("Pause", () => this.player?.toggle(), { class: "ag-button ag-primary ag-playback-play" })), e(this, "next", x("Next ›", () => this.player?.stepBy(1), { "aria-label": "Forward one move" })), e(this, "slower", x("Slower", () => this.player?.slower())), e(this, "speed", b("span", {
			class: "ag-playback-speed ag-numbers",
			"aria-live": "polite"
		})), e(this, "faster", x("Faster", () => this.player?.faster())), e(this, "close", x("Stop replay", () => this.stop())), this.element = b("div", {
			class: "ag-playback",
			role: "group",
			"aria-label": "Replay controls",
			hidden: ""
		}, b("div", { class: "ag-playback-head" }, this.title, this.position), b("div", { class: "ag-playback-buttons" }, b("div", { class: "ag-row" }, this.back, this.playButton, this.next), b("div", { class: "ag-row" }, this.slower, this.speed, this.faster), this.close));
	}
	get active() {
		return this.player !== null;
	}
	start(e, t, n, r) {
		this.stop(), this.title.textContent = e, this.unit = n.unit ?? "Move";
		let i = new De(t, {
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
		e && (this.position.textContent = `${this.unit} ${e.index} of ${e.frames - 1}`, this.playButton.textContent = e.playing ? "Pause" : e.atEnd ? "Play again" : "Play", this.back.disabled = e.atStart, this.next.disabled = e.atEnd, this.slower.disabled = e.slowest, this.faster.disabled = e.fastest, this.speed.textContent = Ee(e.speed));
	}
}, ke = class {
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
function Ae(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/compat.ts
function O(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return O(t);
		return 0;
	}
	return e.x ?? 0;
}
function je(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(O(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function Me() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		je(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var k = "#3b74b8", Ne = {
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
function Pe() {
	return Object.entries(Ne).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var Fe = `
.ai-game {
  ${Pe()}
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
function A(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function Ie(e) {
	A(e, "base", Fe);
}
// src/shell/mount.ts
var j = /* @__PURE__ */ new WeakMap();
function Le(e, t) {
	let n = (e, n = {}) => {
		let r = j.get(e);
		if (r) return r;
		Me(), Ie(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw Re(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), j.delete(e);
		} };
		return j.set(e, a), a;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) n(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return n;
}
function Re(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function ze(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function Be(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (j.has(n) && ze(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function Ve(e, t) {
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
function He(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/jam/catalog.ts
var Ue = .6, M = {
	exploration: 1.5,
	gamma: .98
}, N = [
	{
		id: "classical",
		name: "Classical A*",
		about: "A* with a lower bound where the target needs one move and every vehicle in its way needs one more, so its solution is always the shortest, however many positions that takes.",
		create: (e, t) => se(e.puzzle, t)
	},
	{
		id: "learned",
		name: "Learned heuristic",
		about: "The same A* with a small net's correction to the lower bound, trusted over the moves made so far, which means far fewer positions for solutions that are sometimes a move or two longer.",
		model: "heuristic",
		create(e, t, n) {
			if (!n.heuristic) throw Error("The learned heuristic needs its model loaded first.");
			return pe(e, n.heuristic, t, n.costWeight);
		}
	},
	{
		id: "policy",
		name: "Policy, no search",
		about: "There is no search here, since a net trained on shortest solutions picks one move at a time and never goes back, so it needs the fewest positions when it works and gets stuck when it does not.",
		model: "policy",
		create(e, t, n) {
			if (!n.policy) throw Error("The policy needs its model loaded first.");
			return new he(e, n.policy, t);
		}
	},
	{
		id: "zero",
		name: "Self-play tree search",
		about: "Tree search guided by a net that learned only by playing, with no solved examples and no lower bound.",
		model: "zero",
		create(e, t, n) {
			if (!n.zero) throw Error("The tree search needs its model loaded first.");
			return new _e(e, n.zero, t, n.search);
		}
	}
];
async function P(e, t, n) {
	let r = {
		costWeight: Ue,
		search: M
	};
	if (!e.model) return r;
	let i = e.model, a = (await t.entry(i)).settings ?? {};
	r.costWeight = a.costWeight ?? .6, r.search = {
		exploration: a.exploration ?? M.exploration,
		gamma: a.gamma ?? M.gamma
	};
	let o = () => import("./chunks/net-DKJY_3s7.js");
	return i === "heuristic" ? r.heuristic = await t.load(i, async (e) => (await o()).parseHeuristic(e), n) : i === "policy" ? r.policy = await t.load(i, async (e) => (await o()).parsePolicy(e), n) : r.zero = await t.load(i, async (e) => (await o()).parseZero(e), n), r;
}
// src/core/random.ts
var We = class {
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
function Ge(e) {
	return Math.floor((e - 1) / 2);
}
function Ke(e, t) {
	let { width: n, height: r } = e, i = Ge(r), o = {
		letter: "X",
		length: 2,
		across: !0,
		line: i
	}, s = t.below(n - 2), c = new Set(a(o, s, n)), l = [], u = [...Array(e.cars).fill(2), ...Array(e.trucks).fill(3)];
	for (let e of u) for (let o = 0; o < 40; o++) {
		let o = t.next() < .5, s, u;
		if (o) {
			if (s = t.below(r), u = t.below(n - e + 1), s === i) continue;
		} else s = t.below(n), u = t.below(r - e + 1);
		let d = a({
			letter: "",
			length: e,
			across: o,
			line: s
		}, u, n);
		if (d.every((e) => !c.has(e))) {
			for (let e of d) c.add(e);
			l.push([
				e,
				o,
				s,
				u
			]);
			break;
		}
	}
	let d = /* @__PURE__ */ new Set();
	for (let a = 0; a < e.walls; a++) for (let e = 0; e < 40; e++) {
		let e = t.below(n * r);
		if (!c.has(e) && Math.floor(e / n) !== i) {
			c.add(e), d.add(e);
			break;
		}
	}
	return [{
		width: n,
		height: r,
		walls: d,
		vehicles: [o, ...l.map(([e, t, n], r) => ({
			letter: "ABCDEFGHIJKLMNOPQRSTUVWYZ"[r],
			length: e,
			across: t,
			line: n
		}))]
	}, [s, ...l.map(([, , , e]) => e)]];
}
function qe(e, t, n) {
	let r = le(e, t, n);
	if (r === null) return null;
	let i = ue(e, r), a = null;
	for (let e of r) {
		let t = i.get(v(e));
		t !== void 0 && (a === null || t > a[1]) && (a = [e, t]);
	}
	return a;
}
function Je(e, t = "") {
	let n = new We(e.seed), r = null;
	for (let t = 0; t < e.attempts; t++) {
		let [t, i] = Ke(e, n), a = qe(t, i, e.max_positions);
		a !== null && (r === null || a[1] > r[2]) && (r = [
			t,
			a[0],
			a[1]
		]);
	}
	return r === null || r[2] === 0 ? null : {
		puzzle: {
			title: t,
			board: r[0],
			start: r[1]
		},
		shortest: r[2]
	};
}
function Ye(e, t) {
	let { name: n, ...r } = e;
	return {
		...r,
		seed: t
	};
}
// src/jam/numbers.ts
function F(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
// src/shell/heat.ts
var I = class {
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
}, L = [
	"#3b74b8",
	"#3fb59f",
	"#c27bd6",
	"#e0a43a",
	"#5f8fc9",
	"#6fae6a",
	"#b58a5a",
	"#8d7fd6"
], R = .35;
function z(e) {
	return {
		width: e.width + R,
		height: e.height
	};
}
function Xe(e) {
	return e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Ze(e, t) {
	return e === 0 ? t.target : L[(e - 1) % L.length];
}
function B(e, t, n, r, i, a, o, s) {
	let { width: c, height: l } = n, u = n.vehicles[0].line;
	e.fillStyle = o.board, e.fillRect(0, 0, (c + R) * t, l * t);
	let d = Math.max(1, t * .04);
	for (let r = 0; r < l; r++) for (let i = 0; i < c; i++) {
		let a = n.walls.has(r * c + i);
		e.fillStyle = a ? o.wall : o.floor, e.fillRect(i * t + d, r * t + d, t - 2 * d, t - 2 * d);
		let l = s.heat?.[r * c + i] ?? 0;
		!a && l > 0 && (e.globalAlpha = .12 + .55 * l, e.fillStyle = o.heat, e.fillRect(i * t + d, r * t + d, t - 2 * d, t - 2 * d), e.globalAlpha = 1);
	}
	e.fillStyle = o.exit;
	let f = R * t;
	e.beginPath(), e.moveTo(c * t + f * .2, u * t + t * .25), e.lineTo(c * t + f * .9, u * t + t * .5), e.lineTo(c * t + f * .2, u * t + t * .75), e.closePath(), e.fill();
	let p = Xe(Math.min(1, Math.max(0, a))), m = t * .09;
	n.vehicles.forEach((n, a) => {
		let c = r[a] + (i[a] - r[a]) * p;
		s.drag && s.drag.vehicle === a && (c += s.drag.offset);
		let l = (n.across ? c : n.line) * t + m, u = (n.across ? n.line : c) * t + m, d = (n.across ? n.length : 1) * t - 2 * m, f = (n.across ? 1 : n.length) * t - 2 * m;
		e.fillStyle = Ze(a, o), e.beginPath(), e.roundRect(l, u, d, f, t * .18), e.fill(), e.fillStyle = "rgba(13, 20, 29, 0.35)";
		let h = t * .16;
		n.across ? (e.fillRect(l + d - h * 2.2, u + f * .2, h, f * .6), e.fillRect(l + h * 1.2, u + f * .2, h * .8, f * .6)) : (e.fillRect(l + d * .2, u + h * 1.2, d * .6, h), e.fillRect(l + d * .2, u + f - h * 2.2, d * .6, h * .8)), a === s.selected && (e.strokeStyle = o.selected, e.lineWidth = Math.max(2, t * .06), e.beginPath(), e.roundRect(l, u, d, f, t * .18), e.stroke()), s.letters && t >= 28 && (e.fillStyle = o.ink, e.font = `600 ${Math.round(t * .32)}px system-ui, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.fillText(n.letter, l + d / 2, u + f / 2));
	});
}
// src/jam/race.ts
var V = 2e3, H = 2e5, Qe = 4, $e = 14, U = 24;
function et(e, t, n) {
	let r = [t];
	for (let t of n) r.push(d(e, r[r.length - 1], t));
	return r;
}
function tt(e, t, n) {
	let r = [];
	return e.vehicles.forEach((i, o) => {
		n[o] !== t[o] && r.push(...a(i, n[o], e.width));
	}), r;
}
function nt(e, t) {
	for (let n of e) n.done === null && n.run && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function W(e, t, n) {
	let r = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": {
			let t = e.moves.length;
			return `Solved in ${t} moves${n === null ? "" : t === n ? ", the shortest" : `, ${t - n} over the shortest`}, after ${r} positions.`;
		}
		case "unsolvable": return `No solution exists (${r} positions).`;
		case "budget": return e.positionsExamined >= t ? `Out of budget, with all ${t.toLocaleString("en")} positions used.` : `Out of budget, so it stopped after ${r} positions and ${(4 * t).toLocaleString("en")} tries.`;
		case "stuck": return `Stuck after ${r} positions, since every move left leads back.`;
	}
}
var rt = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "element", void 0), e(this, "lanes", void 0), e(this, "budget", void 0), e(this, "startButton", void 0), e(this, "stopButton", void 0), e(this, "message", b("p", { class: "ag-muted tj-message" })), e(this, "table", b("div", { class: "tj-scroll" })), e(this, "playback", new Oe()), e(this, "cancel", null), e(this, "generation", 0), e(this, "finished", null), this.host = t, this.loader = n;
		let r = C("Budget for each (positions examined)", V, 1, H);
		this.budget = r.input, this.startButton = x("Race all four", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = x("Stop", () => this.reset()), this.stopButton.disabled = !0, this.lanes = N.map((e) => ({
			entry: e,
			canvas: b("canvas", { "aria-hidden": "true" }),
			meter: b("span"),
			result: b("p", { class: "tj-lane-result" }),
			run: null,
			done: null,
			heat: new I(0, 150),
			replay: b("button", {
				type: "button",
				class: "ag-button tj-lane-replay",
				hidden: ""
			}, "Replay solution"),
			replaying: !1
		}));
		for (let e of this.lanes) e.replay.addEventListener("click", () => this.toggleReplay(e));
		this.element = w("Race", b("p", { class: "ag-muted" }, "These are the four solvers on this level with the same budget of positions examined, and each lane shows the position its solver looked at last. The pink tint marks the cells of vehicles it has moved from the start, with its latest positions counting most, so you can see which part of the jam it is working on. Searching more finds shorter solutions, and knowing where to look needs fewer positions."), b("div", { class: "tj-race-controls" }, r.wrap, b("div", { class: "ag-row" }, this.startButton, this.stopButton)), b("div", { class: "tj-race" }, ...this.lanes.map((e) => b("div", { class: "tj-lane" }, b("span", { class: "tj-lane-name" }, e.entry.name), e.canvas, b("div", { class: "ag-meter" }, e.meter), e.result, e.replay))), this.playback.element, this.message, this.table);
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.table.replaceChildren(), this.finished = null;
		let { puzzle: e } = this.host.level().adapter;
		for (let t of this.lanes) t.replay.hidden = !0, t.heat = new I(e.board.width * e.board.height, 150), t.run = null, t.done = null, t.result.textContent = "", t.result.classList.remove("tj-won"), t.meter.style.width = "0", this.drawLane(t, e.start, null);
		this.playback.stop();
	}
	destroy() {
		this.generation += 1, this.cancel?.(), this.playback.stop();
	}
	drawLane(e, t, n) {
		let { board: r } = this.host.level().adapter.puzzle, i = z(r), a = e.canvas.ownerDocument.defaultView?.devicePixelRatio ?? 1, o = Math.round(i.width * U * a), s = Math.round(i.height * U * a);
		e.canvas.width !== o && (e.canvas.width = o), e.canvas.height !== s && (e.canvas.height = s), e.canvas.style.width = `${i.width * U}px`, e.canvas.style.height = `${i.height * U}px`;
		let c = e.canvas.getContext("2d");
		c !== null && (c.setTransform(a, 0, 0, a, 0, 0), B(c, U, r, t, t, 1, this.host.colours(), {
			selected: -1,
			heat: n?.shades() ?? null
		}));
	}
	async start() {
		this.reset();
		let e = this.generation, t = F(this.budget.value, 1, H, V);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let { adapter: n } = this.host.level(), { board: r, start: i } = n.puzzle;
		try {
			for (let a of this.lanes) {
				let o = a.entry.model;
				if (o && !this.loader.isLoaded(o)) {
					let e = Ae((await this.loader.entry(o)).bytes);
					this.message.textContent = `Loading the ${a.entry.name.toLowerCase()} model (${e}).`;
				}
				let s = await P(a.entry, this.loader);
				if (e !== this.generation) return;
				a.run = a.entry.create(n, t, s);
				let c = a.heat;
				a.run.watch((e) => c.add(tt(r, i, e)));
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.";
		let a = () => {
			this.cancel = null;
			let e = performance.now(), n = nt(this.lanes, Qe);
			for (; !n && performance.now() - e < $e;) n = nt(this.lanes, Qe);
			for (let e of this.lanes) this.update(e, t);
			if (n) this.finish(t);
			else {
				let e = requestAnimationFrame(a);
				this.cancel = () => cancelAnimationFrame(e);
			}
		}, o = requestAnimationFrame(a);
		this.cancel = () => cancelAnimationFrame(o);
	}
	update(e, t) {
		let n = e.run;
		e.meter.style.width = `${Math.min(100, n.positionsExamined / t * 100)}%`, n.lastExamined && this.drawLane(e, n.lastExamined, e.heat), e.done === null && (e.result.textContent = `${n.positionsExamined.toLocaleString("en")} positions examined`);
	}
	finish(e) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let { shortest: t } = this.host.level();
		for (let n of this.lanes) n.result.textContent = W(n.done, e, t), n.replay.hidden = n.done.status !== "solved";
		this.finished = {
			budget: e,
			shortest: t
		};
		let n = this.lanes.filter((e) => e.done.status === "solved"), r = Math.min(...n.map((e) => e.done.positionsExamined));
		for (let e of n) e.done.positionsExamined === r && e.result.classList.add("tj-won");
		let i = n.length ? `Fewest positions: ${n.filter((e) => e.done.positionsExamined === r).map((e) => e.entry.name).join(" and ")}.` : "No solver found a solution within the budget.";
		this.message.textContent = i, this.host.announce(i), this.table.replaceChildren(this.resultTable(e, t));
	}
	toggleReplay(e) {
		if (e.replaying) return this.playback.stop();
		let t = e.done;
		if (t?.status !== "solved") return;
		let { board: n, start: r } = this.host.level().adapter.puzzle, i = et(n, r, t.moves);
		e.replaying = !0, e.replay.textContent = "Stop replay", e.canvas.parentElement?.after(this.playback.element), this.playback.start(`${e.entry.name}, ${t.moves.length} moves`, i.length, {
			show: (t) => {
				this.drawLane(e, i[t], null), e.result.textContent = `Move ${t} of ${i.length - 1}.`;
			},
			step: Math.max(120, Math.min(400, 6e3 / i.length))
		}, (t) => this.endReplay(e, t)), E(this.playback.element);
	}
	endReplay(e, t) {
		e.replaying = !1, e.replay.textContent = "Replay solution", e.done && e.run && this.finished && (e.result.textContent = W(e.done, this.finished.budget, this.finished.shortest), !t && e.run.lastExamined && this.drawLane(e, e.run.lastExamined, e.heat));
	}
	resultTable(e, t) {
		let n = b("tr", {}, ...[
			"Solver",
			"Moves",
			"Over the shortest",
			"Positions examined",
			""
		].map((e) => b("th", { scope: "col" }, e))), r = this.lanes.map((e) => {
			let n = e.done, r = n.status === "solved", i = {
				solved: "",
				budget: "Out of budget",
				stuck: "Stuck",
				unsolvable: "No solution"
			}[n.status], a = r && t !== null ? String(n.moves.length - t) : "", o = r ? x("Play", () => this.host.play(n.moves), { "aria-label": `Play ${e.entry.name}'s solution` }) : "";
			return b("tr", {}, b("th", { scope: "row" }, e.entry.name), b("td", {}, r ? String(n.moves.length) : i), b("td", {}, a), b("td", {}, n.positionsExamined.toLocaleString("en")), b("td", {}, o));
		});
		return b("table", { class: "tj-table ag-numbers" }, b("caption", { class: "ag-muted" }, t === null ? `Budget ${e.toLocaleString("en")} positions each.` : `Budget ${e.toLocaleString("en")} positions each. The shortest solution is ${t} moves, proven by breadth-first search.`), b("thead", {}, n), b("tbody", {}, ...r));
	}
}, it = "http://www.w3.org/2000/svg", G = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, at = 6.2;
function ot(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function st(e) {
	return Math.ceil(e.length * at);
}
function K(e, t) {
	let n = document.createElementNS(it, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function q(e, t, n, r = "start") {
	let i = K("text", {
		x: e,
		y: t,
		"text-anchor": r
	});
	return i.textContent = n, i;
}
function ct(e, t) {
	let n = K("title", {});
	return n.textContent = t, e.append(n), e;
}
function lt(e, t, n) {
	let r = t, i = 0;
	return e.map((e) => {
		let a = 14 + st(e) + 12;
		r > t && r + a > n && (r = t, i += 1);
		let o = {
			x: r,
			row: i
		};
		return r += a, o;
	});
}
function ut(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = lt(e.map((e) => e.name), G.left, o - G.right), l = K("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${o} ${s + 18 * Math.max(1, ...c.map((e) => e.row + 1))}`,
		role: "img"
	}), u = e.flatMap((e) => e.points.map(([e]) => e)), d = e.flatMap((e) => e.points.map(([, e]) => e)), f = Math.max(1, ...u), p = Math.max(1, ...d), m = o - G.left - G.right, h = s - G.top - G.bottom, g = (e) => G.left + e / f * m, _ = (e) => G.top + h - e / p * h;
	return l.append(K("line", {
		x1: G.left,
		y1: G.top + h,
		x2: o - G.right,
		y2: G.top + h,
		stroke: "var(--ag-line)"
	}), K("line", {
		x1: G.left,
		y1: G.top,
		x2: G.left,
		y2: G.top + h,
		stroke: "var(--ag-line)"
	}), q(G.left - 4, G.top + 8, String(Math.round(p)), "end"), q(G.left - 4, G.top + h, "0", "end"), q(o - G.right, s - 6, `${Math.round(f)}${n ? ` ${n}` : ""}`, "end")), r && l.append(q(G.left + 4, G.top + 8, r)), e.forEach((e, t) => {
		let r = e.colour ?? ot(t);
		if (e.points.length) {
			let t = e.points.map(([e, t], n) => `${n ? "L" : "M"}${g(e).toFixed(1)},${_(t).toFixed(1)}`).join("");
			l.append(K("path", {
				d: t,
				fill: "none",
				stroke: r,
				"stroke-width": 2,
				"stroke-linejoin": "round"
			}));
			for (let [t, r] of e.points) {
				let a = K("circle", {
					cx: g(t).toFixed(1),
					cy: _(r).toFixed(1),
					r: 6,
					fill: "transparent",
					class: "ag-hit"
				});
				l.append(ct(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
			}
		}
		let { x: a, row: o } = c[t], u = s + 6 + o * 18;
		l.append(K("rect", {
			x: a,
			y: u,
			width: 10,
			height: 10,
			fill: r,
			rx: 2
		}), q(a + 14, u + 9, e.name));
	}), l.setAttribute("aria-label", e.map((e) => e.name).join(", ")), l;
}
function dt(e, t) {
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
// src/jam/results.ts
var ft = [
	"classical",
	"learned",
	"policy",
	"zero"
];
function J(e) {
	return `${Math.round(e * 100)}%`;
}
function pt(e, t) {
	let n = b("tr", {}, ...[
		"Solver",
		"Solved",
		"Median positions",
		"Moves over the shortest",
		"Shortest found"
	].map((e) => b("th", { scope: "col" }, e))), r = Object.entries(t).map(([t, n]) => {
		let r = e.cells[t];
		if (!r) return b("tr", {}, b("th", { scope: "row" }, n));
		let i = r.solved > 0;
		return b("tr", {}, b("th", { scope: "row" }, n), b("td", {}, J(r.solved)), b("td", {}, i ? r.median_examined.toLocaleString("en") : ""), b("td", {}, i ? `+${r.extra_moves.toFixed(1)}` : ""), b("td", {}, J(r.optimal)));
	});
	return b("table", { class: "tj-table ag-numbers" }, b("caption", { class: "ag-muted" }, `${e.name}: ${e.count} held-out levels, shortest solution ${e.mean_shortest.toFixed(1)} moves on average.`), b("thead", {}, n), b("tbody", {}, ...r));
}
function mt(e) {
	let { solvers: t } = e.benchmark, n = e.benchmark.bands.filter((e) => e.count >= 5);
	return ft.map((e) => ({
		name: t[e] ?? e,
		points: n.map((t) => [Number.parseInt(t.name, 10) + 2, Math.round((t.cells[e]?.solved ?? 0) * 100)])
	}));
}
function ht(e) {
	let t = e.benchmark.groups.reduce((e, t) => e === null || t.mean_shortest > e.mean_shortest ? t : e, null);
	return t ? {
		tier: t.name,
		classical: t.cells.classical?.solved ?? 0,
		learned: t.cells.learned?.solved ?? 0
	} : null;
}
var gt = class {
	constructor(t, n = (...e) => fetch(...e)) {
		e(this, "base", void 0), e(this, "fetcher", void 0), e(this, "element", void 0), e(this, "body", b("div", { class: "tj-scroll" })), e(this, "loadButton", void 0), e(this, "stops", []), this.base = t, this.fetcher = n, this.loadButton = x("Show the benchmark", () => void this.load()), this.element = w("Benchmark", b("p", { class: "ag-muted" }, "Every solver ran on the same held-out levels, which none of them trained on, with the same budget of positions examined, and since every level's shortest solution is proven by breadth-first search, the extra moves are exact."), this.loadButton, this.body);
	}
	destroy() {
		for (let e of this.stops) e();
	}
	async load() {
		this.loadButton.disabled = !0;
		try {
			let e = await this.fetcher(new URL("results.json", this.base));
			if (!e.ok) throw Error(`The results could not be loaded (HTTP ${e.status}).`);
			this.render(await e.json()), this.loadButton.hidden = !0;
		} catch (e) {
			this.loadButton.disabled = !1, this.body.replaceChildren(b("p", { class: "ag-error" }, e instanceof Error ? e.message : String(e)));
		}
	}
	render(e) {
		let { budget: t, groups: n, solvers: r } = e.benchmark, i = ht(e), a = i ? b("div", { class: "ag-stats" }, ye(J(i.learned), `of "${i.tier}" levels solved by the learned heuristic`), ye(J(i.classical), `solved by classical A* with the same ${t.toLocaleString("en")} positions`)) : "", o = b("div"), s = b("div");
		this.body.replaceChildren(a, b("p", { class: "ag-muted" }, `Budget: ${t.toLocaleString("en")} positions examined per solver per level.`), b("div", { class: "ag-grid" }, T("Share solved, by the shortest solution's length (bands of 5 or more levels)", o), T("Self-play: share of its own games solved, per round", s)), ...n.map((e) => pt(e, r)));
		let c = mt(e), l = [...new Set(e.selfPlay.flatMap((e) => Object.keys(e.solved)))].slice(-4).map((t) => ({
			name: t,
			points: e.selfPlay.map((e) => [e.round, Math.round((e.solved[t] ?? 0) * 100)])
		}));
		requestAnimationFrame(() => {
			this.stops.push(dt(o, (e) => ut(c, {
				width: e,
				height: 200,
				xLabel: "moves",
				yLabel: "% solved",
				yUnit: "%"
			})), dt(s, (e) => ut(l, {
				width: e,
				height: 200,
				xLabel: "round",
				yLabel: "% solved",
				yUnit: "%"
			})));
		});
	}
}, Y = ".ai-game--traffic-jam", _t = `
${Y} {
  --tj-board: var(--ag-bg);
  --tj-floor: #152130;
  --tj-wall: #3a4a5c;
  --tj-exit: var(--ag-good);
  --tj-target: var(--ag-bad);
  --tj-ink: #0d141d;
  --tj-selected: #f2d27a;
  --tj-heat: #c2477d;
}
${Y} .tj-title { font-weight: 600; }
${Y} .tj-board {
  position: relative; display: flex; justify-content: center; min-width: 0; padding: 8px;
  border-radius: var(--ag-radius); background: var(--tj-board); outline: 3px solid transparent;
  transition: outline-color 200ms ease;
}
${Y} .tj-board.tj-solved { outline-color: var(--ag-good); }
${Y} canvas { display: block; max-width: 100%; touch-action: none; }
${Y} .tj-board canvas { cursor: grab; }
${Y} .tj-badge {
  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;
  background: var(--ag-good); color: #fff; font-weight: 600; font-size: 13px; pointer-events: none;
}
${Y} .tj-board.tj-solved .tj-badge { display: block; }
${Y} .tj-stats { display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }
${Y} .tj-hint { font-size: 13px; color: var(--ag-muted); }
${Y} .tj-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }
${Y} .tj-progress:empty { display: none; }
${Y} .tj-race-controls { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: end; }
${Y} .tj-race { display: grid; grid-auto-flow: row dense; grid-template-columns: repeat(auto-fit, minmax(max(150px, (100% - 36px) / 4), 1fr)); gap: 12px; }
${Y} .tj-lane { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
${Y} .tj-lane canvas { align-self: flex-start; }
${Y} .tj-lane-name { font-weight: 600; }
${Y} .tj-lane-result { margin: 0; font-size: 13px; color: var(--ag-muted); }
${Y} .tj-lane-result.tj-won { color: var(--ag-good); font-weight: 600; }
${Y} .tj-lane-replay { align-self: start; }
${Y} .tj-message:empty { display: none; }
${Y} .tj-scroll { overflow-x: auto; }
${Y} .tj-table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }
${Y} .tj-table caption { white-space: normal; text-align: left; caption-side: top; padding-bottom: 4px; font-size: 13px; }
${Y} .tj-table th, ${Y} .tj-table td { padding: 4px 8px; text-align: right; border-bottom: 1px solid var(--ag-line); white-space: nowrap; }
${Y} .tj-table th[scope="row"], ${Y} .tj-table thead th:first-child { text-align: left; font-weight: 600; }
${Y} .tj-table thead th { color: var(--ag-muted); font-weight: 400; white-space: normal; vertical-align: bottom; }
@media (max-width: 480px) {
  ${Y} .tj-table { font-size: 13px; }
  ${Y} .tj-table button { padding: 2px 6px; font-size: 12px; }
  ${Y} .tj-table th, ${Y} .tj-table td { padding: 4px 3px; white-space: normal; }
}
@media (prefers-reduced-motion: reduce) {
  ${Y} .tj-board { transition: none; }
}
`;
function vt(e) {
	A(e, "traffic-jam", _t);
}
// src/jam/page.ts
var X = "traffic-jam", Z = 110, yt = 260, bt = 2e4, xt = 1e6, St = 2e5, Q = 2 ** 31 - 1, Ct = 12, wt = 200, Tt = 64, $ = n, Et = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function Dt(e) {
	let t = null;
	return () => {
		if (t) return t;
		let n = getComputedStyle(e), r = (e, t) => n.getPropertyValue(e).trim() || t;
		return t = {
			board: r("--tj-board", "#0d141d"),
			floor: r("--tj-floor", "#152130"),
			wall: r("--tj-wall", "#3a4a5c"),
			exit: r("--tj-exit", "#3fb59f"),
			target: r("--tj-target", "#e06a78"),
			ink: r("--tj-ink", "#0d141d"),
			selected: r("--tj-selected", "#f2d27a"),
			heat: r("--tj-heat", "#c2477d")
		};
	};
}
var Ot = class {
	constructor(n, r) {
		e(this, "root", void 0), e(this, "showcase", void 0), e(this, "colours", void 0), e(this, "puzzle", void 0), e(this, "adapter", void 0), e(this, "shortest", null), e(this, "history", []), e(this, "index", 0), e(this, "selected", 0), e(this, "animation", null), e(this, "frame", 0), e(this, "solveFrame", 0), e(this, "proofFrame", 0), e(this, "drag", null), e(this, "solveRun", 0), e(this, "solution", []), e(this, "playback", new Oe()), e(this, "loader", void 0), e(this, "race", void 0), e(this, "results", void 0), e(this, "live", void 0), e(this, "picker", b("select", {
			class: "ag-select",
			"aria-label": "Level"
		})), e(this, "title", b("p", { class: "tj-title" })), e(this, "canvas", b("canvas", {
			tabindex: "0",
			"aria-label": "Traffic jam board"
		})), e(this, "board", b("div", { class: "tj-board" }, this.canvas, b("span", { class: "tj-badge" }, "Out!"))), e(this, "moves", b("span")), e(this, "shortestText", b("span")), e(this, "status", b("p", {
			class: "ag-status",
			role: "status"
		})), e(this, "undoButton", x("Undo", () => this.undo())), e(this, "redoButton", x("Redo", () => this.redo())), e(this, "tierPicker", b("select", {
			class: "ag-select",
			id: "tj-tier"
		}, ...$.map((e, t) => b("option", { value: String(t) }, e.name)))), e(this, "seed", C("Seed", 1, 0, Q)), e(this, "budget", C("Positions to examine", bt, 1, xt)), e(this, "solverPicker", b("select", {
			class: "ag-select",
			"aria-label": "Solver"
		}, ...N.map((e) => b("option", { value: e.id }, e.name)))), e(this, "solverAbout", b("p", { class: "tj-hint" })), e(this, "solveButton", x("Solve", () => void this.solve(), { class: "ag-button ag-primary" })), e(this, "playButton", x("Play solution", () => this.playMoves(this.solution))), e(this, "progress", b("p", {
			class: "tj-progress",
			"aria-live": "polite"
		})), e(this, "onKey", (e) => {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select")) return;
			let n = this.root.ownerDocument.activeElement;
			if (!(n !== null && this.root.contains(n)) && !Be(this.root)) return;
			let r = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			if (r === " ") {
				if (t instanceof HTMLButtonElement) return;
				e.preventDefault();
				let n = this.puzzle.board.vehicles.length;
				this.selected = (this.selected + (e.shiftKey ? n - 1 : 1)) % n, this.draw(this.state, this.state, 1);
				return;
			}
			if (r === "z" || r === "Backspace") {
				e.preventDefault(), this.undo();
				return;
			}
			let i = Et[r];
			i !== void 0 && (e.preventDefault(), this.animation || this.nudge(i));
		}), e(this, "onPointerDown", (e) => {
			if (this.animation) return;
			let { col: t, row: n } = this.pointerCell(e), r = this.vehicleAt(t, n);
			if (r < 0) return;
			this.playback.stop(), this.selected = r;
			let i = this.puzzle.board.vehicles[r].across;
			this.drag = {
				vehicle: r,
				origin: i ? t : n,
				offset: 0,
				...this.room(r)
			}, this.canvas.setPointerCapture(e.pointerId), this.draw(this.state, this.state, 1);
		}), e(this, "onPointerMove", (e) => {
			let t = this.drag;
			if (t === null) return;
			let { col: n, row: r } = this.pointerCell(e), i = this.puzzle.board.vehicles[t.vehicle].across;
			t.offset = Math.min(t.max, Math.max(t.min, (i ? n : r) - t.origin)), this.draw(this.state, this.state, 1);
		}), e(this, "onPointerUp", () => {
			let e = this.drag;
			if (this.drag = null, e === null) return;
			let t = Math.round(e.offset);
			if (t === 0) {
				this.draw(this.state, this.state, 1);
				return;
			}
			let n = this.puzzle.board.vehicles[e.vehicle], r = n.across ? t > 0 ? "r" : "l" : t > 0 ? "d" : "u", i = this.state, a = d(this.puzzle.board, i, `${n.letter}${r}${Math.abs(t)}`);
			this.history = [...this.history.slice(0, this.index + 1), a], this.index += 1;
			let o = i.slice();
			o[e.vehicle] = i[e.vehicle] + e.offset, this.animate(o, a, Z / 2), this.update();
		}), e(this, "onResize", () => {
			this.resize(), this.draw(this.state, this.state, 1);
		}), this.root = n, this.loader = new ke(r), this.showcase = g(t), this.colours = Dt(n), this.picker.replaceChildren(...this.showcase.map((e, t) => b("option", { value: String(t) }, `${t + 1}. ${e.title}`))), this.picker.addEventListener("change", () => this.pick(Number(this.picker.value))), this.tierPicker.value = "1";
		let i = b("p", { class: "tj-hint" }, b("span", { class: "ag-keys-only" }, "Drag a vehicle along its line, or pick one with Space and slide it with the arrow keys. Z undoes. Get the red car out on the right."), b("span", { class: "ag-touch-only" }, "Drag a vehicle along its line. Get the red car out on the right.")), a = [
			this.title,
			this.board,
			b("div", { class: "tj-stats" }, this.moves, this.shortestText),
			this.status,
			this.playback.element,
			b("div", { class: "ag-row" }, this.undoButton, this.redoButton, x("Restart", () => this.restart())),
			i
		], o = w("New level", b("div", { class: "ag-fields" }, b("div", { class: "ag-field" }, b("label", { for: "tj-tier" }, "Difficulty"), this.tierPicker), this.seed.wrap), x("Make level", () => this.makeLevel()));
		this.solverPicker.addEventListener("change", () => this.pickSolver());
		let s = w("Solve", this.solverPicker, this.solverAbout, this.budget.wrap, b("div", { class: "ag-row" }, this.solveButton, this.playButton), this.progress);
		this.race = new rt({
			level: () => ({
				adapter: this.adapter,
				shortest: this.shortest
			}),
			colours: this.colours,
			play: (e) => this.playMoves(e),
			announce: (e) => {
				this.live.textContent = e;
			}
		}, this.loader), this.results = new gt(r);
		let c = Ve(n, X);
		this.live = c.live, c.top.append(this.picker), c.stage.append(...a), c.side.append(s, o), c.wide.append(this.race.element, this.results.element), this.pickSolver(), this.canvas.addEventListener("pointerdown", this.onPointerDown), this.canvas.addEventListener("pointermove", this.onPointerMove), this.canvas.addEventListener("pointerup", this.onPointerUp), this.canvas.addEventListener("pointercancel", this.onPointerUp), n.ownerDocument.addEventListener("keydown", this.onKey), n.ownerDocument.defaultView?.addEventListener("resize", this.onResize), this.pick(0);
	}
	destroy() {
		this.stopSolver(), this.playback.stop(), cancelAnimationFrame(this.proofFrame), this.race.destroy(), this.results.destroy(), cancelAnimationFrame(this.frame), this.root.ownerDocument.removeEventListener("keydown", this.onKey), this.root.ownerDocument.defaultView?.removeEventListener("resize", this.onResize), He(this.root, X);
	}
	pick(e) {
		let t = this.showcase[e];
		t && (this.picker.value = String(e), this.load(t, null));
	}
	makeLevel() {
		let e = $[Number(this.tierPicker.value)] ?? $[0], t = F(this.seed.input.value, 0, Q, 1), n = Je(Ye(e, t), `${e.name}, seed ${t}`);
		this.seed.input.value = String(t === Q ? 0 : t + 1), n === null ? this.setStatus(`Seed ${t} gave no solvable level. Try the next one.`, !0) : (this.picker.value = "", this.load(n.puzzle, n.shortest));
	}
	load(e, t) {
		this.stopSolver(), this.playback.stop(), cancelAnimationFrame(this.proofFrame), this.animation = null, this.drag = null, this.puzzle = e, this.adapter = new de(e), this.shortest = t, this.history = [e.start], this.index = 0, this.selected = 0, this.solution = [], this.title.textContent = e.title || "Untitled level", this.progress.textContent = "", this.setStatus("", !1), this.resize(), this.update(), this.race.reset(), t === null && this.prove();
	}
	prove() {
		let e = this.puzzle, t = new ce(e, St);
		this.shortestText.textContent = "Shortest: working it out...";
		let n = () => {
			if (e !== this.puzzle) return;
			let r = performance.now(), i = null;
			for (; i === null && performance.now() - r < Ct;) i = t.run(2e3);
			i === null ? this.proofFrame = requestAnimationFrame(n) : (i.status === "solved" && (this.shortest = i.moves.length), this.update(), this.race.reset());
		};
		this.proofFrame = requestAnimationFrame(n);
	}
	get state() {
		return this.history[this.index];
	}
	apply(e, t = Z) {
		this.playback.stop();
		let n = this.state, r = d(this.puzzle.board, n, e);
		this.history = [...this.history.slice(0, this.index + 1), r], this.index += 1, this.animate(n, r, t), this.update();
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
			this.draw(t.from, t.to, n), n < 1 ? this.frame = requestAnimationFrame(i) : this.animation = null;
		};
		this.frame = requestAnimationFrame(i);
	}
	undo() {
		this.index !== 0 && (this.playback.stop(), --this.index, this.animate(this.history[this.index + 1], this.state, Z), this.update());
	}
	redo() {
		this.index >= this.history.length - 1 || (this.playback.stop(), this.index += 1, this.animate(this.history[this.index - 1], this.state, Z), this.update());
	}
	restart() {
		this.playback.stop(), this.animation = null, this.history = [this.history[0]], this.index = 0, this.update(), this.draw(this.state, this.state, 1);
	}
	nudge(e) {
		let t = `${this.puzzle.board.vehicles[this.selected].letter}${e}1`;
		u(this.puzzle.board, this.state).some(([e]) => e === t) && this.apply(t);
	}
	cellSize() {
		let e = z(this.puzzle.board), t = Math.max(160, (this.board.clientWidth || 360) - 16);
		return Math.max(24, Math.min(Tt, Math.floor(t / e.width)));
	}
	pointerCell(e) {
		let t = this.canvas.getBoundingClientRect(), n = z(this.puzzle.board);
		return {
			col: (e.clientX - t.left) / t.width * n.width,
			row: (e.clientY - t.top) / t.height * n.height
		};
	}
	vehicleAt(e, t) {
		let { board: n } = this.puzzle, r = Math.floor(e), a = Math.floor(t);
		return r < 0 || a < 0 || r >= n.width || a >= n.height ? -1 : n.vehicles.findIndex((e, t) => {
			for (let o = 0; o < e.length; o++) if (i(e, this.state[t] + o, n.width) === a * n.width + r) return !0;
			return !1;
		});
	}
	room(e) {
		let t = 0, n = 0, r = this.puzzle.board.vehicles[e].letter;
		for (let [e] of u(this.puzzle.board, this.state)) {
			if (e[0] !== r) continue;
			let i = Number(e.slice(2));
			e[1] === "l" || e[1] === "u" ? t = Math.min(t, -i) : n = Math.max(n, i);
		}
		return {
			min: t,
			max: n
		};
	}
	resize() {
		let e = z(this.puzzle.board), t = this.cellSize(), n = this.root.ownerDocument.defaultView?.devicePixelRatio ?? 1;
		this.canvas.width = Math.round(e.width * t * n), this.canvas.height = Math.round(e.height * t * n), this.canvas.style.width = `${e.width * t}px`, this.canvas.style.height = `${e.height * t}px`;
	}
	draw(e, t, n) {
		let r = this.canvas.getContext("2d");
		if (r === null) return;
		let i = Number.parseFloat(this.canvas.style.width) || this.canvas.width, a = this.canvas.width / i, o = i / z(this.puzzle.board).width;
		r.setTransform(a, 0, 0, a, 0, 0);
		let s = this.drag ? {
			vehicle: this.drag.vehicle,
			offset: this.drag.offset
		} : null;
		B(r, o, this.puzzle.board, e, t, n, this.colours(), {
			selected: this.selected,
			drag: s,
			letters: !1
		});
	}
	update() {
		let e = this.index;
		this.moves.textContent = `Moves: ${e}`;
		let t = this.shortest;
		this.shortestText.textContent = t === null ? "" : `Shortest: ${t} (proven)`, this.undoButton.disabled = this.index === 0, this.redoButton.disabled = this.index >= this.history.length - 1;
		let n = f(this.puzzle.board, this.state);
		if (this.board.classList.toggle("tj-solved", n), n && e > 0) {
			let n = t === null ? "" : e === t ? " That is the shortest possible." : ` ${e - t} more than the shortest.`;
			this.setStatus(`Out in ${e} moves.${n}`, !1);
		} else this.status.classList.contains("ag-error") || this.setStatus("", !1);
		this.animation === null && this.draw(this.state, this.state, 1);
	}
	setStatus(e, t) {
		this.status.textContent = e, this.status.classList.toggle("ag-error", t);
	}
	pickSolver() {
		let e = N.find((e) => e.id === this.solverPicker.value) ?? N[0];
		this.solverAbout.textContent = e.about;
	}
	async solve() {
		this.stopSolver();
		let e = ++this.solveRun, t = N.find((e) => e.id === this.solverPicker.value) ?? N[0], n = F(this.budget.input.value, 1, xt, bt);
		this.budget.input.value = String(n), this.restart(), this.solution = [], this.playButton.disabled = !0, this.solveButton.disabled = !0;
		let r;
		try {
			if (t.model && !this.loader.isLoaded(t.model)) {
				let n = (await this.loader.entry(t.model)).bytes;
				if (e !== this.solveRun) return;
				this.progress.textContent = `Loading the model (${Ae(n)})...`;
			}
			r = await P(t, this.loader);
		} catch (t) {
			if (e !== this.solveRun) return;
			this.solveButton.disabled = !1, this.progress.textContent = t instanceof Error ? t.message : String(t);
			return;
		}
		if (e !== this.solveRun) return;
		let i = t.create(this.adapter, n, r), a = () => {
			let e = performance.now(), t = null;
			for (; t === null && performance.now() - e < Ct;) t = i.run(wt);
			t === null ? (this.progress.textContent = `Examined ${i.positionsExamined.toLocaleString("en")} positions...`, this.solveFrame = requestAnimationFrame(a)) : (this.solveButton.disabled = !1, t.status === "solved" && (this.solution = t.moves, this.playButton.disabled = !1), this.progress.textContent = W(t, n, this.shortest));
		};
		this.solveFrame = requestAnimationFrame(a);
	}
	stopSolver() {
		this.solveRun += 1, cancelAnimationFrame(this.solveFrame), this.solveButton.disabled = !1, this.playButton.disabled = this.solution.length === 0;
	}
	playMoves(e) {
		if (e.length === 0) return;
		this.restart();
		let t = [this.state];
		for (let n of e) t.push(d(this.puzzle.board, t[t.length - 1], n));
		this.history = t, this.update(), this.playback.start(`Solution: ${e.length} moves`, t.length, {
			show: (e) => this.seek(e),
			step: yt
		}), E(this.board);
	}
	seek(e) {
		let t = this.state;
		this.index = e, this.animate(t, this.state, yt), this.update();
	}
};
function kt(e, t) {
	vt(e.ownerDocument);
	let n = new Ot(e, t);
	return { destroy: () => n.destroy() };
}
// src/games/traffic-jam.ts
var At = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), jt = Le(X, (e, t) => kt(e, t.modelBase ?? At));
export { jt as mount };
