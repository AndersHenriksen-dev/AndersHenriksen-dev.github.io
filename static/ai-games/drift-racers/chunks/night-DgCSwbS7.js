// src/drift/light/darkness.ts
var e = {
	lampEvery: 42,
	lampOut: 2.5,
	lampReach: 13,
	lampStrength: .9,
	lampColour: "#ffd9a0",
	studEvery: 8,
	stud: .16,
	studLeast: 1.2,
	studColour: "#eef3fb"
}, t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
function r(e, t, n, r) {
	let i = [], a = e.centreX.length, o = t / 2, s = 1;
	for (let c = 0; c < a; c++) {
		if (e.distance[c] < o) continue;
		o += t;
		let a = e.width / 2 + n;
		for (let t of r ? [s] : [-1, 1]) i.push({
			x: e.centreX[c] + t * a * e.normalX[c],
			y: e.centreY[c] + t * a * e.normalY[c]
		});
		s = -s;
	}
	return i;
}
function i(n) {
	let i = t.get(n);
	return i === void 0 && (i = r(n, e.lampEvery, e.lampOut, !0), t.set(n, i)), i;
}
function a(t) {
	return i(t).map(({ x: t, y: n }) => ({
		x: t,
		y: n,
		radius: e.lampReach,
		strength: e.lampStrength
	}));
}
function o(t) {
	let i = n.get(t);
	return i === void 0 && (i = t.apron > 0 ? [] : r(t, e.studEvery, 0, !1), n.set(t, i)), i;
}
function s(e) {
	let t = new Path2D();
	return e.heading === void 0 || e.spread === void 0 ? t.arc(e.x, e.y, e.radius, 0, 2 * Math.PI) : (t.moveTo(e.x, e.y), t.arc(e.x, e.y, e.radius, e.heading - e.spread, e.heading + e.spread), t.closePath()), t;
}
var c;
function l(e, t) {
	if (c === void 0) {
		if (typeof OffscreenCanvas < "u") c = new OffscreenCanvas(e, t);
		else if (typeof document < "u") c = document.createElement("canvas");
		else return;
	}
	return c.width !== e && (c.width = e), c.height !== t && (c.height = t), c;
}
function u(e, t, n) {
	if (t.shade <= 0) return;
	let r = e.getTransform(), { width: i, height: a } = e.canvas, o = l(i, a), c = o?.getContext("2d");
	if (o === void 0 || c == null) e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = t.shade, e.fillStyle = t.tint, e.fillRect(0, 0, i, a), e.restore();
	else {
		c.setTransform(1, 0, 0, 1, 0, 0), c.globalCompositeOperation = "copy", c.globalAlpha = t.shade, c.fillStyle = t.tint, c.fillRect(0, 0, i, a), c.globalAlpha = 1, c.globalCompositeOperation = "destination-out", c.setTransform(r);
		for (let e of n) {
			let t = c.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius);
			t.addColorStop(0, `rgba(0, 0, 0, ${e.strength})`), t.addColorStop(.45, `rgba(0, 0, 0, ${e.strength * .7})`), t.addColorStop(1, "rgba(0, 0, 0, 0)"), c.fillStyle = t, c.fill(s(e));
		}
		e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(o, 0, 0), e.restore();
	}
}
function d(t, n, r, a, s, c) {
	if (r.shade <= 0) return;
	if (t.save(), r.lamps) {
		t.globalCompositeOperation = "lighter";
		for (let { x: a, y: o } of i(n)) {
			let n = t.createRadialGradient(a, o, 0, a, o, 3);
			n.addColorStop(0, e.lampColour), n.addColorStop(1, "rgba(0, 0, 0, 0)"), t.globalAlpha = .35 * r.dark, t.fillStyle = n, t.beginPath(), t.arc(a, o, 3, 0, 2 * Math.PI), t.fill();
		}
		t.globalCompositeOperation = "source-over", t.globalAlpha = 1, t.fillStyle = e.lampColour;
		for (let { x: e, y: r } of i(n)) t.beginPath(), t.arc(e, r, Math.max(.35, 2 * a), 0, 2 * Math.PI), t.fill();
	}
	let l = new Path2D(), u = Math.max(e.stud, e.studLeast * a);
	for (let { x: e, y: t } of o(n)) l.moveTo(e + u, t), l.arc(e, t, u, 0, 2 * Math.PI);
	if (s !== void 0) {
		let e = Math.max(.12, 1.1 * a);
		for (let t = 0; t < s.conesX.length; t++) c[t] !== 1 && (l.moveTo(s.conesX[t] + e, s.conesY[t]), l.arc(s.conesX[t], s.conesY[t], e, 0, 2 * Math.PI));
	}
	t.globalAlpha = .45 + .45 * r.shade, t.fillStyle = e.studColour, t.fill(l), t.restore();
}
// src/drift/light/fog.ts
var f = {
	clear: 9,
	full: 60,
	thickest: .62,
	bank: .3,
	bankEvery: 70,
	bankRadius: 22,
	shaft: .32
}, p = /* @__PURE__ */ new WeakMap();
function m(e) {
	let t = p.get(e);
	if (t === void 0) {
		t = [];
		let n = f.bankEvery / 2;
		for (let r = 0; r < e.centreX.length; r++) e.distance[r] < n || (n += f.bankEvery, t.push({
			x: e.centreX[r],
			y: e.centreY[r]
		}));
		p.set(e, t);
	}
	return t;
}
function h(e, t, n, r, i, a, o) {
	e.save();
	let c = e.createRadialGradient(n.x, n.y, f.clear, n.x, n.y, f.full);
	c.addColorStop(0, `rgba(${t}, 0)`), c.addColorStop(1, `rgba(${t}, ${f.thickest})`), e.fillStyle = c, e.fillRect(n.x - r, n.y - r, 2 * r, 2 * r);
	for (let { x: a, y: o } of m(i)) {
		if (Math.abs(a - n.x) > r + f.bankRadius || Math.abs(o - n.y) > r + f.bankRadius) continue;
		let i = e.createRadialGradient(a, o, 0, a, o, f.bankRadius);
		i.addColorStop(0, `rgba(${t}, ${f.bank})`), i.addColorStop(1, `rgba(${t}, 0)`), e.fillStyle = i, e.fillRect(a - f.bankRadius, o - f.bankRadius, 2 * f.bankRadius, 2 * f.bankRadius);
	}
	if (o > 0) {
		e.globalCompositeOperation = "lighter";
		for (let t of a) {
			let n = e.createRadialGradient(t.x, t.y, 0, t.x, t.y, t.radius);
			n.addColorStop(0, `rgba(255, 244, 228, ${f.shaft * o * t.strength})`), n.addColorStop(1, "rgba(255, 244, 228, 0)"), e.fillStyle = n, e.fill(s(t));
		}
	}
	e.restore();
}
// src/drift/light/night.ts
var g = 5;
function _(e, t, n, r, i, o, s, c, l) {
	let f = [...t.lamps ? a(n) : [], ...r];
	u(e, t, f);
	let p = f.filter((e) => e.heading !== void 0 || e.radius > g);
	t.fog !== "" && h(e, t.fog, i, o, n, p, t.dark), d(e, n, t, s, c, l);
}
export { _ as drawNight };
