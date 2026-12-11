// src/puzzle/infer.ts
var e = {
	flat_cnn: {
		input: 9,
		channels: [
			32,
			48,
			48,
			48
		],
		dense: [64, 1]
	},
	row_relation: {
		input: 3,
		channels: [
			32,
			48,
			48,
			40
		],
		dense: [
			64,
			64,
			1
		]
	}
};
function t(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * 2 ** -14 * (r / 1024) : n === 31 ? r === 0 ? t * 1e400 : NaN : t * 2 ** (n - 15) * (1 + r / 1024);
}
function n(n, r) {
	let i = new DataView(r), a = 0, o = (e) => {
		if ((a + e) * 2 > r.byteLength) throw Error(`The ${n} weights are shorter than expected.`);
		let o = new Float32Array(e);
		for (let n = 0; n < e; n += 1) o[n] = t(i.getUint16((a + n) * 2, !0));
		return a += e, o;
	}, { input: s, channels: c, dense: l } = e[n], u = [], d = s;
	for (let e of c) u.push({
		out: e,
		in: d,
		weight: o(e * d * 9),
		bias: o(e)
	}), d = e;
	let f = [], p = d * (48 >> c.length) ** 2;
	for (let [e, t] of l.entries()) n === "row_relation" && e === 1 && (p *= 3), f.push({
		out: t,
		in: p,
		weight: o(t * p),
		bias: o(t)
	}), p = t;
	if (a * 2 !== r.byteLength) throw Error(`The ${n} weights are longer than expected.`);
	return {
		kind: n,
		convs: u,
		dense: f
	};
}
function r(e, t, n) {
	let r = n >> 1, i = new Float32Array(e.out * r * r);
	for (let a = 0; a < e.out; a += 1) {
		let o = i.subarray(a * r * r, (a + 1) * r * r);
		o.fill(e.bias[a] ?? 0);
		for (let i = 0; i < e.in; i += 1) {
			let s = t.subarray(i * n * n, (i + 1) * n * n);
			for (let t = 0; t < 3; t += 1) for (let c = 0; c < 3; c += 1) {
				let l = e.weight[((a * e.in + i) * 3 + t) * 3 + c] ?? 0;
				if (l !== 0) for (let e = 0; e < r; e += 1) {
					let i = 2 * e + t - 1;
					if (!(i < 0 || i >= n)) for (let t = 0; t < r; t += 1) {
						let a = 2 * t + c - 1;
						a < 0 || a >= n || (o[e * r + t] = (o[e * r + t] ?? 0) + l * (s[i * n + a] ?? 0));
					}
				}
			}
		}
		for (let e = 0; e < o.length; e += 1) (o[e] ?? 0) < 0 && (o[e] = 0);
	}
	return i;
}
function i(e, t, n) {
	let r = new Float32Array(e.out);
	for (let i = 0; i < e.out; i += 1) {
		let a = e.bias[i] ?? 0;
		for (let n = 0; n < e.in; n += 1) a += (e.weight[i * e.in + n] ?? 0) * (t[n] ?? 0);
		r[i] = n && a < 0 ? 0 : a;
	}
	return r;
}
function a(e, t) {
	let n = t, i = 48;
	for (let t of e.convs) n = r(t, n, i), i >>= 1;
	return n;
}
function o(e) {
	let t = new Float32Array(e.length * 48 * 48);
	return e.forEach((e, n) => t.set(e, n * 48 * 48)), t;
}
function s(e, t) {
	let n = e.dense[t];
	if (n === void 0) throw Error(`no dense layer ${t}`);
	return n;
}
function c(e, t, n) {
	return n.map((n) => {
		let r = a(e, o([...t, n]));
		return i(s(e, 1), i(s(e, 0), r, !0), !1)[0] ?? 0;
	});
}
function l(e, t, n) {
	let r = (t) => i(s(e, 0), a(e, o(t)), !0), c = r(t.slice(0, 3)), l = r(t.slice(3, 6));
	return n.map((n) => {
		let a = r([...t.slice(6, 8), n]), o = new Float32Array(c.length * 3);
		return o.set(c, 0), o.set(l, c.length), o.set(a, 2 * c.length), i(s(e, 2), i(s(e, 1), o, !0), !1)[0] ?? 0;
	});
}
function u(e) {
	return Float32Array.from(e);
}
function d(e, t) {
	let n = t.slice(0, 8).map(u), r = t.slice(8).map(u);
	return e.kind === "flat_cnn" ? c(e, n, r) : l(e, n, r);
}
function f(e) {
	let t = 0;
	return e.forEach((n, r) => {
		n > (e[t] ?? -1e400) && (t = r);
	}), t;
}
export { f as bestChoice, n as parseModel, d as scorePuzzle };
