import { i as e, n as t, r as n } from "./theme-BO6I4omK.js";
// src/drift/ui/trackArt.ts
var r = /* @__PURE__ */ new Map(), i = 720;
function a(e, t, n, a, o, s, c) {
	let l = Math.min(1, i / Math.max(s, c)), [u, d] = [Math.max(1, Math.round(s * l)), Math.max(1, Math.round(c * l))], f = Math.min(t.defaultView?.devicePixelRatio || 1, 2), p = `${n}|${u}x${d}@${f}`, m = r.get(p);
	if (m === void 0) {
		m = t.createElement("canvas"), m.width = Math.round(u * f), m.height = Math.round(d * f);
		let i = m.getContext("2d");
		i !== null && e.drawTrackArt(i, a, e.trackPaths(a, o, n.split(":")[1] ?? ""), o, [u, d], f), r.set(p, m);
	}
	let h = t.createElement("canvas");
	return h.width = m.width, h.height = m.height, h.getContext("2d")?.drawImage(m, 0, 0), h.className = "ui-tile-art", h.setAttribute("aria-hidden", "true"), h;
}
// src/drift/hub.ts
var o = ["Drift", "Racers"], s = "\n.ai-game--drift-racers.dr-in-hub > :not(.dr-hub) { display: none !important; }\n.ai-game--drift-racers .dr-hub { position: relative; width: 100%; aspect-ratio: 16 / 9; min-height: 420px; border-radius: 4px; overflow: hidden;\n  display: flex; flex-direction: column; gap: clamp(10px, 1.6vw, 20px); padding: clamp(14px, 3.1vw, 40px); padding-top: clamp(12px, 2vw, 26px); }\n.ai-game--drift-racers .dr-hub[hidden] { display: none; }\n.ai-game--drift-racers .dr-hub-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.7fr 1fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; }\n.ai-game--drift-racers .dr-hub-grid .ui-hero { grid-row: span 2; }\n.ai-game--drift-racers .dr-hub .ui-big { position: absolute; left: 20px; top: 10px; }\n.ai-game--drift-racers .dr-hub .dr-hub-bar { position: absolute; left: 20px; right: 20px; top: clamp(60px, 8vw, 104px); }\n.ai-game--drift-racers .dr-hub .dr-soon { opacity: 0.55; cursor: default; }\n.ai-game--drift-racers .dr-hub-grid .ui-tile:not(.ui-hero) .ui-tile-label p { font-size: clamp(13px, 1.2vw, 16px); }\n.ai-game--drift-racers .dr-hub .dr-plus { position: absolute; left: 20px; top: 8px; font-size: clamp(36px, 4.4vw, 56px); }\n.ai-game--drift-racers .dr-duo { position: absolute; left: 20px; right: 20px; top: 64px; display: flex; gap: 6px; }\n.ai-game--drift-racers .dr-duo span { flex: 1; background: #fff; color: #111; font-weight: 700; font-size: 15px; padding: 4px 8px; display: flex; justify-content: space-between; }\n.ai-game--drift-racers .dr-duo span:first-child { border-left: 5px solid var(--ui-p1); }\n.ai-game--drift-racers .dr-duo span:last-child { border-left: 5px solid var(--ui-p2); }\n.ai-game--drift-racers .dr-garage-art { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }\n@media (max-width: 760px) {\n  .ai-game--drift-racers .dr-hub { aspect-ratio: auto; }\n  .ai-game--drift-racers .dr-hub-grid { grid-template-columns: 1fr 1fr; grid-template-rows: auto; grid-auto-rows: 150px; }\n  .ai-game--drift-racers .dr-hub-grid .ui-hero { grid-column: span 2; grid-row: auto; aspect-ratio: 16 / 9; height: auto; }\n  .ai-game--drift-racers .dr-hub .ui-header > :not(.ui-title):not(.ui-header-end) { display: none; }\n}\n";
function c(e, t, n, r, i = [], a) {
	return e("button", {
		type: "button",
		class: `ui-tile ui-enter ${t}`,
		"data-focus": ""
	}, ...i, ...a === void 0 ? [] : [e("span", { class: "ui-tag" }, a)], e("span", { class: "ui-tile-label" }, e("h2", {}, n), e("p", {}, r)));
}
function l(e, t, n, r = []) {
	return e("div", {
		class: "ui-tile ui-enter dr-soon",
		"aria-disabled": "true"
	}, ...r, e("span", { class: "ui-tag" }, "Soon"), e("span", { class: "ui-tile-label" }, e("h2", {}, t), e("p", {}, n)));
}
function u(e) {
	return e.slice(e.indexOf(":") + 1);
}
function d(r, i, u) {
	let { el: d, countText: f, drawShowroom: p } = i, m = r.ownerDocument;
	n(m), m.getElementById("dr-hub-css") || m.head.append(d("style", { id: "dr-hub-css" }, s));
	let h = d("span", {}), g = d("div", { class: "ui-header" }, d("h1", { class: "ui-title" }, `${o[0]} `, d("em", {}, o[1])), d("div", { class: "ui-header-end" }, h)), _ = d("div", { class: "dr-hub-grid" }), v = d("div", { class: "ui-footer" }), y = d("section", {
		class: "dr-ui dr-hub",
		"aria-label": `${o.join(" ")} menu`,
		hidden: ""
	}, g, _, v);
	r.prepend(y);
	let b, x = (e) => {
		let [t, n] = e === "pad" ? ["A", "B"] : ["Enter", "Esc"];
		v.replaceChildren(d("span", {}, d("b", {}, t), " Select"), e === "touch" ? d("span", {}) : d("span", {}, d("b", {}, n), " Back to the race")), v.hidden = e === "touch";
	};
	return {
		element: y,
		show: (n) => {
			let o = [
				n.medals.gold,
				n.medals.silver,
				n.medals.bronze
			], s = o.reduce((e, t) => e + t.won, 0), g = o.reduce((e, t) => e + t.total, 0), v = g === 0 ? 0 : Math.floor(100 * s / g);
			h.replaceChildren("Medals ", d("b", {}, String(s)), `/${g}`);
			let S = c(d, "ui-hero", `Race on ${n.continueOn.name}`, n.continueLine, [], "Continue"), C = c(d, "", "Drift", `On ${n.drift.name}`), w = c(d, "", "Medals", `${n.medals.gold.won} gold · ${n.medals.silver.won} silver · ${n.medals.bronze.won} bronze`, [d("span", { class: "ui-big" }, `${v}%`), d("span", { class: "ui-bar dr-hub-bar" }, d("i", { style: `width: ${v}%` }))]);
			w.title = `Gold ${f(n.medals.gold)}, silver ${f(n.medals.silver)}, bronze ${f(n.medals.bronze)}`;
			let T = c(d, "ui-accent", "Build a track", "Draw anything, share a link", [d("span", { class: "ui-big dr-plus" }, "+")]), E = n.gallery.count > 0 ? c(d, "", "Gallery", `${n.gallery.count} picked ${n.gallery.count === 1 ? "level" : "levels"}`) : l(d, "Gallery", "Levels picked from players"), D = d("canvas", { class: "dr-garage-art" }), O = c(d, "", "Garage", "Paint, decals, underglow, lights", [D]), k = l(d, "Two player", "Split keys or a pad each", [d("span", { class: "dr-duo" }, d("span", {}, "You", d("b", {}, "1")), d("span", {}, "P2", d("b", {}, "2")))]), A = n.daily === void 0 ? void 0 : c(d, "", "Today's track", n.daily.line, [], n.daily.tag), j = [
				...A === void 0 ? [] : [[A, "daily"]],
				[S, "continue"],
				[C, "drift"],
				[w, "medals"],
				[T, "build"],
				[E, "gallery"],
				[O, "garage"]
			];
			for (let [e, t] of j) e.addEventListener("click", () => u(t));
			let M = [
				S,
				C,
				w,
				T,
				E,
				O,
				A ?? k
			];
			M.forEach((e, t) => e.style.animationDelay = `${t * 40}ms`), _.replaceChildren(...M), r.classList.add("dr-in-hub"), y.hidden = !1;
			let N = [
				[S, n.continueOn],
				[C, n.drift],
				[E, n.gallery.first],
				...A === void 0 ? [] : [[A, n.daily]]
			];
			for (let [e, t] of N) {
				if (t === void 0 || e.classList.contains("dr-soon")) continue;
				let n = e.getBoundingClientRect();
				n.width > 0 && e.prepend(a(i, m, t.key, t.track, t.lot, n.width, n.height));
			}
			p(D, n.car, t, {
				angle: .5,
				reach: 9,
				dark: 1,
				back: .2,
				down: .32
			}), b?.destroy(), b = e(y, (e) => i.padFor(e, 0), {
				onAction: (e) => {
					e === "back" && u("continue");
				},
				onDevice: x
			}), x(b.device());
		},
		hide: () => {
			b?.destroy(), b = void 0, y.hidden = !0, r.classList.remove("dr-in-hub");
		},
		visible: () => !y.hidden
	};
}
export { d as mountHub, u as trackName };
