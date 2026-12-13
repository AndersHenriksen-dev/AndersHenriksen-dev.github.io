// src/drift/builder/edit.ts
var e = (e, t) => Math.sqrt(e * e + t * t), t = (e, t) => (e % t + t) % t, n = [
	5,
	10,
	20
], r = 400;
function i() {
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
function a(e, t) {
	let n = t ?? .1, r = (e) => Math.round(Math.round(e / n) * n * 10) / 10;
	return [r(e[0]), r(e[1])];
}
function o(t, n, r, i) {
	let a = -1, o = i;
	return t.points.forEach(([t, i], s) => {
		let c = e(t - n, i - r);
		c <= o && (a = s, o = c);
	}), a;
}
function s(t, n, r, i) {
	let [a, o] = [i[0] - r[0], i[1] - r[1]], s = a * a + o * o, c = s === 0 ? 0 : Math.min(Math.max(((t - r[0]) * a + (n - r[1]) * o) / s, 0), 1);
	return e(t - (r[0] + c * a), n - (r[1] + c * o));
}
function c(t, n, r) {
	let i = t.points, a = t.shape === "loop", o = a ? i.length : i.length - 1, c = i.length, l = 1e400;
	for (let e = 0; e < o; e++) {
		let t = s(n, r, i[e], i[(e + 1) % i.length]);
		t < l && (l = t, c = e + 1);
	}
	if (!a) {
		let t = i[0], a = i[i.length - 1], o = (e, t) => (n - e[0]) * (e[0] - t[0]) + (r - e[1]) * (e[1] - t[1]) > 0;
		if (o(t, i[1]) && e(n - t[0], r - t[1]) <= l + 1e-9) return 0;
		if (o(a, i[i.length - 2]) && e(n - a[0], r - a[1]) <= l + 1e-9) return i.length;
	}
	return c;
}
function l(e, t, n) {
	let r = [...e.points];
	return r.splice(t, 0, n), {
		...e,
		points: r
	};
}
function ee(e, t, n) {
	return {
		...e,
		points: e.points.map((e, r) => r === t ? n : e)
	};
}
function te(e, t) {
	return {
		...e,
		points: e.points.filter((e, n) => n !== t)
	};
}
function u(e) {
	let t = new Uint8Array(r);
	for (let [n, i] of e) {
		let e = Math.round(n * r), a = Math.round(i * r);
		a < e && (a += r);
		for (let n = e; n < a; n++) t[n % r] = 1;
	}
	return t;
}
function d(e) {
	if (e.every((e) => e === 1)) return [[0, 1]];
	let t = e.indexOf(0), n = [];
	for (let i = 0; i < r; i++) {
		let a = (t + i) % r;
		e[a] !== 0 && (e[(a + r - 1) % r] === 1 && n.length > 0 ? n[n.length - 1][1] = (a + 1) % r / r : n.push([a / r, (a + 1) % r / r]));
	}
	return n.map(([e, t]) => [e, t === 0 ? 1 : t]);
}
function f(e, n, i, a) {
	let o = u(e.dirt), s = Math.floor(n * r), c = Math.floor(i * r);
	(e.shape === "loop" && t(c - s, r) > r / 2 || e.shape === "course" && c < s) && ([s, c] = [c, s]);
	let l = e.shape === "loop" ? t(c - s, r) : c - s;
	for (let e = 0; e <= l; e++) o[(s + e) % r] = +!!a;
	return {
		...e,
		dirt: d(o)
	};
}
function ne(e) {
	return u(e.dirt).reduce((e, t) => e + t, 0) / r;
}
// src/drift/builder/editor.ts
var re = {
	road: "Road",
	lot: "Cone lot",
	ice: "Ice",
	sand: "Sand",
	concrete: "Concrete"
}, ie = {
	road: {
		outside: "#2c4a2f",
		road: "#3b4149",
		edge: "#d6dbe1"
	},
	lot: {
		outside: "#474c53",
		road: "#3b4149",
		edge: "#f26b1d"
	},
	ice: {
		outside: "#e4edf3",
		road: "#a9cfe3",
		edge: "#ffffff"
	},
	sand: {
		outside: "#d8c08a",
		road: "#c4a56b",
		edge: "#efe2c2"
	},
	concrete: {
		outside: "#8d9296",
		road: "#a9adb0",
		edge: "#f26b1d"
	}
}, ae = "#7d6141", oe = "#f2a33a", se = 14, ce = 100, le = "\n.dr-builder { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; background: var(--ag-frame, #0b1118); color: var(--ag-ink, #e6edf5); font: 14px/1.4 var(--ag-font, system-ui, sans-serif); }\n.dr-builder-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--ag-line, #223042); }\n.dr-builder-bar .dr-grow { flex: 1; }\n.dr-builder-bar label { display: inline-flex; gap: 6px; align-items: center; color: var(--ag-muted, #8fa1b6); }\n.dr-builder-bar input[type=\"text\"] { width: 12em; }\n.dr-builder-bar input[type=\"range\"] { width: 7em; }\n.dr-builder canvas { flex: 1; min-height: 0; width: 100%; display: block; touch-action: none; cursor: crosshair; }\n.dr-builder-status { padding: 6px 12px; border-top: 1px solid var(--ag-line, #223042); color: var(--ag-muted, #8fa1b6); min-height: 32px; }\n.dr-builder-status.dr-problem { color: #ff8b80; }\n.dr-builder .ag-button { min-height: 32px; padding: 6px 10px; }\n";
function p(e, t, r, s) {
	let { button: u, el: d, uniqueId: p, injectCss: ue, buildLevel: de, GROUNDS: fe, LevelError: m, LIMITS: h, parseLevel: g, shareAt: pe, levelFile: me, levelLink: he, readLevelFile: ge } = t, _ = e.defaultView ?? window;
	ue(e, "drift-racers-builder", le);
	let v = s ?? i(), y = [], b = "points", x = 10, S = !0, C, w = "", T = {
		x: 0,
		y: 0,
		scale: 3
	}, E, D, O = d("canvas", { "aria-label": "Level builder: click to add a point, drag a point to move it" }), k = O.getContext("2d"), A = d("p", {
		class: "dr-builder-status",
		role: "status"
	}), j = d("input", {
		type: "text",
		maxlength: String(h.name),
		placeholder: "Name your level",
		"aria-label": "Level name"
	});
	j.value = v.name, j.addEventListener("input", () => G({
		...v,
		name: j.value
	}, !1));
	let M = (e, t, n, r) => {
		let i = p("dr-builder"), a = d("select", {
			id: i,
			class: "ag-select"
		});
		for (let [e, n] of t) a.append(d("option", { value: e }, n));
		return a.value = n, a.addEventListener("change", () => r(a.value)), d("label", { for: i }, e, a);
	}, _e = M("Shape", [["loop", "Loop"], ["course", "A to B"]], v.shape, (e) => G({
		...v,
		shape: e
	})), ve = M("Ground", fe.map((e) => [e, re[e]]), v.ground, (e) => G({
		...v,
		ground: e,
		dirt: e === "road" ? v.dirt : []
	})), N = M("Place", [["off", "Free"], ...n.map((e) => [String(e), `Grid ${e} m`])], "10", (e) => {
		x = e === "off" ? void 0 : Number(e), Z();
	}), P = d("input", {
		type: "range",
		min: String(h.width[0]),
		max: String(h.width[1]),
		step: "1",
		"aria-label": "Width in metres"
	});
	P.value = String(v.width);
	let F = d("span", { class: "ag-numbers" }, `${v.width} m`);
	P.addEventListener("input", () => G({
		...v,
		width: Number(P.value)
	}, !1));
	let I = /* @__PURE__ */ new Map(), L = (e, t) => {
		let n = u(t, () => {
			b = e;
			for (let [e, t] of I) t.setAttribute("aria-pressed", String(e === b));
			be();
		}, { "aria-pressed": String(e === b) });
		return I.set(e, n), n;
	}, ye = M("Paint", [["dirt", "Dirt"], ["asphalt", "Asphalt"]], "dirt", (e) => {
		S = e === "dirt";
	}), R = d("input", {
		type: "file",
		accept: ".json,application/json",
		hidden: ""
	});
	R.addEventListener("change", async () => {
		let e = R.files?.[0];
		if (R.value = "", e !== void 0) try {
			G(ge(await e.text())), j.value = v.name, Se();
		} catch (e) {
			U(e instanceof m ? `That file could not be opened: ${e.message.toLowerCase()}.` : "That file could not be opened.", !0);
		}
	});
	let z = u("Test drive", () => {
		let e = W();
		e !== void 0 && ($(), r.testDrive(e));
	}, { class: "ag-button ag-primary" }), B = u("Copy link", async () => {
		let e = W();
		if (e === void 0) return;
		let t = he(_.location.href, e);
		try {
			await _.navigator.clipboard.writeText(t), U("Link copied. Anyone who opens it races this level.");
		} catch {
			U(`Copy this link: ${t}`);
		}
	}), V = u("Save file", () => {
		let e = W();
		if (e === void 0) return;
		let t = URL.createObjectURL(new Blob([me(e)], { type: "application/json" })), n = (e.name || "level").replace(/[^\w -]+/g, "").trim() || "level";
		d("a", {
			href: t,
			download: `${n}.json`
		}).click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}), H = d("div", {
		class: "ai-game dr-builder",
		role: "dialog",
		"aria-label": "Level builder"
	}, d("div", { class: "dr-builder-bar" }, j, L("points", "Points"), L("paint", "Paint dirt"), L("erase", "Erase points"), ye, _e, ve, N, d("label", {}, "Width", P, F), u("Undo", () => xe()), d("span", { class: "dr-grow" }), u("Open file", () => R.click()), V, B, z, u("Close", () => $()), R), O, A);
	e.body.append(H);
	function U(e, t = !1) {
		A.textContent = e, A.classList.toggle("dr-problem", t);
	}
	function be() {
		if (w !== "") return U(`${w}.`, !0);
		let e = C === void 0 ? 0 : C.track.finish > 0 ? C.track.finish : C.track.length, t = v.ground === "road" && v.dirt.length > 0 ? `, ${Math.round(100 * ne(v))}% dirt` : "";
		U(`${(e / 1e3).toFixed(2)} km, ${v.points.length} points${t}. ` + {
			points: "Click to add a point between the two nearest points, drag a point to move it, right-click a point to delete it. Drag empty ground to move the view and use the wheel to zoom.",
			paint: v.ground === "road" ? "Drag along the road to paint it. Pick dirt or asphalt next to the tools." : "Only a road can have dirt on it. Pick Road as the ground first.",
			erase: "Click a point to delete it."
		}[b]);
	}
	function W() {
		try {
			return g(v);
		} catch (e) {
			U(e instanceof m ? `${e.message}.` : "This level cannot be built.", !0);
			return;
		}
	}
	function G(e, t = !0) {
		t && (y.push(v), y.length > ce && y.shift()), v = e, P.value = String(v.width), F.textContent = `${v.width} m`, K();
	}
	function xe() {
		let e = y.pop();
		e !== void 0 && (v = e, j.value = v.name, P.value = String(v.width), F.textContent = `${v.width} m`, K());
	}
	function K() {
		try {
			C = de(g(v)), w = "";
		} catch (e) {
			C = void 0, w = e instanceof m ? e.message : "This level cannot be built";
		}
		for (let e of [
			z,
			B,
			V
		]) e.disabled = w !== "";
		be(), Z();
	}
	function q() {
		let e = O.getBoundingClientRect();
		return [Math.max(e.width, 1), Math.max(e.height, 1)];
	}
	function Se() {
		let [e, t] = q(), n = v.points.map(([e]) => e), r = v.points.map(([, e]) => e), [i, a, o, s] = [
			Math.min(...n),
			Math.max(...n),
			Math.min(...r),
			Math.max(...r)
		], c = v.width * 2 + 20;
		T = {
			x: (i + a) / 2,
			y: (o + s) / 2,
			scale: Math.min(e / (a - i + 2 * c), t / (s - o + 2 * c), 8)
		};
	}
	let J = (e, t) => {
		let [n, r] = q();
		return [n / 2 + (e - T.x) * T.scale, r / 2 - (t - T.y) * T.scale];
	}, Y = (e, t) => {
		let [n, r] = q();
		return [T.x + (e - n / 2) / T.scale, T.y - (t - r / 2) / T.scale];
	};
	function X(e, t, n) {
		k.beginPath();
		let r = e.centreX.length;
		for (let i = t; i <= n; i++) {
			let [n, a] = J(e.centreX[i % r], e.centreY[i % r]);
			i === t ? k.moveTo(n, a) : k.lineTo(n, a);
		}
		t === 0 && n === r - 1 && e.finish === 0 && k.closePath(), k.stroke();
	}
	function Z() {
		let e = _.devicePixelRatio || 1, [t, n] = q();
		(O.width !== Math.round(t * e) || O.height !== Math.round(n * e)) && (O.width = Math.round(t * e), O.height = Math.round(n * e)), k.setTransform(e, 0, 0, e, 0, 0);
		let r = ie[v.ground];
		k.fillStyle = r.outside, k.fillRect(0, 0, t, n);
		let i = x ?? 10;
		if (i * T.scale >= 6) {
			let [e, r] = Y(0, 0), [a, o] = Y(t, n);
			k.lineWidth = 1;
			for (let t = Math.floor(e / i) * i; t <= a; t += i) {
				k.strokeStyle = Math.round(t / i) % 5 == 0 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)";
				let [e] = J(t, 0);
				k.beginPath(), k.moveTo(e, 0), k.lineTo(e, n), k.stroke();
			}
			for (let e = Math.floor(o / i) * i; e <= r; e += i) {
				k.strokeStyle = Math.round(e / i) % 5 == 0 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)";
				let [, n] = J(0, e);
				k.beginPath(), k.moveTo(0, n), k.lineTo(t, n), k.stroke();
			}
		}
		if (k.lineJoin = "round", k.lineCap = "butt", C !== void 0) {
			let e = C.track, t = e.centreX.length, n = e.width * T.scale;
			k.strokeStyle = r.edge, k.lineWidth = n + 4, X(e, 0, t - 1), k.strokeStyle = r.road, k.lineWidth = n, X(e, 0, t - 1), k.strokeStyle = ae;
			for (let [n, r] of e.dirt) {
				let i = Math.floor(n * t), a = Math.ceil(r * t);
				a < i && (a += t), X(e, i, Math.min(a, e.finish > 0 ? t - 1 : a));
			}
			let i = (t, n) => {
				let r = e.width / 2, i = J(e.centreX[t] + r * e.normalX[t], e.centreY[t] + r * e.normalY[t]), a = J(e.centreX[t] - r * e.normalX[t], e.centreY[t] - r * e.normalY[t]);
				k.strokeStyle = n, k.lineWidth = Math.max(3, 1.5 * T.scale), k.beginPath(), k.moveTo(...i), k.lineTo(...a), k.stroke();
			};
			i(0, "#ffffff"), e.finish > 0 && i(Math.round(e.finish / e.distance[1]), "#f5c842");
		}
		k.setLineDash([5, 6]), k.strokeStyle = "rgba(242, 163, 58, 0.6)", k.lineWidth = 1.5, k.beginPath(), v.points.forEach(([e, t], n) => {
			let [r, i] = J(e, t);
			n === 0 ? k.moveTo(r, i) : k.lineTo(r, i);
		}), v.shape === "loop" && k.closePath(), k.stroke(), k.setLineDash([]);
		let o = E !== void 0 && "point" in E ? E.point : -1;
		if (k.font = "700 10px system-ui, sans-serif", k.textAlign = "center", k.textBaseline = "middle", v.points.forEach(([e, t], n) => {
			let [r, i] = J(e, t);
			k.beginPath(), k.arc(r, i, n === o ? 11 : 9, 0, 2 * Math.PI), k.fillStyle = n === o ? oe : "#0e1621", k.fill(), k.lineWidth = 2.5, k.strokeStyle = n === 0 ? "#ffffff" : oe, k.stroke(), k.fillStyle = n === o ? "#1d1204" : "#ffd29a", k.fillText(String(n + 1), r, i + .5);
		}), D !== void 0 && b === "points" && E === void 0) {
			let [e, t] = J(...a(D, x));
			k.setLineDash([3, 3]), k.strokeStyle = "rgba(255,255,255,0.7)", k.lineWidth = 1.5, k.beginPath(), k.arc(e, t, 8, 0, 2 * Math.PI), k.stroke(), k.setLineDash([]);
		}
	}
	let Q = (e) => {
		let t = O.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	};
	O.addEventListener("contextmenu", (e) => e.preventDefault()), O.addEventListener("pointerdown", (e) => {
		let [t, n] = Q(e), r = Y(t, n), i = o(v, r[0], r[1], se / T.scale);
		if (O.setPointerCapture(e.pointerId), i >= 0 && (e.button === 2 || b === "erase")) G(te(v, i));
		else if (b === "paint" && C !== void 0 && v.ground === "road" && e.button === 0) {
			let e = pe(C.track, r[0], r[1]);
			G(f(v, e, e, S)), E = { paintFrom: e };
		} else i >= 0 && b === "points" && e.button === 0 ? (y.push(v), E = { point: i }, Z()) : E = {
			pan: [T.x, T.y],
			from: [t, n],
			moved: !1
		};
	}), O.addEventListener("pointermove", (e) => {
		let [t, n] = Q(e);
		if (D = Y(t, n), E === void 0) return Z();
		if ("point" in E) G(ee(v, E.point, a(D, x)), !1);
		else if ("paintFrom" in E && C !== void 0) {
			let e = pe(C.track, D[0], D[1]);
			v = f(y[y.length - 1] ?? v, E.paintFrom, e, S), K();
		} else if ("pan" in E) {
			let [e, r] = [t - E.from[0], n - E.from[1]];
			Math.abs(e) + Math.abs(r) > 4 && (E.moved = !0), T = {
				...T,
				x: E.pan[0] - e / T.scale,
				y: E.pan[1] + r / T.scale
			}, Z();
		}
	}), O.addEventListener("pointerup", (e) => {
		let t = E;
		if (E = void 0, t !== void 0 && "pan" in t && !t.moved && b === "points" && e.button === 0) {
			let t = a(Y(...Q(e)), x), n = c(v, t[0], t[1]);
			G(l(v, n, t));
		} else Z();
	}), O.addEventListener("pointerleave", () => {
		D = void 0, E === void 0 && Z();
	}), O.addEventListener("wheel", (e) => {
		e.preventDefault();
		let [t, n] = Q(e), r = Y(t, n);
		T.scale = Math.min(Math.max(T.scale * Math.exp(-e.deltaY * .0015), .2), 20);
		let i = Y(t, n);
		T = {
			...T,
			x: T.x + r[0] - i[0],
			y: T.y + r[1] - i[1]
		}, Z();
	}, { passive: !1 });
	let Ce = (e) => {
		if (e.stopPropagation(), !(e.target instanceof HTMLInputElement)) {
			if (e.key === "Escape") $();
			else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") e.preventDefault(), xe();
			else if (e.key.toLowerCase() === "g") {
				let e = N.querySelector("select");
				e.value = x === void 0 ? "10" : "off", e.dispatchEvent(new Event("change"));
			} else e.key.toLowerCase() === "t" && z.click();
		}
	};
	e.addEventListener("keydown", Ce, !0);
	let we = () => Z();
	_.addEventListener("resize", we);
	function $() {
		e.removeEventListener("keydown", Ce, !0), _.removeEventListener("resize", we), H.remove(), r.close();
	}
	return Se(), K(), $;
}
export { p as openBuilder };
