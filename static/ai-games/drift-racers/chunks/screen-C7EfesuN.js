import { i as e, n as t, r as n } from "./theme-BO6I4omK.js";
// src/drift/garage/screen.ts
var r = "\n.dr-garage { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; gap: 12px; overflow: auto;\n  padding: clamp(16px, 3vw, 40px); font-weight: 600; font-size: 16px; line-height: 1.35; }\n.dr-garage-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 12px; }\n.dr-garage-show { min-height: 320px; }\n.dr-garage-parts { display: flex; flex-direction: column; gap: 12px; overflow-y: auto; min-height: 0; padding: 6px 8px 6px 6px; }\n.dr-garage-part { background: var(--ui-surface); border-radius: 4px; padding: 10px 14px 16px; }\n.dr-garage-part h3 { margin: 0 0 8px; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--ui-muted); }\n.dr-garage-part h3 span { color: var(--ui-text); margin-left: 8px; letter-spacing: 0; }\n.dr-garage-row { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px 6px; }\n.dr-garage-row.dr-wide { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n.dr-garage-option { position: relative; border: 0; padding: 0; background: var(--ui-bg); border-radius: 4px; width: 100%; aspect-ratio: 1; }\n.dr-wide .dr-garage-option { aspect-ratio: 16 / 9; }\n.dr-garage-option canvas { display: block; width: 100%; height: 100%; border-radius: 4px; }\n.dr-garage-option[aria-checked=\"true\"]::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: -8px; height: 4px; background: var(--ui-accent); }\n@media (max-width: 760px) {\n  .dr-garage-body { grid-template-columns: 1fr; flex: none; }\n  .dr-garage-show { min-height: 0; aspect-ratio: 16 / 9; }\n  .dr-garage-parts { overflow: visible; }\n  .dr-garage-row { grid-template-columns: repeat(6, minmax(0, 1fr)); }\n  .dr-garage-row.dr-wide { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n";
function i(i, a, o, s) {
	let { el: c, PAINTS: l, DECALS: u, DECAL_NAMES: d, GLOWS: f, LAMPS: p, LAMP_NAMES: m, BEAMS: h } = a;
	n(i), a.injectCss(i, "drift-racers-garage", r);
	let g = o, _ = i.defaultView ?? window, v = c("canvas", { role: "img" }), y = c("div", { class: "ui-tile-label" }), b = [], x = (e, t, n, r, i) => {
		let a = c("span"), o = c("div", {
			class: i ? "dr-garage-row dr-wide" : "dr-garage-row",
			role: "radiogroup",
			"aria-label": e
		}), l = t.map((e) => {
			let t = c("canvas"), n = c("button", {
				type: "button",
				role: "radio",
				class: "dr-garage-option",
				"data-focus": "",
				"aria-label": e.name
			}, t);
			return n.addEventListener("click", () => u(e.id)), o.append(n), {
				option: e,
				choice: n,
				canvas: t
			};
		}), u = (e) => {
			g = {
				...g,
				[n]: e
			}, s.change(g), A();
		};
		return b.push(() => {
			for (let { option: e, choice: t, canvas: i } of l) {
				let o = e.id === g[n];
				t.setAttribute("aria-checked", String(o)), o && (a.textContent = e.name), r(i, e.id);
			}
		}), c("section", { class: "dr-garage-part ui-enter" }, c("h3", {}, e, a), o);
	}, S = (e, t) => {
		let n = e.getContext("2d");
		n.fillStyle = t, n.fillRect(0, 0, e.width, e.height);
	}, C = (e) => l.find((t) => t.id === e).colour, w = (e, n) => (r) => a.drawShowroom(r, {
		...g,
		...e
	}, t, n), T = {
		angle: Math.PI / 2,
		reach: 2.7,
		dark: 0,
		back: 0,
		down: .5
	}, E = {
		angle: Math.PI / 2,
		reach: 3.4,
		dark: .4,
		back: 0,
		down: .5
	}, D = {
		angle: Math.PI / 2,
		reach: 4.6,
		dark: 1,
		back: .7,
		down: .5
	}, O = (e, t) => e.map((e) => ({
		id: e,
		name: t[e]
	})), k = [
		x("Paint", l, "paint", (e, t) => S(e, C(t)), !1),
		x("Decal", O(u, d), "decal", (e, t) => w({ decal: t }, T)(e), !0),
		x("Decal colour", l, "trim", (e, t) => S(e, C(t)), !1),
		x("Underglow", f, "glow", (e, t) => w({ glow: t }, E)(e), !0),
		x("Headlights", O(p, m), "lamps", (e, t) => w({ lamps: t }, D)(e), !0),
		x("Headlight colour", h, "beam", (e, t) => w({ beam: t }, D)(e), !0)
	];
	k.forEach((e, t) => e.style.animationDelay = `${40 * (t + 1)}ms`);
	let A = () => {
		for (let e of b) e();
		a.drawShowroom(v, g, t);
		let e = l.find((e) => e.id === g.paint).name, n = d[g.decal], r = `${e}${g.decal === "plain" ? "" : ` with ${n.toLowerCase()}`}`;
		y.replaceChildren(c("h2", {}, r), c("p", {}, "This is your car in every race, its lights come on wherever it is dark or wet, and the ghost stays pale blue.")), v.setAttribute("aria-label", `Your car: ${r}`);
	}, j = c("button", {
		type: "button",
		class: "ui-plate ui-primary",
		"data-focus": ""
	}, "Done"), M = c("span"), N = {
		keys: "Arrows move, Enter picks and Esc goes back",
		pad: "Stick moves, A picks and B goes back",
		pointer: "Click a picture to put it on the car",
		touch: ""
	}, P = (e) => void (M.textContent = N[e]), F = c("div", {
		class: "dr-ui dr-garage",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Garage"
	}, c("header", { class: "ui-header" }, c("h1", { class: "ui-title" }, "The ", c("em", {}, "garage")), c("div", { class: "ui-header-end" }, j)), c("div", { class: "dr-garage-body" }, c("div", { class: "ui-tile dr-garage-show ui-enter" }, v, y), c("div", { class: "dr-garage-parts" }, ...k)), c("footer", { class: "ui-footer" }, M));
	v.classList.add("ui-tile-art");
	let I = () => a.drawShowroom(v, g, t), L = () => {
		R.destroy(), _.removeEventListener("resize", I), F.remove(), s.close();
	};
	j.addEventListener("click", L), _.addEventListener("resize", I), i.body.append(F), A();
	let R = e(F, (e) => a.padFor(e, 0), {
		onAction: (e) => {
			e === "back" && L();
		},
		onDevice: P
	});
	return P(R.device()), R.focus(F.querySelector(".dr-garage-option[aria-checked=\"true\"]") ?? void 0), L;
}
export { i as openGarage };
