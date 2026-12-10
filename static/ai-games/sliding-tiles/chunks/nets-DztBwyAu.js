import { t as e } from "./defineProperty-C0HyUsAO.js";
// src/learned/conv-wasm.ts
var t = "AGFzbQEAAAABHAJgCHt/f39/f39/AGANf39/f39/f39/f39/fwADAwIAAQUDAQABBxECBm1lbW9yeQIABGNvbnYAAQqJCAJsAQF9IAD9HwAgAP0fAZIgAP0fAiAA/R8DkpIgAiABQQJ0aioCAJIhCCADQQBHIAhDAAAAAF1xBEBDAAAAACEICyAEQQBHBEAgCCAEIAUgBmwgAWpBAnRqKgIAkiEICyAHIAFBAnRqIAg4AgALmQcEEH8BewF/BHsgCkEBdiERIAogCmwgCGwhEkEAIQ0CQANAIA0gBk4NAUEAIQ4CQANAIA4gB04NASANIAdsIA5qIQ8gASAPIAlsQQJ0aiEQAkAgBUEARyAFIA9BAnRqKgIAQwAAAABbcQRAQQAhGgJAA0AgGiAJTg0BIBAgGkECdGogBEEARwR9IAQgDyAJbCAaakECdGoqAgAFQwAAAAALOAIAIBpBAWohGgwACwsMAQsgDCEXQQAhEwJAA0AgEyAKTg0BIA0gE2ogEWshFUEAIRQCQANAIBQgCk4NASAOIBRqIBFrIRZBACEZIBVBAEggFSAGTnIgFkEASCAWIAdOcnIEQAJAA0AgGSAITg0BIBcgGUECdGr9DAAAAAAAAAAAAAAAAAAAAAD9CwQAIBlBBGohGQwACwsFIAAgFSAHbCAWaiAIbEECdGohGAJAA0AgGSAITg0BIBcgGUECdGogGCAZQQJ0av0ABAD9CwQAIBlBBGohGQwACwsLIBcgCEECdGohFyAUQQFqIRQMAAsLIBNBAWohEwwACwtBACEaAkADQCAaQQRqIAlKDQEgAiAaIBJsQQJ0aiEcIBJBAnQhHv0MAAAAAAAAAAAAAAAAAAAAACEd/QwAAAAAAAAAAAAAAAAAAAAAIR/9DAAAAAAAAAAAAAAAAAAAAAAhIP0MAAAAAAAAAAAAAAAAAAAAACEhQQAhGwJAA0AgGyASTg0BIAwgG0ECdGr9AAQAISIgHCAbQQJ0aiEYIB0gIiAY/QAEAP3mAf3kASEdIBggHmohGCAfICIgGP0ABAD95gH95AEhHyAYIB5qIRggICAiIBj9AAQA/eYB/eQBISAgGCAeaiEYICEgIiAY/QAEAP3mAf3kASEhIBtBBGohGwwACwsgHSAaIAMgCyAEIA8gCSAQEAAgHyAaQQFqIAMgCyAEIA8gCSAQEAAgICAaQQJqIAMgCyAEIA8gCSAQEAAgISAaQQNqIAMgCyAEIA8gCSAQEAAgGkEEaiEaDAALCwJAA0AgGiAJTg0BIAIgGiASbEECdGohHP0MAAAAAAAAAAAAAAAAAAAAACEdQQAhGwJAA0AgGyASTg0BIB0gDCAbQQJ0av0ABAAgHCAbQQJ0av0ABAD95gH95AEhHSAbQQRqIRsMAAsLIB0gGiADIAsgBCAPIAkgEBAAIBpBAWohGgwACwsLIA5BAWohDgwACwsgDUEBaiENDAALCws=";
// src/learned/net.ts
function n(e) {
	let t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? t * r * 2 ** -24 : n === 31 ? r ? NaN : t * 1e400 : t * (1 + r / 1024) * 2 ** (n - 15);
}
function r(e, t) {
	let r = new DataView(e), i = r.getUint32(0, !0), a = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 4, i)));
	if (a.format !== t || a.dtype !== "float16") throw Error(`Not a ${t} file.`);
	let o = 4 + i, s = (e) => {
		let t = new Float32Array(e);
		for (let i = 0; i < e; i++) t[i] = n(r.getUint16(o + 2 * i, !0));
		return o += 2 * e, t;
	};
	return a.layers.map((e) => ({
		...e,
		weight: s(e.out * e.in * e.kernel * e.kernel),
		bias: s(e.out)
	}));
}
function i(e) {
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
var a = class {
	constructor(t, n = !0) {
		e(this, "layers", void 0), e(this, "prepared", void 0), e(this, "simd", void 0), this.layers = t, this.prepared = t.map(i), this.simd = n ? d.create(this.prepared) : null;
	}
	get parameters() {
		return this.layers.reduce((e, t) => e + t.weight.length + t.bias.length, 0);
	}
	get outputs() {
		return this.layers[this.layers.length - 1].out;
	}
	get engine() {
		return this.simd ? "simd" : "typescript";
	}
	maps(e) {
		let t = this.simd ? this.simd.maps(e) : this.mapsTypescript(e), n = e.rows * e.cols, r = this.outputs;
		for (let i = 0; i < n; i++) e.data[i] === 0 && t.fill(0, i * r, (i + 1) * r);
		return t;
	}
	mapsTypescript(e) {
		let { rows: t, cols: n, channels: r, data: i } = e, a = t * n, o = new Float32Array(a * r);
		for (let e = 0; e < r; e++) for (let t = 0; t < a; t++) o[t * r + e] = i[e * a + t];
		let [s, ...c] = this.prepared, u = c.pop();
		o = l(s, o, t, n, !0, null, i);
		for (let e of c) o = l(e, o, t, n, !0, o, i);
		return l(u, o, t, n, !1, null, null);
	}
}, o = class extends a {
	forward(e) {
		let t = 0;
		for (let n of this.maps(e)) t += n;
		return t;
	}
}, s = class extends a {
	forward(e) {
		return this.maps(e);
	}
}, c = class extends a {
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
function l(e, t, n, r, i, a, o) {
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
function u(e) {
	let t = atob(e), n = new Uint8Array(new ArrayBuffer(t.length));
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}
var d = class n {
	constructor(t, n) {
		e(this, "exports", void 0), e(this, "layers", void 0), e(this, "offsets", []), e(this, "fixedEnd", void 0), e(this, "width", void 0), e(this, "longestRow", void 0), this.exports = t, this.layers = n;
		let r = 0, i = () => new Float32Array(this.exports.memory.buffer);
		this.grow(n.reduce((e, t) => e + t.rows.length + t.bias.length, 0) * 4);
		for (let e of n) {
			i().set(e.rows, r / 4);
			let t = r;
			r += e.rows.length * 4, i().set(e.bias, r / 4), this.offsets.push({
				weights: t,
				bias: r
			}), r += e.bias.length * 4;
		}
		this.fixedEnd = r, this.width = Math.max(...n.map((e) => Math.max(e.in, e.out))), this.longestRow = Math.max(...n.map((e) => e.kernel * e.kernel * e.in));
	}
	static create(e) {
		if (typeof WebAssembly > "u" || e.some((e) => e.in % 4 != 0)) return null;
		try {
			let r = u(t);
			if (!WebAssembly.validate(r)) return null;
			let i = new WebAssembly.Instance(new WebAssembly.Module(r));
			return new n(i.exports, e);
		} catch {
			return null;
		}
	}
	grow(e) {
		let t = this.exports.memory, n = e - t.buffer.byteLength;
		n > 0 && t.grow(Math.ceil(n / 65536));
	}
	maps(e) {
		let { rows: t, cols: n, channels: r, data: i } = e, a = t * n, o = a * this.width * 4, s = this.fixedEnd, c = s + a * 4, l = c + this.longestRow * 4, u = l + o, d = u + o;
		this.grow(d + o);
		let f = new Float32Array(this.exports.memory.buffer);
		f.set(i.subarray(0, a), s / 4);
		for (let e = 0; e < r; e++) for (let t = 0; t < a; t++) f[l / 4 + t * r + e] = i[e * a + t];
		let p = (e, r, i, a, o, s) => {
			let l = this.layers[e], { weights: u, bias: d } = this.offsets[e];
			this.exports.conv(r, i, u, d, o, s, t, n, l.in, l.out, l.kernel, +!!a, c);
		};
		p(0, l, u, !0, 0, s);
		let m = u, h = d;
		for (let e = 1; e < this.layers.length - 1; e++) p(e, m, h, !0, m, s), [m, h] = [h, m];
		let g = this.layers[this.layers.length - 1];
		return p(this.layers.length - 1, m, h, !1, 0, 0), new Float32Array(this.exports.memory.buffer, h, a * g.out).slice();
	}
}, f = "sliding-heuristic/1", p = "sliding-policy/1", m = "sliding-zero/1";
function h(e, t = !0) {
	return new o(r(e, f), t);
}
function g(e, t = !0) {
	return new s(r(e, p), t);
}
function _(e, t = !0) {
	return new c(r(e, m), t);
}
export { f as HEURISTIC_FORMAT, p as POLICY_FORMAT, m as ZERO_FORMAT, h as parseHeuristic, g as parsePolicy, _ as parseZero };
