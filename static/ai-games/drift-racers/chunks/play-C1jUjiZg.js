function e() {
	let e, n = () => {
		let t = e;
		if (t !== void 0) {
			e = void 0;
			for (let e of [
				t.low,
				t.high,
				t.noise,
				t.squeal,
				t.wobble
			]) try {
				e.stop();
			} catch {}
			for (let e of [
				t.engineGain,
				t.noiseGain,
				t.squealGain
			]) e.disconnect();
		}
	};
	return {
		play: (r, i, a, o) => {
			if (r === void 0) {
				n();
				return;
			}
			e?.graph !== r && (n(), e = t(r));
			let s = e, c = r.ctx.currentTime, l = (e, t) => {
				e.setTargetAtTime(t, c, .04);
			};
			l(s.low.frequency, i.pitch / 2), l(s.high.frequency, i.pitch), l(s.engineFilter.frequency, i.cutoff), l(s.engineGain.gain, o ? 0 : i.level), s.tyreFilter.type = a.filter, l(s.tyreFilter.frequency, a.freq), l(s.tyreFilter.Q, a.q);
			let u = 1 - a.grit + a.grit * 2 * Math.random();
			l(s.noiseGain.gain, o ? 0 : a.noise * u), l(s.squeal.frequency, Math.max(a.pitch, 1)), l(s.squealGain.gain, o ? 0 : a.squeal * .25);
		},
		stop: n
	};
}
function t(e) {
	let { ctx: t, buses: n } = e, r = t.createGain();
	r.gain.value = 0, r.connect(n.engine);
	let i = t.createBiquadFilter();
	i.type = "lowpass", i.Q.value = 2, i.connect(r);
	let a = t.createOscillator();
	a.type = "sawtooth";
	let o = t.createOscillator();
	o.type = "square", o.detune.value = 7;
	let s = t.createGain();
	s.gain.value = .45;
	let c = t.createGain();
	c.gain.value = .35, a.connect(s).connect(i), o.connect(c).connect(i);
	let l = t.createGain();
	l.gain.value = 0, l.connect(n.tyres);
	let u = t.createBiquadFilter();
	u.connect(l);
	let d = t.createBufferSource();
	d.buffer = e.noise, d.loop = !0, d.connect(u);
	let f = t.createGain();
	f.gain.value = 0, f.connect(n.tyres);
	let p = t.createOscillator();
	p.type = "triangle", p.connect(f);
	let m = t.createOscillator();
	m.frequency.value = 9;
	let h = t.createGain();
	h.gain.value = 25, m.connect(h).connect(p.frequency);
	for (let e of [
		o,
		a,
		d,
		p,
		m
	]) e.start();
	return {
		graph: e,
		low: o,
		high: a,
		engineFilter: i,
		engineGain: r,
		noise: d,
		tyreFilter: u,
		noiseGain: l,
		squeal: p,
		wobble: m,
		squealGain: f
	};
}
// src/drift/audio/carVoice.ts
var n = {
	idle: 900,
	top: 6800,
	pickUp: 3600,
	most: 7400,
	shifts: [
		9,
		16,
		24,
		32
	],
	free: 3e3,
	flare: 1400,
	cylinders: 4,
	quiet: .35,
	loud: 1,
	cutoff: [
		260,
		1100,
		900
	]
};
function r(e, t, r) {
	let i = s(t, 0, 1), a = Math.abs(e), o = n.shifts.filter((e) => a >= e).length, c = o === 0 ? 0 : n.shifts[o - 1], l = n.shifts[o] ?? c + (c - (n.shifts[o - 2] ?? 0)) * 1.4, u = o === 0 ? n.idle : n.pickUp, d = u + s((a - c) / (l - c), 0, 1) * (n.top - u), f = n.idle + i * (n.free - n.idle), p = Math.min(Math.max(d, o === 0 ? f : 0) + s(r, 0, 1) * i * n.flare, n.most), [m, h, g] = n.cutoff;
	return {
		gear: o + 1,
		rpm: p,
		pitch: p / 60 * (n.cylinders / 2),
		level: n.quiet + i * (n.loud - n.quiet),
		cutoff: m + p / n.top * h + i * g
	};
}
var i = {
	asphalt: {
		filter: "bandpass",
		freq: 1800,
		rise: 900,
		q: 3,
		roll: .06,
		slide: .35,
		squeal: .5,
		pitch: [720, 1100],
		grit: 0
	},
	concrete: {
		filter: "bandpass",
		freq: 2400,
		rise: 1200,
		q: 4,
		roll: .04,
		slide: .3,
		squeal: .6,
		pitch: [900, 1400],
		grit: 0
	},
	dirt: {
		filter: "lowpass",
		freq: 900,
		rise: 1400,
		q: .8,
		roll: .25,
		slide: .9,
		squeal: 0,
		pitch: [0, 0],
		grit: .7
	},
	grass: {
		filter: "lowpass",
		freq: 380,
		rise: 300,
		q: .7,
		roll: .35,
		slide: .6,
		squeal: 0,
		pitch: [0, 0],
		grit: .3
	},
	ice: {
		filter: "highpass",
		freq: 4200,
		rise: 1800,
		q: .7,
		roll: .05,
		slide: .45,
		squeal: 0,
		pitch: [0, 0],
		grit: .05
	},
	snow: {
		filter: "lowpass",
		freq: 520,
		rise: 400,
		q: .9,
		roll: .4,
		slide: .7,
		squeal: 0,
		pitch: [0, 0],
		grit: .45
	},
	sand: {
		filter: "bandpass",
		freq: 520,
		rise: 500,
		q: .6,
		roll: .2,
		slide: .7,
		squeal: 0,
		pitch: [0, 0],
		grit: .15
	},
	softSand: {
		filter: "lowpass",
		freq: 420,
		rise: 300,
		q: .6,
		roll: .45,
		slide: .8,
		squeal: 0,
		pitch: [0, 0],
		grit: .2
	}
}, a = {
	fullSpeed: 30,
	slideSpeed: 6,
	slipFrom: .06,
	slipFull: .5,
	wetSqueal: .25,
	spray: 3200
};
function o(e, t, n, r) {
	let o = i[e], c = s(t / a.slideSpeed, 0, 1) * s((Math.abs(n) - a.slipFrom) / (a.slipFull - a.slipFrom), 0, 1), l = s(t / a.fullSpeed, 0, 1), u = r && e === "asphalt";
	return {
		filter: u ? "highpass" : o.filter,
		freq: u ? a.spray : o.freq + c * o.rise,
		q: o.q,
		noise: s(o.roll * l + o.slide * c, 0, 1) * (r && (u || e === "dirt") ? 1.3 : 1),
		squeal: o.squeal * c * (u ? a.wetSqueal : 1),
		pitch: o.pitch[0] + c * (o.pitch[1] - o.pitch[0]),
		grit: o.grit,
		slide: c
	};
}
function s(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
// src/drift/audio/cues.ts
var c = 1.6;
function l(e, t) {
	if (e === void 0) return [];
	let n = [];
	t.lights > e.lights && n.push(t.lights > 3 ? { kind: "go" } : { kind: "light" }), t.cones > e.cones && n.push({ kind: "cone" }), t.level > e.level && t.level > 1 && n.push({
		kind: "step",
		level: t.level
	}), t.out && !e.out && n.push({ kind: "out" }), t.finished && !e.finished && n.push({ kind: "finish" }), t.won && !t.shown && (!e.won || e.shown) && n.push({ kind: "windup" }), t.won && t.shown && !(e.won && e.shown) && n.push({ kind: "win" }), t.lost && t.shown && !(e.lost && e.shown) && n.push({ kind: "lose" });
	for (let r of t.medals.slice(e.medals.length)) n.push({
		kind: "medal",
		medal: r
	});
	return n;
}
function u(e) {
	return 440 * 2 ** (e / 12);
}
var d = 3;
function f(e, { type: t, from: n, to: r, at: i = 0, attack: a = .005, length: o, level: s, cutoff: c, bus: l = "cues" }) {
	let { ctx: u } = e, d = u.currentTime + i, f = u.createOscillator();
	f.type = t, f.frequency.setValueAtTime(n, d), r !== void 0 && f.frequency.exponentialRampToValueAtTime(r, d + o);
	let p = u.createGain();
	p.gain.setValueAtTime(0, d), p.gain.linearRampToValueAtTime(s, d + a), p.gain.exponentialRampToValueAtTime(1e-4, d + o);
	let m = f;
	if (c !== void 0) {
		let e = u.createBiquadFilter();
		e.type = "lowpass", e.frequency.value = c, m = f.connect(e);
	}
	m.connect(p).connect(e.buses[l]), f.start(d), f.stop(d + o + .05);
}
function p(e, { filter: t, from: n, to: r, q: i = 1, at: a = 0, attack: o = .003, length: s, level: c, bus: l = "cues" }) {
	let { ctx: u } = e, d = u.currentTime + a, f = u.createBufferSource();
	f.buffer = e.noise, f.loop = !0;
	let p = u.createBiquadFilter();
	p.type = t, p.Q.value = i, p.frequency.setValueAtTime(n, d), r !== void 0 && p.frequency.exponentialRampToValueAtTime(r, d + s);
	let m = u.createGain();
	m.gain.setValueAtTime(0, d), m.gain.linearRampToValueAtTime(c, d + o), m.gain.exponentialRampToValueAtTime(1e-4, d + s), f.connect(p).connect(m).connect(e.buses[l]), f.start(d, Math.random() * 1.5), f.stop(d + s + .05);
}
function m(e, t, n, r) {
	for (let [i, a] of [
		[1, 1],
		[2.76, .45],
		[5.4, .2]
	]) f(e, {
		type: "sine",
		from: t * i,
		at: n,
		attack: .002,
		length: .9 / i ** .3,
		level: r * a
	});
}
function h(e, t) {
	switch (t.kind) {
		case "light":
			f(e, {
				type: "square",
				from: u(0),
				length: .22,
				level: .35,
				cutoff: 2400
			});
			return;
		case "go":
			f(e, {
				type: "square",
				from: u(12),
				length: .6,
				level: .35,
				cutoff: 3200
			}), f(e, {
				type: "square",
				from: u(19),
				length: .6,
				level: .2,
				cutoff: 3200
			});
			return;
		case "cone":
			f(e, {
				type: "triangle",
				from: 340,
				to: 150,
				length: .12,
				level: .6
			}), p(e, {
				filter: "bandpass",
				from: 1800,
				q: 2,
				length: .05,
				level: .5
			});
			return;
		case "step": {
			let n = [
				0,
				4,
				7,
				12,
				16,
				19,
				24
			], r = d + n[Math.min(t.level - 1, n.length - 1)];
			f(e, {
				type: "square",
				from: u(r - 5),
				length: .08,
				level: .22,
				cutoff: 3500
			}), f(e, {
				type: "square",
				from: u(r),
				at: .07,
				length: .22,
				level: .25,
				cutoff: 3500
			});
			return;
		}
		case "out":
			f(e, {
				type: "sine",
				from: 120,
				to: 38,
				length: .5,
				level: .9
			}), p(e, {
				filter: "lowpass",
				from: 600,
				to: 120,
				length: .4,
				level: .7
			});
			return;
		case "finish":
			for (let [t, n] of [
				15,
				19,
				22
			].entries()) f(e, {
				type: "triangle",
				from: u(n),
				at: t * .05,
				length: .9,
				level: .3
			});
			return;
		case "windup":
			p(e, {
				filter: "bandpass",
				from: 220,
				to: 3200,
				q: 3,
				attack: c * .9,
				length: c,
				level: .35
			}), f(e, {
				type: "sawtooth",
				from: 55,
				to: 220,
				attack: c * .9,
				length: c,
				level: .18,
				cutoff: 900
			});
			return;
		case "win":
			p(e, {
				filter: "lowpass",
				from: 2400,
				to: 200,
				length: .35,
				level: .6
			});
			for (let [t, n] of [
				d,
				7,
				10
			].entries()) f(e, {
				type: "square",
				from: u(n),
				at: t * .08,
				length: .16,
				level: .22,
				cutoff: 3e3
			});
			for (let t of [
				15,
				19,
				22
			]) f(e, {
				type: "sawtooth",
				from: u(t),
				at: .24,
				attack: .02,
				length: 1.2,
				level: .13,
				cutoff: 2600
			});
			return;
		case "lose":
			for (let [t, n] of [
				10,
				6,
				2
			].entries()) f(e, {
				type: "triangle",
				from: u(n),
				at: t * .28,
				length: .42,
				level: .32
			});
			f(e, {
				type: "triangle",
				from: u(-10),
				at: .84,
				length: 1.2,
				level: .3
			});
			return;
		case "medal":
			if (t.medal === "gold") {
				let t = [
					-2,
					2,
					5
				], n = [
					d,
					7,
					10,
					15
				];
				for (let n of [0, .15]) for (let r of t) f(e, {
					type: "sawtooth",
					from: u(r),
					at: n,
					attack: .015,
					length: .12,
					level: .1,
					cutoff: 2200
				});
				for (let t of n) f(e, {
					type: "sawtooth",
					from: u(t),
					at: .3,
					attack: .015,
					length: 1.3,
					level: .1,
					cutoff: 2200
				});
				m(e, u(27), .3, .25);
			} else m(e, u(t.medal === "silver" ? 29 : 22), 0, .3);
			return;
		case "click":
			f(e, {
				type: "square",
				from: 1500,
				to: 900,
				length: .035,
				level: .12,
				cutoff: 5e3
			});
			return;
	}
}
// src/drift/audio/music.ts
var g = [
	"pad",
	"bass",
	"arp",
	"kick",
	"hats",
	"clap",
	"lead"
], _ = {
	bpm: 124,
	steps: 16,
	bars: 8,
	ahead: .2,
	chords: [
		[
			0,
			3,
			7
		],
		[
			-4,
			0,
			3
		],
		[
			3,
			7,
			10
		],
		[
			-2,
			2,
			5
		],
		[
			0,
			3,
			7
		],
		[
			-4,
			0,
			3
		],
		[
			-2,
			2,
			5
		],
		[
			-5,
			-1,
			2
		]
	],
	riff: [
		12,
		null,
		10,
		12,
		null,
		15,
		14,
		null,
		12,
		null,
		10,
		7,
		null,
		8,
		7,
		null
	]
};
function v(e, t) {
	let n = (e) => ({
		pad: e,
		bass: e,
		arp: e,
		kick: e,
		hats: e,
		clap: e,
		lead: e
	});
	if (e === "off") return {
		gain: 0,
		layers: n(0)
	};
	if (t.menu) return {
		gain: 1,
		layers: n(1)
	};
	if (e === "loop") return {
		gain: .45,
		layers: {
			...n(1),
			clap: 0,
			lead: 0
		}
	};
	let r = t.level, i = (e) => +(r >= e);
	return {
		gain: .35 + .13 * Math.min(r, 5),
		layers: {
			pad: 1,
			bass: i(1),
			arp: i(2),
			kick: i(1),
			hats: i(2),
			clap: i(3),
			lead: i(4)
		}
	};
}
function y(e) {
	let t = e % (_.steps * _.bars), n = Math.floor(t / _.steps), r = t % _.steps, i = _.chords[n], a = i[0], o = [];
	if (r === 0) for (let e of i) o.push({
		layer: "pad",
		pitch: e,
		length: _.steps
	});
	[
		0,
		3,
		6,
		8,
		10,
		11,
		14
	].includes(r) && o.push({
		layer: "bass",
		pitch: a - 12 + (r === 6 || r === 14 ? 12 : 0),
		length: 2
	});
	let s = [
		0,
		1,
		2,
		1,
		2,
		0,
		1,
		2
	];
	if (o.push({
		layer: "arp",
		pitch: i[s[r % s.length]] + 12 + (r >= 8 ? 12 : 0),
		length: 1
	}), r % 4 == 0 && o.push({
		layer: "kick",
		pitch: 0,
		length: 1
	}), r % 4 == 2 && o.push({
		layer: "hats",
		pitch: 0,
		length: 1
	}), (r === 4 || r === 12) && o.push({
		layer: "clap",
		pitch: 0,
		length: 1
	}), r % 2 == 0) {
		let e = _.riff[n % 2 * 8 + r / 2];
		e != null && o.push({
			layer: "lead",
			pitch: e + 12,
			length: 2
		});
	}
	return o;
}
var b = {
	pad: .16,
	bass: .32,
	arp: .1,
	kick: .6,
	hats: .12,
	clap: .22,
	lead: .12
};
function x() {
	let e, t = 0, n = 0, r = 60 / _.bpm / 4, i = () => {
		e !== void 0 && (e.out.disconnect(), e = void 0);
	};
	return {
		play: (a, o, s) => {
			if (a === void 0 || s === "off") {
				i();
				return;
			}
			let { ctx: c } = a;
			if (e?.graph !== a) {
				i();
				let r = c.createGain();
				r.gain.value = 0, r.connect(a.buses.music);
				let o = () => {
					let e = c.createGain();
					return e.gain.value = 0, e.connect(r), e;
				};
				e = {
					graph: a,
					out: r,
					layers: {
						pad: o(),
						bass: o(),
						arp: o(),
						kick: o(),
						hats: o(),
						clap: o(),
						lead: o()
					}
				}, t = 0, n = c.currentTime + .05;
			}
			let l = e, u = c.currentTime, { gain: d, layers: f } = v(s, o);
			l.out.gain.setTargetAtTime(d, u, .3);
			for (let e of g) l.layers[e].gain.setTargetAtTime(f[e], u, .15);
			for (n < u && (n = u + .05); n < u + _.ahead;) {
				for (let e of y(t)) f[e.layer] > 0 && C(a, l.layers[e.layer], e, n, r);
				t += 1, n += r;
			}
		},
		stop: i
	};
}
function S(e) {
	return 220 * 2 ** (e / 12);
}
function C(e, t, n, r, i) {
	let { ctx: a } = e, o = b[n.layer], s = n.length * i, c = (e, n, i) => {
		let s = a.createGain();
		return s.gain.setValueAtTime(0, r), s.gain.linearRampToValueAtTime(o, r + e), s.gain.setValueAtTime(o, r + e + n), s.gain.exponentialRampToValueAtTime(1e-4, r + e + n + i), s.connect(t), s;
	}, l = (e, t, n, i = 0, o = r + s + .4) => {
		let c = a.createOscillator();
		return c.type = e, c.frequency.setValueAtTime(t, r), c.detune.value = i, c.connect(n), c.start(r), c.stop(o), c;
	}, u = (e, t) => {
		let n = a.createBiquadFilter();
		return n.type = "lowpass", n.frequency.value = e, n.connect(t), n;
	}, d = (t, n, i, o) => {
		let s = a.createBufferSource();
		s.buffer = e.noise;
		let c = a.createBiquadFilter();
		c.type = t, c.frequency.value = n, s.connect(c).connect(i), s.start(r, Math.random() * 1.5), s.stop(o);
	};
	switch (n.layer) {
		case "pad": {
			let e = u(1100, c(.3, s - .5, .5));
			l("sawtooth", S(n.pitch), e, -8, r + s + .6), l("sawtooth", S(n.pitch), e, 8, r + s + .6);
			return;
		}
		case "bass":
			l("square", S(n.pitch), u(500, c(.005, s * .6, .08)));
			return;
		case "arp":
			l("square", S(n.pitch), u(2600, c(.003, 0, .12)));
			return;
		case "lead": {
			let e = u(3e3, c(.01, s * .7, .15));
			l("square", S(n.pitch), e, -5), l("sawtooth", S(n.pitch), e, 5);
			return;
		}
		case "kick":
			l("sine", 150, c(.002, .02, .25), 0, r + .35).frequency.exponentialRampToValueAtTime(42, r + .12);
			return;
		case "hats":
			d("highpass", 7500, c(.001, 0, .05), r + .1);
			return;
		case "clap":
			d("bandpass", 1500, c(.002, .01, .16), r + .25);
			return;
	}
}
// src/drift/audio/places.ts
var w = {
	crowd: {
		filter: "bandpass",
		freq: 650,
		q: .7,
		level: .5,
		wander: .5,
		rate: .09,
		sweep: .15,
		hum: 0
	},
	harbour: {
		filter: "lowpass",
		freq: 420,
		q: .5,
		level: .6,
		wander: .9,
		rate: .13,
		sweep: .5,
		hum: 0,
		calls: [3, 10]
	},
	ice: {
		filter: "bandpass",
		freq: 520,
		q: 2.5,
		level: .5,
		wander: .8,
		rate: .07,
		sweep: .6,
		hum: 0
	},
	sand: {
		filter: "bandpass",
		freq: 950,
		q: 1.5,
		level: .35,
		wander: .6,
		rate: .06,
		sweep: .4,
		hum: 0
	},
	garage: {
		filter: "lowpass",
		freq: 170,
		q: .7,
		level: .5,
		wander: .1,
		rate: .05,
		sweep: 0,
		hum: .12,
		calls: [2, 6]
	},
	country: {
		filter: "lowpass",
		freq: 340,
		q: .5,
		level: .22,
		wander: .5,
		rate: .08,
		sweep: .3,
		hum: 0,
		calls: [2, 7]
	}
}, T = {
	rain: .55,
	fade: .8,
	delay: [.3, 2.2],
	crack: .7,
	roll: 4.5,
	cheer: .9,
	cheerDecay: .6
};
function E() {
	let e, t = [Math.random() * 6.3, Math.random() * 6.3], n = 0, r = 0, i, a = () => {
		let t = e;
		if (t !== void 0) {
			e = void 0, i = void 0;
			for (let e of [
				t.bed,
				t.hum,
				t.rain
			]) try {
				e.stop();
			} catch {}
			for (let e of [
				t.bedGain,
				t.humGain,
				t.rainGain
			]) e.disconnect();
		}
	};
	return {
		play: (o, s) => {
			if (o === void 0) {
				a();
				return;
			}
			e?.graph !== o && (a(), e = D(o));
			let c = e, l = o.ctx.currentTime, u = w[s.place], d = i === void 0 ? 0 : Math.min(l - i.time, .25);
			s.place === "crowd" && i !== void 0 && s.level > i.level && s.level > 1 && (r = T.cheer), r *= Math.exp(-T.cheerDecay * d);
			let f = .5 + .3 * Math.sin(2 * Math.PI * u.rate * l + t[0]) + .2 * Math.sin(2 * Math.PI * u.rate * 1.7 * l + t[1]), p = u.level * (1 - u.wander / 2 + u.wander * f) * (1 + r), m = i?.place === s.place ? .1 : .4;
			c.bedFilter.type = u.filter, c.bedFilter.Q.setTargetAtTime(u.q, l, m), c.bedFilter.frequency.setTargetAtTime(u.freq * (1 + u.sweep * (f - .5)) * (1 + r * .5), l, m);
			let h = +!s.menu;
			c.bedGain.gain.setTargetAtTime(p * h, l, m), c.humGain.gain.setTargetAtTime(u.hum * h, l, .4), c.rainGain.gain.setTargetAtTime(s.wet ? T.rain * h : 0, l, T.fade / 3), i?.place === s.place ? u.calls !== void 0 && l >= n && (s.menu || O(o, s.place), n = l + A(u.calls)) : n = l + A(u.calls ?? [1, 1]), i !== void 0 && s.strikes > i.strikes && k(o), i = {
				place: s.place,
				strikes: s.strikes,
				level: s.level,
				time: l
			};
		},
		stop: a
	};
}
function D(e) {
	let { ctx: t, buses: n } = e, r = () => {
		let n = t.createBufferSource();
		return n.buffer = e.noise, n.loop = !0, n;
	}, i = () => {
		let e = t.createGain();
		return e.gain.value = 0, e.connect(n.place), e;
	}, a = i(), o = t.createBiquadFilter(), s = r();
	s.connect(o).connect(a);
	let c = i(), l = t.createOscillator();
	l.type = "triangle", l.frequency.value = 58, l.connect(c);
	let u = i(), d = t.createBiquadFilter();
	d.type = "highpass", d.frequency.value = 900;
	let f = t.createBiquadFilter();
	f.type = "lowpass", f.frequency.value = 7e3;
	let p = r();
	return p.connect(d).connect(f).connect(u), s.start(0, Math.random() * 1.5), p.start(0, Math.random() * 1.5), l.start(), {
		graph: e,
		bed: s,
		bedFilter: o,
		bedGain: a,
		hum: l,
		humGain: c,
		rain: p,
		rainGain: u
	};
}
function O(e, t) {
	let n = "place";
	if (t === "harbour") {
		let t = 2 + Math.floor(Math.random() * 2), r = 1150 + Math.random() * 300;
		for (let i = 0; i < t; i++) {
			let t = i * (.32 + Math.random() * .08);
			f(e, {
				type: "triangle",
				from: r,
				to: r * 1.6,
				at: t,
				attack: .02,
				length: .07,
				level: .12,
				bus: n
			}), f(e, {
				type: "triangle",
				from: r * 1.6,
				to: r * .9,
				at: t + .07,
				attack: .005,
				length: .22,
				level: .12,
				cutoff: 3e3,
				bus: n
			});
		}
	} else if (t === "country") {
		let t = 3 + Math.floor(Math.random() * 4), r = 3e3 + Math.random() * 1200;
		for (let i = 0; i < t; i++) f(e, {
			type: "sine",
			from: r,
			to: r * 1.35,
			at: i * .09,
			attack: .005,
			length: .06,
			level: .08,
			bus: n
		});
	} else if (t === "garage") {
		let t = 1400 + Math.random() * 600;
		f(e, {
			type: "sine",
			from: t,
			to: t * .5,
			length: .06,
			level: .15,
			bus: n
		}), f(e, {
			type: "sine",
			from: t,
			to: t * .5,
			at: .19,
			length: .06,
			level: .05,
			bus: n
		});
	}
}
function k(e) {
	let t = "place", n = A(T.delay);
	n < T.crack && p(e, {
		filter: "highpass",
		from: 1800,
		to: 400,
		at: n,
		length: .25,
		level: .5,
		bus: t
	}), p(e, {
		filter: "lowpass",
		from: 420,
		to: 70,
		at: n,
		attack: .25,
		length: T.roll,
		level: 1,
		bus: t
	}), p(e, {
		filter: "lowpass",
		from: 250,
		to: 60,
		at: n + .6 + Math.random() * .8,
		attack: .4,
		length: T.roll * .7,
		level: .7,
		bus: t
	});
}
function A([e, t]) {
	return e + Math.random() * (t - e);
}
// src/drift/audio/play.ts
function j() {
	let t = e(), n = E(), i = x(), a;
	return {
		play(e, s) {
			if (e !== void 0) for (let t of l(a, s)) h(e, t);
			a = e === void 0 ? void 0 : s;
			let c = o(s.ground, s.speed, s.slip, s.wet);
			t.play(e, r(s.speed, s.throttle, c.slide), c, s.paused || s.menu), n.play(e, s), i.play(e, s, s.music);
		},
		cue(e, t) {
			h(e, t);
		},
		stop() {
			t.stop(), n.stop(), i.stop();
		}
	};
}
export { j as createPlayer };
