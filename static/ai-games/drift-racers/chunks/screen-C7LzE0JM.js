function e(e, t, n, r) {
	let { el: i, PAINTS: a, DECALS: o, DECAL_NAMES: s, GLOWS: c, LAMPS: l, LAMP_NAMES: u, BEAMS: d } = t;
	t.addUiCss(e), t.injectCss(e, "drift-racers-garage", "\n.dr-garage { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; gap: 12px; overflow: auto;\n  padding: clamp(16px, 3vw, 40px); font-weight: 600; font-size: 16px; line-height: 1.35; }\n.dr-garage-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 12px; }\n.dr-garage-show { min-height: 320px; }\n.dr-garage-parts { display: flex; flex-direction: column; gap: 12px; overflow-y: auto; min-height: 0; padding: 6px 8px 6px 6px; }\n.dr-garage-part { background: var(--ui-surface); border-radius: 4px; padding: 10px 14px 16px; }\n.dr-garage-part h3 { margin: 0 0 8px; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--ui-muted); }\n.dr-garage-part h3 span { color: var(--ui-text); margin-left: 8px; letter-spacing: 0; }\n.dr-garage-row { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px 6px; }\n.dr-garage-row.dr-wide { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n.dr-garage-option { position: relative; border: 0; padding: 0; background: var(--ui-bg); border-radius: 4px; width: 100%; aspect-ratio: 1; }\n.dr-wide .dr-garage-option { aspect-ratio: 16 / 9; }\n.dr-garage-option canvas { display: block; width: 100%; height: 100%; border-radius: 4px; }\n.dr-garage-option[aria-checked=\"true\"]::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: -8px; height: 4px; background: var(--ui-accent); }\n@media (max-width: 760px) {\n  .dr-garage-body { grid-template-columns: 1fr; flex: none; }\n  .dr-garage-show { min-height: 0; aspect-ratio: 16 / 9; }\n  .dr-garage-parts { overflow: visible; }\n  .dr-garage-row { grid-template-columns: repeat(6, minmax(0, 1fr)); }\n  .dr-garage-row.dr-wide { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n");
	let f = n, p = e.defaultView ?? window, m = i("canvas", { role: "img" }), h = i("div", { class: "ui-tile-label" }), g = [], _ = (e, t, n, a, o) => {
		let s = i("span"), c = i("div", {
			class: o ? "dr-garage-row dr-wide" : "dr-garage-row",
			role: "radiogroup",
			"aria-label": e
		}), l = t.map((e) => {
			let t = i("canvas"), n = i("button", {
				type: "button",
				role: "radio",
				class: "dr-garage-option",
				"data-focus": "",
				"aria-label": e.name
			}, t);
			return n.addEventListener("click", () => u(e.id)), c.append(n), {
				option: e,
				choice: n,
				canvas: t
			};
		}), u = (e) => {
			f = {
				...f,
				[n]: e
			}, r.change(f), E();
		};
		return g.push(() => {
			for (let { option: e, choice: t, canvas: r } of l) {
				let i = e.id === f[n];
				t.setAttribute("aria-checked", String(i)), i && (s.textContent = e.name), a(r, e.id);
			}
		}), i("section", { class: "dr-garage-part ui-enter" }, i("h3", {}, e, s), c);
	}, v = (e, t) => {
		let n = e.getContext("2d");
		n.fillStyle = t, n.fillRect(0, 0, e.width, e.height);
	}, y = (e) => a.find((t) => t.id === e).colour, b = (e, n) => (r) => t.drawShowroom(r, {
		...f,
		...e
	}, n), x = {
		angle: Math.PI / 2,
		reach: 2.7,
		dark: 0,
		back: 0,
		down: .5
	}, S = {
		angle: Math.PI / 2,
		reach: 3.4,
		dark: .4,
		back: 0,
		down: .5
	}, C = {
		angle: Math.PI / 2,
		reach: 4.6,
		dark: 1,
		back: .7,
		down: .5
	}, w = (e, t) => e.map((e) => ({
		id: e,
		name: t[e]
	})), T = [
		_("Paint", a, "paint", (e, t) => v(e, y(t)), !1),
		_("Decal", w(o, s), "decal", (e, t) => b({ decal: t }, x)(e), !0),
		_("Decal colour", a, "trim", (e, t) => v(e, y(t)), !1),
		_("Underglow", c, "glow", (e, t) => b({ glow: t }, S)(e), !0),
		_("Headlights", w(l, u), "lamps", (e, t) => b({ lamps: t }, C)(e), !0),
		_("Headlight colour", d, "beam", (e, t) => b({ beam: t }, C)(e), !0)
	];
	T.forEach((e, t) => e.style.animationDelay = `${40 * (t + 1)}ms`);
	let E = () => {
		for (let e of g) e();
		t.drawShowroom(m, f);
		let e = a.find((e) => e.id === f.paint).name, n = s[f.decal], r = `${e}${f.decal === "plain" ? "" : ` with ${n.toLowerCase()}`}`;
		h.replaceChildren(i("h2", {}, r), i("p", {}, "This is your car in every race, its lights come on wherever it is dark or wet, and the ghost stays pale blue.")), m.setAttribute("aria-label", `Your car: ${r}`);
	}, D = i("button", {
		type: "button",
		class: "ui-plate ui-primary",
		"data-focus": ""
	}, "Done"), O = i("span"), k = {
		keys: "Arrows move, Enter picks and Esc goes back",
		pad: "Stick moves, A picks and B goes back",
		pointer: "Click a picture to put it on the car",
		touch: ""
	}, A = (e) => void (O.textContent = k[e]), j = i("div", {
		class: "dr-ui dr-garage",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Garage"
	}, i("header", { class: "ui-header" }, i("h1", { class: "ui-title" }, "The ", i("em", {}, "garage")), i("div", { class: "ui-header-end" }, D)), i("div", { class: "dr-garage-body" }, i("div", { class: "ui-tile dr-garage-show ui-enter" }, m, h), i("div", { class: "dr-garage-parts" }, ...T)), i("footer", { class: "ui-footer" }, O));
	m.classList.add("ui-tile-art");
	let M = () => t.drawShowroom(m, f), N = () => {
		P.destroy(), p.removeEventListener("resize", M), j.remove(), r.close();
	};
	D.addEventListener("click", N), p.addEventListener("resize", M), e.body.append(j), E();
	let P = new t.FocusScope(j, {
		onAction: (e) => {
			e === "back" && N();
		},
		onDevice: A
	});
	return A(P.device), P.focus(j.querySelector(".dr-garage-option[aria-checked=\"true\"]") ?? void 0), N;
}
export { e as openGarage };
