import { t as e } from "./chunks/defineProperty-C0HyUsAO.js";
// ../shared/levels/race.xsb?raw
var t = "; Race levels: held-out generated levels where classical A* runs out of its budget and the learned heuristic\n; does not. Written by `learned race-levels` from the benchmark results; do not edit by hand.\n\n; Race 1\n; crowded tier, seed 1000005: classical A* uses all 5000 positions, the learned heuristic solves it in 25 (24 pushes)\n##############\n#         .  #\n# $##*#  ..###\n#  ## #*$#.###\n# .          #\n# $      #$###\n#      $ #@#\n# . ###  #$#\n#.$ #### # #\n#   #### # #\n#.       # #\n# $ ###    #\n#        ###\n##########\n\n; Race 2\n; crowded tier, seed 1000006: classical A* uses all 5000 positions, the learned heuristic solves it in 31 (21 pushes)\n     #########\n     #       #\n #####$#$#$# #\n #   . . .   #\n##$#######   #\n# .#####   # #\n#   ####     #\n# $ ###   .  #\n#   ###  .   #\n#  .#   $ $  #\n#   #$##  @# #\n# # #.##$# * #\n#    .     # #\n##############\n\n; Race 3\n; crowded tier, seed 1000100: classical A* uses all 5000 positions, the learned heuristic solves it in 33 (32 pushes)\n    ###    ###\n##### ###### #\n# $     .  # #\n# . $ ###### #\n# $#  ###### #\n#    .###### #\n# *$# ##     #\n#.  # $     .#\n#.$ . $      #\n#     #  .   #\n# ###$########\n# ###@$      #\n#   .       ##\n#############\n\n; Race 4\n; crowded tier, seed 1000085: classical A* uses all 5000 positions, the learned heuristic solves it in 38 (22 pushes)\n############\n#  ##      #\n# .## ###  #\n#     ###  ###\n# $######   .#\n#    ####  # #\n# *$.####  # #\n#  .$   . $  #\n#   ####   #$#\n# ######     #\n# .  $@$   $ #\n# ######  .  #\n#     $. .   #\n##############\n\n; Race 5\n; crowded tier, seed 1000125: classical A* uses all 5000 positions, the learned heuristic solves it in 51 (30 pushes)\n #############\n #    .      #\n## $         #\n# . $  *.$   #\n#            #\n#       $ $..#\n# #. $.$    ##\n#   .      ##\n#### ###.  #\n   # ### # #\n   ##### #$#\n     #   $@#\n     #   ###\n     #####\n\n; Race 6\n; crowded tier, seed 1000156: classical A* uses all 5000 positions, the learned heuristic solves it in 74 (24 pushes)\n##############\n#        #   #\n#    $ $.$   #\n# # .##.### ##\n#    ## ###$#\n# #  ## ### ##\n# # ###.# .* #\n# #.   $$    #\n# # ### # #  #\n#          $.#\n######  .    #\n     ##  $@$ #\n     #      .#\n     #########\n\n; Race 7\n; crowded tier, seed 1000043: classical A* uses all 5000 positions, the learned heuristic solves it in 87 (29 pushes)\n###########\n#.        ####\n#.$          #\n#  #   $ $ $ #\n#  #  ..  .  #\n##*$ $  $   ##\n #@#..  .   ##\n #### $      #\n    ##.   #  #\n     # ##$#  #\n     # ## #  #\n     #       #\n     ####    #\n        ######\n\n; Race 8\n; large tier, seed 1000159: classical A* uses all 5000 positions, the learned heuristic solves it in 288 (22 pushes)\n############\n#          #\n#   $. $@  #\n#* #  # $  #\n# $#. $.  .#\n# .#####  ##\n## ###   .#\n # ##### ###\n## ##  $   #\n#.    $    #\n############\n", n = { levels: [
	{
		xsb: "##############\n#         .  #\n# $##*#  ..###\n#  ## #*$#.###\n# .          #\n# $      #$###\n#      $ #@#\n# . ###  #$#\n#.$ #### # #\n#   #### # #\n#.       # #\n# $ ###    #\n#        ###\n##########",
		pushes: 24,
		proven: !0,
		lower_bound: 24
	},
	{
		xsb: "     #########\n     #       #\n #####$#$#$# #\n #   . . .   #\n##$#######   #\n# .#####   # #\n#   ####     #\n# $ ###   .  #\n#   ###  .   #\n#  .#   $ $  #\n#   #$##  @# #\n# # #.##$# * #\n#    .     # #\n##############",
		pushes: 19,
		proven: !0,
		lower_bound: 19
	},
	{
		xsb: "    ###    ###\n##### ###### #\n# $     .  # #\n# . $ ###### #\n# $#  ###### #\n#    .###### #\n# *$# ##     #\n#.  # $     .#\n#.$ . $      #\n#     #  .   #\n# ###$########\n# ###@$      #\n#   .       ##\n#############",
		pushes: 32,
		proven: !0,
		lower_bound: 32
	},
	{
		xsb: "############\n#  ##      #\n# .## ###  #\n#     ###  ###\n# $######   .#\n#    ####  # #\n# *$.####  # #\n#  .$   . $  #\n#   ####   #$#\n# ######     #\n# .  $@$   $ #\n# ######  .  #\n#     $. .   #\n##############",
		pushes: 22,
		proven: !0,
		lower_bound: 22
	},
	{
		xsb: " #############\n #    .      #\n## $         #\n# . $  *.$   #\n#            #\n#       $ $..#\n# #. $.$    ##\n#   .      ##\n#### ###.  #\n   # ### # #\n   ##### #$#\n     #   $@#\n     #   ###\n     #####",
		pushes: 30,
		proven: !1,
		lower_bound: 28
	},
	{
		xsb: "##############\n#        #   #\n#    $ $.$   #\n# # .##.### ##\n#    ## ###$#\n# #  ## ### ##\n# # ###.# .* #\n# #.   $$    #\n# # ### # #  #\n#          $.#\n######  .    #\n     ##  $@$ #\n     #      .#\n     #########",
		pushes: 22,
		proven: !0,
		lower_bound: 22
	},
	{
		xsb: "###########\n#.        ####\n#.$          #\n#  #   $ $ $ #\n#  #  ..  .  #\n##*$ $  $   ##\n #@#..  .   ##\n #### $      #\n    ##.   #  #\n     # ##$#  #\n     # ## #  #\n     #       #\n     ####    #\n        ######",
		pushes: 29,
		proven: !1,
		lower_bound: 25
	},
	{
		xsb: "############\n#          #\n#   $. $@  #\n#* #  # $  #\n# $#. $.  .#\n# .#####  ##\n## ###   .#\n # ##### ###\n## ##  $   #\n#.    $    #\n############",
		pushes: 22,
		proven: !1,
		lower_bound: 18
	}
] }, r = "; Showcase levels for the sokoban-solvers lab. All original: the first six are hand-made teaching levels, the rest\n; come from the lab's own generator with the settings noted under each title. Ordered from easiest to hardest for the\n; classical solver.\n\n; First push\n#######\n#@ $ .#\n#######\n\n; Mind the corner\n ######\n #    #\n## $  #\n#@  # #\n# .   #\n#######\n\n; Round the pillar\n #######\n #  .  #\n##$# # #\n#  @   #\n#      #\n########\n\n; Two boxes, one door\n#########\n#.  #  .#\n#   #   #\n# $   $ #\n#   @   #\n#########\n\n; Side by side\n #######\n #  .  #\n## $$  #\n#   .  #\n#  @   #\n########\n\n; Swap places\n #######\n #. @ .#\n # $ $ #\n ## # ##\n  #   #\n  #####\n\n; Crossroads\n; Generated: 10x10, 4 boxes, 38 floor cells, turn chance 0.5, 1500 pulls, seed 100\n########\n#. .   #\n#    $##\n#  $  ###\n# ##  # #\n#@$  $ .#\n# .     #\n# ##### #\n# #   # #\n###   ###\n\n; Back rooms\n; Generated: 11x11, 5 boxes, 48 floor cells, turn chance 0.5, 2000 pulls, seed 136\n   #######\n   #  .  #\n   # ##  #\n#### ##  #\n#@$ .## .##\n# ### $   #\n# ### $ $ #\n#.       ##\n# $   ##.#\n# ###    #\n### ######\n\n; Warehouse\n; Generated: 13x11, 6 boxes, 60 floor cells, turn chance 0.45, 3000 pulls, seed 4610\n ############\n #          #\n # ##.$  $. #\n #      $   #\n ##### #    #\n     #     .#\n     # #    #\n    ##$* .# #\n    #@$.    #\n    ####    #\n       ######\n\n; Long gallery\n; Generated: 11x11, 5 boxes, 48 floor cells, turn chance 0.5, 2000 pulls, seed 2764\n###########\n#       . #\n# $ $  $@ #\n##      $.#\n ###$#  . #\n  ##      #\n  #  ..   #\n  ####### #\n       ## #\n       #  #\n       ####\n\n; The long haul\n; Generated: 13x11, 6 boxes, 60 floor cells, turn chance 0.45, 3000 pulls, seed 4357\n#############\n#     .     #\n# ## $..  . #\n# ## #.#  $ #\n# ##   ##.$@#\n# $  $ ##   #\n##### ### $ #\n   #  # # # #\n   #  # # # #\n   #  # #   #\n   #### #####\n", i = class {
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
}, a = [
	"u",
	"d",
	"l",
	"r"
];
function o(e, t) {
	switch (t) {
		case "u": return -e.width;
		case "d": return e.width;
		case "l": return -1;
		case "r": return 1;
	}
}
function s(e, t, n) {
	let r = /* @__PURE__ */ new Set([n]), i = [n];
	for (; i.length;) {
		let n = i.pop();
		for (let s of a) {
			let a = n + o(e, s);
			r.has(a) || e.walls[a] || t.has(a) || (r.add(a), i.push(a));
		}
	}
	return r;
}
var c = class {
	constructor(t) {
		e(this, "level", void 0), e(this, "stamp", void 0), e(this, "box", void 0), e(this, "stack", void 0), e(this, "steps", void 0), e(this, "fills", 0), e(this, "smallest", 0), this.level = t;
		let n = t.width * t.height;
		this.stamp = new Uint32Array(n), this.box = new Uint32Array(n), this.stack = new Int32Array(n), this.steps = a.map((e) => o(t, e));
	}
	fill(e, t) {
		this.fills === 0xffffffff && (this.stamp.fill(0), this.box.fill(0), this.fills = 0);
		let n = ++this.fills, { stamp: r, box: i, stack: a, steps: o } = this, s = this.level.walls;
		for (let t of e) i[t] = n;
		r[t] = n, a[0] = t;
		let c = 1, l = t;
		for (; c > 0;) {
			let e = a[--c];
			for (let t of o) {
				let o = e + t;
				r[o] !== n && !s[o] && i[o] !== n && (r[o] = n, a[c++] = o, o < l && (l = o));
			}
		}
		return this.smallest = l, this;
	}
	has(e) {
		return this.stamp[e] === this.fills;
	}
	hasBox(e) {
		return this.box[e] === this.fills;
	}
};
function l(e, t, n) {
	let r = o(e, n), i = t.player + r;
	if (e.walls[i]) return null;
	if (!t.boxes.includes(i)) return {
		state: {
			player: i,
			boxes: t.boxes
		},
		pushed: !1
	};
	let a = i + r;
	return e.walls[a] || t.boxes.includes(a) ? null : {
		state: {
			player: i,
			boxes: t.boxes.map((e) => e === i ? a : e).sort((e, t) => e - t)
		},
		pushed: !0
	};
}
function u(e, t) {
	return t.boxes.every((t) => e.goals[t] === 1);
}
function d(e) {
	return e === "u" || e === "d" || e === "l" || e === "r";
}
// src/sokoban/generator.ts
function f(e, t, n, r, i) {
	let a = Math.floor(t / 2), o = Math.floor(e / 2), s = /* @__PURE__ */ new Set([a * e + o]), c = [
		[-1, 0],
		[1, 0],
		[0, -1],
		[0, 1]
	], [l, u] = c[i.below(4)];
	for (let d = 0; d < n * 20 && !(s.size >= n); d++) i.next() < r && ([l, u] = c[i.below(4)]), a + l >= 1 && a + l <= t - 2 && o + u >= 1 && o + u <= e - 2 ? (a += l, o += u, s.add(a * e + o)) : [l, u] = c[i.below(4)];
	return [...s].sort((e, t) => e - t);
}
function p(e, t, n) {
	let r = [];
	for (let i = 0; i < t; i++) r.push(e.splice(n.below(e.length), 1)[0]);
	return r;
}
function m(e, t, n) {
	let r = new Set(t), i = s(e, r, n), c = [], l = t.map((e, t) => [t, e]).sort((e, t) => e[1] - t[1]);
	for (let [t, n] of l) for (let s of a) {
		let a = o(e, s);
		i.has(n + a) && !e.walls[n + 2 * a] && !r.has(n + 2 * a) && c.push([t, a]);
	}
	return c;
}
function h(e, t, n) {
	return Math.abs(Math.floor(t / e) - Math.floor(n / e)) + Math.abs(t % e - n % e);
}
function g(e, t, n, r, i) {
	let a = [...t], o = [], s = {
		player: n,
		boxes: [...a].sort((e, t) => e - t)
	}, c = 0, l = 0, u = -1;
	for (let d = 0; d < r; d++) {
		let r = m(e, a, n);
		if (!r.length) {
			let e = o.pop();
			if (e === void 0) break;
			[a, n, l, u] = e;
			continue;
		}
		o.push([
			[...a],
			n,
			l,
			u
		]);
		let [d, f] = r[i.below(r.length)];
		d !== u && (l += 1, u = d), n = a[d] + 2 * f, a[d] += f;
		let p = 0;
		a.forEach((n, r) => p += h(e.width, n, t[r]));
		let g = Math.min(l, 2 * t.length) * p;
		g > c && (s = {
			player: n,
			boxes: [...a].sort((e, t) => e - t)
		}, c = g);
	}
	return s;
}
function _(e, t, n) {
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
function v(e) {
	let { width: t, height: n } = e, r = e.attempts ?? 50, a = new i(e.seed);
	for (let i = 0; i < r; i++) {
		let r = f(t, n, e.floorCells, e.turnChance, a);
		if (r.length < e.boxes + 3) continue;
		let i = [...r], o = p(i, e.boxes, a), s = i[a.below(i.length)], c = new Uint8Array(t * n);
		for (let e of o) c[e] = 1;
		let l = new Uint8Array(t * n);
		for (let e of r) l[e] = 1;
		let d = {
			width: t,
			height: n,
			walls: _(t, n, r),
			goals: c,
			inside: l,
			title: ""
		}, m = g(d, o, s, e.pulls, a);
		if (!u(d, m)) return {
			level: d,
			start: m
		};
	}
	throw Error(`No usable level in ${r} attempts with these settings.`);
}
// src/sokoban/level.ts
var y = class extends Error {
	constructor(t, n) {
		super(n), e(this, "code", void 0), this.code = t;
	}
}, b = /* @__PURE__ */ new Set([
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
function x(e) {
	let t = e.split("\n").map((e) => e.replace(/\r$/, ""));
	for (; t.length && !t[0].trim();) t.shift();
	for (; t.length && !t[t.length - 1].trim();) t.pop();
	if (!t.length) throw new y("empty", "The level has no rows.");
	let n = Math.max(...t.map((e) => e.length));
	return t.map((e) => e.padEnd(n, " "));
}
function ee(e, t) {
	let n = e.length, r = e[0].length, i = new Uint8Array(r * n);
	i[t] = 1;
	let a = [t];
	for (; a.length;) {
		let t = a.pop(), o = Math.floor(t / r), s = t % r;
		if (o === 0 || o === n - 1 || s === 0 || s === r - 1) throw new y("not-enclosed", "The player can walk off the board: the walls do not close.");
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
function S(e, t = "") {
	let n = x(e), r = n[0].length, i = n.length, a = r * i, o = new Uint8Array(a), s = new Uint8Array(a), c = [], l = [], u = 0;
	if (n.forEach((e, t) => {
		[...e].forEach((e, n) => {
			let i = t * r + n;
			if (!b.has(e)) throw new y("unknown-char", `Unknown character "${e}" at row ${t + 1}, column ${n + 1}.`);
			e === "#" && (o[i] = 1), (e === "." || e === "*" || e === "+") && (s[i] = 1, u += 1), (e === "$" || e === "*") && c.push(i), (e === "@" || e === "+") && l.push(i);
		});
	}), !l.length) throw new y("no-player", "The level has no player.");
	if (l.length > 1) throw new y("multiple-players", `The level has ${l.length} players.`);
	if (!c.length) throw new y("no-boxes", "The level has no boxes.");
	if (c.length !== u) throw new y("box-goal-mismatch", `The level has ${c.length} boxes and ${u} goals.`);
	let d = ee(n, l[0]);
	for (let e = 0; e < a; e++) if ((s[e] || c.includes(e)) && !d[e]) throw new y("outside-object", "A box or goal is outside the walls the player can reach.");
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
function te(e, t) {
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
function C(e) {
	let t = [], n = [], r = "";
	for (let i of [...e.split("\n").map((e) => e.replace(/\r$/, "")), ""]) if (i.startsWith(";")) !n.length && !r && (r = i.slice(1).trim());
	else if (i.trim()) n.push(i);
	else if (n.length) {
		try {
			t.push(S(n.join("\n"), r));
		} catch (e) {
			throw e instanceof y ? new y(e.code, `Level ${t.length + 1} "${r}": ${e.message}`) : e;
		}
		n = [], r = "";
	} else r = "";
	return t;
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
var ne = 0;
function E(e) {
	return ne += 1, `${e}-${ne}`;
}
function D(e, t, n, r) {
	let i = E("ag-field"), a = w("input", {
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
	let n = E("ag-check"), r = w("input", {
		id: n,
		type: "checkbox"
	});
	return r.checked = t, {
		wrap: w("div", { class: "ag-check" }, r, w("label", { for: n }, e)),
		input: r
	};
}
function O(e, ...t) {
	return w("section", { class: "ag-panel" }, w("h3", { class: "ag-panel-title" }, e), ...t);
}
function ie(e, t) {
	return w("div", { class: "ag-stat" }, w("strong", {}, e), w("span", {}, t));
}
function k(e, ...t) {
	return w("figure", { class: "ag-figure" }, w("h4", { class: "ag-figure-title" }, e), ...t);
}
function ae(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// src/shell/compat.ts
function oe(e) {
	if (e === void 0) return 0;
	if (typeof e == "number") return e;
	if (Symbol.iterator in Object(e)) {
		for (let t of e) return oe(t);
		return 0;
	}
	return e.x ?? 0;
}
function se(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(oe(a), Math.abs(r) / 2, Math.abs(i) / 2));
	e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function ce() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, t, n, r, i) {
		se(this, e, t, n, r, i);
	});
}
// src/shell/theme.ts
var le = "#3b74b8", ue = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": le,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": le,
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
function pe(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function me(e) {
	pe(e, "base", fe);
}
// src/shell/mount.ts
var A = /* @__PURE__ */ new WeakMap();
function he(e, t) {
	let n = (e, n = {}) => {
		let r = A.get(e);
		if (r) return r;
		ce(), me(e.ownerDocument);
		let i;
		try {
			i = t(e, n);
		} catch (t) {
			throw ge(e, t), t;
		}
		let a = { destroy: () => {
			i.destroy(), A.delete(e);
		} };
		return A.set(e, a), a;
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
	for (let n of t.querySelectorAll(".ai-game")) if (A.has(n) && _e(n)) return n === e;
	return !1;
}
// src/shell/page.ts
function ye(e, t) {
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
function be(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/shell/replay.ts
var xe = 8e3, Se = 90, Ce = 30, j = [
	.125,
	.25,
	.5,
	1,
	2,
	4
], we = j.indexOf(1), Te = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function Ee(e) {
	return Math.min(Se, Math.max(Ce, xe / Math.max(1, e)));
}
function De(e) {
	return `${e === .125 ? "⅛" : String(e)}×`;
}
var Oe = class {
	constructor(t, n) {
		e(this, "frames", void 0), e(this, "options", void 0), e(this, "current", 0), e(this, "shown", -1), e(this, "speedIndex", we), e(this, "cancel", null), e(this, "anchor", {
			index: 0,
			time: null
		}), e(this, "step", void 0), e(this, "schedule", void 0), e(this, "now", void 0), this.frames = t, this.options = n, this.step = n.step ?? Ee(t - 1), this.schedule = n.schedule ?? Te, this.now = n.now ?? (() => performance.now());
	}
	get index() {
		return this.current;
	}
	get playing() {
		return this.cancel !== null;
	}
	get speed() {
		return j[this.speedIndex];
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
		return this.speedIndex === j.length - 1;
	}
	get slowest() {
		return this.speedIndex === 0;
	}
	stop() {
		this.halt();
	}
	setSpeed(e) {
		let t = Math.max(0, Math.min(j.length - 1, e));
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
}, ke = class {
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
		let i = new Oe(t, {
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
		e && (this.position.textContent = `${this.unit} ${e.index} of ${e.frames - 1}`, this.playButton.textContent = e.playing ? "Pause" : e.atEnd ? "Play again" : "Play", this.back.disabled = e.atStart, this.next.disabled = e.atEnd, this.slower.disabled = e.slowest, this.faster.disabled = e.fastest, this.speed.textContent = De(e.speed));
	}
}, Ae = [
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
], M = {
	terrain: "empty",
	goal: !1,
	thing: "none"
}, N = class t {
	constructor(t, n, r) {
		e(this, "width", void 0), e(this, "height", void 0), e(this, "cells", void 0), this.width = t, this.height = n, this.cells = r;
	}
	static room(e, n) {
		let r = [];
		for (let t = 0; t < n; t++) for (let i = 0; i < e; i++) {
			let a = t === 0 || i === 0 || t === n - 1 || i === e - 1;
			r.push({
				terrain: a ? "wall" : "floor",
				goal: !1,
				thing: "none"
			});
		}
		return new t(e, n, r);
	}
	static fromPuzzle({ level: e, start: n }) {
		let r = new Set(n.boxes), i = [];
		for (let t = 0; t < e.width * e.height; t++) {
			let a = e.walls[t] ? "wall" : e.inside[t] ? "floor" : "empty", o = r.has(t) ? "box" : t === n.player ? "player" : "none";
			i.push({
				terrain: a,
				goal: e.goals[t] === 1,
				thing: o
			});
		}
		return new t(e.width, e.height, i);
	}
	cell(e) {
		return this.cells[e] ?? M;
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
				r = M;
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
		for (let r = 0; r < t; r++) for (let t = 0; t < e; t++) n.push(r < this.height && t < this.width ? this.cell(r * this.width + t) : M);
		this.width = e, this.height = t, this.cells = n;
	}
	toText() {
		let e = [];
		for (let t = 0; t < this.height; t++) {
			let n = "";
			for (let e = 0; e < this.width; e++) n += je(this.cell(t * this.width + e));
			e.push(n.trimEnd());
		}
		return e.join("\n");
	}
	validate(e = "") {
		try {
			return {
				ok: !0,
				puzzle: S(this.toText(), e)
			};
		} catch (e) {
			return e instanceof y ? {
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
function je({ terrain: e, goal: t, thing: n }) {
	return e === "wall" ? "#" : e === "empty" ? " " : n === "box" ? t ? "*" : "$" : n === "player" ? t ? "+" : "@" : t ? "." : " ";
}
// src/lab/numbers.ts
function P(e, t, n, r) {
	let i = Number.parseInt(e.trim(), 10);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
// src/lab/editor-panel.ts
var Me = "Your own level", Ne = 2e4;
function Pe(e) {
	if (e.length > 2e4) throw new y("too-large", `The text is over ${Ne.toLocaleString("en")} characters.`);
	let t = C(e)[0];
	if (t === void 0) throw new y("empty", "The level has no rows.");
	if (t.level.width > 50 || t.level.height > 50) throw new y("too-large", "Levels can be at most 50 by 50 cells.");
	return t;
}
var Fe = class {
	constructor(t) {
		e(this, "host", void 0), e(this, "element", void 0), e(this, "grid", N.room(8, 8)), e(this, "tool", "wall"), e(this, "title", Me), e(this, "validation", this.grid.validate()), e(this, "toolButtons", /* @__PURE__ */ new Map()), e(this, "width", void 0), e(this, "height", void 0), e(this, "status", void 0), e(this, "playButton", void 0), e(this, "text", void 0), e(this, "textMessage", void 0), this.host = t;
		let n = w("div", {
			class: "sl-tools",
			role: "group",
			"aria-label": "Tools"
		});
		for (let { id: e, name: t } of Ae) {
			let r = T(t, () => this.selectTool(e), { class: "ag-button sl-tool" });
			this.toolButtons.set(e, r), n.append(r);
		}
		let r = D("Width", 8, 5, 20), i = D("Height", 8, 5, 20);
		this.width = r.input, this.height = i.input;
		for (let e of [this.width, this.height]) e.addEventListener("change", () => this.resize());
		this.status = w("p", {
			class: "sl-message",
			"aria-live": "polite"
		}), this.playButton = T("Play this level", () => this.play(), { class: "ag-button ag-primary" });
		let a = E("sl-xsb");
		this.text = w("textarea", {
			id: a,
			class: "sl-xsb",
			rows: "8",
			spellcheck: "false",
			autocomplete: "off"
		}), this.textMessage = w("p", { class: "sl-message" }), this.element = O("Edit", n, w("div", { class: "ag-fields" }, r.wrap, i.wrap), w("div", { class: "ag-row" }, T("Clear", () => this.clear())), this.status, w("div", { class: "ag-row" }, this.playButton, T("Cancel", () => this.host.cancel())), w("label", {
			for: a,
			class: "sl-xsb-label"
		}, "XSB text"), this.text, w("div", { class: "ag-row" }, T("Export to text", () => this.exportText()), T("Import from text", () => this.importText())), this.textMessage), this.selectTool(this.tool);
	}
	start(e, t = Me) {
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
		this.grid.resize(P(this.width.value, 5, e, this.grid.width), P(this.height.value, 5, e, this.grid.height)), this.syncSize(), this.changed();
	}
	clear() {
		this.start(N.room(this.grid.width, this.grid.height));
	}
	changed() {
		this.validation = this.grid.validate(this.title);
		let e = this.validation.ok ? `Ready to play with ${this.validation.puzzle.start.boxes.length} boxes.` : `Not playable yet: ${this.validation.message}`;
		this.status.textContent !== e && (this.status.textContent = e), this.status.classList.toggle("ag-error", !this.validation.ok), this.playButton.disabled = !this.validation.ok, this.host.show(this.grid);
	}
	play() {
		this.validation.ok && this.host.play(this.validation.puzzle);
	}
	exportText() {
		let { validation: e } = this;
		this.text.value = e.ok ? te(e.puzzle.level, e.puzzle.start) : this.grid.toText();
	}
	importText() {
		try {
			let e = Pe(this.text.value);
			this.start(N.fromPuzzle(e), e.level.title || "Your own level"), this.textMessage.textContent = "Imported.", this.textMessage.classList.remove("ag-error");
		} catch (e) {
			let t = `Could not import: ${e instanceof Error ? e.message : String(e)}`;
			this.textMessage.textContent = t, this.textMessage.classList.add("ag-error"), this.host.announce(t);
		}
	}
}, F = {
	width: 12,
	height: 12,
	boxes: 5,
	seed: 3,
	floorShare: .45,
	turnChance: .4,
	pulls: 1500
}, Ie = [5, 20], I = [1, 10], Le = 2 ** 31 - 1;
function Re(e, t, n, r) {
	return {
		width: e,
		height: t,
		boxes: n,
		floorCells: Math.round((e - 2) * (t - 2) * F.floorShare),
		turnChance: F.turnChance,
		pulls: F.pulls,
		seed: r
	};
}
function ze(e, t) {
	let n = F, [r, i] = Ie, a = D("Width", n.width, r, i), o = D("Height", n.height, r, i), s = D("Boxes", n.boxes, I[0], I[1]), c = D("Seed", n.seed, 0, Le), l = w("p", { class: "sl-message" }), u = T("Random seed", () => {
		c.input.value = String(Math.floor(Math.random() * Le));
	}), d = T("Generate", () => {
		let u = P(a.input.value, r, i, n.width), d = P(o.input.value, r, i, n.height), f = P(s.input.value, I[0], I[1], n.boxes), p = P(c.input.value, 0, Le, n.seed);
		a.input.value = String(u), o.input.value = String(d), s.input.value = String(f), c.input.value = String(p);
		try {
			let t = v(Re(u, d, f, p));
			t.level.title = `Generated ${u} by ${d}, ${f} boxes, seed ${p}`, l.textContent = "", l.classList.remove("ag-error"), e(t);
		} catch (e) {
			let n = `Could not generate a level: ${e instanceof Error ? e.message : String(e)}`;
			l.textContent = n, l.classList.add("ag-error"), t(n);
		}
	}, { class: "ag-button ag-primary" });
	return O("Generate", w("div", { class: "ag-fields" }, a.wrap, o.wrap, s.wrap, c.wrap), w("div", { class: "ag-row" }, d, u), l);
}
// src/lab/keys.ts
var Be = {
	ArrowUp: "u",
	ArrowDown: "d",
	ArrowLeft: "l",
	ArrowRight: "r",
	w: "u",
	s: "d",
	a: "l",
	d: "r"
};
function Ve(e, t = !1) {
	if (t) return null;
	let n = e.length === 1 ? e.toLowerCase() : e, r = Be[n];
	return r ? {
		kind: "move",
		direction: r
	} : n === "z" || e === "Backspace" ? { kind: "undo" } : n === "y" ? { kind: "redo" } : n === "r" ? { kind: "restart" } : null;
}
// src/lab/picker.ts
var He = class {
	constructor(t, n) {
		e(this, "titles", void 0), e(this, "element", void 0), e(this, "select", void 0), e(this, "custom", void 0), e(this, "previous", void 0), e(this, "next", void 0), e(this, "index", 0), this.titles = t;
		let r = E("sl-level");
		this.custom = w("option", {
			value: "-1",
			disabled: ""
		}, "Your own level"), this.select = w("select", {
			id: r,
			class: "ag-select"
		}), t.forEach((e, t) => this.select.append(w("option", { value: String(t) }, e))), this.select.append(this.custom), this.select.addEventListener("change", () => n(Number(this.select.value))), this.previous = T("Previous", () => n(Math.max(0, this.index - 1)), { "aria-label": "Previous level" }), this.next = T("Next", () => n(Math.min(t.length - 1, this.index + 1)), { "aria-label": "Next level" }), this.element = w("div", { class: "sl-picker" }, w("label", {
			for: r,
			class: "sl-picker-label"
		}, "Level"), this.select, this.previous, this.next);
	}
	show(e) {
		e !== null && (this.index = e), this.custom.hidden = e !== null, this.select.value = String(e ?? -1), this.previous.disabled = e === null ? this.titles.length === 0 : this.index <= 0, this.next.disabled = e === null ? this.titles.length === 0 : this.index >= this.titles.length - 1;
	}
}, Ue = class {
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
// src/core/anytime.ts
function We(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var Ge = class {
	constructor(t, n, r = 1, i) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "less", (e, t) => {
			let n = this.costWeight * e.cost + e.h, r = this.costWeight * t.cost + t.h;
			return n === r ? e.h === t.h ? e.sequence < t.sequence : e.h < t.h : n < r;
		}), e(this, "frontier", new Ue(this.less)), e(this, "bestCost", /* @__PURE__ */ new Map()), e(this, "expanded", /* @__PURE__ */ new Map()), e(this, "deferred", []), e(this, "sequence", 0), e(this, "examined", 0), e(this, "best", null), e(this, "latest", null), e(this, "result", null), e(this, "lower", void 0), e(this, "improvements", []), e(this, "onExamine", null), this.problem = t, this.budget = n, this.costWeight = r, this.lower = i ?? ((e) => t.heuristic(e));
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
		return this.best ? We(this.best) : null;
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
			actions: this.best ? We(this.best) : [],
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
};
// src/core/astar.ts
function Ke(e) {
	let t = [];
	for (let n = e; n?.action != null; n = n.parent) t.push(n.action);
	return t.reverse();
}
var qe = class {
	constructor(t, n, r = 1) {
		e(this, "problem", void 0), e(this, "budget", void 0), e(this, "costWeight", void 0), e(this, "frontier", new Ue((e, t) => {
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
				if (this.closed.add(n), this.examined += 1, this.latest = t.state, this.onExamine?.(t.state), e.isGoal(t.state)) return this.finish("solved", Ke(t));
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
}, L = Je(16);
function Je(e) {
	return {
		rowPotential: new Float64Array(e),
		colPotential: new Float64Array(e),
		owner: new Int32Array(e),
		way: new Int32Array(e),
		least: new Float64Array(e),
		used: new Uint8Array(e)
	};
}
function Ye(e) {
	let t = e.length, n = 2 ** 50;
	L.owner.length < t + 1 && (L = Je(2 * (t + 1)));
	let { rowPotential: r, colPotential: i, owner: a, way: o, least: s, used: c } = L;
	r.fill(0, 0, t + 1), i.fill(0, 0, t + 1), a.fill(0, 0, t + 1), o.fill(0, 0, t + 1);
	for (let l = 1; l <= t; l++) {
		a[0] = l;
		let u = 0;
		for (s.fill(n, 0, t + 1), c.fill(0, 0, t + 1);;) {
			c[u] = 1;
			let l = a[u], d = n, f = 0;
			for (let n = 1; n <= t; n++) {
				if (c[n]) continue;
				let t = e[l - 1][n - 1] - r[l] - i[n];
				t < s[n] && (s[n] = t, o[n] = u), s[n] < d && (d = s[n], f = n);
			}
			for (let e = 0; e <= t; e++) c[e] ? (r[a[e]] += d, i[e] -= d) : s[e] -= d;
			if (u = f, a[u] === 0) break;
		}
		for (; u;) {
			let e = o[u];
			a[u] = a[e], u = e;
		}
	}
	let l = 0;
	for (let n = 1; n <= t; n++) l += e[a[n] - 1][n - 1];
	return l;
}
// src/sokoban/deadlocks.ts
function Xe(e, t) {
	let n = /* @__PURE__ */ new Map([[t, 0]]), r = [t];
	for (; r.length;) {
		let t = [];
		for (let i of r) for (let r of a) {
			let a = o(e, r), s = i + a, c = i + 2 * a;
			!n.has(s) && e.inside[s] && e.inside[c] && (n.set(s, n.get(i) + 1), t.push(s));
		}
		r = t;
	}
	return n;
}
function Ze(e) {
	let t = new Uint8Array(e.inside);
	for (let n = 0; n < e.goals.length; n++) if (e.goals[n]) for (let r of Xe(e, n).keys()) t[r] = 0;
	return t;
}
function Qe(e, t, n, r, i, a) {
	let o = r - i, s = r + i;
	return e.walls[o] || e.walls[s] || a.includes(o) || a.includes(s) || t[o] && t[s] ? !0 : [o, s].some((r) => n.has(r) && $e(e, t, n, r, a));
}
function $e(e, t, n, r, i) {
	let a = i.length;
	return i.push(r), Qe(e, t, n, r, 1, i) && Qe(e, t, n, r, e.width, i) ? !0 : (i.length = a, !1);
}
function et(e, t, n, r) {
	let i = [];
	return $e(e, t, new Set(n), r, i) ? i.some((t) => !e.goals[t]) : !1;
}
// src/sokoban/game.ts
var tt = [
	"inside",
	"goal",
	"box",
	"player"
], nt = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "level", void 0), e(this, "region", void 0), e(this, "steps", void 0), this.puzzle = t, this.level = t.level, this.region = new c(t.level), this.steps = a.map((e) => o(t.level, e));
	}
	normalise(e, t) {
		return {
			player: this.region.fill(e, t).smallest,
			boxes: e
		};
	}
	start() {
		return this.normalise(this.puzzle.start.boxes, this.puzzle.start.player);
	}
	moves(e) {
		let t = this.level.walls, n = this.region.fill(e.boxes, e.player), r = [];
		for (let i of e.boxes) for (let e = 0; e < a.length; e++) {
			let o = this.steps[e], s = i + o;
			n.has(i - o) && !t[s] && !n.hasBox(s) && r.push({
				box: i,
				direction: a[e]
			});
		}
		return r;
	}
	apply(e, t) {
		let n = t.box + o(this.level, t.direction), r = e.boxes.map((e) => e === t.box ? n : e).sort((e, t) => e - t);
		return this.normalise(r, t.box);
	}
	isSolved(e) {
		return e.boxes.every((e) => this.level.goals[e] === 1);
	}
	key(e) {
		return `${e.player}:${e.boxes.join(",")}`;
	}
	encode(e) {
		let { level: t } = this, n = t.width * t.height, r = new Float32Array(tt.length * n);
		for (let e = 0; e < n; e++) r[e] = t.inside[e], r[n + e] = t.goals[e];
		for (let t of e.boxes) r[2 * n + t] = 1;
		for (let i of s(t, new Set(e.boxes), e.player)) r[3 * n + i] = 1;
		return {
			channels: tt.length,
			rows: t.height,
			cols: t.width,
			data: r
		};
	}
}, rt = 1e6;
function it(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), s = [n], c = /* @__PURE__ */ new Set([n]);
	for (; s.length && !c.has(r);) {
		let n = [];
		for (let r of s) for (let s of a) {
			let a = r + o(e, s);
			c.has(a) || e.walls[a] || t.has(a) || (c.add(a), i.set(a, [r, s]), n.push(a));
		}
		s = n;
	}
	if (!c.has(r)) throw Error("The player cannot reach the cell it has to push from.");
	let l = [];
	for (let e = r; e !== n;) {
		let [t, n] = i.get(e);
		l.push(n), e = t;
	}
	return l.reverse().join("");
}
var R = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "game", void 0), e(this, "dead", void 0), e(this, "distances", void 0), this.puzzle = t;
		let { level: n } = t;
		this.game = new nt(t), this.dead = Ze(n);
		let r = [];
		n.goals.forEach((e, t) => e && r.push(t)), this.distances = r.map((e) => {
			let t = new Int32Array(n.width * n.height).fill(rt);
			for (let [r, i] of Xe(n, e)) t[r] = i;
			return t;
		});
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
		for (let n of this.game.moves(e)) {
			let r = n.box + o(t, n.direction);
			if (this.dead[r]) continue;
			let i = this.game.apply(e, n);
			et(t, this.dead, i.boxes, r) || (yield [n, i]);
		}
	}
	heuristic(e) {
		let t = Ye(e.boxes.map((e) => this.distances.map((t) => t[e])));
		return t >= rt ? null : t;
	}
};
function z(e, t) {
	let { level: n } = e, r = e.start.player, i = e.start.boxes, a = "";
	for (let e of t) {
		let t = o(n, e.direction);
		a += it(n, new Set(i), r, e.box - t) + e.direction.toUpperCase(), r = e.box, i = i.map((n) => n === e.box ? n + t : n).sort((e, t) => e - t);
	}
	return a;
}
function at(e, t) {
	let n = t.improvements[0];
	return {
		status: n ? "solved" : t.status === "unsolvable" ? "unsolvable" : "budget",
		moves: n ? z(e, t.actions) : "",
		pushes: t.actions.length,
		positionsExamined: n ? n.examined : t.positionsExamined,
		positionsGenerated: t.positionsExamined,
		improvements: t.improvements,
		proven: t.status === "optimal"
	};
}
var ot = class {
	constructor(t, n, r, i, a, o) {
		e(this, "puzzle", void 0), e(this, "plain", null), e(this, "anytime", null), this.puzzle = t, a ? this.anytime = new Ge(n, r, i, o) : this.plain = new qe(n, r, i);
	}
	get positionsExamined() {
		return (this.anytime ?? this.plain).positionsExamined;
	}
	get lastExamined() {
		return (this.anytime ?? this.plain).lastExamined;
	}
	get improvements() {
		return this.anytime?.improvements ?? [];
	}
	set onExamine(e) {
		(this.anytime ?? this.plain).onExamine = e;
	}
	run(e = 1e400) {
		if (this.anytime) {
			let t = this.anytime.run(e);
			return t && at(this.puzzle, t);
		}
		let t = this.plain.run(e);
		return t === null ? null : {
			status: t.status,
			moves: t.status === "solved" ? z(this.puzzle, t.actions) : "",
			pushes: t.actions.length,
			positionsExamined: t.positionsExamined,
			positionsGenerated: t.positionsGenerated
		};
	}
}, st = class {
	constructor(t, n, r = 1, i = !1) {
		e(this, "puzzle", void 0), e(this, "search", void 0), this.puzzle = t;
		let a = new R(t);
		this.search = new ot(t, a, n, r, i, (e) => a.heuristic(e));
	}
	run(e = 1e400) {
		return this.search.run(e);
	}
}, ct = class {
	constructor(t) {
		e(this, "puzzle", void 0), e(this, "states", void 0), e(this, "letters", []), e(this, "cursor", 0), this.puzzle = t, this.states = [t.start];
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
		return u(this.puzzle.level, this.state);
	}
	get canUndo() {
		return this.cursor > 0;
	}
	get canRedo() {
		return this.cursor < this.letters.length;
	}
	step(e) {
		let t = l(this.puzzle.level, this.state, e);
		return t !== null && (this.states.length = this.cursor + 1, this.letters.length = this.cursor, this.states.push(t.state), this.letters.push(t.pushed ? e.toUpperCase() : e), this.cursor += 1, !0);
	}
	undo() {
		return this.canUndo ? (--this.cursor, !0) : !1;
	}
	redo() {
		return this.canRedo ? (this.cursor += 1, !0) : !1;
	}
	seek(e) {
		this.cursor = Math.max(0, Math.min(this.letters.length, e));
	}
	restart() {
		this.states.length = 1, this.letters.length = 0, this.cursor = 0;
	}
};
function lt(e, t, n) {
	if (n < 0 || n >= e.width * e.height || n === t.player) return null;
	let r = new Set(t.boxes);
	if (r.has(n)) {
		for (let r of a) if (t.player + o(e, r) === n && l(e, t, r)) return r;
		return null;
	}
	return e.walls[n] || !s(e, r, t.player).has(n) ? null : it(e, r, t.player, n);
}
var ut = class {
	constructor(t) {
		e(this, "index", 0), e(this, "directions", void 0), this.directions = [...t.toLowerCase()].map((e) => {
			if (!d(e)) throw Error(`Unknown move "${e}": moves are written with u, d, l and r.`);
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
}, B = {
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
}, dt = {
	u: [0, -1],
	d: [0, 1],
	l: [-1, 0],
	r: [1, 0]
}, ft = 48, pt = 10;
function mt(e) {
	return 1 - (1 - e) * (1 - e);
}
var ht = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "handlers", void 0), e(this, "canvas", void 0), e(this, "context", void 0), e(this, "mode", "play"), e(this, "level", null), e(this, "state", null), e(this, "grid", null), e(this, "tween", null), e(this, "frame", 0), e(this, "facing", "d"), e(this, "cellSize", 32), e(this, "ratio", 1), e(this, "lastWidth", -1), e(this, "painting", !1), e(this, "lastPainted", -1), e(this, "overlay", null), e(this, "overlayFor", null), e(this, "overlayCache", null), e(this, "overlayHeld", !1), e(this, "observer", void 0), e(this, "onWindowResize", () => this.layout()), e(this, "tick", (e) => {
			this.frame = 0, this.draw(e), this.tween && e - this.tween.start < this.tween.duration ? this.frame = requestAnimationFrame(this.tick) : this.tween = null;
		}), this.host = t, this.handlers = n, this.canvas = document.createElement("canvas"), this.canvas.className = "sl-canvas", this.canvas.tabIndex = 0;
		let r = this.canvas.getContext("2d");
		if (r === null) throw Error("This browser cannot draw on a canvas.");
		this.context = r, t.append(this.canvas), this.bindPointer(), this.observer = new ResizeObserver(() => {
			t.clientWidth !== this.lastWidth && this.layout();
		}), this.observer.observe(t), window.addEventListener("resize", this.onWindowResize), this.setLabel();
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
	holdOverlay(e) {
		this.overlayHeld !== e && (this.overlayHeld = e, this.draw());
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
		this.cellSize = Math.max(pt, Math.floor(Math.min(n / e, r / t, ft))), this.ratio = window.devicePixelRatio || 1;
		let i = this.cellSize * e, a = this.cellSize * t;
		this.canvas.style.width = `${i}px`, this.canvas.style.height = `${a}px`, this.canvas.width = Math.round(i * this.ratio), this.canvas.height = Math.round(a * this.ratio), this.draw();
	}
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
		let i = this.tween, a = i ? mt(Math.min(1, Math.max(0, (e - i.start) / i.duration))) : 1, o = a >= 1 && !this.overlayHeld ? this.currentOverlay(n) : null;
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
				n.globalAlpha = .7 * Math.sqrt(Math.abs(o) / i), n.fillStyle = o > 0 ? B.harder : B.easier, n.fillRect(s, c, r, r);
			}
			n.globalAlpha = 1;
		}
	}
	drawArrows(e, t) {
		let { context: n } = this, r = this.cellSize;
		for (let { cell: i, direction: a, weight: o } of t) {
			let [t, s] = this.origin(i, e.width), [c, l] = dt[a], u = t + r / 2 + c * r * .5, d = s + r / 2 + l * r * .5, f = r * (.15 + .2 * o);
			n.globalAlpha = .35 + .65 * o, n.fillStyle = B.arrow, n.beginPath(), n.moveTo(u + c * f, d + l * f), n.lineTo(u - c * f * .6 - l * f, d - l * f * .6 + c * f), n.lineTo(u - c * f * .6 + l * f, d - l * f * .6 - c * f), n.closePath(), n.fill();
		}
		n.globalAlpha = 1;
	}
	drawEditor() {
		let { grid: e } = this;
		if (e === null) return;
		let { context: t } = this, n = this.cellSize;
		for (let r = 0; r < e.width * e.height; r++) {
			let [i, a] = this.origin(r, e.width), { terrain: o, goal: s, thing: c } = e.cell(r);
			o === "wall" ? this.drawWall(i, a, n) : o === "floor" ? this.drawFloor(i, a, n) : (t.fillStyle = B.empty, t.fillRect(i, a, n, n)), s && this.drawGoal(i, a, n), c === "box" && this.drawBox(i, a, n, s), c === "player" && this.drawPlayer(i, a, n);
		}
		t.strokeStyle = B.grid, t.lineWidth = 1, t.beginPath();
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
		r.fillStyle = B.floor, r.fillRect(e, t, n, n), r.strokeStyle = B.floorLine, r.lineWidth = 1, r.strokeRect(e + .5, t + .5, n - 1, n - 1);
	}
	drawWall(e, t, n) {
		let { context: r } = this;
		r.fillStyle = B.wallEdge, r.fillRect(e, t, n, n);
		let i = Math.max(1, n * .06);
		r.fillStyle = B.wall, r.beginPath(), r.roundRect(e + i, t + i, n - 2 * i, n - 2 * i, n * .12), r.fill(), r.fillStyle = B.wallTop, r.beginPath(), r.roundRect(e + i, t + i, n - 2 * i, (n - 2 * i) * .38, n * .12), r.fill();
	}
	drawGoal(e, t, n) {
		let { context: r } = this, i = e + n / 2, a = t + n / 2;
		r.strokeStyle = B.goal, r.lineWidth = Math.max(1.5, n * .07), r.beginPath(), r.arc(i, a, n * .2, 0, Math.PI * 2), r.stroke(), r.fillStyle = B.goal, r.beginPath(), r.arc(i, a, n * .07, 0, Math.PI * 2), r.fill();
	}
	drawBox(e, t, n, r) {
		let { context: i } = this, a = n * .11, o = n - 2 * a;
		i.fillStyle = r ? B.boxDone : B.box, i.strokeStyle = r ? B.boxDoneEdge : B.boxEdge, i.lineWidth = Math.max(1.5, n * .06), i.beginPath(), i.roundRect(e + a, t + a, o, o, n * .12), i.fill(), i.stroke(), i.strokeStyle = B.mark, i.globalAlpha = .55, i.lineWidth = Math.max(1, n * .045), i.beginPath(), i.roundRect(e + n * .24, t + n * .24, n * .52, n * .52, n * .06), i.stroke(), i.globalAlpha = 1, r && (i.strokeStyle = B.mark, i.lineWidth = Math.max(1.5, n * .08), i.lineCap = "round", i.lineJoin = "round", i.beginPath(), i.moveTo(e + n * .36, t + n * .52), i.lineTo(e + n * .46, t + n * .62), i.lineTo(e + n * .65, t + n * .4), i.stroke());
	}
	drawPlayer(e, t, n) {
		let { context: r } = this, i = e + n / 2, a = t + n / 2;
		r.fillStyle = B.player, r.strokeStyle = B.playerEdge, r.lineWidth = Math.max(1.5, n * .05), r.beginPath(), r.arc(i, a, n * .32, 0, Math.PI * 2), r.fill(), r.stroke();
		let [o, s] = dt[this.mode === "edit" ? "d" : this.facing];
		r.fillStyle = B.mark, r.beginPath(), r.arc(i + o * n * .14, a + s * n * .14, n * .085, 0, Math.PI * 2), r.fill();
	}
}, gt = "http://www.w3.org/2000/svg", V = {
	left: 44,
	right: 8,
	top: 8,
	bottom: 22
}, _t = 6.2;
function H(e) {
	return `var(--ag-series-${e % 4 + 1})`;
}
function U(e) {
	return Math.ceil(e.length * _t);
}
function W(e, t) {
	let n = document.createElementNS(gt, e);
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
function vt(e, t) {
	let n = W("title", {});
	return n.textContent = t, e.append(n), e;
}
function yt(e, t, n) {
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
function bt(e, t = {}) {
	let { xLabel: n = "", yLabel: r = "", yUnit: i = "" } = t, a = t, o = a.width ?? 320, s = a.height ?? 160, c = yt(e.map((e) => e.name), V.left, o - V.right), l = W("svg", {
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
				l.append(vt(a, `${e.name}, ${n || "x"} ${t}: ${r}${i}`));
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
function xt(e, t, n = 320) {
	let r = Math.max(1, t ?? Math.max(...e.map((e) => e.value))), i = 2 + Math.max(0, ...e.map((e) => U(e.label))), a = i + 6, o = 10 + Math.max(0, ...e.map((e) => U(e.note ?? String(e.value)))), s = Math.max(40, n - a - o);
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
function St(e, t, n = {}) {
	let r = n.width ?? 320, i = W("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${r} ${e.length * 22 + 4}`,
		role: "img"
	}), a = xt(e, t, r);
	return e.forEach((e, t) => {
		let n = 2 + t * 22, r = e.colour ?? H(t), { length: o, noteX: s } = a.bars[t], c = e.outline ? {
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
		i.append(G(a.labelEnd, n + 14, e.label, "end"), vt(W("rect", {
			...c,
			rx: 2
		}), `${e.label}: ${l}`), G(s, n + 14, l));
	}), i.setAttribute("aria-label", e.map((e) => `${e.label}: ${e.note ?? e.value}`).join(", ")), i;
}
function Ct(e, t) {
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
function wt(e, t, n, r, i) {
	return n ? r + Math.log10(Math.min(Math.max(1, e), t)) / Math.log10(Math.max(10, t)) * i : r + Math.min(e, t) / Math.max(1, t) * i;
}
function Tt(e) {
	let t = [];
	for (let n = 1; n <= e; n *= 10) t.push(n);
	return t;
}
function Et(e, t, n, r) {
	let i = Math.max(e[e.length - 1][0], t ?? 0), a = `M${n(e[0][0]).toFixed(1)},${r(e[0][1]).toFixed(1)}`;
	for (let [t, i] of e.slice(1)) a += `H${n(t).toFixed(1)}V${r(i).toFixed(1)}`;
	return `${a}H${n(i).toFixed(1)}`;
}
function K(e) {
	return e >= 1e3 && e % 1e3 == 0 ? `${e / 1e3}k` : String(Math.round(e * 10) / 10);
}
function Dt(e, t) {
	let { xMax: n, logX: r = !1, xLabel: i = "", yLabel: a = "", yUnit: o = "", reference: s } = t, c = t.width ?? 320, l = t.height ?? 160, u = yt(e.map((e) => e.name), V.left, c - V.right), d = W("svg", {
		class: "ag-chart",
		viewBox: `0 0 ${c} ${l + 18 * Math.max(1, ...u.map((e) => e.row + 1))}`,
		role: "img"
	}), f = e.flatMap((e) => e.points.map(([, e]) => e));
	s && f.push(s.y);
	let p = t.yMin ?? (f.length ? Math.min(...f) : 0), m = Math.max(p + 1, ...f), h = (m - p) * .08, g = t.yMin ?? p - h, _ = m + h, v = c - V.left - V.right, y = l - V.top - V.bottom, b = (e) => wt(e, n, r, V.left, v), x = (e) => V.top + y - (e - g) / (_ - g) * y;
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
	let ee = `${K(n)}${i ? ` ${i}` : ""}`, S = c - V.right - U(ee) - 6, te = r ? Tt(n).filter((e) => e < n) : [0];
	for (let e of te) {
		let t = b(e);
		d.append(W("line", {
			x1: t,
			y1: V.top + y,
			x2: t,
			y2: V.top + y + 3,
			stroke: "var(--ag-line)"
		}));
		let n = K(e), i = t + U(n) / 2 < S;
		(e > 1 || !r) && i && d.append(G(t, l - 6, n, "middle"));
	}
	if (d.append(G(c - V.right, l - 6, ee, "end")), a && d.append(G(V.left + 4, V.top + 8, a)), s) {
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
				d: Et(r, e.until, b, x),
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
				d.append(vt(r, `${e.name}, ${K(t)}${i ? ` ${i}` : ""}: ${K(n)}${o}`));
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
// src/shell/heat.ts
var Ot = class {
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
}, kt = class {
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
function q(e) {
	return e < 1048576 ? `${Math.max(1, Math.round(e / 1024))} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
// src/shell/quality.ts
function J(e, t, n, r, i = 1) {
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
function At(e, t, n, r, i = "moves", a = "level") {
	let o = e.budgets[e.budgets.length - 1] ?? 1, s = (e, t, n, i) => {
		let a = w("div", { class: "ag-chart-box" }), s = {
			xMax: o,
			logX: !0,
			xLabel: "positions",
			yLabel: t,
			yUnit: n,
			...i === void 0 ? {} : { yMin: i }
		};
		return requestAnimationFrame(() => r(Ct(a, (t) => Dt(e, {
			...s,
			width: t,
			height: 200
		})))), a;
	}, c = e.reference === "shortest" ? "the shortest" : "the best known";
	return [
		k(`Share of ${a}s solved, against the budget`, s(J(e, t, n, (e) => e.solved, 100), "% solved", "%", 0)),
		k(`Share solved in ${c} length`, s(J(e, t, n, (e) => e.optimal, 100), "% shortest", "%", 0)),
		k(`Extra ${i} over ${c}, on the ${a}s solved`, s(J(e, t, n, (e) => e.extra), "% longer", "%", 0))
	];
}
function jt(e, t = "level") {
	return `A search that keeps looking after its first solution climbs towards its solved share in the middle chart; one that stops at its first answer stays flat. The right chart is like a loss curve: the mean of how much longer each solution is, lower is better, 0 is the shortest. A step down there is a shorter solution found by searching on; a step up is a harder ${t} solved for the first time.${e.unproven ? ` On ${e.unproven} ${t}s no solver proved the shortest length, so the best known stands in.` : ""}`;
}
var Mt = class {
	constructor(t, n, r = 150) {
		e(this, "unit", void 0), e(this, "everyMs", void 0), e(this, "element", void 0), e(this, "box", w("div", { class: "ag-chart-box" })), e(this, "drawnAt", -1e400), this.unit = n, this.everyMs = r, this.element = k(t, this.box);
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
			label: Nt(n)
		} : void 0, s = Math.round(this.box.clientWidth) || 320;
		this.box.replaceChildren(Dt(a, {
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
function Nt(e) {
	if (e.proven) return `shortest, ${e.length}`;
	let t = e.lowerBound;
	return t !== void 0 && t < e.length ? `best known ${e.length}, at least ${t}` : `best known, ${e.length}`;
}
// src/lab/colours.ts
var Pt = [
	"classical",
	"learned",
	"policy",
	"zero"
];
function Y(e) {
	if (e === "weighted") return {
		colour: H(0),
		outline: !0
	};
	let t = Pt.indexOf(e);
	return {
		colour: H(t < 0 ? Pt.length : t),
		outline: !1
	};
}
// src/lab/mini-board.ts
function Ft(e, t, n) {
	return n > 0 ? Math.sqrt(e[t] / n) : 0;
}
function It(e, t, n) {
	return n ? [...s(e, new Set(t.boxes), t.player)].sort((e, t) => e - t) : [t.player];
}
function X(e, t, n, r = 14, i = null, a = !1) {
	let o = globalThis.devicePixelRatio || 1, s = Math.floor(t.width * r * o), c = Math.floor(t.height * r * o);
	e.width !== s && (e.width = s), e.height !== c && (e.height = c), e.style.aspectRatio = `${t.width} / ${t.height}`;
	let l = e.getContext("2d");
	if (!l) return;
	l.setTransform(o, 0, 0, o, 0, 0), l.clearRect(0, 0, t.width * r, t.height * r);
	let u = new Set(n.boxes), d = 0;
	if (i) for (let e = 0; e < i.length; e++) d = Math.max(d, i[e]);
	for (let e = 0; e < t.width * t.height; e++) {
		let n = e % t.width * r, a = Math.floor(e / t.width) * r;
		if (t.walls[e]) l.fillStyle = B.wallTop, l.fillRect(n, a, r, r);
		else if (t.inside[e]) {
			l.fillStyle = B.floor, l.fillRect(n, a, r, r);
			let t = i ? Ft(i, e, d) : 0;
			t > 0 && (l.fillStyle = B.heat, l.globalAlpha = .15 + .7 * t, l.fillRect(n, a, r, r), l.globalAlpha = 1);
		}
		t.goals[e] && (l.strokeStyle = B.goal, l.lineWidth = Math.max(1, r / 8), l.strokeRect(n + r * .3, a + r * .3, r * .4, r * .4)), u.has(e) && (l.fillStyle = t.goals[e] ? B.boxDone : B.box, l.fillRect(n + r * .12, a + r * .12, r * .76, r * .76));
	}
	l.fillStyle = B.player, l.beginPath();
	let f = r * (a ? .12 : .3);
	for (let e of It(t, n, a)) {
		let n = e % t.width * r + r / 2, i = Math.floor(e / t.width) * r + r / 2;
		l.moveTo(n + f, i), l.arc(n, i, f, 0, Math.PI * 2);
	}
	l.fill();
}
// src/learned/policy.ts
function Lt(e, t, n, r) {
	let i = e.forward(t.game.encode(n));
	return r.map((e) => i[e.box * 4 + a.indexOf(e.direction)]);
}
var Rt = class {
	constructor(t, n, r) {
		e(this, "puzzle", void 0), e(this, "net", void 0), e(this, "budget", void 0), e(this, "problem", void 0), e(this, "state", void 0), e(this, "seen", /* @__PURE__ */ new Set()), e(this, "pushes", []), e(this, "result", null), e(this, "onExamine", null), this.puzzle = t, this.net = n, this.budget = r, this.problem = new R(t), this.state = this.problem.start(), this.seen.add(this.problem.key(this.state));
	}
	get current() {
		return this.state;
	}
	get positionsExamined() {
		return this.seen.size;
	}
	get improvements() {
		let e = this.result;
		return e?.status === "solved" ? [{
			examined: e.positionsExamined,
			length: e.pushes
		}] : [];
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
		let t = Lt(this.net, this.problem, this.state, e.map(([e]) => e)), n = 0;
		for (let e = 1; e < t.length; e++) t[e] > t[n] && (n = e);
		let [r, i] = e[n];
		this.state = i, this.seen.add(this.problem.key(i)), this.pushes.push(r);
	}
	finish(e) {
		let t = e === "solved";
		this.result = {
			status: e,
			moves: t ? z(this.puzzle, this.pushes) : "",
			pushes: t ? this.pushes.length : 0,
			positionsExamined: this.seen.size,
			positionsGenerated: this.seen.size
		};
	}
};
// src/learned/zero.ts
function zt(e) {
	let t = Math.max(...e), n = Float64Array.from(e, (e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
var Bt = class {
	constructor(t, n, r) {
		e(this, "problem", void 0), e(this, "net", void 0), e(this, "settings", void 0), e(this, "nodes", /* @__PURE__ */ new Map()), e(this, "examined", 0), e(this, "solution", null), e(this, "improvements", []), e(this, "onExamine", null), e(this, "latest", null), this.problem = t, this.net = n, this.settings = r;
	}
	node(e, t = this.problem.key(e)) {
		let n = this.nodes.get(t);
		if (n) return n;
		this.examined += 1, this.latest = e, this.onExamine?.(e);
		let r = [...this.problem.successors(e)], i = r.map(([e]) => e), o = r.map(([, e]) => e), s = o.map((e) => this.problem.key(e)), c = this.problem.isGoal(e), l = i.length, u = {
			pushes: i,
			children: o,
			keys: s,
			prior: new Float64Array(l),
			visits: new Float64Array(l),
			valueSum: new Float64Array(l),
			value: +!!c,
			terminal: c || l === 0
		};
		if (!u.terminal) {
			let { scores: t, logit: n } = this.net.forward(this.problem.game.encode(e));
			u.prior = zt(i.map((e) => t[e.box * 4 + a.indexOf(e.direction)])), u.value = 1 / (1 + Math.exp(-n));
		}
		return this.nodes.set(t, u), u;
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
		n.terminal && n.value === 1 && (this.solution === null || a.length < this.solution.length) && (this.solution = a, this.improvements.push({
			examined: this.examined,
			length: a.length
		}));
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
}, Vt = class {
	constructor(t, n, r, i, a = !1) {
		e(this, "puzzle", void 0), e(this, "budget", void 0), e(this, "keepSearching", void 0), e(this, "tree", void 0), e(this, "start", void 0), e(this, "result", null), e(this, "simulations", 0), this.puzzle = t, this.budget = r, this.keepSearching = a;
		let o = new R(t);
		this.tree = new Bt(o, n, i), this.start = o.start();
	}
	get positionsExamined() {
		return this.tree.examined;
	}
	run(e = 1e400) {
		let t = this.tree;
		if (this.result) return this.result;
		let n = t.node(this.start);
		t.problem.isGoal(this.start) && t.solution === null && (t.solution = [], t.improvements.push({
			examined: t.examined,
			length: 0
		}));
		let r = t.examined + e, i = this.simulations + 4 * e, a = n.terminal, o = !1;
		for (; !a && (this.keepSearching || t.solution === null) && t.examined < this.budget && t.examined < r && this.simulations < i && !(o = this.keepSearching && this.simulations >= 4 * this.budget);) {
			this.simulations += 1;
			let e = t.examined;
			t.simulate(this.start), a = t.examined === e && t.exhausted(this.start);
		}
		return this.keepSearching && !a && !o && t.examined < this.budget ? null : t.solution === null ? a ? this.finish("unsolvable") : o ? this.finish("budget") : t.examined >= this.budget ? this.finish(t.exhausted(this.start) ? "unsolvable" : "budget") : null : this.finish("solved");
	}
	finish(e) {
		let t = this.tree.solution ?? [], n = this.tree.improvements[0];
		return this.result = {
			status: e,
			moves: e === "solved" ? z(this.puzzle, t) : "",
			pushes: t.length,
			positionsExamined: n ? n.examined : this.tree.examined,
			positionsGenerated: this.tree.examined,
			...this.keepSearching ? { improvements: [...this.tree.improvements] } : {}
		}, this.result;
	}
}, Ht = class {
	constructor(t, n) {
		e(this, "net", void 0), e(this, "classical", void 0), e(this, "children", /* @__PURE__ */ new Map()), e(this, "evaluations", 0), this.net = n, this.classical = new R(t);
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
}, Ut = class {
	constructor(t, n, r, i, a = !1) {
		e(this, "puzzle", void 0), e(this, "search", void 0), e(this, "problem", void 0), this.puzzle = t, this.problem = new Ht(t, n);
		let o = this.problem.classical;
		this.search = new ot(t, this.problem, r, i, a, (e) => o.heuristic(e));
	}
	run(e = 1e400) {
		return this.search.run(e);
	}
}, Z = [
	{
		id: "classical",
		name: "Classical A*",
		create(e, t, n, r = !1) {
			let i = new st(e, t, 1, r);
			return {
				run: (e) => i.run(e),
				get positionsExamined() {
					return i.search.positionsExamined;
				},
				get lastExamined() {
					return i.search.lastExamined;
				},
				watch(e) {
					i.search.onExamine = e;
				},
				get improvements() {
					return i.search.improvements;
				}
			};
		}
	},
	{
		id: "learned",
		name: "Learned heuristic",
		model: "heuristic",
		create(e, t, n, r = !1) {
			if (!n?.net) throw Error("The learned solver needs its model loaded first.");
			let i = new Ut(e, n.net, t, n.costWeight, r);
			return {
				run: (e) => i.run(e),
				get positionsExamined() {
					return i.search.positionsExamined;
				},
				get lastExamined() {
					return i.search.lastExamined;
				},
				watch(e) {
					i.search.onExamine = e;
				},
				get improvements() {
					return i.search.improvements;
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
			let r = new Rt(e, n.policy, t);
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
				},
				get improvements() {
					return r.improvements;
				}
			};
		}
	},
	{
		id: "zero",
		name: "Self-play tree search",
		model: "zero",
		create(e, t, n, r = !1) {
			if (!n?.zero || !n.search) throw Error("The tree search needs its model loaded first.");
			let i = new Vt(e, n.zero, t, n.search, r);
			return {
				run: (e) => i.run(e),
				get positionsExamined() {
					return i.positionsExamined;
				},
				get lastExamined() {
					return i.tree.latest;
				},
				watch(e) {
					i.tree.onExamine = e;
				},
				get improvements() {
					return i.tree.improvements;
				}
			};
		}
	}
], Wt = {
	exploration: 1.5,
	gamma: .98
};
async function Gt(e, t, n) {
	if (!e.model) return { costWeight: 1 };
	let r = await t.entry(e.model), i = r.settings?.costWeight ?? .6;
	return e.model === "zero" ? {
		zero: await t.load(e.model, async (e) => (await import("./chunks/net-DrVwJMgr.js")).parseZero(e), n),
		search: {
			exploration: r.settings?.exploration ?? Wt.exploration,
			gamma: r.settings?.gamma ?? Wt.gamma
		},
		costWeight: i
	} : e.model === "policy" ? {
		policy: await t.load(e.model, async (e) => (await import("./chunks/net-DrVwJMgr.js")).parsePolicy(e), n),
		costWeight: i
	} : {
		net: await t.load(e.model, async (e) => (await import("./chunks/net-DrVwJMgr.js")).parseWeights(e), n),
		costWeight: i
	};
}
var Kt = (e) => {
	let t = requestAnimationFrame(e);
	return () => cancelAnimationFrame(t);
};
function qt(e, t, n, r = Kt, i = 0, a = () => performance.now()) {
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
var Jt = 5e3, Yt = 1e5, Xt = 4, Zt = 14;
function Qt(e, t, n) {
	let r = [t];
	for (let t of n.toLowerCase()) {
		let n = l(e, r[r.length - 1], t);
		if (n === null) throw Error(`The solution's move "${t}" is blocked.`);
		r.push(n.state);
	}
	return r;
}
function $t(e, t, n) {
	t.clear();
	let r = new Set(n);
	e.watch((e) => t.add(e.boxes.filter((e) => !r.has(e))));
}
function en(e, t) {
	for (let n of e) n.done === null && (n.done = n.run.run(t));
	return e.every((e) => e.done !== null);
}
function tn(e, t) {
	let n = e.positionsExamined.toLocaleString("en");
	switch (e.status) {
		case "solved": {
			let t = e.improvements ?? [], r = t[0]?.length ?? e.pushes, i = `Solved in ${n} positions, ${r} pushes.`, a = t[t.length - 1];
			return a && a.length < r && (i += ` Then ${a.length} pushes after ${a.examined.toLocaleString("en")}.`), e.proven && (i += " Proven shortest."), i;
		}
		case "unsolvable": return `No solution exists (${n} positions).`;
		case "budget": return `Out of budget, with all ${t.toLocaleString("en")} positions used.`;
		case "stuck": return `Stuck after ${n} positions, since every push left leads back or is lost.`;
	}
}
function nn(e, t) {
	if (e) return e;
	let n = t[0];
	return n ? {
		length: n.length,
		proven: !0
	} : null;
}
function rn(e) {
	switch (e.status) {
		case "solved": return e.positionsExamined.toLocaleString("en");
		case "stuck": return "stuck";
		case "unsolvable": return "no solution";
		case "budget": return "out of budget";
	}
}
var an = class {
	constructor(t, n, r = Kt) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "schedule", void 0), e(this, "element", void 0), e(this, "lanes", void 0), e(this, "budget", void 0), e(this, "startButton", void 0), e(this, "stopButton", void 0), e(this, "message", w("p", { class: "sl-message ag-muted" })), e(this, "chart", w("div", { class: "sl-race-chart" })), e(this, "keepSearching", void 0), e(this, "curve", new Mt("Best solution so far, in pushes, against positions examined", "pushes")), e(this, "playback", new ke()), e(this, "stopChart", null), e(this, "cancel", null), e(this, "generation", 0), this.host = t, this.loader = n, this.schedule = r;
		let i = D("Budget for each (positions examined)", Jt, 1, Yt);
		this.budget = i.input, this.startButton = T("Race", () => void this.start(), { class: "ag-button ag-primary" }), this.stopButton = T("Stop", () => this.reset()), this.stopButton.disabled = !0;
		let a = re("Keep searching after the first solution, for shorter ones", !0);
		this.keepSearching = a.input, this.lanes = Z.map((e) => ({
			entry: e,
			canvas: w("canvas", { "aria-hidden": "true" }),
			meter: w("span"),
			result: w("p", { class: "sl-lane-result" }),
			run: null,
			solution: null,
			heat: new Ot(0, 400),
			replay: w("button", {
				type: "button",
				class: "ag-button sl-lane-replay",
				hidden: ""
			}, "Replay solution"),
			replaying: !1
		}));
		for (let e of this.lanes) e.replay.addEventListener("click", () => this.toggleReplay(e));
		this.element = O("Race", w("p", { class: "ag-muted" }, "Every solver gets the same budget of positions examined on this board, so the fewer positions a solver needs, the better it knows where to look, and the policy does not search at all since it just walks its favourite push each time. The pink tint shows where each solver has been moving boxes, with its latest positions counting most, so it follows the search as it moves and the wider it spreads, the more the solver wanders. A searched position is the boxes plus the area the player can walk to, which is why the small dots mark that area and not one player."), w("div", { class: "sl-race-controls" }, i.wrap, a.wrap, w("div", { class: "ag-row" }, this.startButton, this.stopButton)), w("div", { class: "sl-race" }, ...this.lanes.map((e) => w("div", { class: "sl-lane" }, w("span", { class: "sl-lane-name" }, w("span", {
			class: "sl-swatch",
			style: `background: ${Y(e.entry.id).colour}`
		}), e.entry.name), e.canvas, w("div", { class: "ag-meter" }, e.meter), e.result, e.replay))), this.playback.element, this.message, this.chart, this.curve.element), this.curve.element.hidden = !0;
	}
	reset() {
		this.generation += 1, this.cancel?.(), this.cancel = null, this.startButton.disabled = !1, this.stopButton.disabled = !0, this.message.textContent = "", this.stopChart?.(), this.stopChart = null, this.chart.replaceChildren(), this.curve.clear(), this.curve.element.hidden = !0;
		let e = this.host.puzzle();
		for (let t of this.lanes) t.replay.hidden = !0, t.run = null, t.solution = null, t.result.textContent = "", t.result.classList.remove("sl-won"), t.meter.style.width = "0", t.heat = new Ot(e.level.width * e.level.height, 400), X(t.canvas, e.level, e.start);
		this.playback.stop();
	}
	async start() {
		this.reset();
		let e = this.generation, t = P(this.budget.value, 1, Yt, Jt);
		this.budget.value = String(t), this.startButton.disabled = !0, this.stopButton.disabled = !1;
		let n = this.host.puzzle();
		try {
			for (let r of this.lanes) {
				let i = r.entry.model;
				i && !this.loader.isLoaded(i) && (this.message.textContent = `Loading the ${r.entry.name.toLowerCase()} model (${q((await this.loader.entry(i)).bytes)}).`);
				let a = await Gt(r.entry, this.loader);
				if (e !== this.generation) return;
				r.run = r.entry.create(n, t, a, this.keepSearching.checked), $t(r.run, r.heat, n.start.boxes);
			}
		} catch (t) {
			e === this.generation && (this.reset(), this.message.textContent = t instanceof Error ? t.message : String(t));
			return;
		}
		this.message.textContent = "Racing.", this.curve.element.hidden = !this.keepSearching.checked;
		let r = this.lanes.map((e) => ({
			run: e.run,
			done: null
		})), i = () => {
			this.cancel = null;
			let e = performance.now(), a = en(r, Xt);
			for (; !a && performance.now() - e < Zt;) a = en(r, Xt);
			this.lanes.forEach((e, i) => this.draw(e, r[i].done, n, t)), this.drawCurve(t, a), a ? this.finish(n, t) : this.cancel = this.schedule(i);
		};
		this.cancel = this.schedule(i);
	}
	draw(e, t, n, r) {
		let i = e.run;
		e.meter.style.width = `${Math.min(100, i.positionsExamined / r * 100)}%`;
		let a = i.lastExamined;
		if (a && X(e.canvas, n.level, a, 14, e.heat.values, !0), t && !e.solution) e.solution = t, e.result.textContent = tn(t, r);
		else if (!t) {
			let t = i.improvements[i.improvements.length - 1], n = t ? `, best ${t.length} pushes` : "";
			e.result.textContent = `${i.positionsExamined.toLocaleString("en")} positions examined${n}`;
		}
	}
	drawCurve(e, t) {
		if (this.curve.element.hidden) return;
		let n = this.lanes.find((e) => e.entry.id === "classical")?.run?.improvements ?? [], r = nn(this.host.shortest?.() ?? null, n), i = this.lanes.flatMap((e) => {
			if (!e.run) return [];
			let { colour: t, outline: n } = Y(e.entry.id);
			return [{
				name: e.entry.name,
				colour: t,
				dashed: n,
				improvements: e.run.improvements,
				examined: e.run.positionsExamined
			}];
		});
		this.curve.draw(i, e, r, t);
	}
	finish(e, t) {
		this.startButton.disabled = !1, this.stopButton.disabled = !0;
		let n = this.lanes.filter((e) => e.solution?.status === "solved"), r = Math.min(...n.map((e) => e.solution.positionsExamined));
		if (n.length === 1) n[0].result.classList.add("sl-won");
		else for (let e of n) e.solution.positionsExamined === r && e.result.classList.add("sl-won");
		let i = n.filter((e) => e.solution.positionsExamined === r), a = i.length === 0 ? "No solver found a solution within the budget." : i.length > 1 ? "It is a tie, since the fastest needed the same number of positions." : `${i[0].entry.name} needed the fewest positions.`;
		this.message.textContent = a, this.host.announce(a);
		let o = this.lanes.map((e) => ({
			label: e.entry.name,
			value: e.solution.positionsExamined,
			note: rn(e.solution),
			colour: Y(e.entry.id).colour
		}));
		this.stopChart = Ct(this.chart, (e) => St(o, t, { width: e }));
		for (let t of this.lanes) X(t.canvas, e.level, t.run.lastExamined ?? e.start, 14, t.heat.values, t.run.lastExamined !== null), t.replay.hidden = t.solution?.status !== "solved";
	}
	toggleReplay(e) {
		if (e.replaying) return this.playback.stop();
		let t = e.solution;
		if (t?.status !== "solved") return;
		let { level: n, start: r } = this.host.puzzle(), i = Qt(n, r, t.moves);
		e.replaying = !0, e.replay.textContent = "Stop replay", e.canvas.parentElement?.after(this.playback.element), this.playback.start(`${e.entry.name}, ${t.pushes} pushes`, i.length, {
			show: (r) => {
				X(e.canvas, n, i[r], 14), e.result.textContent = `Move ${r} of ${i.length - 1}, ${t.pushes} pushes in all.`;
			},
			schedule: this.schedule
		}, (t) => this.endReplay(e, t)), ae(this.playback.element);
	}
	endReplay(e, t) {
		if (e.replaying = !1, e.replay.textContent = "Replay solution", !e.solution || !e.run || (e.result.textContent = tn(e.solution, e.solution.positionsExamined), t)) return;
		let n = this.host.puzzle();
		X(e.canvas, n.level, e.run.lastExamined ?? n.start, 14, e.heat.values, !0);
	}
}, on = 2e5, sn = 1e6;
function cn(e) {
	let t = `${e.positionsExamined.toLocaleString("en")} positions examined`;
	switch (e.status) {
		case "solved": return `Solved: ${e.moves.length} moves, ${e.pushes} pushes, ${t}.`;
		case "unsolvable": return `No solution exists: ${t}.`;
		case "budget": return `Budget used up with no solution: ${t}.`;
		case "stuck": return `Stuck with no fresh push left: ${t}.`;
	}
}
var ln = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "element", void 0), e(this, "choice", void 0), e(this, "budget", void 0), e(this, "solveButton", void 0), e(this, "stopButton", void 0), e(this, "playButton", void 0), e(this, "progress", void 0), e(this, "result", void 0), e(this, "stop", null), e(this, "solution", null), e(this, "playing", !1), e(this, "generation", 0), this.host = t, this.loader = n;
		let r = E("sl-solver");
		this.choice = w("select", {
			id: r,
			class: "ag-select"
		});
		for (let e of Z) this.choice.append(w("option", { value: e.id }, e.name));
		let i = D("Budget (positions examined)", on, 1, sn);
		i.input.step = "1000", this.budget = i.input, this.solveButton = T("Solve", () => void this.solve(), { class: "ag-button ag-primary" }), this.stopButton = T("Stop", () => {
			this.generation += 1, this.cancel("Stopped.");
		}), this.stopButton.disabled = !0, this.playButton = T("Play solution", () => this.togglePlayback()), this.playButton.hidden = !0, this.progress = w("p", { class: "sl-progress" }), this.result = w("p", { class: "sl-message" }), this.element = O("Solve", w("div", { class: "ag-fields" }, w("div", { class: "ag-field" }, w("label", { for: r }, "Solver"), this.choice), i.wrap), w("div", { class: "ag-row" }, this.solveButton, this.stopButton, this.playButton), this.progress, this.result);
	}
	reset() {
		this.generation += 1, this.stop?.(), this.stop = null, this.solution = null, this.setRunning(!1), this.setPlaying(!1), this.progress.textContent = "", this.result.textContent = "";
	}
	setPlaying(e) {
		this.playing = e, this.playButton.textContent = e ? "Stop playback" : "Play solution", this.playButton.hidden = this.solution?.status !== "solved";
	}
	async solve() {
		this.reset();
		let e = this.generation, t = Z.find((e) => e.id === this.choice.value) ?? Z[0], n = P(this.budget.value, 1, sn, on);
		this.budget.value = String(n), this.setRunning(!0);
		let r;
		try {
			if (t.model && !this.loader.isLoaded(t.model)) {
				let e = (await this.loader.entry(t.model)).bytes;
				this.progress.textContent = `Loading the model (${q(e)}).`;
			}
			r = await Gt(t, this.loader, (e, t) => {
				this.progress.textContent = `Loading the model: ${q(e)} of ${q(t)}.`;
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
				let t = cn(e);
				this.result.textContent = t, this.host.announce(t), this.setPlaying(!1);
			}
		};
		this.stop = qt(i, 200, a, Kt, 12);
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
function un(e) {
	let t = Math.max(...e), n = e.map((e) => Math.exp(e - t)), r = n.reduce((e, t) => e + t, 0);
	return n.map((e) => e / r);
}
function dn(e, t, n, r) {
	let i = e.heuristic(t), a = e.game.encode(t), o = null, s = null;
	n && i !== null && (o = n.maps(a), s = o.reduce((e, t) => e + t, 0));
	let c = [], l = null, u = 0, d = [...e.successors(t)].map(([e]) => e);
	if (r && d.length > 0) {
		let n = un(Lt(r, e, t, d)), i = n.indexOf(Math.max(...n));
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
var fn = {
	u: "up",
	d: "down",
	l: "left",
	r: "right"
};
function pn(e, t) {
	if (e.matching === null) return "The matching proves this position lost, since some box can never reach a goal.";
	let n = [];
	if (e.correction !== null) {
		let t = Math.max(0, e.matching + e.correction), r = e.correction >= 0 ? "+" : "-";
		n.push(`Heuristic: ${e.matching} pushes by the matching ${r} ${Math.abs(e.correction).toFixed(1)} from the net = about ${t.toFixed(1)} pushes left.`);
	}
	if (e.favourite) {
		let [r, i] = [Math.floor(e.favourite.box / t), e.favourite.box % t];
		n.push(`Policy: push the box at row ${r + 1}, column ${i + 1} ${fn[e.favourite.direction]} (${Math.round(e.confidence * 100)}% sure).`);
	} else e.correction === null && n.push("No push is left that the pruning keeps.");
	return n.join(" ");
}
var mn = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "loader", void 0), e(this, "element", void 0), e(this, "toggle", void 0), e(this, "text", w("p", {
			class: "sl-message ag-muted",
			"aria-live": "polite"
		})), e(this, "nets", null), e(this, "on", !1), e(this, "problem", null), e(this, "problemFor", null), this.host = t, this.loader = n, this.toggle = T("Show what the nets see", () => void this.flip(), { "aria-pressed": "false" }), this.element = O("Inside the nets", w("p", { class: "ag-muted" }, "Red cells add to the heuristic's estimate and blue cells take from it, and the arrows are the pushes the policy would make, drawn brighter for the ones it favours."), this.toggle, this.text);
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
				let e = await import("./chunks/net-DrVwJMgr.js"), t = await this.loader.load("heuristic", async (t) => e.parseWeights(t)), n = await this.loader.load("policy", async (t) => e.parsePolicy(t));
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
		this.problemFor !== t && (this.problem = new R(t), this.problemFor = t);
		let n = dn(this.problem, e, this.nets.heuristic, this.nets.policy);
		return this.text.textContent = pn(n, t.level.width), n.overlay;
	}
};
// src/lab/dashboard-panel.ts
function hn(e) {
	return e.groups.find((e) => e.name.startsWith("classical fails"));
}
var Q = (e) => `${Math.round(e * 100)}%`;
function gn(e) {
	let t = [], n = e.budget.toLocaleString("en"), r = hn(e), i = e.groups.find((e) => e.name === "all"), a = (t) => e.solvers[t] ?? t;
	if (r) {
		let [e] = Object.entries(r.cells).sort(([, e], [, t]) => t.solved - e.solved);
		if (e) {
			let i = r.cells.classical, o = i ? ` (classical A*: ${Q(i.solved)})` : "";
			t.push({
				value: Q(e[1].solved),
				label: `of the ${r.count} levels classical A* cannot finish in ${n} positions, solved by the ${a(e[0]).toLowerCase()}${o}`
			});
		}
	}
	return i && i.cells.learned && i.cells.classical && t.push({
		value: Q(i.cells.learned.solved),
		label: `of all ${i.count} test levels solved by the learned heuristic, against ${Q(i.cells.classical.solved)} for classical A*`
	}), e.optimal_gap !== null && t.push({
		value: `${(e.optimal_gap * 100).toFixed(1)}%`,
		label: `longer than optimal, in pushes, are the learned heuristic's solutions, over the ${e.both_solved} levels both solved`
	}), t;
}
function _n(e, t) {
	return Object.entries(e.solvers).flatMap(([e, n]) => {
		let r = t.cells[e];
		return r ? [{
			label: n,
			value: Math.round(r.solved * 100),
			note: Q(r.solved),
			...Y(e)
		}] : [];
	});
}
function vn(e) {
	return {
		head: ["Solver", ...e.groups.map((e) => `${e.name} (${e.count})`)],
		rows: Object.entries(e.solvers).map(([t, n]) => [n, ...e.groups.map((e) => {
			let n = e.cells[t];
			return [`${Math.round(n.solved * 100)}%`, n.solved > 0 ? `median ${n.median_examined.toLocaleString("en")}` : ""];
		})])
	};
}
function yn(e) {
	let { head: t, rows: n } = vn(e);
	return w("div", { class: "sl-table-scroll" }, w("table", { class: "sl-table" }, w("thead", {}, w("tr", {}, ...t.map((e) => w("th", {}, e)))), w("tbody", {}, ...n.map(([e, ...t]) => w("tr", {}, w("th", { scope: "row" }, e), ...t.map(([e, t]) => w("td", {}, e, ...t ? [w("small", {}, t)] : [])))))));
}
function bn(e) {
	return [...new Set(e.rounds.flatMap((e) => Object.keys(e.solved)))].map((t) => ({
		name: t,
		points: e.rounds.flatMap((e) => {
			let n = e.solved[t];
			return n === void 0 ? [] : [[e.round, Math.round(n * 100)]];
		})
	}));
}
async function xn(e) {
	try {
		let t = await fetch(e);
		return t.ok ? await t.json() : null;
	} catch {
		return null;
	}
}
var Sn = class {
	constructor(t, n) {
		e(this, "host", void 0), e(this, "base", void 0), e(this, "element", void 0), e(this, "body", w("div", { class: "sl-dashboard" })), e(this, "openButton", void 0), e(this, "opened", !1), e(this, "stops", []), this.host = t, this.base = n, this.openButton = T("Show the results", () => void this.open()), this.element = O("Results", this.openButton, this.body), this.element.classList.add("sl-results");
		let r = this.element.ownerDocument.defaultView;
		if (r && "IntersectionObserver" in r) {
			let e = new r.IntersectionObserver((t) => {
				t.some((e) => e.isIntersecting) && (e.disconnect(), this.open());
			}, { rootMargin: "200px" });
			e.observe(this.element), this.stops.push(() => e.disconnect());
		}
	}
	destroy() {
		for (let e of this.stops.splice(0)) e();
	}
	chart(e) {
		let t = w("div", { class: "sl-chart" });
		return requestAnimationFrame(() => this.stops.push(Ct(t, e))), t;
	}
	async open() {
		if (this.opened) return;
		this.opened = !0, this.openButton.hidden = !0, this.body.textContent = "Loading the results.";
		let [e, t] = await Promise.all([xn(new URL("benchmark.json", this.base)), xn(new URL("zero-training.json", this.base))]);
		this.body.replaceChildren(), e && this.showBenchmark(e), t && t.rounds.length > 0 && this.showTraining(t), e && this.body.append(k("Every number", w("p", { class: "ag-muted" }, "Share solved, and under it the median positions examined on the levels that solver solved."), yn(e))), !e && !t && (this.body.textContent = "No results are published yet.");
	}
	showBenchmark(e) {
		let t = e.budget.toLocaleString("en");
		this.body.append(w("p", { class: "ag-muted" }, `Every solver ran on the same held-out generated levels with the same budget of ${t} positions examined per level, and none of these levels was used in training.`), w("div", { class: "ag-stats" }, ...gn(e).map(({ value: e, label: t }) => ie(e, t))), w("div", { class: "ag-grid sl-groups" }, ...Cn(e).map((n) => k(`${wn(n.name, t)}: share solved (${n.count} levels)`, this.chart((t) => St(_n(e, n), 100, { width: t })))))), e.curves && this.showQuality(e, e.curves);
	}
	showQuality(e, t) {
		let n = (e) => void this.stops.push(e), r = hn(e);
		this.body.append(w("h4", { class: "sl-subhead" }, "How good are the solutions?"), w("p", { class: "ag-muted" }, `Here the searches keep going after their first solution until the budget runs out or they prove a solution shortest, and every shorter solution counts from the positions examined when it was found. Classical A* finds the shortest solution first, and the policy stops at its first answer. Lengths are in pushes, measured against each level's ${t.reference} solution.`), w("p", { class: "ag-muted" }, jt(t)), w("h4", { class: "sl-subhead" }, `All ${e.groups.find((e) => e.name === "all")?.count ?? ""} levels`), w("div", { class: "ag-grid sl-groups" }, ...At(t, e.solvers, Y, n, "pushes"))), e.hard_curves && r && this.body.append(w("h4", { class: "sl-subhead" }, `The ${r.count} levels classical A* cannot finish in ${e.budget.toLocaleString("en")} positions`), w("div", { class: "ag-grid sl-groups" }, ...At(e.hard_curves, e.solvers, Y, n, "pushes")));
	}
	showTraining(e) {
		let t = bn(e), n = e.rounds.flatMap((e) => e.replays), r = w("select", {
			class: "ag-select",
			"aria-label": "Replay"
		});
		n.forEach((e, t) => r.append(w("option", { value: String(t) }, `Round ${e.round}, ${e.tier}: ${e.solved ? "solved" : "failed"} in ${Tn(e.moves)} pushes`)));
		let i = T("Play on the board", () => {
			let e = n[Number(r.value)];
			e && this.host.replay(S(e.xsb), e.moves);
		});
		this.body.append(k(`Self-play: share of each round's games solved, per level size (${e.rounds.length} rounds)`, w("p", { class: "ag-muted" }, "The tree search net starts knowing nothing and learns only from its own games."), this.chart((e) => bt(t, {
			width: e,
			height: 220,
			xLabel: "round",
			yLabel: "% solved",
			yUnit: "%"
		})), w("div", { class: "ag-row" }, w("span", { class: "ag-muted" }, "Watch a game from any round:"), r, i)));
	}
};
function Cn(e) {
	let t = hn(e);
	return t ? [t, ...e.groups.filter((e) => e !== t)] : e.groups;
}
function wn(e, t) {
	return e === "all" ? "All levels" : e.startsWith("classical fails") ? `Levels classical A* cannot finish in ${t} positions` : `${e.charAt(0).toUpperCase()}${e.slice(1)} levels`;
}
function Tn(e) {
	let t = 0;
	for (let n of e) n !== n.toLowerCase() && (t += 1);
	return t;
}
// src/lab/styles.ts
var En = "\n.ai-game--sokoban .sl-picker { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\n.ai-game--sokoban .sl-picker-label { font-weight: 600; }\n.ai-game--sokoban .sl-title { font-weight: 600; }\n.ai-game--sokoban .sl-board {\n  position: relative; display: flex; justify-content: center; min-width: 0;\n  padding: 8px; border-radius: var(--ag-radius); background: var(--ag-bg); outline: 3px solid transparent;\n  transition: outline-color 200ms ease;\n}\n.ai-game--sokoban .sl-board.sl-solved { outline-color: var(--ag-good); }\n.ai-game--sokoban .sl-canvas { display: block; max-width: 100%; border-radius: 4px; }\n.ai-game--sokoban .sl-badge {\n  display: none; position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 999px;\n  background: var(--ag-good); color: #08130f; font-weight: 600; font-size: 13px; pointer-events: none;\n}\n.ai-game--sokoban .sl-board.sl-solved .sl-badge { display: block; }\n.ai-game--sokoban .sl-stats { display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-hint { font-size: 13px; }\n.ai-game--sokoban .sl-message:empty, .ai-game--sokoban .sl-progress:empty { display: none; }\n.ai-game--sokoban .sl-controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }\n.ai-game--sokoban .sl-dpad {\n  display: grid; grid-template-columns: repeat(3, 48px); grid-template-rows: repeat(3, 44px); gap: 4px;\n}\n.ai-game--sokoban .sl-dpad .ag-button { padding: 0; font-size: 20px; min-height: 0; }\n.ai-game--sokoban .sl-dpad-u { grid-column: 2; grid-row: 1; }\n.ai-game--sokoban .sl-dpad-l { grid-column: 1; grid-row: 2; }\n.ai-game--sokoban .sl-dpad-r { grid-column: 3; grid-row: 2; }\n.ai-game--sokoban .sl-dpad-d { grid-column: 2; grid-row: 3; }\n.ai-game--sokoban .sl-tools { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }\n.ai-game--sokoban .sl-progress { color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-xsb-label { font-size: 13px; color: var(--ag-muted); }\n.ai-game--sokoban .sl-xsb {\n  width: 100%; font-family: var(--ag-mono); font-size: 13px; line-height: 1.2; white-space: pre; resize: vertical;\n}\n.ai-game--sokoban .sl-race { display: grid; grid-auto-flow: row dense; grid-template-columns: repeat(auto-fit, minmax(min(100%, max(130px, (100% - 30px) / 4)), 1fr)); gap: 10px; }\n.ai-game--sokoban .sl-race-controls { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: end; }\n.ai-game--sokoban .sl-race-controls .ag-field { width: 16em; max-width: 100%; }\n.ai-game--sokoban .sl-race-chart { max-width: 720px; }\n.ai-game--sokoban .sl-swatch {\n  display: inline-block; width: 10px; height: 10px; margin-right: 6px; border-radius: 2px; vertical-align: baseline;\n}\n.ai-game--sokoban .sl-results .ag-panel-title + .ag-button { align-self: start; }\n.ai-game--sokoban .sl-dashboard { display: flex; flex-direction: column; gap: var(--ag-gap); }\n.ai-game--sokoban .sl-chart { min-width: 0; }\n.ai-game--sokoban .sl-subhead { margin: var(--ag-gap) 0 0; font-size: 1rem; }\n.ai-game--sokoban .ag-grid.sl-groups { grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); }\n.ai-game--sokoban .sl-table { width: 100%; border-collapse: collapse; font-size: 12px; font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-table th, .ai-game--sokoban .sl-table td {\n  padding: 4px 6px; border-bottom: 1px solid var(--ag-line); text-align: left; vertical-align: top;\n}\n.ai-game--sokoban .sl-table thead th { color: var(--ag-muted); font-weight: 600; }\n.ai-game--sokoban .sl-table td small { display: block; color: var(--ag-muted); font-size: 11px; white-space: nowrap; }\n.ai-game--sokoban .sl-table-scroll { overflow-x: auto; }\n.ai-game--sokoban .sl-dashboard h4 { margin: 12px 0 4px; font-size: 14px; }\n.ai-game--sokoban .sl-lane { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.ai-game--sokoban .sl-lane-name { font-weight: 600; font-size: 14px; }\n.ai-game--sokoban .sl-lane canvas { width: 100%; height: auto; border-radius: 4px; background: var(--ag-bg); }\n.ai-game--sokoban .sl-lane-result { font-size: 13px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--sokoban .sl-lane-result.sl-won { color: var(--ag-good); font-weight: 600; }\n.ai-game--sokoban .sl-lane-replay { align-self: start; }\n@media (prefers-reduced-motion: reduce) {\n  .ai-game--sokoban .sl-board { transition: none; }\n}\n";
function Dn(e) {
	pe(e, "sokoban", En);
}
// src/lab/lab.ts
var $ = 100, On = 60, kn = 110;
function An(e, t = {}) {
	Dn(e.ownerDocument);
	let n = new Nn(e, t);
	return { destroy: () => n.destroy() };
}
function jn() {
	let e = n.levels;
	return new Map(e.map((e) => [e.xsb, {
		length: e.pushes,
		proven: e.proven,
		lowerBound: e.lower_bound
	}]));
}
function Mn() {
	try {
		let e = [...C(r), ...C(t)];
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
var Nn = class {
	constructor(t, n) {
		e(this, "root", void 0), e(this, "puzzles", void 0), e(this, "session", void 0), e(this, "mode", "play"), e(this, "wasSolved", !1), e(this, "timer", 0), e(this, "view", void 0), e(this, "picker", void 0), e(this, "solver", void 0), e(this, "race", void 0), e(this, "insight", void 0), e(this, "dashboard", void 0), e(this, "editor", void 0), e(this, "frame", void 0), e(this, "title", w("p", { class: "sl-title" })), e(this, "board", w("div", { class: "sl-board" })), e(this, "badge", w("span", {
			class: "sl-badge",
			"aria-hidden": "true"
		}, "Solved")), e(this, "moves", w("span")), e(this, "pushes", w("span")), e(this, "status", w("p", { class: "sl-status" })), e(this, "playback", new ke()), e(this, "undoButton", T("Undo", () => this.act({ kind: "undo" }))), e(this, "redoButton", T("Redo", () => this.act({ kind: "redo" }))), e(this, "editButton", T("Edit level", () => this.enterEdit())), e(this, "playOnly", void 0), e(this, "onKey", (e) => this.handleKey(e)), e(this, "onPageKey", (e) => this.handlePageKey(e)), this.root = t;
		let r = n.modelBase ?? new URL(
			/* @vite-ignore */
			"./models/",
			import.meta.url
		), i = new kt(r), { puzzles: a, error: o } = Mn();
		this.puzzles = a, this.picker = new He(a.map((e) => e.level.title), (e) => {
			let t = this.puzzles[e];
			t && this.load(t, e);
		}), this.view = new ht(this.board, {
			onCell: (e) => this.walkTo(e),
			onPaint: (e) => this.editor.paint(e)
		}), this.solver = new ln({
			puzzle: () => this.session.puzzle,
			playSolution: (e) => this.playSolution(e),
			stopPlayback: () => this.stopSequence(),
			announce: (e) => this.announce(e)
		}, i);
		let s = jn();
		this.race = new an({
			puzzle: () => this.session.puzzle,
			announce: (e) => this.announce(e),
			shortest: () => s.get(te(this.session.puzzle.level, this.session.puzzle.start)) ?? null
		}, i), this.dashboard = new Sn({ replay: (e, t) => {
			this.load(e, null), this.playSolution(t);
		} }, r), this.insight = new mn({
			puzzle: () => this.session.puzzle,
			setOverlay: (e) => this.view.setOverlay(e)
		}, i), this.editor = new Fe({
			show: (e) => this.view.showEditor(e),
			play: (e) => {
				this.exitEdit(), this.load(e, null);
			},
			cancel: () => {
				this.exitEdit(), this.view.showPlay(this.session.puzzle.level, this.session.state);
			},
			announce: (e) => this.announce(e)
		}), this.editor.element.hidden = !0;
		let c = ze((e) => this.load(e, null), (e) => this.announce(e)), l = w("div", { class: "ag-row" }, this.picker.element, this.editButton), u = w("p", { class: "sl-stats" }, this.moves, this.pushes, w("span", { class: "sl-hint ag-keys-only" }, "Use the arrows or WASD to move, Z to undo and R to restart"), w("span", { class: "sl-hint ag-touch-only" }, "Tap a square to walk there, or use the arrows to push"));
		this.board.append(this.badge);
		let d = w("div", { class: "sl-controls" }, w("div", { class: "ag-row" }, this.undoButton, this.redoButton, T("Restart", () => this.act({ kind: "restart" }))), this.buildDpad());
		this.playOnly = [
			l,
			u,
			this.status,
			d,
			c,
			this.solver.element,
			this.race.element,
			this.insight.element,
			this.dashboard.element
		], this.frame = ye(t, "sokoban"), this.frame.top.append(l), this.frame.stage.append(this.title, this.board, u, this.status, this.playback.element, d), this.frame.side.append(this.insight.element, this.solver.element, c, this.editor.element), this.frame.wide.append(this.race.element, this.dashboard.element), t.addEventListener("keydown", this.onKey), t.ownerDocument.addEventListener("keydown", this.onPageKey);
		let f = a[0];
		this.session = new ct(f ?? this.fallbackPuzzle()), this.load(this.session.puzzle, f ? 0 : null), o && this.setStatus(o, !0);
	}
	destroy() {
		this.stopSequence(), this.solver.reset(), this.race.reset(), this.dashboard.destroy(), this.view.destroy(), this.root.removeEventListener("keydown", this.onKey), this.root.ownerDocument.removeEventListener("keydown", this.onPageKey), be(this.root, "sokoban");
	}
	fallbackPuzzle() {
		let e = F;
		return v(Re(e.width, e.height, e.boxes, e.seed));
	}
	buildDpad() {
		let e = w("div", {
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
			let i = T(n, () => this.act({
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
		this.stopSequence(), this.solver.reset(), this.session = new ct(e), this.race.reset(), this.wasSolved = this.session.solved, this.picker.show(t), this.title.textContent = e.level.title || "Untitled level", this.view.showPlay(e.level, e.start), this.setStatus("", !1), this.update();
	}
	handlePageKey(e) {
		!e.defaultPrevented && ve(this.root) && this.handleKey(e);
	}
	handleKey(e) {
		if (this.mode !== "play") return;
		let t = e.target;
		if (t instanceof Element && t.closest("input, textarea, select")) return;
		let n = Ve(e.key, e.ctrlKey || e.metaKey || e.altKey);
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
		let { level: t } = this.session.puzzle, n = lt(t, this.session.state, e);
		n && this.sequence(n, n.length === 1 ? $ : On);
	}
	playSolution(e) {
		this.stopSequence();
		let { session: t } = this;
		t.restart();
		let n = new ut(e);
		for (let e = n.next(); e !== null && !t.solved && t.step(e); e = n.next());
		let r = t.moves, i = t.pushes;
		t.seek(0), this.view.showPlay(t.puzzle.level, t.state), this.update(), this.solver.setPlaying(!0), this.view.holdOverlay(!0), this.playback.start(`Solution: ${r} moves, ${i} pushes`, r + 1, {
			show: (e) => {
				t.seek(e), this.view.moveTo(t.state, kn), this.update();
			},
			step: kn
		}, () => {
			this.view.holdOverlay(!1), this.solver.setPlaying(!1);
		}), this.view.focus(), ae(this.board);
	}
	sequence(e, t) {
		this.stopSequence(), this.view.holdOverlay(!0);
		let n = new ut(e), r = () => {
			this.timer = 0;
			let e = n.next();
			e === null || !this.step(e, t) || n.done ? this.stopSequence() : this.timer = window.setTimeout(r, t);
		};
		r();
	}
	stopSequence() {
		this.playback.stop(), this.timer && window.clearTimeout(this.timer), this.timer = 0, this.view.holdOverlay(!1);
	}
	enterEdit() {
		this.stopSequence(), this.solver.reset(), this.race.reset(), this.insight.reset(), this.mode = "edit";
		for (let e of this.playOnly) e.hidden = !0;
		this.editor.element.hidden = !1, this.title.textContent = "Editing", this.board.classList.remove("sl-solved"), this.editor.start(N.fromPuzzle(this.session.puzzle)), this.editor.element.querySelector("button")?.focus();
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
}, Pn = new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
), Fn = he("sokoban", (e, t) => An(e, {
	modelBase: Pn,
	...t
}));
export { Fn as mount };
