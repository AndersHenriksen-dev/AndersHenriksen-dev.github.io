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
	erase: "M6 6 L18 18 M18 6 L6 18",
	undo: "M9 7 L4 12 L9 17 M4 12 H15 a5 5 0 0 1 0 10 H12",
	fit: "M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15",
	close: "M6 6 L18 18 M18 6 L6 18"
}, ge = "\n.dr-builder { position: fixed; inset: 0; z-index: 1000; display: grid; grid-template-rows: 44px minmax(0, 1fr) 26px; font-size: 14px; }\n.dr-builder .ui-focused { outline-width: 2px; outline-offset: 1px; }\n.dr-builder [hidden] { display: none !important; }\n.dr-b-bar { display: flex; align-items: center; gap: 6px; padding: 0 8px 0 14px; background: var(--ui-surface); border-bottom: 1px solid var(--ui-line); min-width: 0; }\n.dr-b-title { margin: 0 8px 0 0; font-style: italic; font-weight: 800; font-size: 19px; text-transform: uppercase; white-space: nowrap; }\n.dr-b-title em { color: var(--ui-accent); }\n.dr-b-name { font: inherit; font-weight: 600; font-size: 14px; color: var(--ui-text); background: var(--ui-bg); border: 1px solid var(--ui-line);\n  border-radius: 3px; height: 28px; padding: 0 8px; width: 15em; min-width: 6em; }\n.dr-b-name::placeholder { color: var(--ui-muted); }\n.dr-b-gap { width: 1px; height: 22px; background: var(--ui-line); margin: 0 4px; flex: none; }\n.dr-b-grow { flex: 1; }\n.dr-b-icon, .dr-b-btn { height: 30px; border: 0; border-radius: 3px; background: transparent; color: var(--ui-text-2); font: inherit; font-weight: 700;\n  font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; flex: none; }\n.dr-b-icon { width: 30px; justify-content: center; padding: 0; }\n.dr-b-btn { padding: 0 10px; }\n.dr-b-icon svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n.dr-b-icon:hover, .dr-b-btn:hover { background: var(--ui-raised); color: var(--ui-text); }\n.dr-b-icon.dr-b-on { background: var(--ui-raised); color: var(--ui-accent); box-shadow: inset 0 -2px 0 var(--ui-accent); }\n.dr-b-btn.dr-b-go { background: var(--ui-accent); color: var(--ui-on-accent); font-style: italic; font-weight: 800; font-size: 14px; padding: 0 14px; }\n.dr-b-btn[disabled] { opacity: 0.4; cursor: default; }\n.dr-b-facts { color: var(--ui-muted); font-weight: 700; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase; white-space: nowrap;\n  font-variant-numeric: tabular-nums; margin-right: 6px; }\n.dr-b-stage { position: relative; min-height: 0; overflow: hidden; background: var(--ui-bg); }\n.dr-b-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; cursor: crosshair; }\n.dr-b-tag { position: absolute; left: 10px; top: 10px; margin: 0; padding: 3px 8px; border-radius: 3px; font-weight: 700; font-size: 13px;\n  background: var(--ui-accent); color: var(--ui-on-accent); pointer-events: none; max-width: calc(100% - 300px); }\n.dr-b-tag.dr-b-bad { background: var(--ui-live); color: var(--ui-text); }\n.dr-b-panel { position: absolute; right: 10px; top: 10px; width: 244px; background: #1a2030ee; border: 1px solid var(--ui-line); border-radius: 4px;\n  padding: 6px 10px 8px; }\n.dr-b-prop { display: grid; grid-template-columns: 58px 1fr; align-items: center; gap: 6px; padding: 4px 0; }\n.dr-b-prop > span { color: var(--ui-muted); font-weight: 700; font-size: 12px; letter-spacing: 0.5px; text-transform: uppercase; }\n.dr-b-segs { display: flex; flex-wrap: wrap; gap: 2px; }\n.dr-b-seg { flex: 1 0 auto; height: 24px; padding: 0 7px; border: 0; border-radius: 3px; background: var(--ui-bg); color: var(--ui-text-2);\n  font: inherit; font-weight: 600; font-size: 13px; white-space: nowrap; }\n.dr-b-seg:hover { color: var(--ui-text); }\n.dr-b-seg.dr-b-on { background: var(--ui-raised); color: var(--ui-text); box-shadow: inset 0 -2px 0 var(--ui-accent); }\n.dr-b-width { display: flex; align-items: center; gap: 2px; }\n.dr-b-width b { flex: 1; text-align: center; font-weight: 700; font-variant-numeric: tabular-nums; }\n.dr-b-width .dr-b-seg { flex: 0 0 28px; padding: 0; font-weight: 800; }\n.dr-b-status { display: flex; align-items: center; gap: 16px; padding: 0 12px; background: var(--ui-surface); border-top: 1px solid var(--ui-line);\n  color: var(--ui-muted); font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; }\n.dr-b-status p { margin: 0; overflow: hidden; text-overflow: ellipsis; flex: 1; }\n.dr-b-status kbd { font: inherit; font-weight: 700; color: var(--ui-text-2); }\n@media (max-width: 760px) {\n  .dr-builder { grid-template-rows: auto minmax(0, 1fr) auto; }\n  .dr-b-bar { flex-wrap: wrap; padding: 6px 8px; row-gap: 6px; }\n  .dr-b-name { flex: 1; width: auto; }\n  .dr-b-facts, .dr-b-gap, .dr-b-keys { display: none; }\n  .dr-b-panel { left: 0; right: 0; top: auto; bottom: 0; width: auto; max-height: 45%; overflow: auto; border-radius: 0; border-width: 1px 0 0; }\n  .dr-b-tag { max-width: calc(100% - 20px); }\n  .dr-b-status { height: auto; min-height: 26px; white-space: normal; padding: 4px 12px; }\n  .dr-b-status p { white-space: normal; }\n}\n";
function _e(i, a, s, te) {
	let { el: u, injectCss: oe, buildLevel: _e, GROUNDS: ve, LevelError: d, LIMITS: ye, parseLevel: be, shareAt: xe, levelFile: Se, levelLink: Ce, readLevelFile: we } = a, f = i.defaultView ?? window;
	n(i), oe(i, "drift-racers-builder", ge);
	let p = te ?? c(), m = [], h = "points", g = 10, _ = !0, v, y, b, x = "", S = "", C = {
		x: 0,
		y: 0,
		scale: 3
	}, w, T, E = (e, t, n, ...r) => {
		let i = u("button", {
			type: "button",
			class: e,
			"data-focus": "",
			tabindex: "-1"
		}, ...r);
		return n !== "" && (i.title = n), i.addEventListener("click", t), i;
	}, Te = (e) => {
		let t = i.createElementNS("http://www.w3.org/2000/svg", "svg");
		t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("aria-hidden", "true");
		let n = i.createElementNS("http://www.w3.org/2000/svg", "path");
		return n.setAttribute("d", he[e]), t.append(n), t;
	}, D = (e, t, n) => {
		let r = E("dr-b-icon", n, t, Te(e));
		return r.setAttribute("aria-label", t), r;
	}, O = u("canvas", {
		"aria-label": "Level builder: click to add a point, drag a point to move it",
		tabindex: "-1"
	}), k = O.getContext("2d"), A = u("p", {
		class: "dr-b-tag",
		role: "status",
		hidden: ""
	}), Ee = u("p"), De = u("span", { class: "dr-b-facts" }), j = u("input", {
		type: "text",
		class: "dr-b-name",
		maxlength: String(ye.name),
		placeholder: "Name your level",
		"aria-label": "Level name",
		"data-focus": ""
	});
	j.value = p.name, j.addEventListener("input", () => W({
		...p,
		name: j.value
	}, !1));
	let Oe = /* @__PURE__ */ new Map(), ke = (e) => {
		h = e;
		for (let [e, t] of Oe) t.classList.toggle("dr-b-on", e === h), t.setAttribute("aria-pressed", String(e === h));
		H(), X();
	}, M = (e, t) => {
		let n = D(e, t, () => ke(e));
		return n.classList.toggle("dr-b-on", e === h), n.setAttribute("aria-pressed", String(e === h)), Oe.set(e, n), n;
	}, Ae = [
		M("points", "Points (1)"),
		M("paint", "Paint dirt (2)"),
		M("erase", "Erase points (3)")
	], N = (e, t, n, r) => {
		let i = t.map(([e, t]) => {
			let n = E("dr-b-seg", () => {
				r(e), a();
			}, "", t);
			return n.dataset.value = e, n;
		}), a = () => {
			for (let e of i) {
				let t = e.dataset.value === n();
				e.classList.toggle("dr-b-on", t), e.setAttribute("aria-pressed", String(t));
			}
		};
		return a(), {
			row: u("div", { class: "dr-b-prop" }, u("span", {}, e), u("div", {
				class: "dr-b-segs",
				role: "group",
				"aria-label": e
			}, ...i)),
			refresh: a
		};
	}, je = N("Shape", [["loop", "Loop"], ["course", "A to B"]], () => p.shape, (e) => W({
		...p,
		shape: e
	})), Me = N("Ground", ve.map((e) => [e, le[e]]), () => p.ground, (e) => W({
		...p,
		ground: e,
		dirt: e === "road" ? p.dirt : []
	})), P = N("Grid", [...o.map((e) => [String(e), `${e} m`]), ["off", "Free"]], () => g === void 0 ? "off" : String(g), (e) => {
		g = e === "off" ? void 0 : Number(e), X();
	}), Ne = N("Paint", [["dirt", "Dirt"], ["asphalt", "Asphalt"]], () => _ ? "dirt" : "asphalt", (e) => {
		_ = e === "dirt";
	}), Pe = [
		je,
		Me,
		P,
		Ne
	], Fe = () => {
		let e = [...o, void 0];
		g = e[(e.indexOf(g) + 1) % e.length], P.refresh(), X();
	}, Ie = u("b", {}, `${p.width} m`), Le = (e) => {
		let t = Math.min(Math.max(p.width + e, ye.width[0]), ye.width[1]);
		t !== p.width && W({
			...p,
			width: t
		});
	}, Re = E("dr-b-seg", () => Le(-1), "Narrower", "−"), ze = E("dr-b-seg", () => Le(1), "Wider", "+");
	Re.setAttribute("aria-label", "Narrower"), ze.setAttribute("aria-label", "Wider");
	let Be = u("div", { class: "dr-b-prop" }, u("span", {}, "Width"), u("div", { class: "dr-b-width" }, Re, Ie, ze)), F = u("input", {
		type: "file",
		accept: ".json,application/json",
		hidden: ""
	});
	F.addEventListener("change", async () => {
		let e = F.files?.[0];
		if (F.value = "", e !== void 0) try {
			W(we(await e.text())), j.value = p.name, q(), X();
		} catch (e) {
			V(e instanceof d ? `That file could not be opened: ${e.message.toLowerCase()}.` : "That file could not be opened.");
		}
	});
	let I = (e, t, n = "", r = "dr-b-btn") => E(r, t, n, e), L = I("Test drive", () => {
		let e = U();
		e !== void 0 && ($(), s.testDrive(e));
	}, "Race this level (T)", "dr-b-btn dr-b-go"), Ve = I("Copy link", async () => {
		let e = U();
		if (e === void 0) return;
		let t = Ce(f.location.href, e);
		try {
			await f.navigator.clipboard.writeText(t), V("Link copied. Anyone who opens it races this level.");
		} catch {
			V(`Copy this link: ${t}`);
		}
	}), He = I("Save", () => {
		let e = U();
		if (e === void 0) return;
		let t = URL.createObjectURL(new Blob([Se(e)], { type: "application/json" })), n = (e.name || "level").replace(/[^\w -]+/g, "").trim() || "level";
		u("a", {
			href: t,
			download: `${n}.json`
		}).click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}, "Save the level as a file"), R = I("Publish", async () => {
		let e = U();
		if (e !== void 0 && s.publish !== void 0) {
			R.disabled = !0, V("Publishing...");
			try {
				V(await s.publish(e));
			} catch {
				V("The level could not be published. Check the connection and try again.");
			}
			R.disabled = x !== "";
		}
	}, "Put the level online for everyone");
	R.hidden = s.publish === void 0;
	let z = u("div", {
		class: "dr-ui dr-builder",
		role: "dialog",
		"aria-label": "Level builder"
	}, u("header", { class: "dr-b-bar" }, u("h1", { class: "dr-b-title" }, "Level ", u("em", {}, "builder")), j, u("span", { class: "dr-b-gap" }), ...Ae, u("span", { class: "dr-b-gap" }), D("undo", "Undo (Ctrl+Z)", () => Ue()), D("fit", "Show the whole level (F)", () => {
		q(), X();
	}), u("span", { class: "dr-b-grow" }), De, I("Open", () => F.click(), "Open a level file"), He, Ve, R, L, D("close", "Close (Esc)", () => $()), F), u("div", { class: "dr-b-stage" }, O, A, u("div", { class: "dr-b-panel" }, je.row, Me.row, Be, P.row, Ne.row)), u("footer", { class: "dr-b-status" }, Ee, u("span", { class: "dr-b-keys" }, u("kbd", {}, "1 2 3"), " tools · ", u("kbd", {}, "G"), " grid · ", u("kbd", {}, "F"), " fit · ", u("kbd", {}, "T"), " test drive")));
	i.body.append(z);
	let B = e(z, (e) => a.padFor(e, 0), { onAction: (e) => e === "back" && $() });
	B.focus(Ae[0]);
	function V(e) {
		S = e, H();
	}
	function H() {
		let e = v === void 0 ? 0 : v.track.finish > 0 ? v.track.finish : v.track.length, t = p.ground === "road" && p.dirt.length > 0 ? ` · ${Math.round(100 * ce(p))}% dirt` : "";
		De.textContent = `${(e / 1e3).toFixed(2)} km · ${p.points.length} pts${t}`;
		let n = x === "" ? S : `${x}.`;
		A.hidden = n === "", A.textContent = n, A.classList.toggle("dr-b-bad", x !== "");
		let r = {
			points: "Click to add a point. Drag a point to move it, right-click to delete it. Drag empty ground to pan, scroll to zoom.",
			paint: p.ground === "road" ? "Drag along the road to paint it with the Paint setting." : "Only a road can have dirt on it. Pick Road as the ground first.",
			erase: "Click a point to delete it."
		};
		Ee.textContent = r[h];
	}
	function U() {
		try {
			return be(p);
		} catch (e) {
			x = e instanceof d ? e.message : "This level cannot be built", H();
			return;
		}
	}
	function W(e, t = !0) {
		t && (m.push(p), m.length > pe && m.shift()), p = e, S = "", G();
	}
	function Ue() {
		let e = m.pop();
		e !== void 0 && (p = e, j.value = p.name, S = "", G());
	}
	function G() {
		try {
			v = _e(be(p)), x = "";
		} catch (e) {
			v = void 0, x = e instanceof d ? e.message : "This level cannot be built";
		}
		Ie.textContent = `${p.width} m`;
		for (let e of Pe) e.refresh();
		for (let e of [
			L,
			Ve,
			He,
			R
		]) e.disabled = x !== "";
		y = void 0, b !== void 0 && clearTimeout(b), b = setTimeout(() => {
			b = void 0, v !== void 0 && w === void 0 && (y = a.trackPaths(v.track, v.lot), X());
		}, me), H(), X();
	}
	function K() {
		let e = O.getBoundingClientRect();
		return [Math.max(e.width, 1), Math.max(e.height, 1)];
	}
	function q() {
		let [e, t] = K(), n = p.points.map(([e]) => e), r = p.points.map(([, e]) => e), [i, a, o, s] = [
			Math.min(...n),
			Math.max(...n),
			Math.min(...r),
			Math.max(...r)
		], c = p.width * 2 + 20;
		C = {
			x: (i + a) / 2,
			y: (o + s) / 2,
			scale: Math.min(e / (a - i + 2 * c), t / (s - o + 2 * c), 8)
		};
	}
	let J = (e, t) => {
		let [n, r] = K();
		return [n / 2 + (e - C.x) * C.scale, r / 2 - (t - C.y) * C.scale];
	}, Y = (e, t) => {
		let [n, r] = K();
		return [C.x + (e - n / 2) / C.scale, C.y - (t - r / 2) / C.scale];
	};
	function We(e, t, n) {
		k.beginPath();
		let r = e.centreX.length;
		for (let i = t; i <= n; i++) {
			let [n, a] = J(e.centreX[i % r], e.centreY[i % r]);
			i === t ? k.moveTo(n, a) : k.lineTo(n, a);
		}
		t === 0 && n === r - 1 && e.finish === 0 && k.closePath(), k.stroke();
	}
	function Ge(e, t) {
		let n = ue[p.ground];
		if (k.fillStyle = n.outside, k.fillRect(0, 0, e, t), v === void 0) return;
		let r = v.track, i = r.centreX.length;
		k.lineJoin = "round", k.lineCap = "butt", k.strokeStyle = "#ffffff", k.lineWidth = r.width * C.scale + 4, We(r, 0, i - 1), k.strokeStyle = n.road, k.lineWidth = r.width * C.scale, We(r, 0, i - 1), k.strokeStyle = de;
		for (let [e, t] of r.dirt) {
			let n = Math.floor(e * i), a = Math.ceil(t * i);
			a < n && (a += i), We(r, n, Math.min(a, r.finish > 0 ? i - 1 : a));
		}
	}
	function Ke(e, t) {
		let n = g ?? 10;
		if (n * C.scale < 6) return;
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
	function qe() {
		k.setLineDash([5, 6]), k.strokeStyle = "rgba(255, 204, 0, 0.7)", k.lineWidth = 1.5, k.beginPath(), p.points.forEach(([e, t], n) => {
			let [r, i] = J(e, t);
			n === 0 ? k.moveTo(r, i) : k.lineTo(r, i);
		}), p.shape === "loop" && k.closePath(), k.stroke(), k.setLineDash([]);
		let e = w !== void 0 && "point" in w ? w.point : -1;
		if (k.font = `700 12px ${r}`, k.textAlign = "center", k.textBaseline = "middle", p.points.forEach(([n, r], i) => {
			let [a, o] = J(n, r);
			k.beginPath(), k.arc(a, o, i === e ? 11 : 9, 0, 2 * Math.PI), k.fillStyle = i === e ? t.accent : t.bg, k.fill(), k.lineWidth = 2.5, k.strokeStyle = i === 0 ? t.text : t.accent, k.stroke(), k.fillStyle = i === e ? t.onAccent : t.text, k.fillText(String(i + 1), a, o + .5);
		}), T !== void 0 && h === "points" && w === void 0) {
			let [e, n] = J(...l(T, g));
			k.setLineDash([3, 3]), k.strokeStyle = t.text, k.lineWidth = 1.5, k.beginPath(), k.arc(e, n, 8, 0, 2 * Math.PI), k.stroke(), k.setLineDash([]);
		}
	}
	function X() {
		let e = f.devicePixelRatio || 1, [t, n] = K();
		(O.width !== Math.round(t * e) || O.height !== Math.round(n * e)) && (O.width = Math.round(t * e), O.height = Math.round(n * e)), v !== void 0 && y !== void 0 && a.drawTrackView(k, v.track, y, v.lot, C, [t, n], e), k.setTransform(e, 0, 0, e, 0, 0), (v === void 0 || y === void 0) && Ge(t, n), Ke(t, n), qe();
	}
	let Z = (e) => {
		let t = O.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	};
	O.addEventListener("contextmenu", (e) => e.preventDefault()), O.addEventListener("pointerdown", (e) => {
		O.focus({ preventScroll: !0 });
		let [t, n] = Z(e), r = Y(t, n), i = ee(p, r[0], r[1], fe / C.scale);
		if (O.setPointerCapture(e.pointerId), i >= 0 && (e.button === 2 || h === "erase")) W(ae(p, i));
		else if (h === "paint" && v !== void 0 && p.ground === "road" && e.button === 0) {
			let e = xe(v.track, r[0], r[1]);
			W(se(p, e, e, _)), w = { paintFrom: e };
		} else i >= 0 && h === "points" && e.button === 0 ? (m.push(p), w = { point: i }, X()) : w = {
			pan: [C.x, C.y],
			from: [t, n],
			moved: !1
		};
	}), O.addEventListener("pointermove", (e) => {
		let [t, n] = Z(e);
		if (T = Y(t, n), w === void 0) return X();
		if ("point" in w) W(ie(p, w.point, l(T, g)), !1);
		else if ("paintFrom" in w && v !== void 0) {
			let e = xe(v.track, T[0], T[1]);
			p = se(m[m.length - 1] ?? p, w.paintFrom, e, _), G();
		} else if ("pan" in w) {
			let [e, r] = [t - w.from[0], n - w.from[1]];
			Math.abs(e) + Math.abs(r) > 4 && (w.moved = !0), C = {
				...C,
				x: w.pan[0] - e / C.scale,
				y: w.pan[1] + r / C.scale
			}, X();
		}
	}), O.addEventListener("pointerup", (e) => {
		let t = w;
		if (w = void 0, t !== void 0 && "pan" in t && !t.moved && h === "points" && e.button === 0) {
			let t = l(Y(...Z(e)), g), n = ne(p, t[0], t[1]);
			W(re(p, n, t));
		} else t !== void 0 && !("pan" in t) ? G() : X();
	}), O.addEventListener("pointerleave", () => {
		T = void 0, w === void 0 && X();
	}), O.addEventListener("wheel", (e) => {
		e.preventDefault();
		let [t, n] = Z(e), r = Y(t, n);
		C.scale = Math.min(Math.max(C.scale * Math.exp(-e.deltaY * .0015), .2), 20);
		let i = Y(t, n);
		C = {
			...C,
			x: C.x + r[0] - i[0],
			y: C.y + r[1] - i[1]
		}, X();
	}, { passive: !1 });
	let Q = {
		ArrowUp: "up",
		ArrowDown: "down",
		ArrowLeft: "left",
		ArrowRight: "right"
	}, Je = (e) => {
		e.stopPropagation();
		let t = e.key.toLowerCase();
		if (e.target === j) {
			if (e.key === "Enter" || e.key === "Escape") j.blur();
			else if (e.key === "ArrowUp" || e.key === "ArrowDown") B.move(Q[e.key]);
			else return;
			e.preventDefault();
		} else if ((e.ctrlKey || e.metaKey) && t === "z") e.preventDefault(), Ue();
		else if (e.ctrlKey || e.metaKey || e.altKey) return;
		else e.key === "Escape" || e.key === "Backspace" ? $() : Q[e.key] === void 0 ? e.key === "Enter" || e.key === " " ? (e.preventDefault(), e.repeat || B.press()) : t === "g" ? Fe() : t === "f" ? (q(), X()) : t === "1" || t === "2" || t === "3" ? ke([
			"points",
			"paint",
			"erase"
		][Number(t) - 1]) : t === "t" && L.click() : (e.preventDefault(), B.move(Q[e.key]));
	};
	i.addEventListener("keydown", Je, !0);
	let Ye = () => X();
	f.addEventListener("resize", Ye);
	function $() {
		z.isConnected && (b !== void 0 && clearTimeout(b), i.removeEventListener("keydown", Je, !0), f.removeEventListener("resize", Ye), B.destroy(), z.remove(), s.close());
	}
	return q(), G(), $;
}
export { _e as openBuilder };
