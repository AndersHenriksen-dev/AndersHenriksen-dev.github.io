import { t as e } from "./defineProperty-C0HyUsAO.js";
// src/learned/net.ts
var t = "jam-heuristic/1", n = "jam-policy/1", r = "jam-zero/1";
function i(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * r * 2 ** -24 : n === 31 ? r ? NaN : t * 1e400 : t * (1 + r / 1024) * 2 ** (n - 15);
}
function a(e, t) {
	let n = new DataView(e), r = n.getUint32(0, !0), a = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 4, r)));
	if (a.format !== t || a.dtype !== "float16") throw Error(`Not a ${t} file.`);
	let o = 4 + r, s = (e) => {
		let t = new Float32Array(e);
		for (let r = 0; r < e; r++) t[r] = i(n.getUint16(o + 2 * r, !0));
		return o += 2 * e, t;
	};
	return a.layers.map((e) => ({
		...e,
		weight: s(e.out * e.in * e.kernel * e.kernel),
		bias: s(e.out)
	}));
}
function o(e) {
	let { kernel: t } = e, n = t * t, r = n * e.in, i = new Float32Array(e.out * r);
	for (let t = 0; t < e.out; t++) for (let a = 0; a < e.in; a++) for (let o = 0; o < n; o++) i[t * r + o * e.in + a] = e.weight[(t * e.in + a) * n + o];
	return {
		in: e.in,
		out: e.out,
		kernel: t,
		rows: i,
		bias: e.bias
	};
}
function s(e, t, n, r, i, a, o) {
	let { kernel: s, rows: c, bias: l, out: u } = e, d = e.in, f = s >> 1, p = s * s * d, m = new Float32Array(p), h = new Float32Array(n * r * u);
	for (let e = 0; e < n; e++) for (let g = 0; g < r; g++) {
		let _ = (e * r + g) * u;
		if (o !== null && o[e * r + g] === 0) {
			a !== null && h.set(a.subarray(_, _ + u), _);
			continue;
		}
		let v = 0;
		for (let i = 0; i < s; i++) {
			let a = e + i - f;
			for (let e = 0; e < s; e++) {
				let i = g + e - f;
				a < 0 || a >= n || i < 0 || i >= r ? m.fill(0, v, v + d) : m.set(t.subarray((a * r + i) * d, (a * r + i + 1) * d), v), v += d;
			}
		}
		for (let e = 0; e < u; e++) {
			let t = l[e], n = e * p;
			for (let e = 0; e < p; e++) t += m[e] * c[n + e];
			i && t < 0 && (t = 0), h[_ + e] = a === null ? t : t + a[_ + e];
		}
	}
	return h;
}
var c = class {
	constructor(t) {
		e(this, "layers", void 0), e(this, "prepared", void 0), this.layers = t, this.prepared = t.map(o);
	}
	get parameters() {
		return this.layers.reduce((e, t) => e + t.weight.length + t.bias.length, 0);
	}
	get outputs() {
		return this.layers[this.layers.length - 1].out;
	}
	maps(e) {
		let { rows: t, cols: n, channels: r, data: i } = e, a = t * n, o = new Float32Array(a * r);
		for (let e = 0; e < r; e++) for (let t = 0; t < a; t++) o[t * r + e] = i[e * a + t];
		let [c, ...l] = this.prepared, u = l.pop();
		o = s(c, o, t, n, !0, null, i);
		for (let e of l) o = s(e, o, t, n, !0, o, i);
		let d = s(u, o, t, n, !1, null, null), f = this.outputs;
		for (let e = 0; e < a; e++) i[e] === 0 && d.fill(0, e * f, (e + 1) * f);
		return d;
	}
}, l = class extends c {
	forward(e) {
		let t = 0;
		for (let n of this.maps(e)) t += n;
		return t;
	}
}, u = class extends c {
	forward(e) {
		return this.maps(e);
	}
}, d = class extends c {
	forward(e) {
		let t = this.maps(e), n = e.rows * e.cols, r = new Float32Array(n * 4), i = 0;
		for (let e = 0; e < n; e++) {
			for (let n = 0; n < 4; n++) r[e * 4 + n] = t[e * 5 + n];
			i += t[e * 5 + 4];
		}
		return {
			scores: r,
			logit: i
		};
	}
};
function f(e) {
	return new l(a(e, t));
}
function p(e) {
	return new u(a(e, n));
}
function m(e) {
	return new d(a(e, r));
}
export { c as ConvNet, t as HEURISTIC_FORMAT, l as HeuristicNet, n as POLICY_FORMAT, u as PolicyNet, d as PolicyValueNet, r as ZERO_FORMAT, f as parseHeuristic, p as parsePolicy, m as parseZero, a as readLayers };
