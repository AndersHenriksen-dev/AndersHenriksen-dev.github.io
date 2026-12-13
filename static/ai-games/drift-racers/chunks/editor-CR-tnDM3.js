import { i as e, n as t, r as n, t as r } from "./theme-BO6I4omK.js";
// src/drift/builder/edit.ts
var i = (e, t) => Math.sqrt(e * e + t * t), a = (e, t) => (e % t + t) % t, o = [
	5,
	10,
	20
], s = 400;
function c() {
	return {
		name: "",
		shape: "loop",
		ground: "road",
		width: 12,
		points: [
			[0, 0],
			[0, 60],
			[40, 90],
			[110, 80],
			[130, 30],
			[80, -20]
		],
		dirt: []
	};
}
function l(e, t) {
	let n = t ?? .1, r = (e) => Math.round(Math.round(e / n) * n * 10) / 10;
	return [r(e[0]), r(e[1])];
}
function ee(e, t, n, r) {
	let a = -1, o = r;
	return e.points.forEach(([e, r], s) => {
		let c = i(e - t, r - n);
		c <= o && (a = s, o = c);
	}), a;
}
function te(e, t, n, r) {
	let [a, o] = [r[0] - n[0], r[1] - n[1]], s = a * a + o * o, c = s === 0 ? 0 : Math.min(Math.max(((e - n[0]) * a + (t - n[1]) * o) / s, 0), 1);
	return i(e - (n[0] + c * a), t - (n[1] + c * o));
}
function ne(e, t, n) {
	let r = e.points, a = e.shape === "loop", o = a ? r.length : r.length - 1, s = r.length, c = 1e400;
	for (let e = 0; e < o; e++) {
		let i = te(t, n, r[e], r[(e + 1) % r.length]);
		i < c && (c = i, s = e + 1);
	}
	if (!a) {
		let e = r[0], a = r[r.length - 1], o = (e, r) => (t - e[0]) * (e[0] - r[0]) + (n - e[1]) * (e[1] - r[1]) > 0;
		if (o(e, r[1]) && i(t - e[0], n - e[1]) <= c + 1e-9) return 0;
		if (o(a, r[r.length - 2]) && i(t - a[0], n - a[1]) <= c + 1e-9) return r.length;
	}
	return s;
}
function re(e, t, n) {
	let r = [...e.points];
	return r.splice(t, 0, n), {
		...e,
		points: r
	};
}
function ie(e, t, n) {
	return {
		...e,
		points: e.points.map((e, r) => r === t ? n : e)
	};
}
function ae(e, t) {
	return {
		...e,
		points: e.points.filter((e, n) => n !== t)
	};
}
function u(e) {
	let t = new Uint8Array(s);
	for (let [n, r] of e) {
		let e = Math.round(n * s), i = Math.round(r * s);
		i < e && (i += s);
		for (let n = e; n < i; n++) t[n % s] = 1;
	}
	return t;
}
function oe(e) {
	if (e.every((e) => e === 1)) return [[0, 1]];
	let t = e.indexOf(0), n = [];
	for (let r = 0; r < s; r++) {
		let i = (t + r) % s;
		e[i] !== 0 && (e[(i + s - 1) % s] === 1 && n.length > 0 ? n[n.length - 1][1] = (i + 1) % s / s : n.push([i / s, (i + 1) % s / s]));
	}
	return n.map(([e, t]) => [e, t === 0 ? 1 : t]);
}
function se(e, t, n, r) {
	let i = u(e.dirt), o = Math.floor(t * s), c = Math.floor(n * s);
	(e.shape === "loop" && a(c - o, s) > s / 2 || e.shape === "course" && c < o) && ([o, c] = [c, o]);
	let l = e.shape === "loop" ? a(c - o, s) : c - o;
	for (let e = 0; e <= l; e++) i[(o + e) % s] = +!!r;
	return {
		...e,
		dirt: oe(i)
	};
}
function ce(e) {
	return u(e.dirt).reduce((e, t) => e + t, 0) / s;
}
// src/drift/builder/editor.ts
var le = {
	road: "Road",
	lot: "Cone lot",
	ice: "Ice",
	sand: "Sand",
	concrete: "Concrete"
}, ue = {
	road: {
		outside: "#2c4a2f",
		road: "#3b4149"
	},
	lot: {
		outside: "#474c53",
		road: "#3b4149"
	},
	ice: {
		outside: "#e4edf3",
		road: "#a9cfe3"
	},
	sand: {
		outside: "#d8c08a",
		road: "#c4a56b"
	},
	concrete: {
		outside: "#6f7478",
		road: "#a9adb0"
	}
}, de = "#7d6141", fe = 14, pe = 100, me = 90, he = {
	points: "M6 18 L12 6 L18 18 M12 6 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0 M6 18 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0 M18 18 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0",
	paint: "M4 20 L9 15 M9 15 L15 9 L19 5 L20 6 L16 10 L10 16 Z M4 20 L7 21 L9 18",
	erase: "M6 6 L18 18 M18 6 L6 18"
}, ge = "\n.dr-builder { position: fixed; inset: 0; z-index: 1000; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; gap: 12px;\n  padding: clamp(10px, 2.4vw, 32px) clamp(10px, 3vw, 40px); }\n.dr-builder .ui-header { flex-wrap: wrap; row-gap: 8px; }\n.dr-b-name { font: inherit; font-weight: 700; font-size: clamp(16px, 1.6vw, 20px); color: var(--ui-text); background: var(--ui-surface);\n  border: 0; border-radius: 4px; padding: 8px 12px; width: min(18em, 50vw); text-transform: none; letter-spacing: 0; }\n.dr-b-name::placeholder { color: var(--ui-muted); }\n.dr-b-facts { font-variant-numeric: tabular-nums; }\n.dr-b-main { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(220px, 300px); gap: 12px; min-height: 0; }\n.dr-b-tools { display: flex; flex-direction: column; gap: 12px; }\n.dr-b-tool { width: clamp(64px, 7vw, 88px); height: clamp(64px, 7vw, 88px); display: flex; flex-direction: column; align-items: center;\n  justify-content: center; gap: 4px; text-align: center; color: var(--ui-muted); font-weight: 700; font-size: clamp(12px, 1.2vw, 15px);\n  letter-spacing: 1px; text-transform: uppercase; }\n.dr-b-tool svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }\n.dr-b-tool.dr-b-on { background: var(--ui-raised); color: var(--ui-text); box-shadow: inset 0 -4px 0 var(--ui-accent); }\n.dr-b-stage { position: relative; border-radius: 4px; overflow: hidden; background: var(--ui-surface); min-height: 200px; }\n.dr-b-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; cursor: crosshair; }\n.dr-b-stage .ui-tag { pointer-events: none; text-transform: none; letter-spacing: 0; font-size: clamp(14px, 1.4vw, 17px); max-width: calc(100% - 32px); }\n.dr-b-stage .ui-tag.dr-b-bad { background: var(--ui-live); color: var(--ui-text); }\n.dr-b-note { position: absolute; left: 0; right: 0; bottom: 0; margin: 0; padding: 18px 16px 10px; pointer-events: none;\n  background: linear-gradient(transparent, #000c); color: var(--ui-text-2); font-weight: 600; font-size: clamp(13px, 1.3vw, 16px); }\n.dr-b-side { background: var(--ui-surface); border-radius: 4px; overflow: auto; padding: 8px 0; }\n.dr-b-side .ui-row { height: 50px; }\n.dr-b-side .ui-row span { color: var(--ui-muted); }\n.dr-b-side .ui-row b { font-style: italic; font-weight: 800; }\n.dr-b-side .ui-row b::before { content: \"\\2039  \"; color: var(--ui-muted); }\n.dr-b-side .ui-row b::after { content: \"  \\203A\"; color: var(--ui-muted); }\n.dr-b-side .ui-row.dr-b-plain b::before, .dr-b-side .ui-row.dr-b-plain b::after { content: none; }\n.dr-b-width { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 50px; padding: 0 18px 0 23px;\n  font-weight: 700; font-size: clamp(16px, 1.6vw, 20px); text-transform: uppercase; }\n.dr-b-width > span { color: var(--ui-muted); margin-right: auto; }\n.dr-b-width b { font-style: italic; font-weight: 800; min-width: 3.2em; text-align: center; font-variant-numeric: tabular-nums; }\n.dr-b-step { width: 38px; height: 34px; border: 0; border-radius: 4px; background: var(--ui-raised); color: var(--ui-text); font: inherit; font-weight: 800; }\n.dr-b-rule { height: 1px; background: var(--ui-line); margin: 8px 18px; }\n.dr-b-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }\n.dr-b-foot .ui-footer { margin-right: auto; font-size: clamp(12px, 1.2vw, 15px); }\n.dr-b-foot .ui-plate[disabled] { opacity: 0.45; cursor: default; }\n/* A slanted plate clips its own outline, so focus shows as a bar along its foot instead. */\n.dr-b-foot .ui-plate.ui-focused { box-shadow: inset 0 -5px 0 var(--ui-accent); background: var(--ui-raised); }\n.dr-b-foot .ui-plate.ui-primary.ui-focused { box-shadow: inset 0 -5px 0 var(--ui-on-accent); background: var(--ui-accent); }\n@media (max-width: 760px) {\n  .dr-b-main { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(220px, 1fr) minmax(0, 34vh); }\n  .dr-b-tools { flex-direction: row; }\n  .dr-b-foot .ui-footer { display: none; }\n  .dr-b-foot .ui-plate { padding: 8px 18px; }\n}\n";
function _e(i, a, s, te) {
	let { el: u, injectCss: oe, buildLevel: _e, GROUNDS: ve, LevelError: d, LIMITS: f, parseLevel: ye, shareAt: be, levelFile: xe, levelLink: Se, readLevelFile: Ce } = a, p = i.defaultView ?? window;
	n(i), oe(i, "drift-racers-builder", ge);
	let m = te ?? c(), h = [], g = "points", _ = 10, v = !0, y, b, x, S = "", C = "", w = {
		x: 0,
		y: 0,
		scale: 3
	}, T, E, D = (e, t, n, ...r) => {
		let i = u(e, {
			type: "button",
			class: t,
			"data-focus": "",
			tabindex: "-1"
		}, ...r);
		return i.addEventListener("click", n), i;
	}, O = u("canvas", {
		"aria-label": "Level builder: click to add a point, drag a point to move it",
		tabindex: "-1"
	}), k = O.getContext("2d"), A = u("p", {
		class: "ui-tag",
		role: "status",
		hidden: ""
	}), we = u("p", { class: "dr-b-note" }), Te = u("span", { class: "dr-b-facts" }), j = u("input", {
		type: "text",
		class: "dr-b-name",
		maxlength: String(f.name),
		placeholder: "Name your level",
		"aria-label": "Level name",
		"data-focus": ""
	});
	j.value = m.name, j.addEventListener("input", () => G({
		...m,
		name: j.value
	}, !1));
	let Ee = /* @__PURE__ */ new Map(), M = (e, t) => {
		let n = i.createElementNS("http://www.w3.org/2000/svg", "svg");
		n.setAttribute("viewBox", "0 0 24 24"), n.setAttribute("aria-hidden", "true");
		let r = i.createElementNS("http://www.w3.org/2000/svg", "path");
		r.setAttribute("d", he[e]), n.append(r);
		let a = D("button", "ui-tile dr-b-tool", () => {
			g = e;
			for (let [e, t] of Ee) t.classList.toggle("dr-b-on", e === g), t.setAttribute("aria-pressed", String(e === g));
			U(), X();
		}, n, t);
		return a.setAttribute("aria-pressed", String(e === g)), a.classList.toggle("dr-b-on", e === g), Ee.set(e, a), a;
	}, N = (e, t, n, r) => {
		let i = u("b"), a = D("button", "ui-row", () => {
			r(t[(t.findIndex(([e]) => e === n()) + 1) % t.length][0]), o();
		}, u("span", {}, e), i), o = () => {
			i.textContent = t.find(([e]) => e === n())?.[1] ?? "";
		};
		return o(), {
			row: a,
			refresh: o
		};
	}, De = N("Shape", [["loop", "Loop"], ["course", "A to B"]], () => m.shape, (e) => G({
		...m,
		shape: e
	})), Oe = N("Ground", ve.map((e) => [e, le[e]]), () => m.ground, (e) => G({
		...m,
		ground: e,
		dirt: e === "road" ? m.dirt : []
	})), P = N("Place", [...o.map((e) => [String(e), `Grid ${e} m`]), ["off", "Free"]], () => _ === void 0 ? "off" : String(_), (e) => {
		_ = e === "off" ? void 0 : Number(e), X();
	}), ke = N("Paint", [["dirt", "Dirt"], ["asphalt", "Asphalt"]], () => v ? "dirt" : "asphalt", (e) => {
		v = e === "dirt";
	}), Ae = [
		De,
		Oe,
		P,
		ke
	], je = u("b", {}, `${m.width} m`), Me = (e) => {
		let t = Math.min(Math.max(m.width + e, f.width[0]), f.width[1]);
		t !== m.width && G({
			...m,
			width: t
		});
	}, F = u("div", { class: "dr-b-width" }, u("span", {}, "Width"), D("button", "dr-b-step", () => Me(-1), "−"), je, D("button", "dr-b-step", () => Me(1), "+"));
	F.querySelectorAll("button")[0].setAttribute("aria-label", "Narrower"), F.querySelectorAll("button")[1].setAttribute("aria-label", "Wider");
	let I = u("input", {
		type: "file",
		accept: ".json,application/json",
		hidden: ""
	});
	I.addEventListener("change", async () => {
		let e = I.files?.[0];
		if (I.value = "", e !== void 0) try {
			G(Ce(await e.text())), j.value = m.name, Ie(), X();
		} catch (e) {
			H(e instanceof d ? `That file could not be opened: ${e.message.toLowerCase()}.` : "That file could not be opened.");
		}
	});
	let L = (e, t, n = !1) => D("button", n ? "ui-plate ui-primary" : "ui-plate", t, e), R = L("Test drive", () => {
		let e = W();
		e !== void 0 && ($(), s.testDrive(e));
	}, !0), Ne = L("Copy link", async () => {
		let e = W();
		if (e === void 0) return;
		let t = Se(p.location.href, e);
		try {
			await p.navigator.clipboard.writeText(t), H("Link copied. Anyone who opens it races this level.");
		} catch {
			H(`Copy this link: ${t}`);
		}
	}), Pe = L("Save file", () => {
		let e = W();
		if (e === void 0) return;
		let t = URL.createObjectURL(new Blob([xe(e)], { type: "application/json" })), n = (e.name || "level").replace(/[^\w -]+/g, "").trim() || "level";
		u("a", {
			href: t,
			download: `${n}.json`
		}).click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}), z = L("Publish", async () => {
		let e = W();
		if (e !== void 0 && s.publish !== void 0) {
			z.disabled = !0, H("Publishing...");
			try {
				H(await s.publish(e));
			} catch {
				H("The level could not be published. Check the connection and try again.");
			}
			z.disabled = S !== "";
		}
	});
	z.hidden = s.publish === void 0;
	let B = u("div", {
		class: "dr-ui dr-builder ui-enter",
		role: "dialog",
		"aria-label": "Level builder"
	}, u("header", { class: "ui-header" }, u("h1", { class: "ui-title" }, "Level ", u("em", {}, "builder")), j, u("div", { class: "ui-header-end" }, Te, D("button", "ui-link", () => $(), "Close"))), u("div", { class: "dr-b-main" }, u("div", { class: "dr-b-tools" }, M("points", "Points"), M("paint", "Paint"), M("erase", "Erase")), u("div", { class: "dr-b-stage" }, O, A, we), u("div", { class: "dr-b-side" }, De.row, Oe.row, F, P.row, ke.row, u("div", { class: "dr-b-rule" }), D("button", "ui-row dr-b-plain", () => Fe(), u("span", {}, "Undo"), u("b", {}, "Ctrl+Z")), D("button", "ui-row dr-b-plain", () => I.click(), u("span", {}, "Open a file"), u("b", {}, ".json")), I)), u("footer", { class: "dr-b-foot" }, u("p", { class: "ui-footer" }, u("span", {}, u("b", {}, "G"), " grid · ", u("b", {}, "T"), " test drive · ", u("b", {}, "Esc"), " close")), Pe, Ne, z, R));
	i.body.append(B);
	let V = e(B, (e) => a.padFor(e, 0), { onAction: (e) => e === "back" && $() });
	V.focus(R);
	function H(e) {
		C = e, U();
	}
	function U() {
		let e = y === void 0 ? 0 : y.track.finish > 0 ? y.track.finish : y.track.length, t = m.ground === "road" && m.dirt.length > 0 ? ` · ${Math.round(100 * ce(m))}% dirt` : "";
		Te.textContent = `${(e / 1e3).toFixed(2)} km · ${m.points.length} points${t}`;
		let n = S === "" ? C : `${S}.`;
		A.hidden = n === "", A.textContent = n, A.classList.toggle("dr-b-bad", S !== "");
		let r = {
			points: "Click to add a point, drag a point to move it, right-click a point to delete it. Drag empty ground to move the view and use the wheel to zoom.",
			paint: m.ground === "road" ? "Drag along the road to paint it. Pick dirt or asphalt under Paint." : "Only a road can have dirt on it. Pick Road as the ground first.",
			erase: "Click a point to delete it."
		};
		we.textContent = r[g];
	}
	function W() {
		try {
			return ye(m);
		} catch (e) {
			S = e instanceof d ? e.message : "This level cannot be built", U();
			return;
		}
	}
	function G(e, t = !0) {
		t && (h.push(m), h.length > pe && h.shift()), m = e, C = "", K();
	}
	function Fe() {
		let e = h.pop();
		e !== void 0 && (m = e, j.value = m.name, C = "", K());
	}
	function K() {
		try {
			y = _e(ye(m)), S = "";
		} catch (e) {
			y = void 0, S = e instanceof d ? e.message : "This level cannot be built";
		}
		je.textContent = `${m.width} m`;
		for (let e of Ae) e.refresh();
		for (let e of [
			R,
			Ne,
			Pe,
			z
		]) e.disabled = S !== "";
		b = void 0, x !== void 0 && clearTimeout(x), x = setTimeout(() => {
			x = void 0, y !== void 0 && T === void 0 && (b = a.trackPaths(y.track, y.lot), X());
		}, me), U(), X();
	}
	function q() {
		let e = O.getBoundingClientRect();
		return [Math.max(e.width, 1), Math.max(e.height, 1)];
	}
	function Ie() {
		let [e, t] = q(), n = m.points.map(([e]) => e), r = m.points.map(([, e]) => e), [i, a, o, s] = [
			Math.min(...n),
			Math.max(...n),
			Math.min(...r),
			Math.max(...r)
		], c = m.width * 2 + 20;
		w = {
			x: (i + a) / 2,
			y: (o + s) / 2,
			scale: Math.min(e / (a - i + 2 * c), t / (s - o + 2 * c), 8)
		};
	}
	let J = (e, t) => {
		let [n, r] = q();
		return [n / 2 + (e - w.x) * w.scale, r / 2 - (t - w.y) * w.scale];
	}, Y = (e, t) => {
		let [n, r] = q();
		return [w.x + (e - n / 2) / w.scale, w.y - (t - r / 2) / w.scale];
	};
	function Le(e, t, n) {
		k.beginPath();
		let r = e.centreX.length;
		for (let i = t; i <= n; i++) {
			let [n, a] = J(e.centreX[i % r], e.centreY[i % r]);
			i === t ? k.moveTo(n, a) : k.lineTo(n, a);
		}
		t === 0 && n === r - 1 && e.finish === 0 && k.closePath(), k.stroke();
	}
	function Re(e, t) {
		let n = ue[m.ground];
		if (k.fillStyle = n.outside, k.fillRect(0, 0, e, t), y === void 0) return;
		let r = y.track, i = r.centreX.length;
		k.lineJoin = "round", k.lineCap = "butt", k.strokeStyle = "#ffffff", k.lineWidth = r.width * w.scale + 4, Le(r, 0, i - 1), k.strokeStyle = n.road, k.lineWidth = r.width * w.scale, Le(r, 0, i - 1), k.strokeStyle = de;
		for (let [e, t] of r.dirt) {
			let n = Math.floor(e * i), a = Math.ceil(t * i);
			a < n && (a += i), Le(r, n, Math.min(a, r.finish > 0 ? i - 1 : a));
		}
	}
	function ze(e, t) {
		let n = _ ?? 10;
		if (n * w.scale < 6) return;
		let [r, i] = Y(0, 0), [a, o] = Y(e, t);
		k.lineWidth = 1;
		let s = (e, t, n, r, i) => {
			k.strokeStyle = e ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)", k.beginPath(), k.moveTo(t, n), k.lineTo(r, i), k.stroke();
		};
		for (let e = Math.floor(r / n) * n; e <= a; e += n) {
			let [r] = J(e, 0);
			s(Math.round(e / n) % 5 == 0, r, 0, r, t);
		}
		for (let t = Math.floor(o / n) * n; t <= i; t += n) {
			let [, r] = J(0, t);
			s(Math.round(t / n) % 5 == 0, 0, r, e, r);
		}
	}
	function Be() {
		k.setLineDash([5, 6]), k.strokeStyle = "rgba(255, 204, 0, 0.7)", k.lineWidth = 1.5, k.beginPath(), m.points.forEach(([e, t], n) => {
			let [r, i] = J(e, t);
			n === 0 ? k.moveTo(r, i) : k.lineTo(r, i);
		}), m.shape === "loop" && k.closePath(), k.stroke(), k.setLineDash([]);
		let e = T !== void 0 && "point" in T ? T.point : -1;
		if (k.font = `700 12px ${r}`, k.textAlign = "center", k.textBaseline = "middle", m.points.forEach(([n, r], i) => {
			let [a, o] = J(n, r);
			k.beginPath(), k.arc(a, o, i === e ? 11 : 9, 0, 2 * Math.PI), k.fillStyle = i === e ? t.accent : t.bg, k.fill(), k.lineWidth = 2.5, k.strokeStyle = i === 0 ? t.text : t.accent, k.stroke(), k.fillStyle = i === e ? t.onAccent : t.text, k.fillText(String(i + 1), a, o + .5);
		}), E !== void 0 && g === "points" && T === void 0) {
			let [e, n] = J(...l(E, _));
			k.setLineDash([3, 3]), k.strokeStyle = t.text, k.lineWidth = 1.5, k.beginPath(), k.arc(e, n, 8, 0, 2 * Math.PI), k.stroke(), k.setLineDash([]);
		}
	}
	function X() {
		let e = p.devicePixelRatio || 1, [t, n] = q();
		(O.width !== Math.round(t * e) || O.height !== Math.round(n * e)) && (O.width = Math.round(t * e), O.height = Math.round(n * e)), y !== void 0 && b !== void 0 && a.drawTrackView(k, y.track, b, y.lot, w, [t, n], e), k.setTransform(e, 0, 0, e, 0, 0), (y === void 0 || b === void 0) && Re(t, n), ze(t, n), Be();
	}
	let Z = (e) => {
		let t = O.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	};
	O.addEventListener("contextmenu", (e) => e.preventDefault()), O.addEventListener("pointerdown", (e) => {
		O.focus({ preventScroll: !0 });
		let [t, n] = Z(e), r = Y(t, n), i = ee(m, r[0], r[1], fe / w.scale);
		if (O.setPointerCapture(e.pointerId), i >= 0 && (e.button === 2 || g === "erase")) G(ae(m, i));
		else if (g === "paint" && y !== void 0 && m.ground === "road" && e.button === 0) {
			let e = be(y.track, r[0], r[1]);
			G(se(m, e, e, v)), T = { paintFrom: e };
		} else i >= 0 && g === "points" && e.button === 0 ? (h.push(m), T = { point: i }, X()) : T = {
			pan: [w.x, w.y],
			from: [t, n],
			moved: !1
		};
	}), O.addEventListener("pointermove", (e) => {
		let [t, n] = Z(e);
		if (E = Y(t, n), T === void 0) return X();
		if ("point" in T) G(ie(m, T.point, l(E, _)), !1);
		else if ("paintFrom" in T && y !== void 0) {
			let e = be(y.track, E[0], E[1]);
			m = se(h[h.length - 1] ?? m, T.paintFrom, e, v), K();
		} else if ("pan" in T) {
			let [e, r] = [t - T.from[0], n - T.from[1]];
			Math.abs(e) + Math.abs(r) > 4 && (T.moved = !0), w = {
				...w,
				x: T.pan[0] - e / w.scale,
				y: T.pan[1] + r / w.scale
			}, X();
		}
	}), O.addEventListener("pointerup", (e) => {
		let t = T;
		if (T = void 0, t !== void 0 && "pan" in t && !t.moved && g === "points" && e.button === 0) {
			let t = l(Y(...Z(e)), _), n = ne(m, t[0], t[1]);
			G(re(m, n, t));
		} else t !== void 0 && !("pan" in t) ? K() : X();
	}), O.addEventListener("pointerleave", () => {
		E = void 0, T === void 0 && X();
	}), O.addEventListener("wheel", (e) => {
		e.preventDefault();
		let [t, n] = Z(e), r = Y(t, n);
		w.scale = Math.min(Math.max(w.scale * Math.exp(-e.deltaY * .0015), .2), 20);
		let i = Y(t, n);
		w = {
			...w,
			x: w.x + r[0] - i[0],
			y: w.y + r[1] - i[1]
		}, X();
	}, { passive: !1 });
	let Q = {
		ArrowUp: "up",
		ArrowDown: "down",
		ArrowLeft: "left",
		ArrowRight: "right"
	}, Ve = (e) => {
		e.stopPropagation();
		let t = e.key.toLowerCase();
		if (e.target === j) {
			if (e.key === "Enter" || e.key === "Escape") j.blur();
			else if (e.key === "ArrowUp" || e.key === "ArrowDown") V.move(Q[e.key]);
			else return;
			e.preventDefault();
		} else if ((e.ctrlKey || e.metaKey) && t === "z") e.preventDefault(), Fe();
		else if (e.ctrlKey || e.metaKey || e.altKey) return;
		else e.key === "Escape" || e.key === "Backspace" ? $() : Q[e.key] === void 0 ? e.key === "Enter" || e.key === " " ? (e.preventDefault(), e.repeat || V.press()) : t === "g" ? P.row.click() : t === "t" && R.click() : (e.preventDefault(), V.move(Q[e.key]));
	};
	i.addEventListener("keydown", Ve, !0);
	let He = () => X();
	p.addEventListener("resize", He);
	function $() {
		B.isConnected && (x !== void 0 && clearTimeout(x), i.removeEventListener("keydown", Ve, !0), p.removeEventListener("resize", He), V.destroy(), B.remove(), s.close());
	}
	return Ie(), K(), $;
}
export { _e as openBuilder };
