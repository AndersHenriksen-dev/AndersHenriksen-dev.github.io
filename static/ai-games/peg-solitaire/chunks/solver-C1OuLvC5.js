import { t as e } from "./defineProperty-C0HyUsAO.js";
// src/peg/board.ts
var t = "udlr", n = {
	u: [-1, 0],
	d: [1, 0],
	l: [0, -1],
	r: [0, 1]
}, r = class extends Error {};
function i(e, t) {
	return `${String.fromCharCode(97 + t % e)}${Math.floor(t / e) + 1}`;
}
function a(e, r, a) {
	let o = [];
	return a.forEach((s, c) => {
		if (!s) return;
		let l = Math.floor(c / r), u = c % r;
		for (let s of t) {
			let [t, d] = n[s], f = l + 2 * t, p = u + 2 * d;
			if (f < 0 || f >= e || p < 0 || p >= r) continue;
			let m = (l + t) * r + u + d, h = f * r + p;
			a[m] && a[h] && o.push({
				start: c,
				over: m,
				land: h,
				direction: s,
				name: `${i(r, c)}-${i(r, h)}`
			});
		}
	}), o;
}
function o(e, t, n, r) {
	let i = [
		[
			!1,
			!1,
			!1
		],
		[
			!1,
			!0,
			!1
		],
		[
			!1,
			!1,
			!0
		],
		[
			!1,
			!0,
			!0
		]
	];
	e === t && i.push([
		!0,
		!1,
		!1
	], [
		!0,
		!0,
		!1
	], [
		!0,
		!1,
		!0
	], [
		!0,
		!0,
		!0
	]);
	let a = [];
	for (let [o, s, c] of i) {
		let i = [];
		for (let n = 0; n < e * t; n++) {
			let r = Math.floor(n / t), a = n % t;
			o && ([r, a] = [a, r]), s && (r = e - 1 - r), c && (a = t - 1 - a), i.push(r * t + a);
		}
		i.some((e, t) => n[t] !== n[e]) || (r === null || i[r] === r) && a.push(i);
	}
	return a;
}
function s(e, t, n, r, i, s = "") {
	return {
		rows: e,
		cols: t,
		holes: n,
		target: r,
		start: i,
		title: s,
		jumps: a(e, t, n),
		holeCells: n.flatMap((e, t) => e ? [t] : []),
		symmetries: o(e, t, n, r)
	};
}
function c(e, t = "") {
	let n = e.replace(/^\n+|\n+$/g, "").split(/\r?\n/).map((e) => e.trimEnd());
	if (n.length === 0 || n.every((e) => e === "")) throw new r("The board is empty.");
	let i = Math.max(...n.map((e) => e.length)), a = [], o = new Uint8Array(n.length * i), c = null;
	if (n.forEach((e, t) => {
		let n = e.padEnd(i, "-");
		for (let e = 0; e < i; e++) {
			let s = n[e], l = t * i + e;
			if (!"-.ox*".includes(s)) throw new r(`Unknown character "${s}" in row ${t + 1}.`);
			if (a.push(s !== "-"), (s === "o" || s === "*") && (o[l] = 1), s === "x" || s === "*") {
				if (c !== null) throw new r("A board has at most one target hole.");
				c = l;
			}
		}
	}), !a.some(Boolean)) throw new r("The board has no holes.");
	return s(n.length, i, a, c, o, t);
}
function l(e, t) {
	return e.jumps.filter((e) => t[e.start] === 1 && t[e.over] === 1 && t[e.land] === 0);
}
function u(e, t) {
	let n = e.slice();
	return n[t.start] = 0, n[t.over] = 0, n[t.land] = 1, n;
}
function d(e) {
	let t = 0;
	for (let n of e) t += n;
	return t;
}
function f(e, t) {
	return d(t) === 1 ? e.target === null || t[e.target] === 1 : !1;
}
function p(e, t) {
	let n = [
		0,
		0,
		0
	], r = [
		0,
		0,
		0
	];
	return t.forEach((t, i) => {
		if (!t) return;
		let a = Math.floor(i / e.cols), o = i % e.cols;
		n[(a + o) % 3] += 1, r[((a - o) % 3 + 3) % 3] += 1;
	}), [
		(n[0] + n[1]) % 2,
		(n[1] + n[2]) % 2,
		(r[0] + r[1]) % 2,
		(r[1] + r[2]) % 2
	].join("");
}
function m(e) {
	let t = e.target === null ? e.holeCells : [e.target], n = p(e, e.start);
	return t.filter((t) => {
		let r = new Uint8Array(e.rows * e.cols);
		return r[t] = 1, p(e, r) === n;
	});
}
var h = class {
	constructor(t) {
		e(this, "board", void 0), e(this, "byName", void 0), this.board = t, this.byName = new Map(t.jumps.map((e) => [e.name, e]));
	}
	start() {
		return this.board.start.slice();
	}
	moves(e) {
		return l(this.board, e).map((e) => e.name);
	}
	apply(e, t) {
		let n = this.byName.get(t);
		if (!n) throw Error(`No jump called ${t}.`);
		return u(e, n);
	}
	isSolved(e) {
		return f(this.board, e);
	}
	key(e) {
		let t = null;
		for (let n of this.board.symmetries) {
			let r = new Uint8Array(e.length);
			for (let t = 0; t < e.length; t++) e[t] && (r[n[t]] = 1);
			let i = r.join("");
			(t === null || i < t) && (t = i);
		}
		return t ?? e.join("");
	}
	encode(e) {
		let { rows: t, cols: n, holeCells: r, target: i } = this.board, a = t * n, o = new Float32Array(5 * a);
		for (let t of r) o[t] = 1, o[(e[t] ? 1 : 2) * a + t] = 1, i === null && (o[4 * a + t] = 1);
		return i !== null && (o[3 * a + i] = 1), {
			channels: 5,
			rows: t,
			cols: n,
			data: o
		};
	}
};
// src/peg/solver.ts
function g(e) {
	if (e.target === null) return null;
	let t = (Math.sqrt(5) - 1) / 2, n = Math.floor(e.target / e.cols), r = e.target % e.cols, i = [];
	for (let a = 0; a < e.rows * e.cols; a++) {
		let o = Math.floor(a / e.cols), s = a % e.cols;
		i.push(t ** (Math.abs(o - n) + Math.abs(s - r)));
	}
	return i;
}
function _(e, t) {
	let n = 0;
	for (let r = 0; r < t.length; r++) t[r] && (n += e[r]);
	return n < .999999999;
}
function v(e) {
	let t = [];
	for (let n = 0; n < e.rows * e.cols; n++) {
		let r = Math.floor(n / e.cols), i = n % e.cols, a = [];
		for (let [t, n] of [
			[-1, 0],
			[1, 0],
			[0, -1],
			[0, 1]
		]) {
			let o = r + t, s = i + n;
			o >= 0 && o < e.rows && s >= 0 && s < e.cols && e.holes[o * e.cols + s] && a.push(o * e.cols + s);
		}
		t.push(a);
	}
	return t;
}
function y(e) {
	let t = v(e), [n, r] = e.target === null ? [e.rows - 1, e.cols - 1] : [2 * Math.floor(e.target / e.cols), 2 * (e.target % e.cols)], i = [];
	for (let t = 0; t < e.rows * e.cols; t++) i.push(Math.abs(2 * Math.floor(t / e.cols) - n) + Math.abs(2 * (t % e.cols) - r));
	let a = (e) => {
		let n = 0, r = 0;
		for (let a = 0; a < e.length; a++) e[a] && (r += i[a], t[a].some((t) => e[t]) || (n += 1));
		return 16 * n + r;
	};
	return (e, t) => t.map(a);
}
var b = class {
	constructor(t, n, r) {
		e(this, "board", void 0), e(this, "budget", void 0), e(this, "order", void 0), e(this, "game", void 0), e(this, "weights", void 0), e(this, "seen", /* @__PURE__ */ new Set()), e(this, "stack", []), e(this, "path", []), e(this, "watchers", []), e(this, "result", null), e(this, "started", !1), e(this, "positionsExamined", 0), e(this, "lastExamined", null), this.board = t, this.budget = n, this.order = r, this.game = new h(t), this.weights = g(t);
	}
	watch(e) {
		this.watchers.push(e);
	}
	childrenOf(e) {
		let t = this.game.moves(e).map((t) => [t, this.game.apply(e, t)]), n = this.weights;
		if (n !== null && (t = t.filter(([, e]) => !_(n, e))), t.length < 2) return t;
		let r = this.order(e, t.map(([, e]) => e));
		return t.map((e, t) => t).sort((e, t) => r[e] - r[t] || e - t).map((e) => t[e]);
	}
	examine(e) {
		this.positionsExamined += 1, this.lastExamined = e;
		for (let t of this.watchers) t(e);
	}
	end(e, t = []) {
		return this.result = {
			status: e,
			moves: t,
			positionsExamined: this.positionsExamined
		}, this.result;
	}
	run(e) {
		if (this.result) return this.result;
		if (!this.started) {
			if (this.started = !0, m(this.board).length === 0) return this.end("unsolvable");
			let t = this.game.start();
			if (this.examine(t), this.game.isSolved(t)) return this.end("solved");
			this.seen.add(this.game.key(t)), this.stack.push({
				children: this.childrenOf(t),
				cursor: 0
			}), --e;
		}
		let t = 0;
		for (; this.stack.length;) {
			let n = this.stack[this.stack.length - 1];
			if (n.cursor === n.children.length) {
				this.stack.pop(), this.path.pop();
				continue;
			}
			let [r, i] = n.children[n.cursor];
			n.cursor += 1;
			let a = this.game.key(i);
			if (!this.seen.has(a)) {
				if (this.positionsExamined >= this.budget) return this.end("budget");
				if (t >= e) return --n.cursor, null;
				if (this.seen.add(a), this.examine(i), t += 1, this.path.push(r), this.game.isSolved(i)) return this.end("solved", [...this.path]);
				this.stack.push({
					children: this.childrenOf(i),
					cursor: 0
				});
			}
		}
		return this.end("unsolvable");
	}
};
function x(e, t) {
	return new b(e, t, y(e));
}
export { m as a, c, t as i, d as l, x as n, l as o, h as r, s, b as t };
