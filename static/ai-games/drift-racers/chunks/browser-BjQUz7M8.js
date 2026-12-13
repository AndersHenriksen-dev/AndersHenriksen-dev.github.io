import { i as e, r as t } from "./theme-BO6I4omK.js";
// src/drift/builder/browser.ts
var n = {
	road: "Road",
	lot: "Cone lot",
	ice: "Ice",
	sand: "Sand",
	concrete: "Concrete"
}, r = {
	picks: "Picks",
	new: "New",
	top: "Top"
}, i = "\n.dr-browser { position: fixed; inset: 0; z-index: 1000; display: grid; grid-template-rows: auto auto minmax(0, 1fr) 26px; font-size: 14px; }\n.dr-browser [hidden] { display: none !important; }\n.dr-browser .ui-focused { outline-width: 2px; outline-offset: 2px; }\n.dr-lb-bar { display: flex; align-items: center; gap: 18px; padding: 0 14px; height: 52px; background: var(--ui-surface); border-bottom: 1px solid var(--ui-line); }\n.dr-lb-title { margin: 0; font-style: italic; font-weight: 800; font-size: 22px; text-transform: uppercase; white-space: nowrap; }\n.dr-lb-title em { color: var(--ui-accent); }\n.dr-lb-tab, .dr-lb-chip, .dr-lb-close { border: 0; background: none; font: inherit; font-weight: 700; color: var(--ui-muted); text-transform: uppercase;\n  letter-spacing: 1px; white-space: nowrap; }\n.dr-lb-tab { font-size: 15px; height: 52px; padding: 0 4px; }\n.dr-lb-tab.dr-lb-on { color: var(--ui-text); box-shadow: inset 0 -3px 0 var(--ui-accent); }\n.dr-lb-grow { flex: 1; }\n.dr-lb-close { font-size: 14px; padding: 6px 4px; }\n.dr-lb-filter { display: flex; flex-wrap: wrap; gap: 4px; padding: 10px 14px 0; }\n.dr-lb-chip { font-size: 12px; height: 26px; padding: 0 10px; border-radius: 3px; background: var(--ui-surface); }\n.dr-lb-chip.dr-lb-on { color: var(--ui-text); background: var(--ui-raised); box-shadow: inset 0 -2px 0 var(--ui-accent); }\n.dr-lb-list { overflow: auto; padding: 10px 14px 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; align-content: start; }\n.dr-lb-card { display: flex; flex-direction: column; gap: 2px; }\n.dr-lb-card .ui-tile { aspect-ratio: 16 / 10; width: 100%; }\n.dr-lb-card .ui-tile-label { padding: 8px 12px; }\n.dr-lb-card .ui-tile-label h2 { font-size: 20px; }\n.dr-lb-card .ui-tile-label p { font-size: 13px; }\n.dr-lb-card .ui-tag { left: 10px; top: 8px; font-size: 11px; padding: 1px 7px; }\n.dr-lb-row { display: flex; align-items: center; gap: 2px; }\n.dr-lb-vote, .dr-lb-report { height: 26px; border: 0; border-radius: 3px; background: var(--ui-surface); color: var(--ui-text-2); font: inherit;\n  font-weight: 700; font-size: 13px; padding: 0 9px; font-variant-numeric: tabular-nums; }\n.dr-lb-vote.dr-lb-on { color: var(--ui-on-accent); background: var(--ui-accent); }\n.dr-lb-report { margin-left: auto; color: var(--ui-muted); background: none; }\n.dr-lb-more { grid-column: 1 / -1; justify-self: center; }\n.dr-lb-empty { grid-column: 1 / -1; color: var(--ui-muted); font-weight: 600; font-size: 15px; margin: 24px 0; text-align: center; }\n.dr-lb-status { margin: 0; display: flex; align-items: center; padding: 0 14px; background: var(--ui-surface); border-top: 1px solid var(--ui-line);\n  color: var(--ui-muted); font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; }\n.dr-lb-status.dr-lb-bad { color: var(--ui-text); background: var(--ui-live); }\n@media (max-width: 760px) {\n  .dr-lb-bar { gap: 12px; overflow-x: auto; }\n  .dr-lb-title { font-size: 18px; }\n  .dr-lb-list { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }\n}\n";
function a(a, o, s) {
	let { el: c } = o, l = a.defaultView ?? window;
	t(a), o.injectCss(a, "drift-racers-browser", i);
	let u = s.server, d = "picks", f, p = 0, m = 0, h = (e, t, ...n) => {
		let r = c("button", {
			type: "button",
			class: e,
			"data-focus": "",
			tabindex: "-1"
		}, ...n);
		return r.addEventListener("click", t), r;
	}, g = c("p", {
		class: "dr-lb-status",
		role: "status"
	}), _ = c("div", { class: "dr-lb-list" }), v = /* @__PURE__ */ new Map(), y = [
		"picks",
		"new",
		"top"
	].map((e) => {
		let t = h("dr-lb-tab", () => P(e), r[e]);
		return t.hidden = e !== "picks" && u === void 0, v.set(e, t), t;
	}), b = /* @__PURE__ */ new Map(), x = (e, t) => {
		let n = h("dr-lb-chip", () => {
			f = e === "all" ? void 0 : e, P(d);
		}, t);
		return b.set(e, n), n;
	}, S = c("div", {
		class: "dr-lb-filter",
		role: "group",
		"aria-label": "Ground"
	}, x("all", "All"), ...Object.keys(n).map((e) => x(e, n[e]))), C = c("div", {
		class: "dr-ui dr-browser",
		role: "dialog",
		"aria-label": "Levels"
	}, c("header", { class: "dr-lb-bar" }, c("h1", { class: "dr-lb-title" }, "Player ", c("em", {}, "levels")), ...y, c("span", { class: "dr-lb-grow" }), h("dr-lb-close", () => L(), "Back")), S, _, g);
	a.body.append(C);
	let w = e(C, (e) => o.padFor(e, 0), { onAction: (e) => {
		e === "back" ? L() : (e === "previous" || e === "next") && E(e === "next" ? 1 : -1);
	} });
	function T(e, t = !1) {
		g.textContent = e, g.classList.toggle("dr-lb-bad", t);
	}
	function E(e) {
		let t = [...v].filter(([, e]) => !e.hidden).map(([e]) => e);
		P(t[(t.indexOf(d) + e + t.length) % t.length]);
	}
	function D(e, t) {
		l.requestAnimationFrame(() => {
			let n = e.getBoundingClientRect();
			if (n.width === 0 || !C.isConnected) return;
			let r = Math.min(l.devicePixelRatio || 1, 2), i = c("canvas", {
				class: "ui-tile-art",
				"aria-hidden": "true"
			});
			i.width = Math.round(n.width * r), i.height = Math.round(n.height * r);
			let a = i.getContext("2d");
			if (a !== null) try {
				let { track: s, lot: c } = o.buildLevel(t);
				o.drawTrackArt(a, s, o.trackPaths(s, c), c, [n.width, n.height], r), e.prepend(i);
			} catch {}
		});
	}
	function O(e) {
		let t = 0;
		try {
			let { track: n } = o.buildLevel(e);
			t = n.finish > 0 ? n.finish : n.length;
		} catch {}
		return `${(t / 1e3).toFixed(2)} km · ${n[e.ground]}${e.shape === "course" ? " · A to B" : ""}`;
	}
	function k(e, t, n, r, i) {
		let a = h("ui-tile", r, ...n === void 0 ? [] : [c("span", { class: "ui-tag" }, n)], c("span", { class: "ui-tile-label" }, c("h2", {}, e.name === "" ? "Unnamed level" : e.name), c("p", {}, t)));
		return a.setAttribute("aria-label", `Race ${e.name || "this level"}`), D(a, e), c("div", { class: "dr-lb-card" }, a, ...i === void 0 ? [] : [i]);
	}
	function A(e, t) {
		L(!1), s.race(e, t);
	}
	function j(e) {
		let t = () => u.myVote(e.id), n = h("dr-lb-vote", () => a(1)), r = h("dr-lb-vote", () => a(-1));
		n.setAttribute("aria-label", "Vote up"), r.setAttribute("aria-label", "Vote down");
		let i = () => {
			n.textContent = `▲ ${e.up}`, r.textContent = `▼ ${e.down}`, n.classList.toggle("dr-lb-on", t() === 1), r.classList.toggle("dr-lb-on", t() === -1), n.setAttribute("aria-pressed", String(t() === 1)), r.setAttribute("aria-pressed", String(t() === -1));
		}, a = async (n) => {
			let r = t() === n ? 0 : n;
			try {
				Object.assign(e, await u.vote(e.id, r)), i();
			} catch (e) {
				T(`${e instanceof Error ? e.message : "The vote did not go through"}.`, !0);
			}
		}, o = !1, s = h("dr-lb-report", async () => {
			if (!o) o = !0, s.textContent = "Report it?";
			else {
				s.disabled = !0;
				try {
					await u.report(e.id, ""), s.textContent = "Reported", T("Thanks. The level is looked at, and hidden if others report it too.");
				} catch (e) {
					s.disabled = !1, T(`${e instanceof Error ? e.message : "The report did not go through"}.`, !0);
				}
			}
		}, "Report");
		return i(), c("div", { class: "dr-lb-row" }, n, r, s);
	}
	function M() {
		let e = s.picks.filter((e) => f === void 0 || e.level.ground === f);
		for (let t of e) _.append(k(t.level, `${O(t.level)} · by ${t.by}`, "Pick", () => A(t.level, t.id)));
		e.length === 0 && _.append(c("p", { class: "dr-lb-empty" }, "No picks on this ground yet.")), T(u === void 0 ? "Picked levels. Published levels from other players come with the level server." : "Picked by hand. New and Top show every published level.");
	}
	async function N(e, t = !1) {
		let n = ++m;
		p = t ? p + 1 : 0, T("Loading levels...");
		try {
			let t = await u.list(e, f, p);
			if (n !== m) return;
			_.querySelector(".dr-lb-more")?.remove();
			for (let e of t.levels) _.append(k(e.level, O(e.level), e.featured ? "Pick" : void 0, () => A(e.level), j(e)));
			t.more && _.append(h("ui-plate dr-lb-more", () => void N(e, !0), "More levels")), _.childElementCount === 0 && _.append(c("p", { class: "dr-lb-empty" }, "No levels here yet. Build one and publish it.")), T(e === "new" ? "Newest first. Vote for the ones you like." : "Best voted first.");
		} catch (e) {
			if (n !== m) return;
			T(`${e instanceof Error ? e.message : "The levels could not be loaded"}.`, !0);
		}
	}
	function P(e) {
		d = e;
		for (let [e, t] of v) t.classList.toggle("dr-lb-on", e === d);
		for (let [e, t] of b) t.classList.toggle("dr-lb-on", e === (f ?? "all"));
		_.replaceChildren(), m++, d === "picks" ? M() : N(d), w.focus(v.get(d));
	}
	let F = {
		ArrowUp: "up",
		ArrowDown: "down",
		ArrowLeft: "left",
		ArrowRight: "right"
	}, I = (e) => {
		e.stopPropagation(), e.ctrlKey || e.metaKey || e.altKey || (e.key === "Escape" || e.key === "Backspace" ? L() : F[e.key] === void 0 ? e.key === "Enter" || e.key === " " ? (e.preventDefault(), e.repeat || w.press()) : (e.key === "q" || e.key === "e") && E(e.key === "e" ? 1 : -1) : (e.preventDefault(), w.move(F[e.key])));
	};
	a.addEventListener("keydown", I, !0);
	function L(e = !0) {
		C.isConnected && (m++, a.removeEventListener("keydown", I, !0), w.destroy(), C.remove(), e && s.close());
	}
	return P("picks"), L;
}
export { a as openBrowser };
