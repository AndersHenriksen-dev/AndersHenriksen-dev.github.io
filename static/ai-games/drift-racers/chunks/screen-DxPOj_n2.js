import { t as e } from "./theme-BHHrony1.js";
// src/drift/ui/focus.ts
function t(e, t, r) {
	let i = (e.left + e.right) / 2, a = (e.top + e.bottom) / 2, o, s = 1e400;
	return t.forEach((t, c) => {
		if (t === e) return;
		let l = (t.left + t.right) / 2, u = (t.top + t.bottom) / 2, d, f;
		if (r === "right" ? [d, f] = [t.left - i, n(u, t.top, t.bottom, e.top, e.bottom)] : r === "left" ? [d, f] = [i - t.right, n(u, t.top, t.bottom, e.top, e.bottom)] : r === "down" ? [d, f] = [t.top - a, n(l, t.left, t.right, e.left, e.right)] : [d, f] = [a - t.bottom, n(l, t.left, t.right, e.left, e.right)], d < 0) return;
		let p = d + 4 * f;
		p < s && ([o, s] = [c, p]);
	}), o;
}
function n(e, t, n, r, i) {
	return n >= r && t <= i ? 0 : e < r ? r - e : e - i;
}
var r = {
	first: .32,
	then: .11
}, i = .5, a = {
	a: 0,
	b: 1,
	y: 3,
	leftBumper: 4,
	rightBumper: 5,
	up: 12,
	down: 13,
	left: 14,
	right: 15
}, o = {
	ArrowUp: "up",
	ArrowDown: "down",
	ArrowLeft: "left",
	ArrowRight: "right"
}, s = {
	Escape: "back",
	Backspace: "back",
	KeyQ: "previous",
	KeyE: "next"
};
function c(e) {
	let t = (t) => e.buttons[t]?.pressed ?? !1, [n, r] = [e.axes[0] ?? 0, e.axes[1] ?? 0];
	if (t(a.up) || r < -.5) return "up";
	if (t(a.down) || r > i) return "down";
	if (t(a.left) || n < -.5) return "left";
	if (t(a.right) || n > i) return "right";
}
function l(e, n, i = {}) {
	let l = e.ownerDocument.defaultView, u, d = 0, f = {
		direction: void 0,
		wait: 0
	}, p = /* @__PURE__ */ new Set(), m, h = "keys", g = () => [...e.querySelectorAll("[data-focus]")].filter((e) => !e.hidden), _ = (t) => {
		let n = t && e.contains(t) ? t : g()[0];
		n !== u && (u?.classList.remove("ui-focused"), u = n, n !== void 0 && (n.classList.add("ui-focused"), n.focus({ preventScroll: !0 }), n.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		})));
	}, v = (n) => {
		let r = g();
		if (u === void 0 || !e.contains(u)) return _(r[0]);
		let i = r.map((e) => e.getBoundingClientRect()), a = t(i[r.indexOf(u)], i, n);
		a !== void 0 && _(r[a]);
	}, y = () => {
		u?.click();
	}, b = (e) => {
		e !== h && (h = e, i.onDevice?.(e));
	}, x = (t) => {
		if (t.ctrlKey || t.metaKey || t.altKey || !e.isConnected) return;
		let n = o[t.code], r = s[t.code];
		(n !== void 0 || r !== void 0 || t.code === "Enter" || t.code === "Space") && (t.preventDefault(), b("keys"), n === void 0 ? r === void 0 ? t.repeat || y() : i.onAction?.(r) : v(n));
	}, S = (t) => {
		if (t.pointerType === "touch") return;
		let n = t.target.closest("[data-focus]");
		b("pointer"), n && e.contains(n) && _(n);
	}, C = (t) => {
		b(t.pointerType === "touch" ? "touch" : "pointer");
		let n = t.target.closest("[data-focus]");
		n && e.contains(n) && _(n);
	}, w = (e) => {
		d = l.requestAnimationFrame(w);
		let t = m === void 0 ? 0 : (e - m) / 1e3;
		m = e;
		let o = n(l);
		if (o === void 0) return;
		let s = c(o);
		s === void 0 ? f = {
			direction: void 0,
			wait: 0
		} : (b("pad"), s === f.direction ? (f.wait -= t) <= 0 && (f.wait = r.then, v(s)) : (f = {
			direction: s,
			wait: r.first
		}, v(s)));
		let u = new Set(o.buttons.flatMap((e, t) => e.pressed ? [t] : [])), h = (e) => u.has(e) && !p.has(e);
		p = u;
		let g = [
			[a.b, "back"],
			[a.y, "secondary"],
			[a.leftBumper, "previous"],
			[a.rightBumper, "next"]
		];
		h(a.a) && (b("pad"), y());
		for (let [e, t] of g) h(e) && (b("pad"), i.onAction?.(t));
	};
	return l.addEventListener("keydown", x), e.addEventListener("pointermove", S), e.addEventListener("pointerdown", C), d = l.requestAnimationFrame(w), _(g()[0]), {
		device: () => h,
		items: g,
		current: () => u,
		focus: _,
		move: v,
		press: y,
		destroy: () => {
			l.removeEventListener("keydown", x), e.removeEventListener("pointermove", S), e.removeEventListener("pointerdown", C), l.cancelAnimationFrame(d), u?.classList.remove("ui-focused");
		}
	};
}
// src/drift/ui/trackArt.ts
var u = /* @__PURE__ */ new Map(), d = 720;
function f(e, t, n, r, i, a, o) {
	let s = Math.min(1, d / Math.max(a, o)), [c, l] = [Math.max(1, Math.round(a * s)), Math.max(1, Math.round(o * s))], f = Math.min(t.defaultView?.devicePixelRatio || 1, 2), p = `${n}|${c}x${l}@${f}`, m = u.get(p);
	if (m === void 0) {
		m = t.createElement("canvas"), m.width = Math.round(c * f), m.height = Math.round(l * f);
		let a = m.getContext("2d");
		a !== null && e.drawTrackArt(a, r, e.trackPaths(r, i, n.split(":")[1] ?? ""), i, [c, l], f), u.set(p, m);
	}
	let h = t.createElement("canvas");
	return h.width = m.width, h.height = m.height, h.getContext("2d")?.drawImage(m, 0, 0), h.className = "ui-tile-art", h.setAttribute("aria-hidden", "true"), h;
}
// src/drift/trophyRoom/model.ts
var p = () => ({
	gold: {
		won: 0,
		total: 0
	},
	silver: {
		won: 0,
		total: 0
	},
	bronze: {
		won: 0,
		total: 0
	}
});
function m(e, t) {
	if (e) return "gold";
	if (t.some((e) => e.silver)) return "silver";
	if (t.some((e) => e.cups.some((e) => e.won))) return "bronze";
}
function h(e, t, n) {
	let r = e.conditionsFor(t.id).map((r) => {
		let i = e.offTrackFor(t.id, r);
		return {
			condition: r,
			cups: e.ghostsFor(t.id).map((a) => ({
				ghost: e.ghostLabels[a],
				prose: e.ghostProse[a],
				off: i.includes(a),
				won: !i.includes(a) && n(e.ghostTrophy(t.id, r, a))
			})),
			silver: n(e.silverTrophy(t.id, r))
		};
	}), i = n(e.goldTrophy(t.id));
	return {
		id: t.id,
		name: t.name,
		best: m(i, r),
		gold: i,
		conditions: r
	};
}
function g(e, t) {
	for (let n of t.conditions) {
		for (let t of n.cups) t.off || (e.bronze.total += 1, e.bronze.won += Number(t.won));
		e.silver.total += 1, e.silver.won += Number(n.silver);
	}
	e.gold.total += 1, e.gold.won += Number(t.gold);
}
function _(e, t, n) {
	return t.filter((e) => e.tracks.length > 0).map((t) => {
		let r = t.tracks.map((t) => h(e, t, n)), i = p();
		for (let e of r) g(i, e);
		return {
			id: t.id,
			title: t.title,
			tracks: r,
			counts: i
		};
	});
}
function v(e) {
	let t = p();
	for (let n of e) for (let e of [
		"gold",
		"silver",
		"bronze"
	]) t[e].won += n.counts[e].won, t[e].total += n.counts[e].total;
	return t;
}
function y(e) {
	let t = e.gold.won + e.silver.won + e.bronze.won, n = e.gold.total + e.silver.total + e.bronze.total;
	return n === 0 ? 0 : Math.floor(100 * t / n);
}
function b(e) {
	let t;
	for (let n of e) for (let e of n.tracks) {
		if (e.gold || e.best === void 0) continue;
		let r = e.conditions.flatMap((e) => e.cups.filter((e) => !e.off && !e.won).map((t) => ({
			prose: t.prose,
			condition: e.condition
		})));
		r.length > 0 && (t === void 0 || r.length < t.left.length) && (t = {
			track: e,
			world: n,
			left: r
		});
	}
	return t;
}
// src/drift/trophyRoom/screen.ts
var x = [
	"gold",
	"silver",
	"bronze"
], S = {
	gold: "Gold",
	silver: "Silver",
	bronze: "Bronze"
}, C = [
	["silver", .74],
	["gold", 1],
	["bronze", .56]
], w = {
	gold: [
		"#fff1b0",
		"#f5c542",
		"#a8781a"
	],
	silver: [
		"#ffffff",
		"#d5dbe6",
		"#7d8794"
	],
	bronze: [
		"#f0b986",
		"#cd7f45",
		"#6e3f1d"
	]
}, T = 400, E = "\n.dr-room { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; gap: clamp(10px, 1.6vw, 18px); overflow: auto;\n  padding: clamp(14px, 3.1vw, 40px); padding-top: clamp(12px, 2vw, 26px); }\n.dr-room-body { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 18px; }\n.dr-room .ui-header button { cursor: pointer; }\n.dr-room-pod { position: relative; flex: 0 0 44%; min-height: 230px; border-radius: 4px; overflow: hidden;\n  background: radial-gradient(60% 90% at 50% 100%, var(--ui-raised), var(--ui-bg) 70%); }\n.dr-room-sum { position: absolute; left: clamp(12px, 2vw, 24px); top: clamp(10px, 1.6vw, 18px); width: 22%; }\n.dr-room-sum p { margin: 6px 0 10px; color: var(--ui-muted); font-weight: 700; letter-spacing: 1px; font-size: clamp(13px, 1.3vw, 16px); text-transform: uppercase; }\n.dr-room-stands { position: absolute; left: 26%; right: 26%; bottom: 0; top: 0; display: flex; align-items: flex-end; justify-content: center; gap: 1.2%; }\n.dr-room-stand { position: relative; flex: 1; max-width: 220px; min-height: clamp(64px, 12vw, 96px); background: var(--ui-surface); border-top: 4px solid; display: flex; flex-direction: column;\n  align-items: center; padding-top: 6px; }\n.dr-room-stand svg { position: absolute; bottom: 100%; width: 58%; max-width: 118px; height: auto; margin-bottom: 4px; }\n.dr-room-stand .dr-room-n { font-weight: 800; font-style: italic; font-size: clamp(26px, 4.2vw, 54px); line-height: 1; font-variant-numeric: tabular-nums; }\n.dr-room-stand .dr-room-n small { font-size: 0.48em; color: var(--ui-muted); }\n.dr-room-kind { font-size: clamp(12px, 1.2vw, 15px); font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }\n.dr-room-next { position: absolute; right: clamp(12px, 2vw, 24px); top: clamp(10px, 1.6vw, 18px); width: 24%; text-align: right; background: none;\n  border: 0; padding: 6px; font: inherit; color: inherit; border-radius: 4px; }\n.dr-room-next .ui-tag { position: static; display: inline-block; }\n.dr-room-next h3 { margin: 8px 0 2px; font-style: italic; font-weight: 800; font-size: clamp(20px, 2.2vw, 28px); line-height: 1; text-transform: uppercase; }\n.dr-room-next p { margin: 0; color: var(--ui-text-2); font-size: clamp(14px, 1.4vw, 18px); font-weight: 600; }\n.dr-room-tiles { flex: 1; min-height: 150px; display: grid; grid-template-columns: repeat(var(--dr-worlds), minmax(0, 1fr)); gap: 12px; }\n.dr-room-tile { display: flex; flex-direction: column; }\n.dr-room-tile .dr-room-art { position: relative; flex: 0 0 38%; min-height: 48px; }\n.dr-room-tile .dr-room-in { padding: 8px 12px 10px; }\n.dr-room-tile h3 { margin: 0; font-style: italic; font-weight: 800; font-size: clamp(15px, 1.7vw, 21px); line-height: 1; text-transform: uppercase; }\n.dr-room-tile .dr-room-pc { font-weight: 800; font-style: italic; font-size: clamp(26px, 3.1vw, 40px); line-height: 1; margin-top: 6px; font-variant-numeric: tabular-nums; }\n.dr-room-line { display: flex; align-items: center; gap: 6px; font-size: clamp(13px, 1.3vw, 16px); font-weight: 700; margin-top: 3px; font-variant-numeric: tabular-nums; }\n.dr-room-line .ui-dot { width: 11px; height: 11px; }\n.dr-room-line small { color: var(--ui-muted); font-size: inherit; }\n.dr-room-world { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--ui-surface); border-radius: 4px; overflow: hidden; }\n.dr-room-banner { position: relative; flex: 0 0 clamp(80px, 15vh, 120px); }\n.dr-room-banner .ui-tile-label { display: flex; align-items: flex-end; gap: 16px; }\n.dr-room-banner .ui-tile-label h2 { font-size: clamp(26px, 3.1vw, 40px); }\n.dr-room-banner .ui-tile-label span { margin-left: auto; font-weight: 700; letter-spacing: 1px; font-size: clamp(14px, 1.4vw, 18px); text-transform: uppercase; }\n.dr-room-table { flex: 1; min-height: 0; overflow-y: auto; padding: 0 6px 8px; }\n.dr-room-row { display: grid; grid-template-columns: var(--dr-cols); align-items: center; min-height: 44px; width: 100%; border: 0; border-top: 1px solid var(--ui-line);\n  background: none; color: inherit; font: inherit; padding: 0 12px 0 16px; text-align: center; position: relative; }\n.dr-room-row.dr-room-head { min-height: 36px; border-top: 0; font-size: clamp(12px, 1.1vw, 14px); letter-spacing: 1px; color: var(--ui-muted); font-weight: 700;\n  text-transform: uppercase; position: sticky; top: 0; background: var(--ui-surface); z-index: 1; }\n.dr-room-row > :first-child { text-align: left; }\n.dr-room-row .dr-room-name { font-style: italic; font-weight: 800; font-size: clamp(15px, 1.5vw, 19px); text-transform: uppercase; }\n.dr-room-row.ui-focused { outline: none; background: var(--ui-raised); }\n.dr-room-row.ui-focused::before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--ui-accent); }\n.dr-room-cell { display: inline-flex; gap: 4px; align-items: center; }\n.dr-room-cell .ui-dot { width: 11px; height: 11px; }\n.dr-room-cell .dr-room-silver { margin-left: 4px; box-shadow: 0 0 0 2px var(--ui-surface), 0 0 0 3px var(--ui-silver); }\n.dr-room-cell .dr-room-off { width: 11px; text-align: center; color: var(--ui-muted); line-height: 11px; }\n.dr-room-none { color: var(--ui-muted); }\n.dr-room-cup { width: 22px; height: 26px; vertical-align: middle; }\n@media (max-width: 760px) {\n  .dr-room-pod { flex: none; min-height: 0; padding: 12px; display: grid; grid-template-columns: 1fr; gap: 12px; }\n  .dr-room-sum, .dr-room-next { position: static; width: auto; text-align: left; }\n  .dr-room-stands { position: relative; inset: auto; height: 190px; padding-top: 70px; }\n  .dr-room-tiles { grid-template-columns: 1fr 1fr; grid-auto-rows: 190px; flex: none; }\n  .dr-room .ui-header > :not(.ui-title):not(.ui-header-end) { display: none; }\n}\n", D = "http://www.w3.org/2000/svg", O = 0;
function k(e, t, n, ...r) {
	let i = e.createElementNS(D, t);
	for (let [e, t] of Object.entries(n)) i.setAttribute(e, String(t));
	return i.append(...r), i;
}
function A(e, t) {
	let [n, r, i] = w[t], a = `dr-room-m${O += 1}`;
	return k(e, "svg", {
		viewBox: "-50 -62 100 112",
		"aria-hidden": "true"
	}, k(e, "defs", {}, k(e, "radialGradient", {
		id: a,
		cx: "35%",
		cy: "30%",
		r: "80%"
	}, k(e, "stop", {
		offset: "0",
		"stop-color": n
	}), k(e, "stop", {
		offset: "0.5",
		"stop-color": r
	}), k(e, "stop", {
		offset: "1",
		"stop-color": i
	}))), k(e, "path", {
		d: "M-26,-60 L-8,-60 L4,-22 L-12,-18Z",
		fill: "#ffcc00"
	}), k(e, "path", {
		d: "M26,-60 L8,-60 L-4,-22 L12,-18Z",
		fill: "#c9a400"
	}), k(e, "circle", {
		r: 36,
		fill: `url(#${a})`,
		stroke: i,
		"stroke-width": 2
	}), k(e, "circle", {
		r: 28,
		fill: "none",
		stroke: i,
		"stroke-width": 2
	}), k(e, "path", {
		d: "M0,-17 L5,-6 L17,-5 L8,3 L11,15 L0,9 L-11,15 L-8,3 L-17,-5 L-5,-6Z",
		fill: n,
		stroke: i,
		"stroke-width": 1.2
	}));
}
function j(e, t) {
	let [n, r, i] = w.gold, a = "M8 4h24v8c0 9-5 16-12 17C13 28 8 21 8 12Z", o = "M8 8H3c0 7 3 11 6 12 M32 8h5c0 7-3 11-6 12";
	return k(e, "svg", {
		viewBox: "0 0 40 48",
		class: "dr-room-cup",
		"aria-hidden": "true"
	}, ...t ? [
		k(e, "path", {
			d: o,
			fill: "none",
			stroke: r,
			"stroke-width": 2.5
		}),
		k(e, "path", {
			d: a,
			fill: r
		}),
		k(e, "rect", {
			x: 8,
			y: 4,
			width: 24,
			height: 3,
			fill: n
		}),
		k(e, "rect", {
			x: 17,
			y: 28,
			width: 6,
			height: 9,
			fill: i
		}),
		k(e, "rect", {
			x: 11,
			y: 37,
			width: 18,
			height: 7,
			rx: 1,
			fill: r
		})
	] : [k(e, "path", {
		d: `${a} M17 29h6v8h5v5H12v-5h5Z ${o}`,
		fill: "none",
		stroke: "#ffffff30",
		"stroke-width": 2
	})]);
}
function M(e) {
	return {
		Dry: "in the dry",
		Wet: "in the wet",
		"Drift mode": "in drift mode",
		"Drift mode, wet": "in drift mode in the wet"
	}[e] ?? e.toLowerCase();
}
function N(e) {
	let t = e.left[0], n = `the ${t.prose} ${M(t.condition.label)}`;
	return e.left.length === 1 ? `One cup left, so beat ${n} and the gold is yours` : `${e.left.length} cups left for the gold, so beat ${n} next`;
}
function P(t, n, r, i, a) {
	let { el: o } = n;
	e(t), t.getElementById("dr-room-css") || t.head.append(o("style", { id: "dr-room-css" }, E));
	let s = t.defaultView ?? window, c = s.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, u = _(n.trophyRules, r, i), d = v(u), p = new Map(r.map((e) => [e.id, e.art])), m = o("span", {}), h = x.reduce((e, t) => e + d[t].won, 0), g = x.reduce((e, t) => e + d[t].total, 0), w = o("div", { class: "ui-header" }, o("h1", { class: "ui-title" }, "Trophy ", o("em", {}, "Room")), m, o("div", { class: "ui-header-end" }, o("span", {}, "Medals ", o("b", {}, String(h)), `/${g}`))), D = o("div", { class: "dr-room-body" }), O = o("div", { class: "ui-footer" }), k = o("section", {
		class: "dr-ui dr-room",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Trophy room"
	}, w, D, O);
	t.body.append(k);
	let M, P, F = 0, I = () => {
		let e = [...D.querySelectorAll("[data-to]")], t = (t) => {
			for (let n of e) {
				let e = Number(n.dataset.to);
				n.textContent = `${Math.round(e * t)}${n.dataset.unit ?? ""}`;
			}
		};
		if (s.cancelAnimationFrame(F), c) return t(1);
		let n = s.performance.now(), r = (e) => {
			let i = Math.min(1, (e - n) / T);
			t(1 - (1 - i) * (1 - i)), i < 1 && (F = s.requestAnimationFrame(r));
		};
		t(0), F = s.requestAnimationFrame(r);
	}, L = (e, t = "") => o("span", {
		"data-to": String(e),
		"data-unit": t
	}, `${e}${t}`), R = (e) => x.map((t) => o("div", { class: "dr-room-line" }, o("i", { class: `ui-dot ui-${t}` }), o("span", {}, String(e[t].won)), o("small", {}, `/${e[t].total}`))), z = (e) => {
		O.hidden = e === "touch";
		let [t, n, r] = e === "pad" ? [
			"A",
			"B",
			"LB / RB"
		] : [
			"Enter",
			"Esc",
			"Q / E"
		], i = P === void 0 ? o("span", {}) : o("span", {}, o("b", {}, r), " Switch world");
		O.replaceChildren(o("span", {}, o("b", {}, t), P === void 0 ? " Open" : " Race this track"), i, o("span", {}, o("b", {}, n), P === void 0 ? " Back" : " All worlds"));
	}, B = (e, r) => {
		if (r === void 0) return;
		let i = e.getBoundingClientRect();
		i.width > 0 && i.height > 0 && e.prepend(f(n, t, r.key, r.track, r.lot, i.width, i.height));
	}, V = (e) => {
		M?.destroy(), M = l(k, (e) => n.padFor(e, 0), {
			onAction: K,
			onDevice: z
		}), e !== void 0 && M.focus(e), z(M.device());
	}, H = (e) => {
		P = void 0, m.textContent = "All worlds";
		let n = o("div", { class: "dr-room-sum" }, o("div", { class: "ui-big" }, L(y(d), "%")), o("p", {}, `${h} of ${g} medals`), o("div", { class: "ui-bar" }, o("i", { style: `width: ${y(d)}%` }))), r = o("div", { class: "dr-room-stands" }, ...C.map(([e, n]) => {
			let r = o("div", {
				class: "dr-room-stand ui-enter",
				style: `height: ${Math.round(n * 56)}%; border-color: var(--ui-${e})`,
				title: `${S[e]} ${d[e].won} of ${d[e].total}`
			}, o("div", { class: "dr-room-n" }, L(d[e].won), o("small", {}, `/${d[e].total}`)), o("div", {
				class: "dr-room-kind",
				style: `color: var(--ui-${e})`
			}, S[e]));
			return r.prepend(A(t, e)), r;
		})), i = b(u), a = i === void 0 ? o("div", { class: "dr-room-next" }) : o("button", {
			type: "button",
			class: "dr-room-next",
			"data-focus": "",
			"aria-label": `Race ${i.track.name}, the closest gold`
		}, o("span", { class: "ui-tag" }, "Closest gold"), o("h3", {}, i.track.name), o("p", {}, N(i)));
		i !== void 0 && a.addEventListener("click", () => Y(i.track.id));
		let s = o("div", { class: "dr-room-pod" }, n, r, a), c = o("div", {
			class: "dr-room-tiles",
			style: `--dr-worlds: ${u.length}`
		}), l = [], f;
		u.forEach((t, n) => {
			let r = o("div", { class: "dr-room-art" });
			t.counts.gold.total > 0 && t.counts.gold.won === t.counts.gold.total && r.append(o("span", { class: "ui-tag" }, "All gold"));
			let i = o("button", {
				type: "button",
				class: "ui-tile ui-enter dr-room-tile",
				"data-focus": "",
				style: `animation-delay: ${n * 40}ms`
			}, r, o("div", { class: "dr-room-in" }, o("h3", {}, t.title), o("div", { class: "dr-room-pc" }, L(y(t.counts), "%")), ...R(t.counts)));
			i.title = `${t.title}: ${t.tracks.length} ${t.tracks.length === 1 ? "track" : "tracks"}`, i.addEventListener("click", () => U(t)), c.append(i), l.push([r, p.get(t.id)]), t.id === e && (f = i);
		}), D.replaceChildren(s, c);
		for (let [e, t] of l) B(e, t);
		I(), V(f ?? c.firstElementChild ?? void 0);
	}, U = (e) => {
		P = e, m.textContent = `${e.tracks.length} ${e.tracks.length === 1 ? "track" : "tracks"}`;
		let t = o("div", { class: "ui-tile dr-room-banner" }, o("div", { class: "ui-tile-label" }, o("h2", {}, e.title), o("span", {}, `${e.counts.gold.won}/${e.counts.gold.total} gold · ${y(e.counts)}%`))), n = /* @__PURE__ */ new Map();
		for (let t of e.tracks) for (let e of t.conditions) n.set(e.condition.id, e.condition.label);
		let r = [...n], i = `minmax(120px, 1.6fr) repeat(${r.length}, minmax(70px, 1fr)) 56px`, a = o("div", {
			class: "dr-room-row dr-room-head",
			style: `--dr-cols: ${i}`
		}, o("span", {}, "Track"), ...r.map(([, e]) => o("span", {}, e)), o("span", {}, "Gold")), s = e.tracks.map((e) => W(e, r, i)), c = o("div", {
			class: "dr-room-table",
			role: "list"
		}, a, ...s), l = o("div", { class: "dr-room-world ui-enter" }, t, c);
		D.replaceChildren(l), B(t, p.get(e.id)), V(s[0]);
	}, W = (e, n, r) => {
		let i = [e.name], a = n.map(([t]) => {
			let n = e.conditions.find((e) => e.condition.id === t);
			if (n === void 0) return o("span", { class: "dr-room-none" }, "-");
			let r = n.cups.filter((e) => e.won).length, a = n.cups.filter((e) => !e.off).length;
			return i.push(`${n.condition.label}: ${r} of ${a} cups${n.silver ? " and the silver" : ""}`), o("span", { class: "dr-room-cell" }, ...n.cups.map((e) => e.off ? o("span", {
				class: "dr-room-off",
				title: `The ${e.ghost.toLowerCase()} ghost goes off this track here, so it has no cup`
			}, "-") : o("i", {
				class: `ui-dot${e.won ? " ui-bronze" : ""}`,
				title: `${e.ghost}, ${e.won ? "won" : "not won yet"}`
			})), o("i", {
				class: `ui-dot dr-room-silver${n.silver ? " ui-silver" : ""}`,
				title: `Silver, ${n.silver ? "won" : "not won yet"}`
			}));
		});
		i.push(e.gold ? "gold won" : "no gold yet");
		let s = o("button", {
			type: "button",
			class: "dr-room-row",
			role: "listitem",
			"data-focus": "",
			style: `--dr-cols: ${r}`,
			"aria-label": i.join(", ")
		}, o("span", { class: "dr-room-name" }, e.name), ...a, o("span", {}));
		return s.lastElementChild.append(j(t, e.gold)), s.addEventListener("click", () => Y(e.id)), s;
	}, G = (e) => {
		if (P === void 0) return;
		let t = u.indexOf(P);
		U(u[(t + e + u.length) % u.length]);
	};
	function K(e) {
		e === "back" ? P === void 0 ? J() : H(P.id) : e === "previous" ? G(-1) : e === "next" && G(1);
	}
	let q = () => {
		M?.destroy(), M = void 0, s.cancelAnimationFrame(F), k.remove();
	}, J = () => {
		q(), a.close();
	}, Y = (e) => {
		q(), a.race(e);
	};
	return H(), q;
}
export { P as openTrophyRoom };
