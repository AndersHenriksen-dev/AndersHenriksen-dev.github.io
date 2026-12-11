import { a as e, i as t, r as n, t as r } from "./solver-C1OuLvC5.js";
import { t as i } from "./defineProperty-C0HyUsAO.js";
// src/learned/solvers.ts
function a(e, n) {
	let r = e.byName.get(n);
	return r.start * 4 + t.indexOf(r.direction);
}
function o(e, t, n) {
	return e.forward(t.encode(n));
}
function s(e, t, i) {
	let a = new n(e);
	return new r(e, t, (e, t) => t.map((e) => -o(i, a, e)));
}
var c = class {
	constructor(e, t, r) {
		i(this, "budget", void 0), i(this, "net", void 0), i(this, "game", void 0), i(this, "state", void 0), i(this, "moves", []), i(this, "result", null), i(this, "onExamine", null), i(this, "positionsExamined", 1), i(this, "lastExamined", void 0), this.budget = t, this.net = r, this.game = new n(e), this.state = this.game.start(), this.lastExamined = this.state;
	}
	watch(e) {
		this.onExamine = e, e(this.state);
	}
	run(e) {
		for (let t = 0; this.result === null && t < e; t++) this.step();
		return this.result;
	}
	step() {
		if (this.game.isSolved(this.state)) return this.finish("solved");
		let e = this.game.moves(this.state);
		if (e.length === 0) return this.finish("stuck");
		if (this.positionsExamined >= this.budget) return this.finish("budget");
		let t = this.net.forward(this.game.encode(this.state)), n = 0;
		for (let r = 1; r < e.length; r++) t[a(this.game, e[r])] > t[a(this.game, e[n])] && (n = r);
		this.state = this.game.apply(this.state, e[n]), this.moves.push(e[n]), this.positionsExamined += 1, this.lastExamined = this.state, this.onExamine?.(this.state);
	}
	finish(e) {
		this.result = {
			status: e,
			moves: e === "solved" ? [...this.moves] : [],
			positionsExamined: this.positionsExamined
		};
	}
};
function l(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var u = class {
	constructor(e, t, r, a, o) {
		i(this, "budget", void 0), i(this, "net", void 0), i(this, "exploration", void 0), i(this, "simulations", void 0), i(this, "game", void 0), i(this, "nodes", /* @__PURE__ */ new Map()), i(this, "start", void 0), i(this, "startKey", void 0), i(this, "examined", 0), i(this, "latest", null), i(this, "solution", null), i(this, "result", null), i(this, "current", null), i(this, "committed", []), i(this, "done", 0), i(this, "onExamine", null), this.budget = t, this.net = r, this.exploration = a, this.simulations = o, this.game = new n(e), this.start = this.game.start(), this.startKey = this.game.key(this.start);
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
	node(e, t = this.game.key(e)) {
		let n = this.nodes.get(t);
		if (n) return n;
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let r = this.game.moves(e), i = r.map((t) => this.game.apply(e, t)), o = this.game.isSolved(e), s = r.length, c = {
			state: e,
			moves: r,
			children: i,
			keys: i.map((e) => this.game.key(e)),
			prior: new Float64Array(s),
			visits: new Float64Array(s),
			valueSum: new Float64Array(s),
			value: +!!o,
			terminal: o || s === 0,
			dead: !o && s === 0
		};
		if (!c.terminal) {
			let { scores: t, logit: n } = this.net.forward(this.game.encode(e));
			c.prior = l(r.map((e) => t[a(this.game, e)])), c.value = 1 / (1 + Math.exp(-n));
		}
		return this.nodes.set(t, c), c;
	}
	isDead(e) {
		return this.nodes.get(e)?.dead ?? !1;
	}
	choose(e) {
		let t = 0;
		for (let n of e.visits) t += n;
		let n = Math.sqrt(t + 1), r = -1, i = -1e400;
		for (let t = 0; t < e.moves.length; t++) {
			if (this.isDead(e.keys[t])) continue;
			let a = (e.visits[t] > 0 ? e.valueSum[t] / e.visits[t] : e.value) + this.exploration * e.prior[t] * n / (1 + e.visits[t]);
			(r < 0 || a > i) && (r = t, i = a);
		}
		return r;
	}
	simulate(e) {
		let t = this.node(e), n = [], r = [];
		for (; !t.terminal;) {
			let e = this.choose(t);
			if (e < 0) {
				t.dead = !0;
				break;
			}
			n.push([t, e]);
			let i = t.keys[e];
			r.push(i);
			let a = this.nodes.has(i);
			if (t = this.node(t.children[e], i), !a) break;
		}
		t.terminal && !t.dead && this.solution === null && (this.solution = [...this.committed, ...r]);
		let i = t.dead ? 0 : t.value;
		for (let e = n.length - 1; e >= 0; e--) {
			let [t, r] = n[e];
			t.visits[r] += 1, t.valueSum[r] += i, !t.dead && t.keys.every((e) => this.isDead(e)) && (t.dead = !0);
		}
	}
	commit(e) {
		let t = this.node(e), n = -1;
		for (let e = 0; e < t.moves.length; e++) this.isDead(t.keys[e]) || (n < 0 || t.visits[e] > t.visits[n]) && (n = e);
		return n < 0 ? null : t.children[n];
	}
	movesThrough(e) {
		let t = this.start, n = [];
		for (let r of e) {
			let e = this.game.moves(t).find((e) => this.game.key(this.game.apply(t, e)) === r);
			n.push(e), t = this.game.apply(t, e);
		}
		return n;
	}
	run(t = 1e400) {
		if (this.result) return this.result;
		if (this.current === null) {
			if (e(this.game.board).length === 0) return this.finish("unsolvable");
			if (this.current = this.node(this.start).state, this.game.isSolved(this.current)) return this.finish("solved");
		}
		let n = this.examined + t, r = () => this.nodes.get(this.startKey);
		for (; this.solution === null && !r().dead && this.examined < this.budget;) {
			if (this.examined >= n) return null;
			this.simulate(this.current), this.done += 1;
			let e = this.node(this.current);
			if (this.solution !== null || this.done < this.simulations && !e.dead || this.examined >= this.budget) continue;
			let t = e.dead ? null : this.commit(this.current);
			t === null ? (this.current = r().state, this.committed = []) : (this.committed.push(this.game.key(t)), this.current = this.node(t).state), this.done = 0;
		}
		return this.solution === null ? this.finish(r().dead ? "unsolvable" : "budget") : this.finish("solved");
	}
	finish(e) {
		return this.result = {
			status: e,
			moves: e === "solved" ? this.movesThrough(this.solution ?? []) : [],
			positionsExamined: this.examined
		}, this.result;
	}
};
export { c as PolicyRun, u as ZeroRun, a as jumpSlot, s as learnedRun, o as valueLogit };
