// src/shell/compat.ts
function e(t) {
	if (t === void 0) return 0;
	if (typeof t == "number") return t;
	if (Symbol.iterator in Object(t)) {
		for (let n of t) return e(n);
		return 0;
	}
	return t.x ?? 0;
}
function t(t, n, r, i, a, o) {
	let s = Math.max(0, Math.min(e(o), Math.abs(i) / 2, Math.abs(a) / 2));
	t.moveTo(n + s, r), t.arcTo(n + i, r, n + i, r + a, s), t.arcTo(n + i, r + a, n, r + a, s), t.arcTo(n, r + a, n, r, s), t.arcTo(n, r, n + i, r, s), t.closePath();
}
function n() {
	if (typeof CanvasRenderingContext2D > "u") return;
	let e = CanvasRenderingContext2D.prototype;
	typeof e.roundRect != "function" && (e.roundRect = function(e, n, r, i, a) {
		t(this, e, n, r, i, a);
	});
}
// src/shell/theme.ts
var r = "#3b74b8", i = {
	"--ag-bg": "#0d141d",
	"--ag-frame": "#111b27",
	"--ag-panel": "#16222f",
	"--ag-raised": "#1d2b3b",
	"--ag-ink": "#e4ebf3",
	"--ag-muted": "#9aabbd",
	"--ag-line": "#2a3b4f",
	"--ag-accent": r,
	"--ag-accent-ink": "#8fb5e4",
	"--ag-good": "#3fb59f",
	"--ag-bad": "#e06a78",
	"--ag-warn": "#e0a43a",
	"--ag-series-1": r,
	"--ag-series-2": "#e0a43a",
	"--ag-series-3": "#3fb59f",
	"--ag-series-4": "#c27bd6",
	"--ag-font": "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	"--ag-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
	"--ag-gap": "12px",
	"--ag-radius": "8px"
};
function a() {
	return Object.entries(i).map(([e, t]) => `${e}: ${t};`).join("\n  ");
}
// src/shell/styles.ts
var o = `
.ai-game {
  ${a()}
  container-type: inline-size;
  box-sizing: border-box;
  display: block;
  max-width: 100%;
  padding: var(--ag-gap);
  border: 1px solid var(--ag-line);
  border-radius: calc(var(--ag-radius) + 2px);
  background: var(--ag-frame);
  color: var(--ag-ink);
  font: 15px/1.4 var(--ag-font);
  text-align: left;
}
.ai-game *, .ai-game *::before, .ai-game *::after { box-sizing: border-box; }
.ai-game [hidden] { display: none !important; }
.ai-game p { margin: 0; }
.ai-game .ag-sr-only {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.ai-game .ag-top, .ai-game .ag-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.ai-game .ag-top { justify-content: space-between; margin-bottom: 10px; }
.ai-game .ag-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ag-gap); }
.ai-game .ag-stage { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.ai-game .ag-side { display: flex; flex-direction: column; gap: var(--ag-gap); min-width: 0; }
.ai-game .ag-wide { display: flex; flex-direction: column; gap: var(--ag-gap); min-width: 0; margin-top: var(--ag-gap); }
.ai-game .ag-wide:empty { display: none; }
.ai-game .ag-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--ag-gap); }
.ai-game .ag-figure { display: flex; flex-direction: column; gap: 4px; min-width: 0; margin: 0; }
.ai-game .ag-figure-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--ag-ink); }
.ai-game .ag-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--ag-gap); }
.ai-game .ag-stat {
  display: flex; flex-direction: column; gap: 2px; padding: 10px 12px;
  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-bg);
}
.ai-game .ag-stat strong { font-size: 28px; line-height: 1.1; font-weight: 600; font-variant-numeric: tabular-nums; }
.ai-game .ag-stat span { font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-select, .ai-game input, .ai-game textarea {
  font: inherit; color: var(--ag-ink); background: var(--ag-bg);
  border: 1px solid var(--ag-line); border-radius: 6px; padding: 6px 8px; margin: 0; max-width: 100%;
}
.ai-game .ag-select { min-width: 0; max-width: 16em; }
.ai-game .ag-button {
  font: inherit; font-size: 14px; line-height: 1.2; color: var(--ag-ink); background: var(--ag-raised);
  border: 1px solid var(--ag-line); border-radius: 6px; padding: 8px 12px; margin: 0;
  min-height: 36px; cursor: pointer; touch-action: manipulation;
}
.ai-game .ag-button:hover:not(:disabled) { border-color: var(--ag-accent-ink); }
.ai-game .ag-button:disabled { opacity: 0.45; cursor: default; }
.ai-game .ag-button.ag-primary, .ai-game .ag-button[aria-pressed="true"] {
  background: var(--ag-accent); border-color: var(--ag-accent); color: #fff;
}
.ai-game :focus-visible { outline: 3px solid var(--ag-warn); outline-offset: 2px; }
.ai-game .ag-panel {
  display: flex; flex-direction: column; gap: 8px; padding: var(--ag-gap);
  border: 1px solid var(--ag-line); border-radius: var(--ag-radius); background: var(--ag-panel);
}
.ai-game .ag-panel-title { margin: 0; font-size: 16px; font-weight: 600; color: var(--ag-ink); }
.ai-game .ag-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.ai-game .ag-field { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ai-game .ag-field label { font-size: 13px; color: var(--ag-muted); }
.ai-game .ag-field input, .ai-game .ag-field .ag-select { width: 100%; max-width: none; }
.ai-game .ag-muted { color: var(--ag-muted); }
.ai-game .ag-numbers { font-variant-numeric: tabular-nums; }
.ai-game .ag-status:empty { display: none; }
.ai-game .ag-status { color: var(--ag-good); font-weight: 600; }
.ai-game .ag-error, .ai-game .ag-status.ag-error { color: var(--ag-bad); font-weight: 400; }
.ai-game .ag-tabs { display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 1px solid var(--ag-line); }
.ai-game .ag-tab {
  font: inherit; font-size: 14px; color: var(--ag-muted); background: none; border: 0;
  border-bottom: 2px solid transparent; padding: 6px 10px; cursor: pointer;
}
.ai-game .ag-tab[aria-selected="true"] { color: var(--ag-ink); border-bottom-color: var(--ag-accent); }
.ai-game .ag-meter { height: 8px; border-radius: 4px; background: var(--ag-bg); overflow: hidden; }
.ai-game .ag-meter > span { display: block; height: 100%; width: 0; background: var(--ag-accent); }
.ai-game .ag-chart { display: block; width: 100%; height: auto; }
.ai-game .ag-chart text { fill: var(--ag-muted); font: 11px var(--ag-font); }
.ai-game .ag-chart .ag-hit:hover { fill: var(--ag-ink); fill-opacity: 0.35; }
.ai-game .ag-touch-only { display: none; }
@media (hover: none) and (pointer: coarse) {
  .ai-game .ag-keys-only { display: none; }
  .ai-game .ag-touch-only { display: revert; }
}
.ag-start-error {
  margin: 0; padding: 12px; border: 1px solid #e06a78; border-radius: 8px;
  background: #16222f; color: #e06a78; font: 15px/1.4 system-ui, -apple-system, sans-serif;
}
@container (min-width: 760px) {
  .ai-game .ag-main { grid-template-columns: minmax(0, 1fr) 320px; align-items: start; }
}
`;
function s(e, t, n) {
	if (e.head.querySelector(`style[data-ai-game-css="${t}"]`)) return;
	let r = e.createElement("style");
	r.setAttribute("data-ai-game-css", t), r.textContent = n, e.head.append(r);
}
function c(e) {
	s(e, "base", o);
}
// src/shell/mount.ts
var l = /* @__PURE__ */ new WeakMap();
function u(e, t) {
	let r = (e, r = {}) => {
		let i = l.get(e);
		if (i) return i;
		n(), c(e.ownerDocument);
		let a;
		try {
			a = t(e, r);
		} catch (t) {
			throw d(e, t), t;
		}
		let o = { destroy: () => {
			a.destroy(), l.delete(e);
		} };
		return l.set(e, o), o;
	};
	if (typeof document < "u") {
		let t = () => {
			for (let t of document.querySelectorAll(`[data-ai-game="${e}"]`)) r(t);
		};
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", t, { once: !0 }) : t();
	}
	return r;
}
function d(e, t) {
	let n = t instanceof Error ? t.message : String(t), r = e.ownerDocument.createElement("p");
	r.className = "ag-start-error", r.setAttribute("role", "alert"), r.textContent = `The game could not start in this browser. ${n}`, e.replaceChildren(r);
}
function f(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView;
	return n !== null && t.bottom > 0 && t.right > 0 && t.top < n.innerHeight && t.left < n.innerWidth;
}
function p(e) {
	let t = e.ownerDocument, n = t.activeElement;
	if (n !== null && n !== t.body && n !== t.documentElement) return !1;
	for (let n of t.querySelectorAll(".ai-game")) if (l.has(n) && f(n)) return n === e;
	return !1;
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/typeof.js
function m(e) {
	"@babel/helpers - typeof";
	return m = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, m(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPrimitive.js
function h(e, t) {
	if (m(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (m(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/toPropertyKey.js
function g(e) {
	var t = h(e, "string");
	return m(t) == "symbol" ? t : t + "";
}
// \0@oxc-project+runtime@0.161.0/helpers/esm/defineProperty.js
function _(e, t, n) {
	return (t = g(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// src/shell/models.ts
var v = class {
	constructor(e, t = (...e) => fetch(...e)) {
		_(this, "base", void 0), _(this, "fetcher", void 0), _(this, "manifestPromise", null), _(this, "loaded", /* @__PURE__ */ new Map()), this.base = e, this.fetcher = t;
	}
	manifest() {
		return this.manifestPromise ??= this.fetcher(new URL("manifest.json", this.base)).then(async (e) => {
			if (!e.ok) throw Error(`The model list could not be loaded (HTTP ${e.status}).`);
			return await e.json();
		}), this.manifestPromise;
	}
	async entry(e) {
		let t = (await this.manifest()).models.find((t) => t.name === e);
		if (!t) throw Error(`No model called ${e}.`);
		return t;
	}
	isLoaded(e) {
		return this.loaded.has(e);
	}
	load(e, t, n) {
		let r = this.loaded.get(e);
		if (r) return r;
		let i = (async () => {
			let r = await this.entry(e);
			return t(await this.download(new URL(r.file, this.base), r.bytes, n));
		})();
		return this.loaded.set(e, i), i.catch(() => this.loaded.delete(e)), i;
	}
	async download(e, t, n) {
		let r = await this.fetcher(e);
		if (!r.ok) throw Error(`The model could not be downloaded (HTTP ${r.status}).`);
		if (!r.body || !n) return r.arrayBuffer();
		let i = r.body.getReader(), a = [], o = 0;
		for (;;) {
			let { done: e, value: r } = await i.read();
			if (e) break;
			a.push(r), o += r.length, n(o, Math.max(t, o));
		}
		let s = new Uint8Array(o), c = 0;
		for (let e of a) s.set(e, c), c += e.length;
		return s.buffer;
	}
}, y = [
	{
		file: "barlow-condensed-latin-600-normal.woff2",
		weight: "600",
		style: "normal"
	},
	{
		file: "barlow-condensed-latin-700-normal.woff2",
		weight: "700",
		style: "normal"
	},
	{
		file: "barlow-condensed-latin-800-italic.woff2",
		weight: "800",
		style: "italic"
	}
], b = !1;
function ee(e, t) {
	if (!(b || typeof FontFace > "u")) {
		b = !0;
		for (let n of y) new FontFace("Barlow Condensed", `url(${new URL(n.file, t).href}) format("woff2")`, {
			weight: n.weight,
			style: n.style,
			display: "swap"
		}).load().then((t) => e.fonts.add(t)).catch(() => {});
	}
}
// src/shell/dom.ts
function x(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function S(e, t, n = {}) {
	let r = x("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var te = 0;
function C(e) {
	return te += 1, `${e}-${te}`;
}
function ne(e, ...t) {
	return x("section", { class: "ag-panel" }, x("h3", { class: "ag-panel-title" }, e), ...t);
}
function re(e) {
	let t = e.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	e.scrollIntoView?.({
		block: "nearest",
		inline: "nearest",
		behavior: t ? "auto" : "smooth"
	});
}
// src/drift/picker.ts
var ie = "\n.ai-game--drift-racers .dr-picker { position: relative; display: inline-block; min-width: 0; max-width: 16em; }\n.ai-game--drift-racers .dr-picker > select { display: none; }\n.ai-game--drift-racers .dr-picker-button {\n  font: inherit; color: var(--ag-ink); background: var(--ag-bg); border: 1px solid var(--ag-line); border-radius: 6px;\n  padding: 6px 28px 6px 8px; margin: 0; max-width: 100%; min-height: 36px; cursor: pointer; text-align: left;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; position: relative; touch-action: manipulation;\n}\n.ai-game--drift-racers .dr-picker-button::after {\n  content: \"\"; position: absolute; right: 10px; top: 50%; width: 7px; height: 7px; margin-top: -5px;\n  border-right: 2px solid var(--ag-muted); border-bottom: 2px solid var(--ag-muted); transform: rotate(45deg);\n}\n.ai-game--drift-racers .dr-picker-button:disabled { opacity: 0.45; cursor: default; }\n.ai-game--drift-racers .dr-picker-list {\n  position: absolute; left: 0; top: calc(100% + 4px); z-index: 20; min-width: 100%; max-width: min(22em, 90vw);\n  max-height: min(60vh, 22em); overflow-y: auto; margin: 0; padding: 4px; list-style: none;\n  background: var(--ag-raised); border: 1px solid var(--ag-line); border-radius: 6px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);\n}\n.ai-game--drift-racers .dr-picker-list[hidden] { display: none; }\n.ai-game--drift-racers .dr-picker-item {\n  padding: 8px 10px; border-radius: 4px; cursor: pointer; white-space: nowrap; color: var(--ag-ink);\n}\n.ai-game--drift-racers .dr-picker-item.dr-active { background: var(--ag-bg); }\n.ai-game--drift-racers .dr-picker-item[aria-selected=\"true\"] { background: var(--ag-accent); color: #fff; font-weight: 600; }\n";
function ae(e, t) {
	let n = e.ownerDocument, r = `${t}-list`, i = x("button", {
		type: "button",
		id: t,
		class: "dr-picker-button",
		"aria-haspopup": "listbox",
		"aria-expanded": "false",
		"aria-controls": r
	}), a = x("ul", {
		id: r,
		class: "dr-picker-list",
		role: "listbox",
		tabindex: "-1",
		hidden: ""
	}), o = x("span", { class: "dr-picker" }, i, a, e), s = -1, c = () => {
		i.textContent = e.selectedOptions[0]?.textContent ?? "", i.disabled = e.disabled;
	}, l = () => [...a.children], u = (e) => {
		let t = l();
		t.length !== 0 && (s = Math.max(0, Math.min(e, t.length - 1)), t.forEach((e, t) => e.classList.toggle("dr-active", t === s)), a.setAttribute("aria-activedescendant", t[s].id), t[s].scrollIntoView({ block: "nearest" }));
	}, d = (e) => {
		a.hidden || (a.hidden = !0, i.setAttribute("aria-expanded", "false"), n.removeEventListener("pointerdown", p, !0), e && i.focus({ preventScroll: !0 }));
	}, f = (t) => {
		let n = e.selectedIndex !== t;
		e.selectedIndex = t, c(), d(!0), n && e.dispatchEvent(new Event("change", { bubbles: !0 }));
	};
	function p(e) {
		o.contains(e.target) || d(!1);
	}
	let m = () => {
		a.replaceChildren(...[...e.options].map((n, r) => {
			let i = x("li", {
				id: `${t}-${r}`,
				class: "dr-picker-item",
				role: "option",
				"aria-selected": String(r === e.selectedIndex)
			}, n.textContent ?? "");
			return i.addEventListener("click", () => f(r)), i;
		})), a.hidden = !1, i.setAttribute("aria-expanded", "true"), n.addEventListener("pointerdown", p, !0);
		let r = l()[e.selectedIndex];
		r !== void 0 && (a.scrollTop = r.offsetTop - (a.clientHeight - r.offsetHeight) / 2), u(e.selectedIndex), a.focus({ preventScroll: !0 });
	};
	return i.addEventListener("click", () => a.hidden ? m() : d(!0)), i.addEventListener("keydown", (e) => {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), m());
	}), a.addEventListener("keydown", (e) => {
		let t = {
			ArrowDown: () => u(s + 1),
			ArrowUp: () => u(s - 1),
			Home: () => u(0),
			End: () => u(l().length - 1),
			Enter: () => f(s),
			" ": () => f(s),
			Escape: () => d(!0),
			Tab: () => d(!1)
		}[e.key];
		t !== void 0 && (e.stopPropagation(), e.key !== "Tab" && e.preventDefault(), t());
	}), c(), {
		element: o,
		id: t,
		sync: c
	};
}
// src/shell/page.ts
function oe(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: x("div", { class: "ag-top" }),
		stage: x("div", { class: "ag-stage" }),
		side: x("div", { class: "ag-side" }),
		wide: x("div", { class: "ag-wide" }),
		live: x("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, x("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function se(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function w(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function T(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function ce(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function E(e, t) {
	return Math.sqrt(e * e + t * t);
}
var le = {
	car: {
		dt: .016666666666666666,
		mass: 1100,
		yaw_inertia: 1400,
		cg_to_front: 1.35,
		cg_to_rear: 1.15,
		gravity: 9.81,
		grip: 2,
		rear_grip: 1.06,
		lift_shift: .1,
		brake_shift: .1,
		tyre_stiffness: 7,
		tyre_shape: 1.3,
		max_steer: .55,
		steer_rate: 3,
		drive_force: 14e3,
		brake_force: 12e3,
		handbrake_force: 12e3,
		drag: 7,
		rolling: 20,
		min_slip_speed: 2,
		stop_speed: .5,
		reverse_force: 4e3,
		reverse_speed: 6,
		countersteer: 1,
		release_countersteer: .65,
		release_band: .1,
		steer_speed: 18,
		grip_coupling: .4,
		drift_coupling: .56,
		drift_angle: .5,
		drift_hold_gain: 3,
		drift_grip: .35,
		drift_start: .2,
		drift_full: .4,
		drift_hold: .8,
		drift_spin: 1.1,
		ice_lock: .79,
		ice_band: .1,
		ice_hold: .4,
		ice_full: .8,
		ice_ramp: 2.5,
		ice_forget: .3,
		ice_across_low: 3,
		ice_across_high: 10,
		ice_boost: 6,
		ice_slip_speed: 1,
		ice_scrub: .2,
		ice_glide: .6,
		ice_spin: .5,
		ice_steer_rate: 8,
		ice_swing: 2.5,
		ice_turn_in: .3,
		ice_catch: .15,
		ice_settle: 2.5,
		ice_hold_angle: 1.1,
		ice_release: 1,
		ice_release_most: .8,
		ice_grace: .3,
		ice_straight: .15,
		ice_speed: 8,
		ice_yaw_time: .1
	},
	layout: {
		spacing: 1,
		spline_samples: 24,
		bend_window: 4,
		min_gap_factor: 1.2,
		car_length: 4.2,
		car_width: 1.8,
		search_window: 30
	},
	surface: {
		asphalt: {
			grip: 1,
			rolling: 0,
			traction: null,
			ice: !1,
			plough: 0
		},
		dirt: {
			grip: .7,
			rolling: 40,
			traction: null,
			ice: !1,
			plough: 0
		},
		grass: {
			grip: .5,
			rolling: 150,
			traction: null,
			ice: !1,
			plough: 0
		},
		ice: {
			grip: .2,
			rolling: 0,
			traction: 1,
			ice: !0,
			plough: 0
		},
		snow: {
			grip: .4,
			rolling: 150,
			traction: null,
			ice: !1,
			plough: 0
		},
		sand: {
			grip: .65,
			rolling: 80,
			traction: null,
			ice: !1,
			plough: 250
		},
		soft_sand: {
			grip: .45,
			rolling: 220,
			traction: null,
			ice: !1,
			plough: 500
		},
		concrete: {
			grip: .55,
			rolling: 0,
			traction: null,
			ice: !1,
			plough: 0
		}
	},
	generate: {
		stretch: 1.5,
		max_attempts: 50,
		ease_rounds: 40,
		ease_share: .3,
		levels: {
			easy: {
				width: 11,
				min_bend_radius: 13,
				points: [6, 8],
				radius: [32, 52],
				jitter: .25,
				dirt_share: 0,
				dirt_stretches: [0, 0]
			},
			medium: {
				width: 10,
				min_bend_radius: 9,
				points: [9, 11],
				radius: [26, 52],
				jitter: .4,
				dirt_share: .15,
				dirt_stretches: [1, 2]
			},
			hard: {
				width: 9,
				min_bend_radius: 6,
				points: [14, 17],
				radius: [14, 54],
				jitter: .55,
				dirt_share: .25,
				dirt_stretches: [1, 3]
			},
			expert: {
				width: 8,
				min_bend_radius: 5,
				points: [17, 21],
				radius: [12, 54],
				jitter: .65,
				dirt_share: .35,
				dirt_stretches: [2, 3]
			}
		}
	},
	handmade: [
		{
			name: "Long Pond",
			level: "easy",
			control: [
				[0, -24.4],
				[40.6, -24.4],
				[62.3, -10.8],
				[62.3, 10.8],
				[40.6, 24.4],
				[-40.6, 24.4],
				[-62.3, 10.8],
				[-62.3, -10.8],
				[-40.6, -24.4]
			],
			dirt: []
		},
		{
			name: "Teardrop",
			level: "easy",
			control: [
				[0, -36.4],
				[36.4, -24.3],
				[51.6, 6.1],
				[33.4, 39.4],
				[0, 51.6],
				[-33.4, 39.4],
				[-51.6, 6.1],
				[-36.4, -24.3]
			],
			dirt: []
		},
		{
			name: "Kidney",
			level: "easy",
			control: [
				[0, -29.4],
				[41.1, -32.3],
				[64.6, -5.9],
				[52.9, 26.4],
				[20.3, 29.2],
				[0, 24.2],
				[-20.3, 29.2],
				[-52.9, 26.4],
				[-64.6, -5.9],
				[-41.1, -32.3]
			],
			dirt: []
		},
		{
			name: "Dogleg",
			level: "medium",
			control: [
				[0, -34.7],
				[47.7, -31.8],
				[57.1, -15.3],
				[53.8, 1.5],
				[51.3, 19],
				[27.6, 33.4],
				[-55.4, 38.1],
				[-72.7, 0],
				[-55.4, -34.7]
			],
			dirt: [[.55, .7]]
		},
		{
			name: "Lighthouse",
			level: "medium",
			control: [
				[0, -39.8],
				[27.6, -36.8],
				[35.3, -13.2],
				[26.5, 7],
				[30.8, 29.3],
				[12.2, 46],
				[-18.4, 42.9],
				[-27.6, 18.4],
				[-41.9, .8],
				[-36.8, -27.6]
			],
			dirt: [[.2, .3]]
		},
		{
			name: "Saddle",
			level: "medium",
			control: [
				[0, -17.7],
				[29.5, -35.5],
				[59.1, -26.6],
				[65, 0],
				[59.1, 26.6],
				[29.5, 35.5],
				[0, 17.7],
				[-29.5, 35.5],
				[-59.1, 26.6],
				[-65, 0],
				[-59.1, -26.6],
				[-29.5, -35.5]
			],
			dirt: [[.4, .5], [.85, .92]]
		},
		{
			name: "Switchback",
			level: "hard",
			control: [
				[0, -38.6],
				[36.1, -34.6],
				[42.5, -23.1],
				[34.7, -12.4],
				[37.1, -2.3],
				[56.1, 7],
				[56.1, 24.6],
				[19.8, 32.6],
				[3.1, 43.5],
				[-42.1, 45.6],
				[-56.1, 0],
				[-42.1, -35.1]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Crown",
			level: "hard",
			control: [
				[0, -43.2],
				[51.9, -43.2],
				[64.8, 17.3],
				[45.3, 36.7],
				[29.4, 34.2],
				[14, 39.1],
				[0, 34.3],
				[-14, 39.1],
				[-29.4, 34.2],
				[-45.3, 36.7],
				[-64.8, 17.3],
				[-51.9, -43.2]
			],
			dirt: [[.6, .75]]
		},
		{
			name: "Fishhook",
			level: "hard",
			control: [
				[0, -37.9],
				[47.4, -37.9],
				[60.1, -18.9],
				[47.4, 0],
				[18.9, 0],
				[12.6, 15.8],
				[17.3, 31.6],
				[6.3, 47.4],
				[-25.3, 44.2],
				[-44.2, 18.9],
				[-53.7, -12.6],
				[-34.8, -34.8]
			],
			dirt: [[.05, .15], [.7, .8]]
		},
		{
			name: "Paperclip",
			level: "expert",
			control: [
				[0, -33],
				[14.8, -29],
				[18.3, -24.1],
				[16.7, -18.9],
				[9, -13.7],
				[7.9, -8.4],
				[12.2, -3.1],
				[27.3, 1.7],
				[31.1, 8.3],
				[27.3, 14.8],
				[7.3, 19.4],
				[2.8, 24.9],
				[5.2, 30.4],
				[8.7, 35.8],
				[7.1, 41],
				[-.1, 46.1],
				[-35.7, 49.5],
				[-41.3, 8.3],
				[-35.7, -33]
			],
			dirt: [[.25, .35], [.6, .7]]
		},
		{
			name: "Thistle",
			level: "expert",
			control: [
				[.5, -35.2],
				[18.9, -44],
				[34.6, -31.4],
				[36.5, -18.8],
				[47.1, -9.4],
				[50.3, 9.4],
				[37.8, 18.9],
				[37.7, 34.6],
				[18.9, 44],
				[5.5, 36.3],
				[-9.4, 44],
				[-28.3, 34.6],
				[-29.2, 18.9],
				[-44, 9.4],
				[-44, -9.4],
				[-31.5, -18.9],
				[-31.4, -34.6],
				[-15.7, -44]
			],
			dirt: [
				[.15, .25],
				[.5, .6],
				[.8, .88]
			]
		},
		{
			name: "Ivy Gate",
			level: "expert",
			control: [
				[0, -38],
				[30, -40],
				[52, -30],
				[56, -12],
				[44, -4],
				[30, -10],
				[20, -2],
				[26, 10],
				[44, 16],
				[50, 32],
				[36, 42],
				[14, 36],
				[5, 27.6],
				[-6, 30],
				[-10, 44],
				[-30, 44],
				[-38, 28],
				[-32.6, 15],
				[-40, 4],
				[-56, -4],
				[-56, -24],
				[-36, -36]
			],
			dirt: [[.35, .5], [.85, .95]]
		}
	],
	ice: {
		width: 12,
		min_bend_radius: 12,
		tracks: [
			{
				name: "Pike Lake",
				control: [
					[0, -28],
					[36, -52],
					[72, -40],
					[86, -12],
					[66, 12],
					[38, 18],
					[20, 42],
					[-14, 55],
					[-49, 40],
					[-80, 18],
					[-80, -18],
					[-44, -48]
				]
			},
			{
				name: "Rime Hook",
				control: [
					[0, -44],
					[45, -54],
					[80, -34],
					[86, -4],
					[66, 14],
					[42, 8],
					[26.5, -.8],
					[13, .2],
					[5, 10.8],
					[6.7, 27.9],
					[10.5, 38.1],
					[9.4, 47.4],
					[1.9, 55.5],
					[-16.2, 59.3],
					[-55, 50],
					[-84, 20],
					[-70, -25],
					[-40, -52]
				]
			},
			{
				name: "Otter Bend",
				control: [
					[0, -34],
					[42, -52],
					[80, -40],
					[88, -8],
					[72, 22],
					[50, 48],
					[27.5, 48.1],
					[6, 30],
					[-14, 32],
					[-32, 49],
					[-60, 50],
					[-82, 12],
					[-74, -18],
					[-40, -44]
				]
			},
			{
				name: "Loon Bay",
				control: [
					[7.7, -49.1],
					[47.5, -54.1],
					[73.3, -36.3],
					[80.3, -11.7],
					[71.3, 12.9],
					[63.7, 43.1],
					[43.2, 53],
					[6.8, 38.9],
					[-23, 54.1],
					[-56.7, 37.2],
					[-80.2, 14.3],
					[-62.9, -26.3],
					[-52.9, -41.8],
					[-33.2, -53.4]
				]
			}
		],
		courses: [
			{
				name: "Glide School",
				straight: 60,
				bends: [{
					turn: 90,
					radius: 40,
					then: 0
				}],
				after: 25,
				run_out: 30,
				width: 20
			},
			{
				name: "Hairpin School",
				straight: 60,
				bends: [{
					turn: 180,
					radius: 30,
					then: 40
				}, {
					turn: -90,
					radius: 40,
					then: 0
				}],
				after: 25,
				run_out: 30,
				width: 24
			},
			{
				name: "Switchback School",
				straight: 60,
				bends: [
					{
						turn: 90,
						radius: 30,
						then: 30
					},
					{
						turn: -90,
						radius: 30,
						then: 30
					},
					{
						turn: 90,
						radius: 30,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 20
			},
			{
				name: "Chicane School",
				straight: 50,
				bends: [
					{
						turn: -60,
						radius: 28,
						then: 0
					},
					{
						turn: 120,
						radius: 25,
						then: 10
					},
					{
						turn: -120,
						radius: 25,
						then: 0
					},
					{
						turn: 60,
						radius: 28,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 17
			},
			{
				name: "Corkscrew School",
				straight: 50,
				bends: [
					{
						turn: 180,
						radius: 20,
						then: 20
					},
					{
						turn: -180,
						radius: 20,
						then: 20
					},
					{
						turn: 90,
						radius: 18,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 15
			},
			{
				name: "Final Exam",
				straight: 45,
				bends: [
					{
						turn: -90,
						radius: 16,
						then: 15
					},
					{
						turn: 135,
						radius: 15,
						then: 10
					},
					{
						turn: -45,
						radius: 20,
						then: 20
					},
					{
						turn: -135,
						radius: 15,
						then: 10
					},
					{
						turn: 90,
						radius: 14,
						then: 0
					}
				],
				after: 25,
				run_out: 30,
				width: 13
			}
		]
	},
	circuits: [
		{
			name: "Larkfield",
			level: "easy",
			kind: "circuit",
			control: [
				[-21.4, -40.8],
				[14.3, -32.9],
				[34.6, -30.5],
				[51.5, -15.1],
				[56.3, 1.2],
				[56.7, 3.6],
				[61, 28.7],
				[51.4, 40.7],
				[34.5, 39.7],
				[15, 16.3],
				[-1.7, 15.7],
				[-14.9, 28.4],
				[-29.1, 38.4],
				[-50.4, 34.5],
				[-61, 16.2],
				[-53.2, -5.3],
				[-44.8, -30.9]
			],
			dirt: []
		},
		{
			name: "Kestrel Ring",
			level: "medium",
			kind: "circuit",
			control: [
				[-16.5, -41.7],
				[-51.5, -34.9],
				[-57.1, -19.3],
				[-46.3, -9.3],
				[-23.2, -11.1],
				[-12.9, -.6],
				[-17.4, 11.7],
				[-35.7, 18.6],
				[-39.3, 31.4],
				[-27.4, 41.6],
				[-1.8, 34.4],
				[18.4, 32.8],
				[36.7, 30.3],
				[55.9, 9.3],
				[57.1, -26.8],
				[39.5, -37.4],
				[13.7, -37.4]
			],
			dirt: []
		},
		{
			name: "Hollin Ridge",
			level: "hard",
			kind: "circuit",
			control: [
				[1.4, -32],
				[24.2, -39.5],
				[45.7, -31.2],
				[55.4, -15],
				[46.2, -6.6],
				[31.7, -11.9],
				[23.4, -5.5],
				[26.1, 7],
				[45.9, 12.9],
				[55.2, 20.2],
				[56.1, 29.3],
				[46.7, 35.4],
				[20.3, 39.5],
				[0, 33.6],
				[-9.9, 23.9],
				[-31.1, 24],
				[-43.4, 32.3],
				[-56.1, 26],
				[-50.8, -7.9],
				[-35.5, -25.1]
			],
			dirt: []
		},
		{
			name: "Saltmarsh",
			level: "expert",
			kind: "circuit",
			control: [
				[10.4, -35.8],
				[-20.3, -40.9],
				[-40.5, -23.9],
				[-38.3, -11],
				[-41.2, 4.8],
				[-56.1, 24.3],
				[-36.8, 40.9],
				[-19.4, 39.2],
				[-10.8, 32.3],
				[-4.7, 16.2],
				[3.8, 6.7],
				[11.2, 7.8],
				[21.1, 16.9],
				[25.7, 30.9],
				[44.1, 40.4],
				[53.4, 33.3],
				[40.2, 4.5],
				[56.2, -13],
				[54.4, -22.6],
				[36.1, -34.8]
			],
			dirt: []
		},
		{
			name: "Haybarn",
			level: "easy",
			kind: "dirt",
			control: [
				[-6.3, -35.7],
				[21.3, -39],
				[50.6, -32.8],
				[60.1, -18.8],
				[58, 1.9],
				[57.1, 29.1],
				[42.6, 39],
				[19.7, 29.8],
				[-1.5, 12.4],
				[-16.6, 12.1],
				[-34, 20.7],
				[-50.3, 15.8],
				[-60, -9.3],
				[-40.8, -35]
			],
			dirt: []
		},
		{
			name: "Clay Pits",
			level: "medium",
			kind: "dirt",
			control: [
				[-15.2, -38.4],
				[-31.7, -28.6],
				[-40.6, -11.6],
				[-49, 12.8],
				[-43.6, 30],
				[-22.1, 33.6],
				[10.6, 41.5],
				[47.8, 35.9],
				[48.9, 17.9],
				[9.5, 8.5],
				[3.7, -5.5],
				[14.4, -14.2],
				[41.2, -13.6],
				[47.6, -26.4],
				[32.7, -41.5],
				[6.8, -39.1]
			],
			dirt: []
		},
		{
			name: "Mudlark Woods",
			level: "hard",
			kind: "dirt",
			control: [
				[13.9, -36.2],
				[-10.4, -41.1],
				[-29, -35.4],
				[-32.1, -4.6],
				[-56.6, 8.2],
				[-54.3, 20.6],
				[-38.8, 23.7],
				[-23, 20.5],
				[-9.2, 21.6],
				[2.3, 34.3],
				[23.7, 41],
				[48.7, 37.1],
				[53.5, 28.5],
				[48.7, 20.9],
				[33.9, 14.4],
				[22, .3],
				[27.4, -10.3],
				[50.7, -7.7],
				[56.6, -19.5],
				[39.3, -33.6]
			],
			dirt: []
		},
		{
			name: "Badger Sett",
			level: "expert",
			kind: "dirt",
			control: [
				[-7.2, -38.9],
				[15.8, -37.3],
				[24.9, -22.9],
				[15.4, -11.9],
				[21.2, -2.9],
				[40.6, -7.1],
				[59.8, 4],
				[54.9, 16.5],
				[35.3, 14.8],
				[28.2, 22.7],
				[28.5, 37.2],
				[11.8, 41.6],
				[-13.6, 25.5],
				[-38.2, 35.5],
				[-51.1, 28.8],
				[-59.7, 11.9],
				[-39.6, -6.9],
				[-46.7, -36.7],
				[-30.1, -41.7]
			],
			dirt: []
		},
		{
			name: "Marrow Point",
			level: "easy",
			kind: "circuit",
			control: [
				[-31.6, -38.1],
				[2.6, -37.7],
				[34.1, -42.2],
				[53.9, -25.5],
				[55.4, -8.8],
				[52.8, 5.6],
				[51.2, 27.1],
				[43.5, 39.1],
				[25.9, 42.3],
				[-4.7, 29.7],
				[-29.5, 40.3],
				[-45.7, 36.1],
				[-55.4, 17.9],
				[-50.1, -10.9],
				[-46.4, -27.3]
			],
			dirt: []
		},
		{
			name: "Copper Vale",
			level: "medium",
			kind: "circuit",
			control: [
				[-23.3, -42.2],
				[-47.4, -31.4],
				[-60.9, -9.7],
				[-52.8, 3],
				[-30.7, 1.1],
				[-21.9, 9.6],
				[-23.2, 28.4],
				[-10.3, 39.5],
				[15.2, 30.7],
				[42.4, 42.3],
				[60.9, 25.8],
				[54.3, 8.9],
				[35.9, 3.4],
				[29.8, -8.8],
				[36.5, -24.9],
				[28.3, -38.6],
				[-1.6, -39.5]
			],
			dirt: []
		},
		{
			name: "Tallow Bend",
			level: "hard",
			kind: "circuit",
			control: [
				[-8.2, -40.7],
				[18.8, -34.1],
				[49.1, -30.5],
				[58.2, -18.9],
				[44.5, -1.5],
				[51.4, 18.3],
				[49.4, 28],
				[34.1, 35.6],
				[15.7, 40.2],
				[.8, 39.2],
				[-6.2, 31.1],
				[-20, 23.7],
				[-41.2, 40.8],
				[-55.1, 32.1],
				[-56.9, 19],
				[-58.2, 2.4],
				[-48.3, -14.7],
				[-30.1, -25.6]
			],
			dirt: []
		},
		{
			name: "Glasswick",
			level: "expert",
			kind: "circuit",
			control: [
				[9.3, -38.6],
				[-16, -23.2],
				[-49.3, -30.3],
				[-58.9, -12.6],
				[-50.2, -2.9],
				[-44.5, 9.7],
				[-44.4, 31.2],
				[-32.9, 38.6],
				[-24.3, 36.5],
				[-16.6, 27.6],
				[-3.3, 7],
				[8, 3.2],
				[13, 9.2],
				[10.6, 20.7],
				[13.2, 27.2],
				[24.7, 29.5],
				[34.5, 26.8],
				[58.5, 14.5],
				[58.8, 3.7],
				[34.3, -2.1],
				[38.4, -29.2],
				[31.9, -37.4]
			],
			dirt: []
		},
		{
			name: "Stubble Field",
			level: "easy",
			kind: "dirt",
			control: [
				[.9, -39.2],
				[36.4, -41.9],
				[59, -23.2],
				[59.5, -2.7],
				[54.2, 8.7],
				[36.2, 26.9],
				[23.2, 31.4],
				[1.4, 26.7],
				[-27.2, 42],
				[-55.6, 33.1],
				[-59.6, 8.9],
				[-43.9, -19.9],
				[-37.9, -30.9],
				[-25.1, -40.4]
			],
			dirt: []
		},
		{
			name: "Peat Moss",
			level: "medium",
			kind: "dirt",
			control: [
				[-25.7, -42.4],
				[-45, -27.8],
				[-50.1, -17.3],
				[-52.5, -4.2],
				[-49.7, 11.5],
				[-40.5, 29.8],
				[-14.1, 32.3],
				[27.4, 42.3],
				[52.5, 32.2],
				[48.7, 16.1],
				[13.8, 14.2],
				[6.6, 1.8],
				[15.8, -7.6],
				[37.2, -5.3],
				[45, -15.8],
				[35.8, -35],
				[6.4, -37.3]
			],
			dirt: []
		},
		{
			name: "Hogback",
			level: "hard",
			kind: "dirt",
			control: [
				[-19, -40.2],
				[-.5, -27.8],
				[22.9, -23.9],
				[50, -30.8],
				[57.3, -18.1],
				[48, -3.4],
				[46.8, 10.8],
				[53.6, 31.5],
				[41, 40.3],
				[16.3, 24.8],
				[-7.3, 39],
				[-18.8, 29.7],
				[-15.1, 14.6],
				[-26.4, 5.4],
				[-44.9, 16.7],
				[-57.4, 4.6],
				[-56.8, -25.2],
				[-38.2, -39.4]
			],
			dirt: []
		},
		{
			name: "Bracken Gully",
			level: "expert",
			kind: "dirt",
			control: [
				[6.9, -36.1],
				[20.6, -37.7],
				[25, -24.2],
				[29.1, -13.9],
				[37, -4.7],
				[53.8, -10.7],
				[61.4, -1.2],
				[53.1, 23.5],
				[42.4, 34.2],
				[26, 38.2],
				[15.8, 30.7],
				[-.8, 31.3],
				[-13.2, 35.7],
				[-27.5, 29.3],
				[-31.5, 16.3],
				[-43.2, 14.9],
				[-56.8, 20.8],
				[-61.5, 12.4],
				[-42.5, -7.4],
				[-52.4, -31],
				[-41.6, -38.1],
				[-17.1, -21.1]
			],
			dirt: []
		},
		{
			name: "Fern Hollow",
			level: "easy",
			kind: "road",
			control: [
				[-16, -41.6],
				[9.4, -40.4],
				[29.3, -23.7],
				[49.8, -9.1],
				[58.9, 7.6],
				[49.4, 28.9],
				[35.2, 40.3],
				[8.1, 38.4],
				[-11.1, 40.2],
				[-34.4, 41.6],
				[-48.6, 34],
				[-57.1, 10.5],
				[-58.9, -13.2],
				[-45.9, -26.3]
			],
			dirt: []
		},
		{
			name: "Pebble Cove",
			level: "medium",
			kind: "road",
			control: [
				[-4.6, -41.1],
				[30.5, -37.2],
				[44.3, -25.1],
				[35.9, 3.8],
				[52.5, 25.5],
				[47.6, 39],
				[27.2, 38.8],
				[14.9, 25.2],
				[1.8, 24.8],
				[-11.9, 40.7],
				[-32.3, 41],
				[-51.8, 24.9],
				[-52.5, 9.6],
				[-34, -1.9],
				[-27.7, -13.7],
				[-22.8, -31.1]
			],
			dirt: [[.3, .45]]
		},
		{
			name: "Rook Hill",
			level: "hard",
			kind: "road",
			control: [
				[-6.3, -39.5],
				[-36.8, -29.9],
				[-43.3, -18.2],
				[-33.6, 5.8],
				[-58.3, 21.8],
				[-59.4, 33.7],
				[-43.5, 38.2],
				[-30.2, 29.6],
				[-14.2, 23.2],
				[.4, 36.2],
				[11.5, 39.4],
				[26.4, 37.8],
				[52.4, 32.5],
				[59.3, 15.2],
				[51.1, 3.7],
				[28.9, 4.1],
				[20.6, -3.1],
				[17.8, -14.6],
				[12.4, -27.6]
			],
			dirt: [[.12, .25], [.55, .67]]
		},
		{
			name: "Wren Quarry",
			level: "expert",
			kind: "road",
			control: [
				[-3, -35.3],
				[17.5, -40.6],
				[25, -30.7],
				[24.8, -12.8],
				[35, -5.4],
				[49.6, -6.2],
				[57.7, -.4],
				[54.1, 21.6],
				[51.8, 36.9],
				[43.2, 40.5],
				[26.7, 26.3],
				[7.6, 33.9],
				[-3, 29.7],
				[-9.4, 14.8],
				[-17.2, 11.4],
				[-29.3, 20.7],
				[-35.4, 28.6],
				[-47.1, 33.9],
				[-57.6, 27.3],
				[-55.6, -5.9],
				[-54.3, -17.2],
				[-46, -23.6],
				[-25.3, -18.1],
				[-13.3, -24.8]
			],
			dirt: [
				[.08, .2],
				[.38, .5],
				[.68, .79]
			]
		},
		{
			name: "Marram Dunes",
			level: "easy",
			kind: "sand",
			control: [
				[-31, -35.4],
				[-28.3, -35.1],
				[-25.6, -34.5],
				[-23, -33.6],
				[-20.5, -32.5],
				[-18.2, -31],
				[-16.1, -29.3],
				[-14.1, -27.3],
				[-11.8, -24.3],
				[-10, -22.1],
				[-7.8, -20.1],
				[-5.4, -18.5],
				[-2.8, -17.3],
				[0, -16.4],
				[2.9, -16.1],
				[5.9, -16.1],
				[8.7, -16.6],
				[11.5, -17.5],
				[14.1, -18.9],
				[16.9, -20.5],
				[19.6, -22.2],
				[22.4, -23.9],
				[25.2, -25.6],
				[27.6, -26.9],
				[30.2, -27.8],
				[33, -28.4],
				[35.7, -28.7],
				[38.5, -28.5],
				[41.2, -28],
				[43.9, -27.2],
				[47.8, -25.2],
				[50.1, -23.7],
				[52.2, -22],
				[54.1, -20],
				[55.8, -17.8],
				[57.1, -15.4],
				[58.2, -12.9],
				[59, -10.2],
				[59.4, -7.5],
				[59.8, -3.5],
				[59.9, -.6],
				[59.6, 2.2],
				[59, 5.1],
				[58.1, 7.8],
				[56.8, 10.4],
				[55.2, 12.8],
				[53.4, 15.1],
				[51.3, 17],
				[48.9, 18.8],
				[46.4, 20.2],
				[43.7, 21.3],
				[40.9, 22],
				[38.1, 22.4],
				[35.2, 22.5],
				[32, 22.4],
				[28.8, 22.2],
				[25.6, 22.1],
				[22.8, 22.2],
				[20, 22.6],
				[17.3, 23.3],
				[14.7, 24.4],
				[12.2, 25.7],
				[10, 27.4],
				[7.9, 29.3],
				[6.1, 31.5],
				[3.5, 35.1],
				[1.6, 37.2],
				[-.6, 39.1],
				[-3.1, 40.6],
				[-5.8, 41.7],
				[-8.6, 42.3],
				[-11.5, 42.5],
				[-14.4, 42.2],
				[-17.2, 41.5],
				[-19.9, 40.3],
				[-23, 38.6],
				[-26.1, 36.9],
				[-29.2, 35.2],
				[-32.4, 33.5],
				[-35.5, 31.8],
				[-38.1, 30.3],
				[-40.5, 28.6],
				[-42.8, 26.7],
				[-44.9, 24.6],
				[-46.9, 22.4],
				[-48.7, 20],
				[-50.3, 17.4],
				[-51.7, 14.8],
				[-52.8, 12],
				[-53.8, 9.2],
				[-54.5, 6.3],
				[-55, 3.4],
				[-55.2, .4],
				[-55.2, -2.6],
				[-55, -5.6],
				[-54.6, -8.5],
				[-53.9, -11.4],
				[-53, -14.5],
				[-52.2, -17.6],
				[-51.3, -20.6],
				[-50.4, -23.2],
				[-49.2, -25.6],
				[-47.7, -27.8],
				[-45.8, -29.8],
				[-43.8, -31.5],
				[-41.5, -33],
				[-39, -34.1],
				[-36.4, -34.9],
				[-33.8, -35.3]
			],
			dirt: []
		},
		{
			name: "Sandpiper Spit",
			level: "medium",
			kind: "sand",
			control: [
				[-20.1, -34.6],
				[-17.2, -34.5],
				[-14.3, -34.1],
				[-11.5, -33.5],
				[-8.8, -32.6],
				[-6.2, -31.4],
				[-3.7, -30],
				[-1.4, -28.3],
				[.8, -26.4],
				[2.8, -24.3],
				[6.2, -20.4],
				[8.3, -18.3],
				[10.7, -16.5],
				[13.3, -15.1],
				[16.1, -14],
				[19, -13.4],
				[22, -13.2],
				[25, -13.5],
				[27.9, -14.2],
				[31, -15.1],
				[34, -16.1],
				[37, -17],
				[39.8, -17.7],
				[42.7, -17.9],
				[45.6, -17.8],
				[48.5, -17.2],
				[51.2, -16.2],
				[53.8, -14.9],
				[56.2, -13.2],
				[58.3, -11.2],
				[60, -8.9],
				[62.4, -4.5],
				[63.4, -1.9],
				[63.9, .7],
				[64, 3.5],
				[63.6, 6.2],
				[62.8, 8.8],
				[61.5, 11.3],
				[59.9, 13.5],
				[57.9, 15.4],
				[55, 17.8],
				[52.7, 19.5],
				[50.1, 20.8],
				[47.5, 21.8],
				[44.7, 22.5],
				[41.8, 22.8],
				[39, 22.7],
				[36.1, 22.3],
				[33.4, 21.5],
				[30.8, 20.3],
				[28.3, 18.9],
				[26.1, 17.1],
				[24.1, 15],
				[22, 12.6],
				[19.8, 10.1],
				[17.9, 8.1],
				[15.6, 6.3],
				[13.2, 4.9],
				[10.6, 3.9],
				[7.8, 3.2],
				[5, 2.9],
				[2.2, 3],
				[-.6, 3.5],
				[-3.3, 4.4],
				[-5.8, 5.6],
				[-8.2, 7.2],
				[-10.3, 9.1],
				[-12.1, 11.2],
				[-13.6, 13.6],
				[-14.8, 16.2],
				[-15.9, 20.3],
				[-16.7, 22.9],
				[-17.9, 25.4],
				[-19.5, 27.6],
				[-21.4, 29.6],
				[-23.7, 31.2],
				[-26.1, 32.5],
				[-28.7, 33.3],
				[-33.9, 33.9],
				[-36.6, 33.9],
				[-39.3, 33.4],
				[-41.9, 32.5],
				[-44.3, 31.2],
				[-46.5, 29.6],
				[-48.4, 27.6],
				[-50, 25.3],
				[-51.2, 22.8],
				[-52.3, 19.7],
				[-53.5, 16.6],
				[-54.7, 13.4],
				[-55.9, 10.3],
				[-56.8, 7.5],
				[-57.4, 4.7],
				[-57.7, 1.8],
				[-57.7, -1.1],
				[-57.4, -4],
				[-56.8, -6.9],
				[-56, -9.7],
				[-54.8, -12.3],
				[-53.4, -14.9],
				[-51.7, -17.3],
				[-49.8, -19.5],
				[-47.7, -21.5],
				[-45.4, -23.2],
				[-42.3, -25.3],
				[-39.3, -27.4],
				[-36.2, -29.5],
				[-33.8, -31],
				[-31.2, -32.2],
				[-28.5, -33.2],
				[-25.8, -34],
				[-22.9, -34.4]
			],
			dirt: []
		},
		{
			name: "Driftwood Bay",
			level: "hard",
			kind: "sand",
			control: [
				[26.8, -39.2],
				[29.6, -38.7],
				[32.1, -37.5],
				[34.3, -35.7],
				[36, -33.5],
				[37.2, -30.9],
				[37.7, -28.2],
				[37.5, -25.4],
				[36.7, -22.7],
				[35.3, -20.3],
				[33.2, -17.5],
				[31.9, -15.1],
				[31.2, -12.4],
				[31.2, -9.7],
				[32, -7],
				[33.4, -4.7],
				[35.4, -2.8],
				[37.9, -1.5],
				[40.5, -.9],
				[44.7, -.5],
				[48.9, -.1],
				[51.6, .4],
				[54.1, 1.6],
				[56.3, 3.3],
				[58, 5.4],
				[59.2, 7.9],
				[59.8, 10.6],
				[59.7, 13.3],
				[59, 16.2],
				[57.8, 18.7],
				[56.3, 21],
				[54.3, 23.1],
				[52.1, 24.8],
				[49.7, 26.1],
				[47, 27],
				[44.3, 27.5],
				[41.5, 27.5],
				[38.7, 27.1],
				[36, 26.3],
				[33.2, 25.1],
				[30.3, 23.9],
				[27.5, 22.8],
				[24.6, 21.6],
				[21.7, 20.4],
				[18.9, 19.3],
				[16.2, 18.4],
				[13.3, 17.9],
				[10.5, 17.7],
				[7.6, 18],
				[4.8, 18.7],
				[2.1, 19.7],
				[-.4, 21.1],
				[-2.7, 22.8],
				[-5.8, 25.5],
				[-8.9, 28.2],
				[-11.2, 29.9],
				[-13.7, 31.5],
				[-16.3, 32.8],
				[-19, 33.8],
				[-21.8, 34.6],
				[-24.6, 35],
				[-27.5, 35.2],
				[-30.4, 35.1],
				[-33.3, 34.7],
				[-36.1, 34],
				[-38.9, 33.1],
				[-41.5, 31.9],
				[-44, 30.4],
				[-46.4, 28.6],
				[-48.5, 26.7],
				[-50.5, 24.5],
				[-52.2, 22.2],
				[-53.7, 19.7],
				[-54.9, 17.1],
				[-55.9, 14.3],
				[-56.6, 11.5],
				[-57.1, 8.5],
				[-57.7, 5.4],
				[-58.3, 2.3],
				[-58.9, -.7],
				[-59.5, -3.8],
				[-59.8, -6.6],
				[-59.7, -9.5],
				[-59.3, -12.4],
				[-58.4, -15.2],
				[-57.2, -17.8],
				[-55.7, -20.3],
				[-53.8, -22.5],
				[-51.6, -24.4],
				[-49.2, -26],
				[-46.6, -27.3],
				[-43.8, -28.1],
				[-41, -28.6],
				[-38.1, -28.7],
				[-35.2, -28.4],
				[-32.3, -27.8],
				[-29.7, -26.7],
				[-27.1, -25.3],
				[-24.8, -23.5],
				[-22.8, -21.4],
				[-20.7, -19.4],
				[-18.4, -17.7],
				[-15.8, -16.4],
				[-13, -15.5],
				[-10.2, -15.1],
				[-7.3, -15.1],
				[-4.4, -15.5],
				[-1.7, -16.4],
				[.9, -17.7],
				[3.2, -19.5],
				[5.3, -21.5],
				[7.6, -24.2],
				[9.9, -26.9],
				[12.2, -29.6],
				[14.5, -32.4],
				[16.8, -35.1],
				[18.9, -37],
				[21.3, -38.4],
				[24, -39.1]
			],
			dirt: []
		}
	],
	cones: /* @__PURE__ */ JSON.parse("{\"apron\":3.0,\"cone_gap\":4.0,\"cone_radius\":0.25,\"penalty\":0.5,\"knock\":{\"speed_share\":0.6,\"friction\":14.0,\"spin\":9.0},\"random\":{\"widths\":[10.0,11.0,12.0],\"min_bend_radius\":8.0,\"corners\":[7,10],\"rights\":[2,4],\"left\":[60.0,170.0],\"right\":[50.0,130.0],\"most_left\":200.0,\"radius\":[10.0,24.0],\"most_radius\":32.0,\"least_arc\":22.0,\"gap\":[2.0,10.0],\"most_gap\":16.0,\"step\":3.0,\"most_size\":[132.0,96.0],\"least_size\":[96.0,64.0],\"straight_radius\":50.0,\"most_straight\":20.0,\"max_attempts\":2000},\"bends\":{\"quiet_radius\":60.0,\"merge\":8.0,\"ignore\":10.0,\"least_turn\":45.0,\"least_length\":20.0},\"symmetry\":{\"every\":2,\"step\":5.0,\"least_turn\":30.0,\"least_gap\":3.0},\"lots\":[{\"name\":\"Loading Dock\",\"width\":12.0,\"min_bend_radius\":10.0,\"control\":[[0.0,-32.0],[40.0,-32.0],[60.0,-18.0],[60.0,14.0],[44.0,34.0],[16.0,26.0],[-2.5,13.8],[-14.9,12.4],[-30.0,24.0],[-52.0,24.0],[-62.0,4.0],[-54.0,-22.0],[-30.0,-32.0]],\"floor\":\"\"},{\"name\":\"Ferry Queue\",\"width\":12.0,\"min_bend_radius\":10.0,\"control\":[[0.0,-38.0],[40.0,-38.0],[56.0,-33.0],[60.9,-21.0],[54.3,-10.4],[40.0,-6.0],[18.9,-2.2],[11.8,2.9],[9.4,8.3],[9.9,13.7],[12.8,19.2],[16.5,24.3],[17.7,29.4],[16.9,34.5],[12.9,39.4],[2.3,44.0],[-29.9,46.7],[-51.9,38.6],[-60.7,24.7],[-61.1,-17.4],[-54.5,-33.1],[-40.0,-38.0]],\"floor\":\"\"},{\"name\":\"Laundry Row\",\"width\":12.0,\"min_bend_radius\":9.0,\"control\":[[-46.3,-26.8],[-40.7,-25.4],[-36.2,-21.8],[-31.4,-16.4],[-26.4,-13.4],[-20.7,-12.3],[-14.9,-13.2],[-9.8,-16.0],[-5.7,-20.5],[-1.6,-24.7],[3.5,-26.7],[8.9,-26.1],[13.4,-23.0],[16.4,-18.5],[20.6,-15.0],[25.8,-13.3],[31.3,-13.7],[37.0,-16.2],[42.7,-18.7],[48.1,-19.4],[53.5,-18.2],[58.2,-15.4],[61.7,-11.2],[63.8,-6.2],[64.2,-0.7],[63.0,4.6],[59.9,10.2],[56.4,15.6],[52.3,19.5],[47.3,22.2],[41.7,23.5],[36.1,23.2],[30.7,21.5],[25.0,18.7],[19.3,16.0],[13.8,14.2],[7.9,14.0],[2.2,15.3],[-2.9,18.1],[-9.0,23.4],[-13.9,26.7],[-19.3,28.9],[-25.0,30.2],[-30.9,30.3],[-36.6,29.4],[-42.2,27.4],[-47.2,24.5],[-51.7,20.7],[-55.3,16.1],[-58.1,11.0],[-59.9,5.4],[-60.6,-0.4],[-60.3,-7.0],[-59.9,-14.3],[-58.3,-19.8],[-54.5,-24.2],[-49.2,-26.5]],\"floor\":\"\"},{\"name\":\"Market Square\",\"width\":12.0,\"min_bend_radius\":8.0,\"control\":[[0.0,-36.0],[30.0,-36.0],[50.0,-30.0],[60.0,-14.0],[52.0,2.0],[30.0,6.0],[22.5,14.3],[24.4,22.9],[34.0,30.0],[37.5,36.3],[36.2,43.0],[28.7,49.7],[0.0,54.0],[-40.0,52.0],[-50.0,40.0],[-48.0,26.0],[-30.0,16.0],[-25.0,2.0],[-34.0,-12.0],[-38.3,-19.7],[-36.3,-27.1],[-27.8,-33.7]],\"floor\":\"\"},{\"name\":\"Switchback Yard\",\"width\":10.0,\"min_bend_radius\":8.0,\"control\":[[0.0,-40.0],[45.0,-40.0],[60.0,-34.0],[62.0,-20.0],[58.0,-6.0],[54.0,20.0],[48.0,34.0],[40.0,38.0],[32.0,34.0],[28.0,20.0],[26.0,0.0],[20.0,-12.0],[10.0,-14.0],[2.0,-6.0],[0.0,20.0],[-4.0,34.0],[-12.0,38.0],[-20.0,34.0],[-24.0,20.0],[-26.0,0.0],[-34.0,-14.0],[-50.0,-18.0],[-57.3,-28.2],[-52.0,-39.0],[-30.0,-40.0]],\"floor\":\"\"},{\"name\":\"Tram Turn\",\"width\":10.0,\"min_bend_radius\":8.0,\"control\":[[0.0,-30.0],[30.0,-30.0],[46.0,-30.0],[58.0,-24.0],[62.0,-10.0],[56.0,0.0],[44.0,2.0],[30.0,8.0],[23.9,19.6],[26.7,29.0],[32.2,34.2],[34.0,37.8],[34.2,41.2],[33.3,44.3],[30.8,47.3],[24.0,49.5],[0.0,50.0],[-30.0,52.0],[-56.0,52.0],[-64.0,40.0],[-58.0,30.0],[-44.0,24.0],[-26.0,16.0],[-22.0,0.0],[-34.0,-10.0],[-54.0,-12.0],[-62.0,-24.0],[-54.0,-34.0],[-30.0,-34.0]],\"floor\":\"\"},{\"name\":\"Bramble Court\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[37.6,-35.7],[43.4,-35.0],[48.9,-32.9],[53.8,-29.6],[57.7,-25.3],[60.5,-20.2],[62.4,-13.9],[64.4,-6.8],[65.1,-1.0],[64.3,4.8],[61.9,10.2],[58.1,14.7],[53.3,18.1],[47.7,19.9],[41.9,20.3],[36.1,19.0],[28.4,16.1],[22.7,15.1],[17.2,16.4],[12.5,19.7],[9.3,24.4],[7.7,31.3],[6.1,38.0],[3.2,42.5],[-1.2,45.7],[-6.4,47.0],[-11.8,46.3],[-17.9,44.4],[-23.1,41.8],[-27.3,37.8],[-30.2,32.7],[-31.4,27.1],[-31.0,18.5],[-31.6,13.0],[-34.2,8.2],[-38.4,4.8],[-43.6,3.1],[-51.7,1.9],[-56.9,-0.6],[-60.9,-4.7],[-63.4,-10.0],[-64.0,-15.7],[-62.6,-21.3],[-59.4,-26.2],[-54.7,-30.9],[-49.7,-33.1],[-44.2,-33.1],[-39.2,-31.0],[-35.5,-27.0],[-32.1,-21.3],[-28.7,-16.1],[-24.6,-11.8],[-19.6,-8.7],[-14.0,-6.7],[-7.8,-5.9],[-1.9,-5.5],[3.5,-6.7],[8.2,-9.6],[11.7,-13.7],[14.7,-20.3],[17.5,-25.4],[21.5,-29.7],[26.3,-33.0],[31.8,-35.0]],\"floor\":\"\"},{\"name\":\"Gull Lane\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[-18.9,-45.1],[-13.0,-44.3],[-7.6,-42.0],[-3.0,-38.3],[0.4,-33.5],[4.0,-27.1],[8.2,-22.9],[13.4,-20.1],[19.1,-19.0],[25.0,-19.7],[30.4,-22.0],[35.9,-25.1],[41.8,-26.5],[47.7,-25.8],[53.1,-23.2],[57.3,-19.0],[59.9,-13.6],[60.6,-7.7],[59.4,-1.9],[56.2,3.2],[51.6,7.0],[43.5,10.2],[38.5,12.7],[34.3,16.4],[31.0,20.9],[28.8,26.1],[27.1,32.2],[24.8,37.5],[21.0,42.0],[16.2,45.1],[10.6,46.8],[4.8,46.8],[-0.7,45.2],[-5.6,42.0],[-9.4,37.6],[-11.7,32.3],[-13.8,25.1],[-16.3,20.2],[-20.6,16.6],[-25.9,15.0],[-31.5,15.6],[-36.9,18.3],[-42.6,21.5],[-48.3,22.7],[-53.7,20.5],[-56.8,15.6],[-56.6,9.7],[-53.1,5.1],[-47.1,0.5],[-43.5,-3.7],[-41.2,-8.7],[-40.2,-14.1],[-40.5,-22.0],[-40.1,-27.9],[-38.1,-33.4],[-34.7,-38.2],[-30.1,-41.9],[-24.7,-44.3]],\"floor\":\"\"},{\"name\":\"Harbour Hook\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[31.5,-34.3],[37.1,-33.4],[42.4,-31.1],[47.1,-27.7],[50.8,-23.3],[53.9,-17.1],[54.7,-11.7],[52.9,-6.5],[49.1,-2.6],[43.9,-0.9],[36.5,-0.1],[31.4,1.8],[27.8,5.8],[26.6,11.1],[28.0,16.4],[32.0,23.9],[32.7,29.4],[31.2,34.6],[27.9,38.9],[22.8,42.0],[17.5,43.7],[12.0,43.0],[7.3,40.2],[4.0,35.7],[0.9,28.6],[-2.1,22.6],[-6.3,18.9],[-11.6,17.3],[-17.2,18.0],[-24.1,22.0],[-29.5,24.3],[-35.5,24.7],[-41.2,23.2],[-46.1,19.9],[-50.5,14.6],[-55.2,8.3],[-58.1,3.3],[-59.6,-2.4],[-59.6,-8.2],[-58.1,-13.8],[-55.3,-18.9],[-51.2,-23.1],[-46.1,-26.0],[-40.5,-27.6],[-34.7,-27.7],[-29.1,-26.3],[-23.9,-23.5],[-19.5,-19.5],[-14.8,-16.3],[-9.2,-14.8],[-3.5,-15.2],[1.7,-17.5],[6.2,-21.4],[10.7,-25.6],[15.2,-29.5],[20.2,-32.4],[25.7,-34.0]],\"floor\":\"\"},{\"name\":\"Bus Depot\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[-2.4,-29.4],[10.4,-40.9],[26.8,-37.3],[32.9,-19.1],[44.6,-12.8],[53.2,-9.6],[60.7,-1.3],[63.2,14.2],[51.1,32.4],[31.0,41.0],[17.6,33.9],[1.3,31.1],[-21.6,37.8],[-31.4,27.7],[-23.4,5.8],[-31.8,-4.1],[-54.6,1.9],[-63.3,-9.5],[-48.4,-32.4],[-21.0,-25.5]],\"floor\":\"\"},{\"name\":\"Fish Market\",\"width\":10.0,\"min_bend_radius\":8.0,\"control\":[[0.0,-41.6],[12.9,-42.0],[28.3,-22.5],[52.8,-21.9],[61.8,-13.2],[62.6,9.5],[52.0,29.7],[41.0,34.7],[19.9,28.7],[1.1,42.1],[-10.3,35.7],[-10.3,10.1],[-25.4,5.4],[-42.8,28.7],[-62.5,23.5],[-62.5,-1.2],[-50.9,-19.7],[-43.1,-26.8],[-35.0,-30.1],[-14.5,-26.5]],\"floor\":\"\"},{\"name\":\"Car Wash\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[-20.1,-41.2],[-3.3,-24.8],[11.4,-25.3],[32.5,-34.5],[56.1,-29.8],[58.8,-14.4],[43.0,0.1],[42.0,12.1],[55.0,26.0],[50.4,37.8],[25.9,39.7],[0.8,26.8],[-22.2,41.6],[-34.6,43.2],[-40.3,33.4],[-32.2,11.3],[-50.4,-8.4],[-58.9,-26.3],[-45.3,-43.2]],\"floor\":\"\"},{\"name\":\"Cold Store\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[-27.0,-36.0],[-24.1,-35.9],[-21.3,-35.4],[-18.5,-34.6],[-15.9,-33.5],[-13.4,-32.0],[-11.1,-30.2],[-9.1,-28.1],[-6.7,-25.4],[-4.3,-22.7],[-2.0,-20.0],[0.4,-17.3],[2.4,-15.4],[4.6,-13.9],[7.1,-12.9],[9.8,-12.3],[12.5,-12.2],[15.1,-12.7],[17.7,-13.6],[20.0,-14.9],[22.2,-16.7],[24.3,-18.6],[26.6,-20.1],[29.2,-21.3],[31.8,-22.0],[34.6,-22.4],[37.4,-22.3],[40.2,-21.8],[42.8,-21.0],[45.3,-19.7],[47.6,-18.1],[49.6,-16.1],[52.0,-13.4],[54.4,-10.7],[56.2,-8.4],[57.6,-5.8],[58.5,-3.1],[59.0,-0.2],[59.0,2.7],[58.6,5.6],[57.7,8.4],[56.4,11.0],[54.7,13.4],[52.6,15.5],[50.2,17.2],[47.6,18.5],[44.8,19.3],[41.9,19.8],[39.0,19.7],[36.1,19.2],[33.3,18.2],[30.8,16.8],[27.6,14.3],[25.3,12.5],[22.7,11.0],[20.0,9.9],[17.1,9.2],[14.1,8.9],[11.2,9.1],[8.3,9.6],[5.5,10.6],[2.8,11.9],[0.4,13.7],[-1.7,15.7],[-3.6,18.0],[-5.1,20.6],[-6.6,23.7],[-8.1,26.8],[-9.6,29.8],[-11.1,32.9],[-12.6,35.4],[-14.6,37.5],[-17.0,39.2],[-19.7,40.4],[-22.5,41.0],[-25.4,41.1],[-28.3,40.6],[-31.0,39.5],[-33.5,37.9],[-35.5,35.8],[-37.1,33.4],[-38.3,30.7],[-38.8,27.8],[-38.8,24.9],[-38.2,22.1],[-37.0,19.4],[-35.4,17.0],[-32.4,13.5],[-30.9,11.2],[-30.0,8.6],[-29.8,5.9],[-30.3,3.2],[-31.4,0.7],[-33.2,-1.4],[-35.4,-3.0],[-38.9,-4.3],[-41.4,-5.3],[-43.7,-6.7],[-45.6,-8.6],[-47.1,-10.8],[-48.2,-13.3],[-48.7,-16.0],[-48.6,-18.7],[-48.0,-21.3],[-46.2,-24.8],[-44.6,-27.2],[-42.6,-29.4],[-40.5,-31.3],[-38.1,-32.9],[-35.5,-34.2],[-32.7,-35.1],[-29.9,-35.8]],\"floor\":\"concrete\"},{\"name\":\"Print Works\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[8.4,-40.9],[11.3,-40.7],[14.1,-39.9],[16.7,-38.6],[19.0,-36.7],[20.7,-34.4],[22.0,-31.8],[22.7,-29.0],[22.8,-26.1],[22.2,-23.2],[21.1,-19.6],[20.7,-16.9],[21.1,-14.2],[22.1,-11.7],[23.8,-9.5],[26.1,-7.9],[28.6,-7.0],[31.4,-6.8],[35.9,-8.1],[38.6,-8.7],[41.3,-8.7],[44.0,-8.1],[46.5,-6.9],[48.6,-5.1],[50.3,-3.0],[51.4,-0.5],[51.9,2.2],[52.3,6.8],[52.3,9.7],[51.9,12.6],[51.2,15.4],[50.1,18.2],[48.7,20.7],[46.9,23.0],[44.9,25.1],[42.6,26.9],[40.1,28.4],[37.4,29.5],[34.6,30.3],[31.7,30.7],[28.8,30.7],[25.9,30.3],[23.0,29.6],[20.3,28.4],[17.8,27.0],[15.5,25.2],[12.7,22.7],[9.9,20.3],[7.6,18.6],[5.2,17.2],[2.5,16.1],[-0.2,15.4],[-3.0,15.1],[-5.8,15.1],[-8.6,15.6],[-11.4,16.4],[-13.9,17.5],[-16.3,19.0],[-19.5,21.3],[-22.7,23.6],[-25.3,25.1],[-28.0,26.3],[-30.9,27.0],[-33.8,27.3],[-36.8,27.1],[-39.7,26.6],[-42.5,25.5],[-45.1,24.1],[-47.5,22.3],[-49.5,20.2],[-51.3,17.7],[-52.6,15.1],[-53.5,12.3],[-54.1,9.3],[-54.4,5.4],[-54.8,1.5],[-54.8,-1.2],[-54.4,-4.0],[-53.4,-6.6],[-52.0,-9.0],[-50.3,-11.2],[-48.2,-13.0],[-45.8,-14.4],[-43.1,-15.4],[-40.4,-15.9],[-37.6,-15.9],[-34.9,-15.5],[-32.2,-14.5],[-29.7,-13.1],[-27.2,-11.7],[-24.4,-10.8],[-21.5,-10.4],[-18.6,-10.6],[-15.7,-11.4],[-13.1,-12.7],[-10.8,-14.5],[-8.8,-16.7],[-7.3,-19.2],[-6.4,-21.9],[-5.3,-26.2],[-4.2,-30.5],[-3.2,-33.3],[-1.6,-35.7],[0.4,-37.8],[2.9,-39.4],[5.6,-40.4]],\"floor\":\"concrete\"},{\"name\":\"Grain Hall\",\"width\":11.0,\"min_bend_radius\":8.0,\"control\":[[-33.3,-39.8],[-30.4,-39.8],[-27.6,-39.3],[-24.8,-38.5],[-22.1,-37.4],[-19.6,-35.9],[-17.4,-34.2],[-15.3,-32.1],[-13.5,-29.8],[-11.3,-26.7],[-9.2,-23.5],[-7.0,-20.3],[-5.2,-18.1],[-3.2,-16.1],[-0.9,-14.5],[1.7,-13.3],[4.3,-12.4],[7.1,-12.0],[9.9,-11.9],[12.7,-12.3],[15.5,-13.0],[18.0,-14.2],[20.4,-15.7],[22.5,-17.6],[24.4,-19.7],[25.9,-22.1],[27.0,-24.7],[28.3,-27.2],[30.1,-29.3],[32.4,-30.9],[35.1,-31.9],[37.9,-32.3],[40.7,-31.9],[43.3,-30.9],[45.6,-29.2],[48.3,-26.7],[51.0,-24.2],[53.0,-22.2],[54.7,-20.0],[56.1,-17.6],[57.3,-15.0],[58.2,-12.3],[58.7,-9.6],[59.0,-6.8],[58.9,-4.0],[58.5,-1.2],[57.8,1.5],[56.8,4.8],[55.8,8.0],[54.7,11.2],[53.7,14.4],[52.7,17.0],[51.3,19.4],[49.6,21.6],[47.7,23.6],[45.4,25.2],[43.0,26.6],[40.4,27.6],[37.7,28.2],[35.0,28.5],[32.2,28.4],[29.5,27.8],[26.8,27.0],[24.1,25.6],[21.6,24.4],[19.0,23.5],[16.3,23.1],[13.6,23.0],[10.9,23.3],[8.2,24.0],[5.7,25.0],[3.3,26.4],[1.2,28.1],[-1.2,30.4],[-3.6,32.6],[-6.0,34.8],[-8.4,37.0],[-10.6,38.8],[-13.0,40.3],[-15.5,41.5],[-18.2,42.4],[-20.9,43.0],[-23.7,43.2],[-26.5,43.1],[-29.3,42.6],[-32.0,41.8],[-34.5,40.7],[-37.0,39.3],[-39.2,37.6],[-41.2,35.6],[-42.9,33.4],[-45.9,29.2],[-47.3,26.9],[-48.3,24.3],[-49.0,21.6],[-49.2,18.9],[-49.0,16.2],[-48.4,13.5],[-47.3,10.9],[-44.3,6.2],[-42.9,3.7],[-42.0,1.0],[-41.6,-1.8],[-41.7,-4.7],[-42.3,-7.5],[-43.5,-10.1],[-45.1,-12.5],[-48.8,-16.0],[-50.6,-18.0],[-52.0,-20.3],[-52.7,-23.0],[-52.9,-25.7],[-52.3,-28.4],[-51.2,-30.9],[-49.5,-33.1],[-47.3,-34.7],[-44.3,-36.5],[-41.7,-37.9],[-39.0,-38.9],[-36.2,-39.5]],\"floor\":\"concrete\"}]}"),
	control: {
		lookahead_time: .6,
		lookahead_min: 6,
		lookahead_max: 30,
		offset_gain: 0,
		corner_margin: .85,
		brake_decel: 7,
		preview: 150,
		speed_gain: .5,
		slide_slip: .15,
		slide_throttle: .2,
		ice: {
			lookahead_time: 1,
			lookahead_min: 10,
			lookahead_max: 30,
			aim_gain: 1,
			most_angle: 1.6,
			heading_gain: 2,
			release_band: .3,
			straight: .15,
			corner_accel: 4,
			brake_decel: 4,
			preview: 120,
			speed_gain: .5
		}
	},
	driftScore: {
		drifting_share: .5,
		min_speed: 3,
		switch_seconds: .5,
		rate: .1,
		step_seconds: 2,
		most: 4
	},
	observe: {
		ray_angles: [
			-1.5708,
			-1.0472,
			-.6981,
			-.4363,
			-.2182,
			0,
			.2182,
			.4363,
			.6981,
			1.0472,
			1.5708
		],
		ray_length: 80,
		bends_ahead: [
			5,
			10,
			20,
			30,
			45,
			60,
			80
		],
		grip_ahead: 20,
		speed_scale: 20,
		side_speed_scale: 5,
		yaw_rate_scale: 2,
		bend_scale: 10
	}
};
// src/race/params.ts
function ue(e) {
	return Array.isArray(e) ? e.map(ue) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), ue(t)]));
}
var D = ue(le), de = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
function fe(e) {
	return de.setFloat64(0, e), de.getInt32(0);
}
function pe(e, t) {
	return de.setInt32(0, e), de.setInt32(4, t), de.getFloat64(0);
}
var me = 7.450580596923828e-9, he = 1.862645149230957e-9, ge = 7378697629483821e4, O = .6366197723675814, _e = 1.5707963267341256, ve = 6077100506506192e-26, ye = 6077100506303966e-26, be = 20222662487959506e-37, xe = 20222662487111665e-37, Se = 84784276603689e-45;
function Ce(e) {
	let t = Math.abs(e), n = Math.floor(t * O + .5), r = t - n * _e, i = n * ve, a = fe(t) >> 20 & 2047, o = r - i, s = a - (fe(o) >> 20 & 2047);
	if (s > 16) {
		let e = r;
		i = n * ye, r = e - i, i = n * be - (e - r - i), o = r - i, s = a - (fe(o) >> 20 & 2047), s > 49 && (e = r, i = n * xe, r = e - i, i = n * Se - (e - r - i), o = r - i);
	}
	let c = r - o - i;
	return e < 0 ? [
		-n,
		-o,
		-c
	] : [
		n,
		o,
		c
	];
}
var we = -.16666666666666632, Te = .00833333333332249, Ee = -.0001984126982985795, De = 27557313707070068e-22, Oe = -2.5050760253406863e-8, ke = 158969099521155e-24;
function Ae(e, t) {
	let n = e * e, r = n * e, i = Te + n * (Ee + n * (De + n * (Oe + n * ke)));
	return e - (n * (.5 * t - r * i) - t - r * we);
}
var je = .0416666666666666, Me = -.001388888888887411, Ne = 2480158728947673e-20, Pe = -2.7557314351390663e-7, Fe = 2.087572321298175e-9, Ie = -11359647557788195e-27;
function Le(e, t) {
	let n = fe(e) & 0x7fffffff, r = e * e, i = r * (je + r * (Me + r * (Ne + r * (Pe + r * (Fe + r * Ie)))));
	if (n < 0x3fd33333) return 1 - (.5 * r - (r * i - e * t));
	let a = n > 0x3fe90000 ? .28125 : pe(n - 2097152, 0), o = .5 * r - a;
	return 1 - a - (o - (r * i - e * t));
}
function k(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Math.abs(e) < me ? e : Ae(e, 0);
	let [t, n, r] = Ce(e);
	switch (t & 3) {
		case 0: return Ae(n, r);
		case 1: return Le(n, r);
		case 2: return -Ae(n, r);
		default: return -Le(n, r);
	}
}
function A(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Le(e, 0);
	let [t, n, r] = Ce(e);
	switch (t & 3) {
		case 0: return Le(n, r);
		case 1: return -Ae(n, r);
		case 2: return -Le(n, r);
		default: return Ae(n, r);
	}
}
function Re(e) {
	return k(e) / A(e);
}
var ze = [
	.4636476090008061,
	.7853981633974483,
	.982793723247329,
	1.5707963267948966
], Be = [
	22698777452961687e-33,
	3061616997868383e-32,
	13903311031230998e-33,
	6123233995736766e-32
], Ve = [
	.3333333333333293,
	-.19999999999876483,
	.14285714272503466,
	-.11111110405462356,
	.09090887133436507,
	-.0769187620504483,
	.06661073137387531,
	-.058335701337905735,
	.049768779946159324,
	-.036531572744216916,
	.016285820115365782
];
function He(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t >= ge) return e > 0 ? ze[3] + Be[3] : -ze[3] - Be[3];
	let n = -1, r = e;
	if (t < .4375) {
		if (t < he) return e;
	} else t < .6875 ? (n = 0, r = (2 * t - 1) / (2 + t)) : t < 1.1875 ? (n = 1, r = (t - 1) / (t + 1)) : t < 2.4375 ? (n = 2, r = (t - 1.5) / (1 + 1.5 * t)) : (n = 3, r = -1 / t);
	let i = r * r, a = i * i, o = i * (Ve[0] + a * (Ve[2] + a * (Ve[4] + a * (Ve[6] + a * (Ve[8] + a * Ve[10]))))), s = a * (Ve[1] + a * (Ve[3] + a * (Ve[5] + a * (Ve[7] + a * Ve[9]))));
	if (n < 0) return r - r * (o + s);
	let c = ze[n] - (r * (o + s) - Be[n] - r);
	return e < 0 ? -c : c;
}
var Ue = 12246467991473532e-32, We = (e) => e < 0 || Object.is(e, -0);
function Ge(e, t) {
	if (Number.isNaN(t) || Number.isNaN(e)) return NaN;
	if (t === 1) return He(e);
	let n = +!!We(e) | (We(t) ? 2 : 0);
	if (e === 0) return n === 0 || n === 1 ? e : n === 2 ? Math.PI : -Math.PI;
	if (t === 0) return We(e) ? -Math.PI / 2 : Math.PI / 2;
	if (!Number.isFinite(t)) return Number.isFinite(e) ? [
		0,
		-0,
		Math.PI,
		-Math.PI
	][n] : [
		Math.PI / 4,
		-Math.PI / 4,
		3 * Math.PI / 4,
		-3 * Math.PI / 4
	][n];
	if (!Number.isFinite(e)) return We(e) ? -Math.PI / 2 : Math.PI / 2;
	let r = (fe(e) & 0x7fffffff) - (fe(t) & 0x7fffffff) >> 20, i;
	switch (i = r > 60 ? Math.PI / 2 + .5 * Ue : We(t) && r < -60 ? 0 : He(Math.abs(e / t)), n) {
		case 0: return i;
		case 1: return -i;
		case 2: return Math.PI - (i - Ue);
		default: return i - Ue - Math.PI;
	}
}
var Ke = .6931471803691238, qe = 19082149292705877e-26, Je = 1.4426950408889634, Ye = .16666666666666602, Xe = -.0027777777777015593, Ze = 6613756321437934e-20, Qe = -16533902205465252e-22, $e = 4.1381367970572385e-8;
function et(e) {
	if (Number.isNaN(e)) return e;
	if (e > 709.782712893384) return 1e400;
	if (e < -745.1332191019411) return 0;
	let t = fe(e) & 0x7fffffff, n = 0, r = 0, i = 0, a = e;
	if (t > 0x3fd62e42) t < 0x3ff0a2b2 ? (n = e < 0 ? e + Ke : e - Ke, r = e < 0 ? -19082149292705877e-26 : qe, i = e < 0 ? -1 : 1) : (i = Math.trunc(Je * e + (e < 0 ? -.5 : .5)), n = e - i * Ke, r = i * qe), a = n - r;
	else if (t < 0x3e300000) return 1 + e;
	let o = a * a, s = a - o * (Ye + o * (Xe + o * (Ze + o * (Qe + o * $e))));
	if (i === 0) return 1 - (a * s / (s - 2) - a);
	let c = 1 - (r - a * s / (2 - s) - n);
	return i >= -1021 ? c * pe(i + 1023 << 20, 0) : c * pe(i + 1e3 + 1023 << 20, 0) * pe(24117248, 0);
}
function tt(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t > 22) return e > 0 ? 1 : -1;
	let n = et(-2 * t), r = (1 - n) / (1 + n);
	return e < 0 ? -r : r;
}
function nt(e, t) {
	return Math.sqrt(e * e + t * t);
}
// src/race/car.ts
var j = D.car;
function rt(e, t, n) {
	return {
		x: e,
		y: t,
		heading: n,
		vx: 0,
		vy: 0,
		yawRate: 0,
		steer: 0,
		iceSide: 0,
		iceClock: 0,
		iceIdle: 0,
		iceBoost: 1
	};
}
function it(e) {
	let t = Math.max(Math.abs(e.vx), j.minSlipSpeed), n = Math.abs(Ge(e.vy - j.cgToRear * e.yawRate, t));
	return T((n - j.driftStart) / (j.driftFull - j.driftStart), 0, 1) * T((j.driftSpin - n) / (j.driftSpin - j.driftHold), 0, 1);
}
function at(e, t) {
	return -t * k(j.tyreShape * He(j.tyreStiffness * e));
}
function ot(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return T(e, -r, r);
}
function st(e, t) {
	let n = Ge(e.vy, Math.max(Math.abs(e.vx), j.minSlipSpeed)), r = T(t.steer, -1, 1), i = T(Math.abs(r) / j.releaseBand, 0, 1), a = j.releaseCountersteer + (j.countersteer - j.releaseCountersteer) * i, o = T(r * j.maxSteer / (1 + e.vx / j.steerSpeed * (e.vx / j.steerSpeed)) + a * it(e) * n, -2 * j.maxSteer, 2 * j.maxSteer), s = j.steerRate * j.dt;
	return e.steer + T(o - e.steer, -s, s);
}
function ct(e, t, n, r) {
	let i = j.cgToFront + j.cgToRear, a = j.mass * j.gravity, o = it(e), s = 1 + j.driftGrip * o, c = T(n.throttle, -1, 1), l = Math.max(-c, 0), u = j.liftShift * (1 - Math.max(c, 0)) + j.brakeShift * l, d = (1 + u) * s * r.frontGrip * j.grip * a * j.cgToRear / i, f = (1 - u) * s * r.rearGrip * j.grip * j.rearGrip * a * j.cgToFront / i, p = (1 - u) * s * r.traction * j.grip * j.rearGrip * a * j.cgToFront / i, m = Math.max(Math.abs(e.vx), j.minSlipSpeed), h = Ge(e.vy + j.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Ge(e.vy - j.cgToRear * e.yawRate, m), _ = T(e.vx / j.stopSpeed, -1, 1), v = T(n.handbrake, 0, 1), y = T(e.vx / j.stopSpeed, 0, 1), b = l * j.brakeForce * y, ee = l * j.reverseForce * (1 - y) * T(1 + e.vx / j.reverseSpeed, 0, 1), x = -b * (j.cgToRear / i), S = Math.max(c, 0) * j.driveForce, te = -b * (j.cgToFront / i) - ee - v * j.handbrakeForce * _, C = T(S + te, -p, p), ne = T(j.driftCoupling + j.driftHoldGain * (j.driftAngle - Math.abs(g)), 0, 1), re = j.gripCoupling + (ne - j.gripCoupling) * o, ie = Math.min(re * S + Math.abs(te), f);
	return [
		ot(at(h, d), x, d),
		ot(at(g, f), ie, f),
		C + x * A(t)
	];
}
function lt(e, t, n, r, i) {
	if (Math.abs(e) > j.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > j.iceStraight)) return j.iceSwing * T(n / j.iceTurnIn, 0, 1) * e;
		let r = j.iceHoldAngle - j.iceStraight;
		return i === 0 ? j.iceSettle * e : (j.iceCatch + (j.iceSettle - j.iceCatch) * T((j.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > j.iceGrace ? T(-j.iceRelease * t, -j.iceReleaseMost, j.iceReleaseMost) : 0;
}
function ut(e, t, n) {
	let r = j.iceSteerRate * j.dt, i = e.steer + T(T(t.steer, -1, 1) * j.iceLock - e.steer, -r, r), a = i / j.iceLock, o = Math.abs(a) > j.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + j.dt, l = o === 0 ? e.iceIdle + j.dt : 0, u = o === 0 ? l > j.iceForget ? 0 : e.iceSide : o, d = j.cgToFront + j.cgToRear, f = j.mass * j.gravity, p = n.frontGrip * j.grip * f * j.cgToRear / d, m = n.rearGrip * j.grip * j.rearGrip * f * j.cgToFront / d, h = n.traction * j.grip * j.rearGrip * f * j.cgToFront / d, g = (e.vy + j.cgToFront * e.yawRate) * A(i) - e.vx * k(i), _ = e.vy - j.cgToRear * e.yawRate, v = T(Math.abs(i) / j.iceLock, 0, 1), y = v > j.iceBand ? v : 0, b = T((Math.abs(g) - j.iceAcrossLow) / (j.iceAcrossHigh - j.iceAcrossLow), 0, 1), ee = T(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + j.iceBoost * b * y * Math.sqrt(y), x = s ? 1 : e.iceBoost, S = Math.min(x + j.iceRamp * j.dt, ee), te = Math.min(c < j.iceHold ? 1 : c < j.iceFull ? S : ee, ee), C = -p * te * T(g / j.iceSlipSpeed, -1, 1), ne = -m * T(_ / j.iceSlipSpeed, -1, 1), re = T(t.throttle, -1, 1), ie = Math.max(-re, 0), ae = T(e.vx / j.stopSpeed, -1, 1), oe = Math.max(nt(e.vx, e.vy), j.minSlipSpeed), se = e.vx / oe, w = e.vy / oe, ce = T(oe / j.stopSpeed, 0, 1), E = Math.min(ie * j.brakeForce * ce, h), le = ie * j.reverseForce * (1 - ce) * T(1 + e.vx / j.reverseSpeed, 0, 1), ue = T(Math.max(re, 0) * j.driveForce - le - T(t.handbrake, 0, 1) * j.handbrakeForce * ae, -h, h), D = re > 0 ? ue : 0, de = D * (j.iceSpin + (1 - j.iceSpin) * Math.abs(w)), fe = de - C * k(i), pe = C * A(i) + ne, me = Math.min(fe * se + pe * w, 0) * (1 - j.iceScrub), he = Math.max(j.iceGlide * de * Math.abs(w) - Math.max(de * se, 0), 0);
	fe += (he - me) * se, pe += (he - me) * w;
	let ge = j.drag * oe * oe + (j.rolling + n.rolling) * oe, O = fe + (ue - D) - (E + ge) * se, _e = pe - (E + ge) * w, ve = -Ge(e.vy, e.vx), ye = (e.vx * _e - e.vy * O) / (j.mass * oe * oe), be = lt(T(i / j.iceLock, -1, 1), ve, c, l, re), xe = T(oe / j.iceSpeed, 0, 1), Se = e.vx * Re(i) / (j.cgToFront + j.cgToRear), Ce = (ye + be) * xe + Se * (1 - xe);
	return {
		steer: i,
		forceX: O,
		forceY: _e,
		torque: j.yawInertia * (Ce - e.yawRate) / j.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: te
	};
}
function dt(e, t) {
	return t.plough * Math.abs(e.vy) / Math.max(nt(e.vx, e.vy), 1e-9);
}
function ft(e, t, n) {
	let r = st(e, t), [i, a, o] = ct(e, r, t, n), s = j.drag * e.vx * Math.abs(e.vx) + (j.rolling + n.rolling) * e.vx, c = dt(e, n), l = o - i * k(r) - s - c * e.vx, u = i * A(r) + a - c * e.vy, d = j.cgToFront * i * A(r) - j.cgToRear * a, f = 0, p = 0, m = 0, h = 1;
	if (n.ice > .5) {
		let i = ut(e, t, n);
		({steer: r, forceX: l, forceY: u, torque: d} = i), f = i.side, p = i.clock, m = i.idle, h = i.boost;
	}
	let g = e.vx + j.dt * (l / j.mass + e.vy * e.yawRate), _ = e.vy + j.dt * (u / j.mass - e.vx * e.yawRate), v = e.yawRate + j.dt * d / j.yawInertia, y = e.heading + j.dt * v, b = A(y), ee = k(y);
	return {
		x: e.x + j.dt * (g * b - _ * ee),
		y: e.y + j.dt * (g * ee + _ * b),
		heading: y,
		vx: g,
		vy: _,
		yawRate: v,
		steer: r,
		iceSide: f,
		iceClock: p,
		iceIdle: m,
		iceBoost: h
	};
}
function pt(e) {
	let t = A(e.heading), n = k(e.heading);
	return [
		e.x + j.cgToFront * t,
		e.y + j.cgToFront * n,
		e.x - j.cgToRear * t,
		e.y - j.cgToRear * n
	];
}
function mt(e) {
	return Ge(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var ht = class {
	constructor(e) {
		_(this, "state", void 0), this.state = e >>> 0;
	}
	nextFloat() {
		this.state = this.state + 0x6d2b79f5 >>> 0;
		let e = this.state, t = Math.imul(e ^ e >>> 15, 1 | e);
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) >>> 0 ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	}
	between(e, t) {
		return e + (t - e) * this.nextFloat();
	}
	below(e) {
		return Math.floor(this.nextFloat() * e);
	}
}, M = D.layout;
function gt(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[w(t, n)];
	for (let e = 0; e < n; e++) {
		let n = a(e - 1), o = a(e), s = a(e + 1), c = a(e + 2);
		for (let a = 0; a < 2; a++) {
			let l = n[a], u = o[a], d = s[a], f = c[a], p = d - l, m = 2 * l - 5 * u + 4 * d - f, h = 3 * u - l - 3 * d + f, g = a === 0 ? r : i;
			for (let n = 0; n < t; n++) {
				let r = n / t, i = r * r, a = r * r * r;
				g[e * t + n] = .5 * (2 * u + p * r + m * i + h * a);
			}
		}
	}
	return [r, i];
}
function _t(e, t, n) {
	let r = new Float64Array(e.length), i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		for (; i + 1 < t.length && t[i + 1] <= o;) i++;
		if (i === t.length - 1 || t[i] === o) r[a] = n[i];
		else {
			let e = (n[i + 1] - n[i]) / (t[i + 1] - t[i]);
			r[a] = e * (o - t[i]) + n[i];
		}
	}
	return r;
}
function vt(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(ce(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [_t(u, o, i), _t(u, o, a)];
}
function yt(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = w(a - n, r), s = w(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function bt(e, t, n = [], r = 0, i = !1, a = "") {
	let [o, s] = vt(...gt(e, M.splineSamples), M.spacing), c = o.length, l = new Float64Array(c), u = new Float64Array(c), d = new Float64Array(c), f = new Float64Array(c), p = new Float64Array(c);
	for (let e = 0; e < c; e++) {
		let t = o[w(e + 1, c)] - o[w(e - 1, c)], n = s[w(e + 1, c)] - s[w(e - 1, c)], r = E(t, n);
		l[e] = t / r, u[e] = n / r, d[e] = -u[e], f[e] = l[e], e > 0 && (p[e] = p[e - 1] + E(o[e] - o[e - 1], s[e] - s[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		apron: r,
		ice: i,
		floor: a,
		finish: 0,
		centreX: o,
		centreY: s,
		tangentX: l,
		tangentY: u,
		normalX: d,
		normalY: f,
		distance: p,
		curvature: yt(o, s, M.bendWindow),
		length: p[c - 1] + E(o[0] - o[c - 1], s[0] - s[c - 1])
	};
}
function xt(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = M.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / M.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && E(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function St(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -M.searchWindow; e <= M.searchWindow; e++) c(w(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function Ct(e, t, n) {
	let r = A(t.heading), i = k(t.heading), a = M.carLength / 2, o = M.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = St(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron || wt(e, s.along);
	});
}
function wt(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function Tt(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function Et(e, t, n) {
	return t === 0 ? [e * A(n), e * k(n)] : [(k(n + t * e) - k(n)) / t, (A(n) - A(n + t * e)) / t];
}
function Dt(e, t, n, r, i) {
	let a = [e], o = [0];
	for (let [e, n, r] of t) a.push(Math.abs(e) * n, r), o.push(Math.sign(e) / n, 0);
	a.push(n + r), o.push(0);
	let s = [], c = [], l = [], u = [], d = 0, f = 0, p = 0, m = 0;
	for (let e = 0; e < a.length; e++) {
		s.push(d), c.push(f), l.push(p), u.push(m);
		let [t, n] = Et(a[e], o[e], f);
		p += t, m += n, d += a[e], f += a[e] * o[e];
	}
	let h = s[s.length - 1] + n, g = Math.ceil(d / M.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), ee = new Float64Array(g), x = new Float64Array(g), S = new Float64Array(g), te = new Float64Array(g), C = 0;
	for (let e = 0; e < g; e++) {
		let t = e * M.spacing;
		for (; C + 1 < s.length && s[C + 1] <= t;) C++;
		let n = t - s[C], [r, i] = Et(n, o[C], c[C]), a = c[C] + n * o[C];
		_[e] = l[C] + r, v[e] = u[C] + i, y[e] = A(a), b[e] = k(a), ee[e] = -b[e], x[e] = y[e], S[e] = t, te[e] = o[C];
	}
	return {
		control: [],
		width: i,
		dirt: [],
		apron: 0,
		ice: !0,
		floor: "",
		finish: h,
		centreX: _,
		centreY: v,
		tangentX: y,
		tangentY: b,
		normalX: ee,
		normalY: x,
		distance: S,
		curvature: te,
		length: S[g - 1] + S[1]
	};
}
// src/race/generate.ts
var Ot = D.generate.levels;
function kt(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * A(e), o[t] * k(e)]);
}
function At(e, t, n) {
	let r = e, i = bt(r, t);
	for (let e = 0; e < D.generate.easeRounds; e++) {
		let e = /* @__PURE__ */ new Set();
		if (i.curvature.forEach((t, a) => {
			if (Math.abs(t) <= 1 / n) return;
			let o = 0, s = 1e400;
			r.forEach(([e, t], n) => {
				let r = i.centreX[a] - e, c = i.centreY[a] - t, l = r * r + c * c;
				l < s && (s = l, o = n);
			}), e.add(o);
		}), e.size === 0) break;
		let a = r.length, o = r;
		r = o.map((t, n) => {
			if (!e.has(n)) return t;
			let r = o[(n - 1 + a) % a], i = o[(n + 1) % a], s = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2, l = D.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), i = bt(r, t);
	}
	return i;
}
function jt(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function Mt(e, t) {
	let n = Ot[t], r = new ht(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = At(kt(r, n), n.width, n.minBendRadius);
		if (xt(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: jt(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Nt() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: bt(e.control, Ot[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var Pt = [[0, 1]];
function Ft(e) {
	return e.kind === "dirt" ? Pt : e.kind === "road" ? e.dirt : [];
}
function It() {
	return D.circuits.map((e) => ({
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: bt(e.control, Ot[e.level].width, Ft(e), 0, !1, e.kind === "sand" ? "sand" : "")
	}));
}
// src/race/ice.ts
var Lt = D.ice;
function Rt() {
	return Lt.tracks.map((e) => ({
		name: e.name,
		track: bt(e.control, Lt.width, [], 0, !0)
	}));
}
function zt() {
	return Lt.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: Dt(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var N = D.cones;
function Bt(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + E(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(ce(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [_t(u, s, a), _t(u, s, o)];
}
function Vt(e, t) {
	let [n, r] = Bt(e, 1, t), [i, a] = Bt(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Ht(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = A(n.heading), o = k(n.heading);
	return Math.abs(r * a + i * o) <= M.carLength / 2 + N.coneRadius && Math.abs(-r * o + i * a) <= M.carWidth / 2 + N.coneRadius;
}
function Ut(e, t, n) {
	let r = [], i = M.carLength / 2 + M.carWidth / 2 + N.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Ht(e, a, n) && r.push(a));
	return r;
}
function Wt() {
	return N.lots.map(({ name: e, width: t, minBendRadius: n, control: r, floor: i }) => {
		let a = bt(r, t, [], N.apron, !1, i), [o, s] = Vt(a, N.coneGap);
		return {
			name: e,
			track: a,
			minBendRadius: n,
			conesX: o,
			conesY: s
		};
	});
}
function Gt(e, t) {
	let n = Math.sign(t);
	return [n * (k(e + t) - k(e)), n * (A(e) - A(e + t))];
}
function Kt(e, t, n, r, i) {
	let a = n.length, o = n.map((e, t) => Math.min(Math.max(e, r[t]), i[t])), s = Array(a).fill(!0), c = () => {
		let n = 0, r = 0;
		for (let i = 0; i < a; i++) n += e[i] * o[i], r += t[i] * o[i];
		return [n, r];
	};
	for (let n = 0; n < a; n++) {
		if (s.filter(Boolean).length < 2) return;
		let n = 0, l = 0, u = 0;
		for (let r = 0; r < a; r++) s[r] && (n += e[r] * e[r], l += e[r] * t[r], u += t[r] * t[r]);
		let [d, f] = c(), p = n * u - l * l, m = (u * d - l * f) / p, h = (n * f - l * d) / p;
		for (let n = 0; n < a; n++) s[n] && (o[n] = o[n] - (e[n] * m + t[n] * h));
		let g = !1;
		for (let e = 0; e < a; e++) (o[e] < r[e] - 1e-9 || o[e] > i[e] + 1e-9) && (g = !0, s[e] = !1, o[e] = Math.min(Math.max(o[e], r[e]), i[e]));
		if (!g) break;
	}
	let [l, u] = c(), d = o.every((e, t) => e >= r[t] - 1e-9 && e <= i[t] + 1e-9);
	return nt(l, u) < 1e-6 && d ? o : void 0;
}
function qt(e, t) {
	let n = t.corners[0] + e.below(t.corners[1] - t.corners[0] + 1), r = t.rights[0] + e.below(t.rights[1] - t.rights[0] + 1), i = [];
	for (let a = 0; a < n; a++) i.push(a < r ? -e.between(t.right[0], t.right[1]) : e.between(t.left[0], t.left[1]));
	for (let t = n - 1; t > 0; t--) {
		let n = e.below(t + 1);
		[i[t], i[n]] = [i[n], i[t]];
	}
	let a = 360, o = 0;
	for (let e of i) e < 0 ? a += -e : o += e;
	let s = i.map((e) => (e > 0 ? e * a / o : e) * (Math.PI / 180)), c = i.map(() => e.between(t.radius[0], t.radius[1])), l = i.map(() => e.between(t.gap[0], t.gap[1]));
	if (Math.max(...s) * 180 / Math.PI > t.mostLeft) return;
	let u = [], d = 0;
	for (let e of s) u.push(d), d += e;
	let f = [], p = [];
	s.forEach((e, t) => {
		let [n, r] = Gt(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(A(u[t] + e)), p.push(k(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = Kt(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Gt(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Gt(i, e);
		_ += a * c, v += a * l;
		let d = A(i + e), f = k(i + e);
		s = Math.floor(o / t.step);
		for (let e = 0; e < s; e++) g.push([_ + d * o * e / s, v + f * o * e / s]);
		_ += d * o, v += f * o;
	});
	let y = 0, b = 0;
	for (let [e, t] of g) y += e, b += t;
	y /= g.length, b /= g.length;
	let ee = 0, x = 0, S = 0;
	for (let [e, t] of g) {
		let n = e - y, r = t - b;
		ee += n * r, x += n * n, S += r * r;
	}
	let te = g.length, C = .5 * Ge(2 * ee / te, x / te - S / te), ne = A(C), re = k(C), ie = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [ne * n + re * r, ne * r - re * n];
	}), ae = 0;
	return ie.forEach(([, e], t) => {
		e < ie[ae][1] && (ae = t);
	}), [...ie.slice(ae), ...ie.slice(0, ae)];
}
function Jt(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function Yt(e, t, n, r) {
	let i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = 1e400;
		for (let i = 0; i < n.length; i++) {
			let s = e[a] - n[i], c = t[a] - r[i], l = s * s + c * c;
			l < o && (o = l);
		}
		i += Math.sqrt(o);
	}
	return i / e.length;
}
function Xt(e, t = N.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, Yt(n, r, s, c));
	};
	for (let e = t.leastTurn; e <= 360 - t.leastTurn + 1e-9; e += t.step) {
		let t = e * Math.PI / 180;
		s(A(t), -k(t), k(t), A(t));
	}
	for (let e = 0; e < 180; e += t.step) {
		let t = 2 * e * Math.PI / 180;
		s(A(t), k(t), k(t), -A(t));
	}
	return o;
}
function Zt(e, t = N.bends) {
	let n = e.curvature, r = n.length, i = e.distance[1], a = 1 / t.quietRadius, o = (e) => {
		let t = n[e % r];
		return t > a ? 1 : t < -a ? -1 : 0;
	}, s = 0;
	for (; s < r && o(s) !== 0;) s++;
	s === r && (s = 0);
	let c = [];
	for (let e = 0; e < r; e++) {
		let n = o(s + e);
		if (n === 0) continue;
		let r = c[c.length - 1];
		r !== void 0 && r[0] === n && (e - r[2] - 1) * i < t.merge ? r[2] = e : c.push([
			n,
			e,
			e
		]);
	}
	if (c.length > 1) {
		let e = c[0], n = c[c.length - 1];
		e[0] === n[0] && (r - n[2] - 1 + e[1]) * i < t.merge && (c.pop(), c[0] = [
			n[0],
			n[1],
			e[2] + r
		]);
	}
	let l = [];
	for (let [, e, a] of c) {
		let o = 0;
		for (let t = e; t <= a; t++) o += n[(s + t) % r];
		let c = Math.abs(o * i) * 180 / Math.PI, u = (a - e + 1) * i;
		c > t.ignore && (c < t.leastTurn || u < t.leastLength) && l.push([c, u]);
	}
	return l;
}
function Qt(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || Jt(e, t.straightRadius) > t.mostStraight || Zt(e).length > 0 || xt(e, t.minBendRadius).length > 0 ? !1 : Xt(e) >= N.symmetry.leastGap;
}
function $t(e) {
	let t = N.random, n = new ht(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = qt(n, t);
		if (i === void 0) continue;
		let a = bt(i, r, [], N.apron);
		if (Qt(a, t)) {
			let [n, r] = Vt(a, N.coneGap);
			return {
				name: `Random lot ${e}`,
				track: a,
				minBendRadius: t.minBendRadius,
				conesX: n,
				conesY: r
			};
		}
	}
	throw Error(`No random lot from seed ${e} in ${t.maxAttempts} attempts`);
}
// src/race/surface.ts
var en = D.surface, tn = [
	en.asphalt,
	en.dirt,
	en.grass,
	en.ice,
	en.snow,
	en.sand,
	en.softSand,
	en.concrete
];
function nn(e, t) {
	let n = w(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function rn(e, t) {
	return e.ice ? en.ice.grip : e.floor === "sand" ? en.sand.grip : e.floor === "concrete" ? en.concrete.grip : nn(e, t) ? en.dirt.grip : en.asphalt.grip;
}
function an(e, t) {
	let n = Math.abs(t.offset) > e.width / 2 || wt(e, t.along);
	return e.ice ? n ? 4 : 3 : e.floor === "sand" ? n ? 6 : 5 : e.apron > 0 ? e.floor === "concrete" ? 7 : 0 : n ? 2 : +!!nn(e, t.along);
}
function on(e, t, n, r) {
	let [i, a, o, s] = pt(t), c = tn[an(e, St(e, i, a, n))], l = tn[an(e, St(e, o, s, n))];
	return {
		frontGrip: c.grip * r,
		rearGrip: l.grip * r,
		rolling: (c.rolling + l.rolling) / 2,
		traction: (l.traction ?? l.grip) * r,
		ice: +!!l.ice,
		plough: (c.plough + l.plough) / 2
	};
}
// src/race/driftScore.ts
var sn = D.driftScore;
function cn() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function ln(e) {
	return it(e) > sn.driftingShare && Math.abs(e.vx) > sn.minSpeed;
}
function un(e) {
	return Math.min(1 + Math.floor(e * j.dt / sn.stepSeconds), sn.most);
}
function dn(e, t) {
	return !t && e.run > 0 && e.lapse < sn.switchSeconds / j.dt;
}
function fn(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + sn.rate * j.dt * un(t)
		};
	}
	return dn(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function pn(e, t) {
	return e - t;
}
// src/race/observe.ts
var mn = D.observe, hn = 7 + mn.rayAngles.length + mn.bendsAhead.length + 3;
function gn(e, t, n) {
	return w(t + ce(n / e.distance[1]), e.centreX.length);
}
function _n(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = w(t.sample + n, a);
		for (let [t, n] of [[0, 1], [1, -1]]) c[t].push(e.centreX[r] + n * s * e.normalX[r]), l[t].push(e.centreY[r] + n * s * e.normalY[r]);
	}
	return n.map((e) => {
		let t = A(i.heading + e), n = k(i.heading + e), a = 1e400;
		for (let e = 0; e < 2; e++) {
			let r = c[e], o = l[e];
			for (let e = 0; e + 1 < r.length; e++) {
				let s = r[e + 1] - r[e], c = o[e + 1] - o[e], l = t * c - n * s;
				if (l === 0) continue;
				let u = r[e] - i.x, d = o[e] - i.y, f = (u * c - d * s) / l, p = (u * n - d * t) / l;
				f >= 0 && p >= 0 && p <= 1 && (a = Math.min(a, f));
			}
		}
		return Math.min(r, a);
	});
}
function vn(e, t, n) {
	let { car: r } = t, i = St(e, r.x, r.y, t.sample), a = Ge(e.tangentY[i.sample], e.tangentX[i.sample]), o = w(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / mn.speedScale,
		r.vy / mn.sideSpeedScale,
		r.yawRate / mn.yawRateScale,
		mt(r),
		r.steer / j.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = _n(e, t, mn.rayAngles, mn.rayLength).map((e) => e / mn.rayLength), l = mn.bendsAhead.map((n) => e.curvature[gn(e, t.sample, n)] * mn.bendScale), u = on(e, r, t.sample, n), d = rn(e, e.distance[gn(e, t.sample, mn.gripAhead)]);
	return Float64Array.from([
		...s,
		...c,
		...l,
		u.frontGrip,
		u.rearGrip,
		n * d
	]);
}
// src/race/network.ts
var yn = 3;
function bn(e, t) {
	let n = [
		hn,
		...t,
		yn
	], r = new DataView(e), i = n.slice(1).reduce((e, t, r) => e + n[r] * t + t, 0);
	if (e.byteLength !== 4 * i) throw Error(`A driver of sizes ${n.join(", ")} needs ${4 * i} bytes, not ${e.byteLength}.`);
	let a = 0, o = (e) => {
		let t = new Float64Array(e);
		for (let n = 0; n < e; n++, a += 4) t[n] = r.getFloat32(a, !0);
		return t;
	};
	return { layers: n.slice(1).map((e, t) => {
		let r = n[t];
		return {
			inputs: r,
			outputs: e,
			weights: o(r * e),
			biases: o(e)
		};
	}) };
}
function xn(e, t) {
	let n = t;
	return e.layers.forEach((t, r) => {
		let i = new Float64Array(t.outputs);
		for (let a = 0; a < t.outputs; a++) {
			let o = 0, s = a * t.inputs;
			for (let e = 0; e < t.inputs; e++) o += t.weights[s + e] * n[e];
			o += t.biases[a], i[a] = r < e.layers.length - 1 ? tt(o) : o;
		}
		n = i;
	}), n;
}
function Sn(e) {
	return {
		steer: T(e[0], -1, 1),
		throttle: T(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Cn(e, t, n, r) {
	return Sn(xn(e, vn(t, n, r)));
}
function wn(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = Cn(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Tn = 2e4;
function En(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Tn)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Dn(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var On = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = En(n);
	}
	has(e) {
		return this.won.has(e);
	}
	countWhere(e) {
		return [...this.won].filter(e).length;
	}
	count(e) {
		return e.filter((e) => this.won.has(e.id)).length;
	}
	forget(e) {
		let t = [...this.won].filter(e);
		for (let e of t) this.won.delete(e);
		return t.length > 0 && this.save(), t.length;
	}
	award(e) {
		return !this.won.has(e) && (this.won.add(e), this.save(), !0);
	}
	save() {
		try {
			this.storage?.setItem(this.key, JSON.stringify([...this.won]));
		} catch {}
	}
}, kn = "http://www.w3.org/2000/svg", An = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function jn(e) {
	let t = e.createElementNS(kn, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(kn, "path");
	return n.setAttribute("d", An), t.append(n), t;
}
// src/race/control.ts
var Mn = D.control, Nn = Mn.ice;
function Pn(e) {
	return w(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Fn(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(Mn.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = w(t + s, r), c = rn(e, e.distance[a]) * n * j.grip * j.gravity * Mn.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * Mn.brakeDecel * (s * i)));
	}
	return o;
}
function In(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(Nn.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = w(t + o, n), s = Math.sqrt(Nn.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * Nn.brakeDecel * (o * r)));
	}
	return a;
}
function Ln(e, t) {
	let n = t.car, r = e.centreX.length, i = nt(n.vx, n.vy), a = T(Nn.lookaheadTime * i, Nn.lookaheadMin, Nn.lookaheadMax), o = w(t.sample + ce(a / e.distance[1]), r), s = n.heading + Ge(n.vy, n.vx), c = Pn(Ge(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = T(Nn.aimGain * c, -Nn.mostAngle, Nn.mostAngle), u = Pn(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < Nn.straight, p = Math.abs(d) > Nn.releaseBand || Math.abs(u) < Nn.straight;
	return {
		steer: f ? T(Nn.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: T(Nn.speedGain * (In(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function Rn(e, t, n) {
	if (e.ice) return Ln(e, t);
	let r = t.car, i = e.centreX.length, a = T(Mn.lookaheadTime * Math.abs(r.vx), Mn.lookaheadMin, Mn.lookaheadMax), o = w(t.sample + ce(a / e.distance[1]), i), s = r.heading + mt(r), c = Pn(Ge(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = He(2 * (j.cgToFront + j.cgToRear) * k(c) / a), u = St(e, r.x, r.y, t.sample).offset, d = r.vx / j.steerSpeed, f = T(l / (j.maxSteer / (1 + d * d)) - Mn.offsetGain * u, -1, 1), p = T(Mn.speedGain * (Fn(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(mt(r)) > Mn.slideSlip && (p = Math.min(p, Mn.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function zn(e) {
	let t = Ge(e.tangentY[0], e.tangentX[0]);
	return {
		car: rt(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Bn(e) {
	return e.lapSteps >= 0;
}
function Vn(e) {
	return !Bn(e) && !e.disqualified;
}
function Hn(e, t, n) {
	return w(n - t + e.length / 2, e.length) - e.length / 2;
}
function Un(e, t, n, r, i = 1) {
	let a = ft(t.car, n, on(e, t.car, t.sample, r)), o = St(e, a.x, a.y, t.sample), s = Vn(t), c = s ? t.progress + Hn(e, t.along, o.along) : t.progress, l = t.disqualified || s && Ct(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= Tt(e, i);
	return {
		car: a,
		sample: o.sample,
		along: o.along,
		progress: c,
		steps: u,
		disqualified: l,
		lapSteps: d ? u : t.lapSteps
	};
}
// src/drift/together/runLog.ts
var Wn = Math.round(1 / D.car.dt), Gn = 127, Kn = Math.round(900 / D.car.dt);
function qn(e) {
	let t = (e) => Math.max(-127, Math.min(Gn, Math.round(e * Gn))) / Gn;
	return {
		steer: t(e.steer),
		throttle: t(e.throttle),
		handbrake: +(e.handbrake >= .5)
	};
}
function Jn() {
	return {
		inputs: [],
		checks: []
	};
}
function Yn(e, t = 0x811c9dc5) {
	let n = t;
	for (let t of e) n = Math.imul(n ^ t, 16777619) >>> 0;
	return n;
}
function Xn(e) {
	return Yn(new Uint8Array(Float64Array.from(e).buffer));
}
function Zn(e) {
	let t = e.car;
	return Xn([
		t.x,
		t.y,
		t.heading,
		t.vx,
		t.vy,
		t.yawRate,
		t.steer,
		e.progress
	]);
}
var Qn = (e) => e.toString(16).padStart(8, "0"), $n = Qn(Yn(new TextEncoder().encode(JSON.stringify(D))));
function er(e) {
	return Qn(Xn([
		...e.centreX,
		...e.centreY,
		e.width,
		e.length,
		e.finish
	]));
}
function tr(e, t, n, r) {
	e.inputs.push(Math.round(t.steer * Gn), Math.round(t.throttle * Gn), t.handbrake), (n.steps % Wn === 0 || r) && e.checks.push(Zn(n));
}
function nr(e) {
	return Math.floor(e / Wn) + (e % Wn === 0 ? 0 : 1);
}
function rr(e, t) {
	return {
		steer: e.inputs[3 * t] / Gn,
		throttle: e.inputs[3 * t + 1] / Gn,
		handbrake: e.inputs[3 * t + 2]
	};
}
function ir(e) {
	return e.inputs.length / 3;
}
function ar(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = 1;
		for (; r < 65535 && n + 3 * r < e.length && e[n + 3 * r] === e[n] && e[n + 3 * r + 1] === e[n + 1] && e[n + 3 * r + 2] === e[n + 2];) r += 1;
		t.push(r >> 8, r & 255, e[n] & 255, e[n + 1] & 255, e[n + 2] & 255), n += 3 * r;
	}
	return Uint8Array.from(t);
}
function or(e, t) {
	if (e.length % 5 != 0) return;
	let n = 0;
	for (let t = 0; t < e.length; t += 5) n += e[t] << 8 | e[t + 1];
	if (n > t) return;
	let r = new Int8Array(3 * n), i = new Int8Array(e.buffer, e.byteOffset, e.byteLength), a = 0;
	for (let t = 0; t < e.length; t += 5) {
		let n = e[t] << 8 | e[t + 1], o = i[t + 2], s = i[t + 3], c = i[t + 4];
		if (n === 0 || Math.abs(o) > Gn || Math.abs(s) > Gn || c !== 0 && c !== 1) return;
		for (let e = 0; e < n; e++, a += 3) r[a] = o, r[a + 1] = s, r[a + 2] = c;
	}
	return r;
}
function sr(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function cr(e) {
	if (/^[A-Za-z0-9_-]*$/.test(e)) try {
		return Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0));
	} catch {
		return;
	}
}
var lr = "drift-racers run log", ur = 1;
function dr(e) {
	return JSON.stringify(fr(e));
}
function fr(e) {
	let t = new Uint8Array(4 * e.checks.length), n = new DataView(t.buffer);
	return e.checks.forEach((e, t) => n.setUint32(4 * t, e)), {
		kind: lr,
		version: ur,
		track: e.track,
		seed: e.seed,
		wet: e.wet,
		drift: e.drift,
		laps: e.laps,
		build: e.build,
		physics: e.physics,
		shape: e.shape,
		steps: ir(e),
		finish: e.finish ?? null,
		result: e.result ?? null,
		inputs: sr(ar(e.inputs)),
		checks: sr(t)
	};
}
var pr = (e) => typeof e == "object" && !!e && !Array.isArray(e), mr = (e, t, n) => typeof e == "number" && Number.isInteger(e) && e >= t && e <= n, hr = (e, t) => typeof e == "string" && e.length <= 80 && t.test(e);
function gr(e) {
	if (e.length > 2e5) return "The file is too large to be a run log.";
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "The file is not a run log.";
	}
	return _r(t);
}
function _r(e) {
	if (!pr(e) || e.kind !== lr) return "The file is not a run log.";
	if (e.version !== ur) return "The run log is from a version of the game this one cannot read.";
	let { track: t, seed: n, wet: r, drift: i, laps: a, build: o, physics: s, shape: c, steps: l, finish: u, result: d, inputs: f, checks: p } = e;
	if (!(hr(t, /^[a-z]+:[\p{L}\p{N} '’.,&()-]+$/u) && mr(n, 0, 1e6) && typeof r == "boolean" && typeof i == "boolean" && mr(a, 1, 5) && hr(o, /^[\w.-]+$/) && hr(s, /^[0-9a-f]{8}$/) && hr(c, /^[0-9a-f]{8}$/) && mr(l, 1, Kn) && (u === null || mr(u, 1, l)) && (d === null || typeof d == "number" && Number.isFinite(d) && d > 0) && u === null == (d === null) && typeof f == "string" && typeof p == "string")) return "The run log is damaged.";
	let m = cr(f), h = m === void 0 ? void 0 : or(m, Kn), g = cr(p);
	if (h === void 0 || h.length !== 3 * l || g === void 0 || g.length !== 4 * nr(l)) return "The run log is damaged.";
	let _ = new DataView(g.buffer, g.byteOffset, g.byteLength);
	return {
		track: t,
		seed: n,
		wet: r,
		drift: i,
		laps: a,
		build: o,
		physics: s,
		shape: c,
		inputs: h,
		checks: Uint32Array.from({ length: nr(l) }, (e, t) => _.getUint32(4 * t)),
		finish: u ?? void 0,
		result: d ?? void 0
	};
}
var vr = [
	1,
	2,
	3,
	5
], yr = .7, br = .5, xr = 8e3, Sr = (() => {
	let e = M.carLength * .3, t = M.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), Cr = Math.tan(Math.PI / (2 * j.tyreShape)) / j.tyreStiffness;
function wr(e, t, n = Rn, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: zn(e),
		ghost: zn(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: Sr.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: cn(),
		ghostDrift: cn(),
		recorder: Jn()
	};
}
function P(e, t = 1) {
	return Bn(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * j.dt >= 180 * t ? "out of time" : "racing";
}
function Tr(e) {
	return P(e.you, e.laps) !== "racing" && P(e.ghost, e.laps) !== "racing";
}
function Er(e) {
	return ln(e.car) && Vn(e);
}
function Dr(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > sn.minSpeed, i = Er(e.you), a = i || dn(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), j.minSlipSpeed), s = Math.atan2(n.vy + j.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > Cr;
	return [
		c,
		c,
		a,
		a
	];
}
function Or(e, t) {
	let n = P(e.you, e.laps) === "racing" ? Dr(e, t) : Sr.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = Sr[t], s = r.x + n * i - o * a, c = r.y + n * a + o * i, l = e[e.length - 1];
			if (l !== void 0 && !l.gap && Math.hypot(s - l.x, c - l.y) < br) return;
			e.push({
				x: s,
				y: c,
				gap: !1
			}), e.length > xr && e.splice(0, e.length - xr);
			return;
		}
		let o = e[e.length - 1];
		o !== void 0 && !o.gap && e.push({
			x: o.x,
			y: o.y,
			gap: !0
		});
	});
}
function kr(e, t) {
	Or(e, t);
	let n = Er(e.you) && P(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = fn(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = fn(e.ghostDrift, Er(e.ghost) && P(e.ghost, e.laps) === "racing");
}
function Ar(e) {
	return e.reduce((e, t) => e + t, 0);
}
function jr(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = N.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = N.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * N.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function Mr(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - N.knock.friction * j.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * j.dt, t.y += t.vy * j.dt, t.angle += t.launch > 0 ? t.spin * n * j.dt / t.launch : 0;
	}
}
function Nr(e) {
	let t = e.lot;
	if (t !== void 0) {
		Mr(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (P(n, e.laps) === "racing") for (let a of Ut(t, r, n.car)) r[a] = 1, i && e.flights.set(a, jr(n, t.conesX[a], t.conesY[a]));
	}
}
function Pr(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = qn(t), s = P(e.you, i) === "racing", c = P(e.you, i) === "out of time" || Bn(e.you) ? a : o;
	e.you = Un(n, e.you, c, r, i), s && tr(e.recorder, o, e.you, P(e.you, i) !== "racing");
	let l = Vn(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Un(n, e.ghost, l, r, i), e.steps += 1, kr(e, c), Nr(e);
}
function Fr(e) {
	return e.steps * j.dt;
}
function Ir(e) {
	return Bn(e) ? e.lapSteps * j.dt : void 0;
}
function Lr(e, t) {
	return Math.min(Math.max(t.progress / Tt(e.track, e.laps), 0), 1);
}
function Rr(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function zr(e, t, n, r = 0) {
	let i = Ir(e);
	if (i !== void 0) return (n ? pn(i, t.bonus) : i) + r * N.penalty;
}
function Br(e, t) {
	return zr(e.you, e.yourDrift, t, Ar(e.yourCones));
}
function Vr(e, t) {
	return zr(e.ghost, e.ghostDrift, t, Ar(e.ghostCones));
}
function Hr(e, t) {
	let n = Br(e, t);
	if (n === void 0) return !1;
	if (P(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * j.dt + Ar(e.ghostCones) * N.penalty;
		return !t && n < r;
	}
	let r = Vr(e, t);
	return r === void 0 || n < r;
}
function Ur(e, t, n = !1, r = Rn, i = 1, a = void 0) {
	let o = wr(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; P(o.ghost, i) === "racing";) Pr(o, s);
	return Vr(o, n);
}
function Wr(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + w(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Gr() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Kr(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function qr(e) {
	switch (e) {
		case "ArrowLeft":
		case "KeyA": return "left";
		case "ArrowRight":
		case "KeyD": return "right";
		case "ArrowUp":
		case "KeyW": return "gas";
		case "ArrowDown":
		case "KeyS": return "brake";
		case "Space": return "handbrake";
		default: return;
	}
}
function Jr(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var Yr = [
	"ppo",
	"imitation",
	"rule"
], Xr = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
}, Zr = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
};
function Qr(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo-race", "ppo-all"] : [e];
}
function $r(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of Yr.slice(Yr.indexOf(r))) {
		let r = Qr(c, n), l = r.length === 0 ? [Rn] : r.map((e) => i[e]), u = !1, d;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Ur(e, t, n, r, a, o);
			if (c === "rule") return {
				name: c,
				driver: r,
				lap: i,
				offTrack: s
			};
			i !== void 0 && (d === void 0 || !n && d.lap !== void 0 && i < d.lap) && (d = {
				name: c,
				driver: r,
				lap: i,
				offTrack: s
			});
		}
		if (d !== void 0) return d;
		u && l.every((e) => e !== void 0) && s.push(c);
	}
	throw Error("The rule driver is always last, so a ghost is always picked.");
}
function ei(e, t, n, r) {
	return r ? {
		shown: "rule",
		offered: ["rule"]
	} : {
		shown: n.includes(e) ? t : e,
		offered: Yr.filter((e) => !n.includes(e))
	};
}
// src/drift/offTrack.ts
var ti = {
	"made:Teardrop|drift-wet": ["ppo"],
	"made:Kidney|drift-wet": ["ppo"],
	"made:Dogleg|drift-wet": ["ppo"],
	"made:Saddle|wet": ["imitation"],
	"made:Saddle|drift": ["ppo"],
	"made:Saddle|drift-wet": ["ppo", "imitation"],
	"made:Switchback|drift": ["ppo"],
	"made:Switchback|drift-wet": ["ppo"],
	"made:Crown|drift-wet": ["ppo"],
	"made:Fishhook|dry": ["imitation"],
	"made:Fishhook|wet": ["imitation"],
	"made:Fishhook|drift": ["ppo", "imitation"],
	"made:Fishhook|drift-wet": ["ppo", "imitation"],
	"made:Paperclip|dry": ["imitation"],
	"made:Paperclip|wet": ["imitation"],
	"made:Paperclip|drift": ["ppo", "imitation"],
	"made:Paperclip|drift-wet": ["ppo", "imitation"],
	"made:Thistle|wet": ["imitation"],
	"made:Thistle|drift": ["ppo"],
	"made:Thistle|drift-wet": ["ppo", "imitation"],
	"made:Ivy Gate|dry": ["imitation"],
	"made:Ivy Gate|wet": ["imitation"],
	"made:Ivy Gate|drift": ["ppo", "imitation"],
	"made:Ivy Gate|drift-wet": ["ppo", "imitation"],
	"road:Pebble Cove|drift": ["ppo"],
	"road:Pebble Cove|drift-wet": ["ppo"],
	"road:Rook Hill|dry": ["imitation"],
	"road:Rook Hill|wet": ["imitation"],
	"road:Rook Hill|drift": ["ppo", "imitation"],
	"road:Rook Hill|drift-wet": ["ppo", "imitation"],
	"road:Wren Quarry|dry": ["imitation"],
	"road:Wren Quarry|wet": ["imitation"],
	"road:Wren Quarry|drift": ["ppo", "imitation"],
	"road:Wren Quarry|drift-wet": ["ppo", "imitation"],
	"circuit:Larkfield|dry": ["imitation"],
	"circuit:Larkfield|wet": ["imitation"],
	"circuit:Larkfield|drift": ["ppo", "imitation"],
	"circuit:Larkfield|drift-wet": ["ppo", "imitation"],
	"circuit:Kestrel Ring|dry": ["imitation"],
	"circuit:Kestrel Ring|wet": ["imitation"],
	"circuit:Kestrel Ring|drift": ["ppo", "imitation"],
	"circuit:Kestrel Ring|drift-wet": ["ppo", "imitation"],
	"circuit:Hollin Ridge|dry": ["imitation"],
	"circuit:Hollin Ridge|wet": ["imitation"],
	"circuit:Hollin Ridge|drift": ["ppo", "imitation"],
	"circuit:Hollin Ridge|drift-wet": ["ppo", "imitation"],
	"circuit:Saltmarsh|dry": ["imitation"],
	"circuit:Saltmarsh|wet": ["imitation"],
	"circuit:Saltmarsh|drift": ["ppo", "imitation"],
	"circuit:Saltmarsh|drift-wet": ["ppo", "imitation"],
	"circuit:Marrow Point|drift": ["ppo"],
	"circuit:Marrow Point|drift-wet": ["ppo"],
	"circuit:Copper Vale|wet": ["imitation"],
	"circuit:Copper Vale|drift": ["ppo"],
	"circuit:Copper Vale|drift-wet": ["ppo", "imitation"],
	"circuit:Tallow Bend|drift": ["ppo"],
	"circuit:Tallow Bend|drift-wet": ["ppo"],
	"circuit:Glasswick|dry": ["imitation"],
	"circuit:Glasswick|wet": ["imitation"],
	"circuit:Glasswick|drift": ["ppo", "imitation"],
	"circuit:Glasswick|drift-wet": ["ppo", "imitation"],
	"dirt:Haybarn|drift": ["ppo"],
	"dirt:Haybarn|drift-wet": ["ppo"],
	"dirt:Clay Pits|dry": ["imitation"],
	"dirt:Clay Pits|wet": ["imitation"],
	"dirt:Clay Pits|drift": ["ppo", "imitation"],
	"dirt:Clay Pits|drift-wet": ["ppo", "imitation"],
	"dirt:Mudlark Woods|dry": ["imitation"],
	"dirt:Mudlark Woods|wet": ["imitation"],
	"dirt:Mudlark Woods|drift": ["ppo", "imitation"],
	"dirt:Mudlark Woods|drift-wet": ["ppo", "imitation"],
	"dirt:Badger Sett|dry": ["imitation"],
	"dirt:Badger Sett|wet": ["imitation"],
	"dirt:Badger Sett|drift": ["ppo", "imitation"],
	"dirt:Badger Sett|drift-wet": ["ppo", "imitation"],
	"dirt:Stubble Field|wet": ["imitation"],
	"dirt:Stubble Field|drift": ["ppo"],
	"dirt:Stubble Field|drift-wet": ["ppo", "imitation"],
	"dirt:Peat Moss|dry": ["imitation"],
	"dirt:Peat Moss|wet": ["imitation"],
	"dirt:Peat Moss|drift": ["ppo", "imitation"],
	"dirt:Peat Moss|drift-wet": ["ppo", "imitation"],
	"dirt:Hogback|dry": ["imitation"],
	"dirt:Hogback|wet": ["imitation"],
	"dirt:Hogback|drift": ["ppo", "imitation"],
	"dirt:Hogback|drift-wet": ["ppo", "imitation"],
	"dirt:Bracken Gully|dry": ["imitation"],
	"dirt:Bracken Gully|wet": ["imitation"],
	"dirt:Bracken Gully|drift": ["ppo", "imitation"],
	"dirt:Bracken Gully|drift-wet": ["ppo", "imitation"],
	"lot:Loading Dock|wet": ["imitation"],
	"lot:Loading Dock|drift": ["ppo"],
	"lot:Loading Dock|drift-wet": ["ppo", "imitation"],
	"lot:Ferry Queue|drift": ["ppo"],
	"lot:Ferry Queue|drift-wet": ["ppo"],
	"lot:Laundry Row|drift-wet": ["ppo"],
	"lot:Market Square|drift": ["ppo"],
	"lot:Market Square|drift-wet": ["ppo"],
	"lot:Switchback Yard|drift": ["ppo"],
	"lot:Switchback Yard|drift-wet": ["ppo"],
	"lot:Tram Turn|drift": ["ppo"],
	"lot:Tram Turn|drift-wet": ["ppo"],
	"lot:Bramble Court|drift": ["ppo"],
	"lot:Bramble Court|drift-wet": ["ppo"],
	"lot:Gull Lane|drift": ["ppo"],
	"lot:Gull Lane|drift-wet": ["ppo"],
	"lot:Harbour Hook|drift": ["ppo"],
	"lot:Harbour Hook|drift-wet": ["ppo"],
	"lot:Bus Depot|drift": ["ppo"],
	"lot:Bus Depot|drift-wet": ["ppo"],
	"lot:Fish Market|drift": ["ppo"],
	"lot:Fish Market|drift-wet": ["ppo"],
	"lot:Car Wash|drift-wet": ["ppo"],
	"ice:Pike Lake|dry": ["ppo", "imitation"],
	"ice:Rime Hook|dry": ["ppo", "imitation"],
	"ice:Otter Bend|dry": ["ppo", "imitation"],
	"ice:Loon Bay|dry": ["ppo", "imitation"]
}, ni = [
	{
		id: "dry",
		label: "Dry",
		wet: !1,
		drift: !1
	},
	{
		id: "wet",
		label: "Wet",
		wet: !0,
		drift: !1
	},
	{
		id: "drift",
		label: "Drift mode",
		wet: !1,
		drift: !0
	},
	{
		id: "drift-wet",
		label: "Drift mode, wet",
		wet: !0,
		drift: !0
	}
];
function ri(e) {
	return ii(e) ? ["rule"] : Yr;
}
function ii(e) {
	return e.startsWith("sand:") || e.startsWith("concrete:");
}
function ai(e) {
	let [t, , n] = e.split("|");
	return t !== void 0 && ii(t) && n !== void 0 && n !== "rule" && n !== "all";
}
function oi(e) {
	return e.startsWith("ice:") ? ni.slice(0, 1) : ii(e) ? ni.filter((e) => !e.wet) : ni;
}
function si(e, t) {
	return ni.find((n) => n.wet === e && n.drift === t);
}
function ci(e, t) {
	return t ? void 0 : e;
}
function li(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function ui(e, t) {
	return `${e}|${t.id}|all`;
}
function di(e) {
	return `${e}|gold`;
}
function fi(e, t) {
	return ti[`${e}|${t.id}`] ?? [];
}
function pi(e, t) {
	let n = fi(e, t);
	return ri(e).filter((e) => !n.includes(e));
}
function mi(e) {
	let [t, n, r] = e.split("|");
	return r !== void 0 && (ti[`${t}|${n}`] ?? []).includes(r);
}
function hi(e, t, n, r) {
	let i = pi(t, n);
	return {
		ghosts: r.filter((r) => i.includes(r) && e.award(li(t, n, r))),
		silver: i.every((r) => e.has(li(t, n, r))) && e.award(ui(t, n)),
		gold: oi(t).every((n) => e.has(ui(t, n))) && e.award(di(t))
	};
}
// src/drift/award.ts
var gi = {
	won: void 0,
	text: ""
};
function _i(e, t, n, r, i) {
	if (t === void 0 || !Hr(i, n.drift)) return gi;
	let a = n.label.toLowerCase(), o = hi(e, t, n, [r]);
	if (o.ghosts.length === 0) return {
		won: void 0,
		text: `You already hold the ${Zr[r]}'s cup on this track (${a}).`
	};
	let s = `New cup for beating the ${Zr[r]} on this track (${a}).`;
	return o.silver && (s += " Every ghost that can finish this track in this condition is beaten, so the silver trophy is yours."), o.gold && (s += " That was the last silver on this track, so you win its gold trophy."), {
		won: o,
		text: s
	};
}
// src/drift/daily.ts
var vi = [
	"lot",
	"medium",
	"hard"
], yi = 864e5, bi = "daily:";
function xi(e) {
	return e.toISOString().slice(0, 10);
}
function Si(e) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let t = Date.parse(`${e}T00:00:00Z`);
	return Number.isFinite(t) && xi(new Date(t)) === e;
}
function Ci(e) {
	return vi[(Math.round(Date.parse(`${e}T00:00:00Z`) / yi) % vi.length + vi.length) % vi.length];
}
function wi(e) {
	return Number(e.replaceAll("-", "")) * 100;
}
function Ti(e, t) {
	if (e === "lot") {
		let e = $t(t);
		return {
			track: e.track,
			lot: e
		};
	}
	return {
		track: Mt(t, e),
		lot: void 0
	};
}
function Ei(e) {
	if (!Si(e)) throw Error(`Not a day: ${e}`);
	let t = Ci(e), n = wi(e);
	for (let r = 0; r < 20; r++) try {
		return {
			day: e,
			id: `${bi}${e}`,
			kind: t,
			seed: n + r,
			...Ti(t, n + r)
		};
	} catch {}
	throw Error(`No daily track on ${e}`);
}
function Di(e) {
	return e === "lot" ? "Cone lot" : `${e[0].toUpperCase()}${e.slice(1)} road`;
}
// src/drift/dailyStamps.ts
var Oi = 864e5, ki = 1e4;
function Ai(e) {
	return (/* @__PURE__ */ new Date(Date.parse(`${e}T00:00:00Z`) - Oi)).toISOString().slice(0, 10);
}
function ji(e, t) {
	let n = e.has(t) ? t : Ai(t), r = 0;
	for (; e.has(n) && r < ki;) r += 1, n = Ai(n);
	return r;
}
function Mi(e, t) {
	let n = e > 1 ? ` ${e} days in a row.` : "";
	return t ? `You beat the ghost on today's track, so today's stamp is yours.${n}` : `You already hold today's stamp.${n}`;
}
var Ni = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "days", void 0), _(this, "key", void 0), this.storage = t, this.key = `${e}:daily`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.days = new Set([...En(n)].filter(Si).slice(-1e4));
	}
	has(e) {
		return this.days.has(e);
	}
	stamp(e) {
		if (this.days.has(e)) return !1;
		this.days.add(e);
		try {
			this.storage?.setItem(this.key, JSON.stringify([...this.days].sort()));
		} catch {}
		return !0;
	}
	count() {
		return this.days.size;
	}
	streak(e) {
		return ji(this.days, e);
	}
}, Pi = {
	cone: {
		hold: 0,
		flash: 0,
		colour: "#f26b1d",
		shake: 1.5,
		ring: 0,
		squash: -.07
	},
	finish: {
		hold: .12,
		flash: .45,
		colour: "#ffffff",
		shake: 10,
		ring: 150,
		squash: .3
	},
	out: {
		hold: .14,
		flash: .35,
		colour: "#f06b7a",
		shake: 16,
		ring: 120,
		squash: -.32
	},
	win: {
		hold: .3,
		flash: .55,
		colour: "#4fd1a5",
		shake: 22,
		ring: 340,
		squash: .45
	},
	lose: {
		hold: 0,
		flash: .18,
		colour: "#f06b7a",
		shake: 5,
		ring: 0,
		squash: 0
	}
};
function Fi(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function Ii(e, t) {
	let n = (e - 1) / (sn.most - 1);
	return {
		hold: 0,
		flash: .15 + .2 * n,
		colour: t,
		shake: 1.5 + 2.5 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var F = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (sn.most - 1) * sn.stepSeconds,
	leastBanked: 1,
	chargeRadius: [34, 20],
	chargePulse: [2, 9],
	chargeSparks: 8,
	fizzle: .25,
	windup: 1.6,
	pullOut: .7,
	punch: .18,
	punchIn: .07,
	punchWobble: 1.3,
	punchSettle: 4.5,
	dim: .5,
	crouch: .3,
	rumble: 5,
	gather: 320,
	multiplierColours: [
		"#f5c842",
		"#f0903a",
		"#f06b7a",
		"#c27bd6"
	]
};
function Li(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-F.settle * e) * Math.cos(2 * Math.PI * F.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var Ri = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: F.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		if (this.hold = Math.max(0, this.hold - e), this.calm = n.calm, this.winAge !== void 0) {
			let t = this.winding();
			this.winAge = Math.min(this.winAge + e, F.windup + 10), t && !this.winding() ? this.hit(Pi.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, F.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > F.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < F.ringLife), this.shakeLeft *= Math.exp(-F.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * j.dt,
			level: n.driftMode && i.run > 0 ? un(i.run) : 1,
			cones: Ar(r.yourCones),
			state: P(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = F.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= F.leastBanked ? this.hit(Fi(this.charge.level, this.charge.colour), n) : this.charge.fading = F.fizzle), t.level > e.level && this.hit(Ii(t.level, F.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= F.coneGap && (this.lastCone = 0, this.hit(Pi.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(Pi.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(Pi.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(Pi.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / F.fullCharge, 1), this.charge.colour = F.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
	}
	hit(e, t) {
		this.hold = Math.max(this.hold, e.hold), e.flash > 0 && (this.flash === void 0 || e.flash >= this.flash.strength) && (this.flash = {
			colour: e.colour,
			strength: e.flash,
			age: 0
		}), this.shakeLeft = Math.max(this.shakeLeft, e.shake), e.squash !== 0 && (this.squash = {
			strength: e.squash,
			age: 0
		});
		let n = t.session.you.car;
		e.ring > 0 && this.rings.push({
			x: n.x,
			y: n.y,
			radius: e.ring,
			colour: e.colour,
			age: 0
		});
	}
	windup() {
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / F.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < F.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	zoom() {
		if (this.calm || this.winAge === void 0) return 1;
		if (this.winding()) {
			let e = this.windup(), t = e * e * (3 - 2 * e);
			return 1 - (1 - F.pullOut) * t;
		}
		let e = this.winAge - F.windup;
		if (e < F.punchIn) {
			let t = 1 - (1 - e / F.punchIn) ** 3;
			return F.pullOut + (1 + F.punch - F.pullOut) * t;
		}
		let t = e - F.punchIn;
		return 1 + F.punch * Math.exp(-F.punchSettle * t) * Math.cos(2 * Math.PI * F.punchWobble * t);
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - F.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return Li(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / F.fizzle : 1, [c, l] = F.chargeRadius, [u, d] = F.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(F.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + F.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = Pi.win.colour, e.fillStyle = Pi.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
		let o = 6 + Math.round(18 * n);
		for (let s = 0; s < o; s++) {
			let c = this.time * (1 + 6 * n) + 2 * Math.PI * s / o, l = a * (.6 + .4 * ((s * .37 + this.time) % 1));
			e.beginPath(), e.arc(r + l * Math.cos(c), i + l * Math.sin(c), (1.5 + 2 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawWorld(e, t) {
		if (this.drawCharge(e, t), this.drawGather(e, t), this.rings.length !== 0) {
			e.save();
			for (let n of this.rings) {
				let r = n.age / F.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = F.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / F.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: F.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function zi(e, t) {
	let n = P(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (Hr(e, t)) return "win";
	if (Tr(e)) return Br(e, t) === Vr(e, t) ? "tie" : "lose";
}
var Bi = {
	win: {
		text: "You win",
		colour: "#4fd1a5"
	},
	lose: {
		text: "You lose",
		colour: "#f06b7a"
	},
	tie: {
		text: "A tie",
		colour: "#e4ebf3"
	}
}, Vi = .35;
function Hi(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function Ui(e, t, n, r, i = !1) {
	let { text: a, colour: o } = Bi[t], s = 1 - (1 - Math.min(n / Vi, 1)) ** 3, { y: c, fontSize: l } = Hi(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : Li(n, .3);
	e.scale(d, f), e.lineJoin = "round", e.lineWidth = Math.max(4, u / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/medals.ts
var I = {
	delay: .45,
	swap: 1.1,
	flip: .12,
	drop: .22,
	glint: .5,
	sparkle: .6,
	radius: 22,
	goldRadius: 28,
	spacing: 124,
	fall: 70,
	gap: 22,
	spin: .15,
	looks: {
		bronze: {
			base: "#c07a43",
			light: "#f0b986",
			dark: "#7a4a24"
		},
		silver: {
			base: "#c9d3de",
			light: "#ffffff",
			dark: "#7d8794"
		},
		gold: {
			base: "#f5c842",
			light: "#fff1b0",
			dark: "#b8861b"
		}
	},
	ribbon: ["#3b6fd8", "#e4ebf3"]
};
function Wi(e) {
	let { y: t, fontSize: n } = Hi(e);
	return t + n / 2 + I.gap;
}
function Gi(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function Ki(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function qi(e, t, n, r, i, a, o = 1) {
	let s = I.looks[t.kind], c = t.kind === "gold" ? I.goldRadius : I.radius, l = a ? n - I.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / I.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / I.drop, 1) : a ? Math.min(n / (I.drop / 2), 1) : 1, e.translate(0, -I.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * I.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : Li(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = I.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, Gi(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < I.glint) {
		e.save(), e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.clip();
		let t = -c * 1.6 + c * 3.2 * l / I.glint;
		e.globalAlpha *= .7, e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(t - c * .25, -c), e.lineTo(t + c * .05, -c), e.lineTo(t - c * .35, c), e.lineTo(t - c * .65, c), e.closePath(), e.fill(), e.restore();
	}
	if (e.restore(), !i && !a && l < I.sparkle) {
		let t = l / I.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.strokeStyle = s.light, e.lineWidth = 4 * (1 - t) + 1, e.beginPath(), e.arc(0, 0, c * (1 + 1.6 * t), 0, 2 * Math.PI), e.stroke(), e.restore();
	}
	if (!i && l > 0 && l < I.sparkle) {
		let t = l / I.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.fillStyle = s.light;
		for (let n = 0; n < 8; n++) {
			let r = n * Math.PI / 4 + .3, i = c * (1.1 + .9 * t);
			Ki(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, I.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, I.goldRadius + 8), e.restore());
}
var Ji = class {
	constructor() {
		_(this, "medals", []), _(this, "age", void 0), _(this, "time", 0), _(this, "calm", !1);
	}
	show(e) {
		this.medals = [...e];
	}
	landed() {
		if (this.age === void 0 || this.medals.length === 0) return [];
		let e = this.age - I.delay;
		if (e <= 0) return [];
		let t = Math.min(Math.floor(e / I.swap), this.medals.length - 1), n = t === 0 || e - t * I.swap >= I.flip ? t + 1 : t;
		return this.medals.slice(0, n).map((e) => e.kind);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e, this.age = n.shown ? (this.age ?? 0) + e : void 0;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.medals.length === 0) return;
		let n = this.age - I.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / I.swap), this.medals.length - 1), i = n - r * I.swap;
		if (e.save(), e.translate(t[0] / 2, Wi(t) + 2 * I.goldRadius), r === 0) qi(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) qi(e, this.medals[r], i, this.time, !0, !1);
		else if (i < I.flip) {
			let t = Math.cos(i / I.flip * (Math.PI / 2));
			qi(e, this.medals[r - 1], I.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - I.flip) / I.flip, 1);
			qi(e, this.medals[r], i - I.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
}, Yi = {
	about: "Levels picked for the gallery. Paste a level from the builder's Save file here, with who made it. Every entry must pass the checks in test/gallery.test.ts.",
	levels: [
		{
			by: "Drift racers",
			level: {
				name: "Gannet Point",
				shape: "loop",
				ground: "road",
				width: 12,
				points: [
					[0, 0],
					[150, 0],
					[230, 30],
					[250, 80],
					[215, 95],
					[200, 60],
					[160, 50],
					[120, 90],
					[40, 100],
					[-20, 60]
				],
				dirt: []
			}
		},
		{
			by: "Drift racers",
			level: {
				name: "Copperhill Stage",
				shape: "course",
				ground: "road",
				width: 13,
				points: [
					[0, 0],
					[90, 10],
					[150, 60],
					[160, 130],
					[110, 180],
					[130, 240],
					[210, 260],
					[290, 220]
				],
				dirt: [[.35, .7]]
			}
		},
		{
			by: "Drift racers",
			level: {
				name: "Twin Loops",
				shape: "loop",
				ground: "lot",
				width: 12,
				points: [
					[0, 0],
					[36, 36],
					[72, 36],
					[90, 0],
					[72, -36],
					[36, -36],
					[0, .5],
					[-36, 36],
					[-72, 36],
					[-90, 0],
					[-72, -36],
					[-36, -36]
				],
				dirt: []
			}
		},
		{
			by: "Drift racers",
			level: {
				name: "Rimefold",
				shape: "loop",
				ground: "ice",
				width: 14,
				points: [
					[0, 0],
					[60, -30],
					[130, -20],
					[170, 30],
					[140, 80],
					[80, 70],
					[60, 110],
					[0, 120],
					[-40, 70]
				],
				dirt: []
			}
		}
	]
}, Xi = [
	"road",
	"lot",
	"ice",
	"sand",
	"concrete"
], Zi = {
	name: 40,
	points: {
		loop: 3,
		course: 2,
		most: 200
	},
	reach: 1500,
	width: [6, 30],
	pointGap: 1,
	length: [40, 8e3],
	dirt: 40,
	conesNeedLoop: !0
}, Qi = 30, $i = M.splineSamples, ea = .5, ta = class extends Error {};
function na(e) {
	throw new ta(e);
}
function ra(e, t) {
	return typeof e == "number" && Number.isFinite(e) || na(`${t} is not a number`), e;
}
function ia(e) {
	return typeof e == "string" ? [...e.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").replace(/\s+/g, " ").trim()].slice(0, Zi.name).join("") : "";
}
function aa(e, t) {
	let n = 0, r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		n += E(i[0] - r[0], i[1] - r[1]);
	}
	return n;
}
function oa(e) {
	(typeof e != "object" || !e || Array.isArray(e)) && na("This is not a level");
	let t = e, n = t.shape === "course" ? "course" : t.shape === "loop" || t.shape === void 0 ? "loop" : na("The shape is neither a loop nor a course"), r = t.ground ?? "road";
	Xi.includes(r) || na(`Unknown ground "${String(t.ground).slice(0, 20)}"`);
	let i = Math.round(ra(t.width, "The width") * 10) / 10;
	(i < Zi.width[0] || i > Zi.width[1]) && na(`The width must be ${Zi.width[0]} to ${Zi.width[1]} m`), Array.isArray(t.points) || na("The level has no points");
	let a = Zi.points[n];
	t.points.length < a && na(`A ${n} needs at least ${a} points`), t.points.length > Zi.points.most && na(`A level has at most ${Zi.points.most} points`);
	let o = t.points.map((e, t) => {
		Array.isArray(e) && e.length === 2 || na(`Point ${t + 1} is not an x and a y`);
		let n = Math.round(ra(e[0], `Point ${t + 1}`) * 10) / 10, r = Math.round(ra(e[1], `Point ${t + 1}`) * 10) / 10;
		return (Math.abs(n) > Zi.reach || Math.abs(r) > Zi.reach) && na(`Point ${t + 1} is more than ${Zi.reach} m out`), [n, r];
	}), s = n === "loop";
	for (let e = 0; e < (s ? o.length : o.length - 1); e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		E(n[0] - t[0], n[1] - t[1]) < Zi.pointGap && na(`Points ${e + 1} and ${(e + 1) % o.length + 1} are on top of each other`);
	}
	let c = aa(o, s);
	c < Zi.length[0] && na(`The track must be at least ${Zi.length[0]} m long`), c > Zi.length[1] && na(`The track must be at most ${Zi.length[1] / 1e3} km long`), r === "lot" && !s && na("A cone lot has to be a loop");
	let l = t.dirt ?? [];
	Array.isArray(l) || na("The dirt stretches are not a list"), l.length > Zi.dirt && na(`A level has at most ${Zi.dirt} dirt stretches`);
	let u = r === "road" ? l.map((e, t) => {
		Array.isArray(e) && e.length === 2 || na(`Dirt stretch ${t + 1} is not a start and an end`);
		let [n, r] = [ra(e[0], "A dirt stretch"), ra(e[1], "A dirt stretch")];
		return (n < 0 || n > 1 || r < 0 || r > 1) && na(`Dirt stretch ${t + 1} is outside the lap`), [Math.round(n * 1e3) / 1e3, Math.round(r * 1e3) / 1e3];
	}) : [];
	return {
		name: ia(t.name),
		shape: n,
		ground: r,
		width: i,
		points: o,
		dirt: u
	};
}
function sa(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = Math.max(a - n, 0), s = Math.min(a + n, r - 1);
		if (o === a || s === a) continue;
		let c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * (c * d - l * u) / Math.max(m, 1e-12);
	}
	return i;
}
function ca(e, t) {
	let n = e.length, r = (t) => t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= n ? [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1]] : e[t], i = [], a = [];
	for (let e = 0; e < n - 1; e++) {
		let [t, n, o, s] = [
			r(e - 1),
			r(e),
			r(e + 1),
			r(e + 2)
		];
		for (let e = 0; e < $i; e++) {
			let r = e / $i, c = [0, 1].map((e) => .5 * (2 * n[e] + (o[e] - t[e]) * r + (2 * t[e] - 5 * n[e] + 4 * o[e] - s[e]) * r * r + (3 * n[e] - t[e] - 3 * o[e] + s[e]) * r * r * r));
			i.push(c[0]), a.push(c[1]);
		}
	}
	i.push(e[n - 1][0]), a.push(e[n - 1][1]);
	let o = i.length - 1, s = i[o] - i[o - 1], c = a[o] - a[o - 1], l = Math.max(E(s, c), 1e-9);
	i.push(i[o] + Qi * s / l), a.push(a[o] + Qi * c / l);
	let u = new Float64Array(i.length);
	for (let e = 1; e < i.length; e++) u[e] = u[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let d = u[o], f = u[i.length - 1], p = Math.max(Math.round(f / M.spacing), 8) + 1, m = new Float64Array(p);
	for (let e = 0; e < p; e++) m[e] = e * f / (p - 1);
	let h = _t(m, u, Float64Array.from(i)), g = _t(m, u, Float64Array.from(a)), _ = new Float64Array(p), v = new Float64Array(p), y = new Float64Array(p), b = new Float64Array(p), ee = new Float64Array(p);
	for (let e = 0; e < p; e++) {
		let t = Math.max(e - 1, 0), n = Math.min(e + 1, p - 1), r = h[n] - h[t], i = g[n] - g[t], a = Math.max(E(r, i), 1e-12);
		_[e] = r / a, v[e] = i / a, y[e] = -v[e], b[e] = _[e], e > 0 && (ee[e] = ee[e - 1] + E(h[e] - h[e - 1], g[e] - g[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: [],
		apron: 0,
		ice: !1,
		floor: "",
		finish: d,
		centreX: h,
		centreY: g,
		tangentX: _,
		tangentY: v,
		normalX: y,
		normalY: b,
		distance: ee,
		curvature: sa(h, g, M.bendWindow),
		length: ee[p - 1] + ee[1]
	};
}
function la(e, t, n) {
	let r = [];
	for (let i = 0; i < t.length; i++) Math.abs(St(e, t[i], n[i]).offset) >= e.width / 2 - ea && r.push(i);
	return [Float64Array.from(r, (e) => t[e]), Float64Array.from(r, (e) => n[e])];
}
function ua(e) {
	return e === "sand" ? "sand" : e === "concrete" ? "concrete" : "";
}
function da(e) {
	let t = e.ground === "ice", n = ua(e.ground), r = e.ground === "lot";
	if (e.shape === "course") return {
		track: {
			...ca(e.points, e.width),
			ice: t,
			floor: n,
			dirt: e.dirt
		},
		lot: void 0
	};
	let i = bt(e.points, e.width, e.dirt, r ? N.apron : 0, t, n);
	if (!r) return {
		track: i,
		lot: void 0
	};
	let [a, o] = la(i, ...Vt(i, N.coneGap));
	return {
		track: i,
		lot: {
			name: e.name,
			track: i,
			minBendRadius: 0,
			conesX: a,
			conesY: o
		}
	};
}
function fa(e, t, n) {
	let r = 0, i = 1e400;
	for (let a = 0; a < e.centreX.length; a++) {
		let o = e.centreX[a] - t, s = e.centreY[a] - n, c = o * o + s * s;
		c < i && (i = c, r = a);
	}
	return w(e.distance[r] / e.length, 1);
}
// src/drift/builder/share.ts
var pa = "level=", ma = "1", ha = 12e3;
function ga(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e of t) n += String.fromCharCode(e);
	return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function _a(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) throw new ta("The link is damaged");
	let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = Uint8Array.from(t, (e) => e.charCodeAt(0));
	return new TextDecoder("utf-8", {
		fatal: !0,
		ignoreBOM: !1
	}).decode(n);
}
function va(e) {
	let t = {
		n: e.name,
		s: e.shape === "loop" ? "l" : "c",
		g: e.ground,
		w: e.width,
		p: e.points.flatMap(([e, t]) => [Math.round(e * 10), Math.round(t * 10)])
	};
	return e.dirt.length > 0 && (t.d = e.dirt), `${ma}.${ga(JSON.stringify(t))}`;
}
function ya(e) {
	if (e.length > ha) throw new ta("The link is too long to be a level");
	let t = e.indexOf(".");
	if (t < 0 || e.slice(0, t) !== ma) throw new ta("This level was made by a newer version of the game");
	let n;
	try {
		n = JSON.parse(_a(e.slice(t + 1)));
	} catch (e) {
		throw e instanceof ta ? e : new ta("The link is damaged");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) throw new ta("This is not a level");
	let r = n, i = Array.isArray(r.p) ? r.p : [];
	if (i.length % 2 != 0) throw new ta("The level's points are damaged");
	let a = [];
	for (let e = 0; e < i.length; e += 2) {
		let [t, n] = [i[e], i[e + 1]];
		a.push([typeof t == "number" ? t / 10 : t, typeof n == "number" ? n / 10 : n]);
	}
	return oa({
		name: r.n,
		shape: r.s === "c" ? "course" : r.s === "l" ? "loop" : r.s,
		ground: r.g,
		width: r.w,
		points: a,
		dirt: r.d
	});
}
function ba(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("level=")) return e.slice(6);
}
function xa(e, t) {
	return `${e.split("#")[0]}#${pa}${va(t)}`;
}
function Sa(e) {
	return JSON.stringify({
		drift_racers_level: Number(ma),
		...e
	}, null, 1);
}
function Ca(e) {
	if (e.length > ha * 2) throw new ta("The file is too large to be a level");
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		throw new ta("The file is not a level");
	}
	return oa(t);
}
function wa(e, t) {
	let n = ba(e);
	if (n === void 0) return {};
	try {
		return { id: t.add(ya(decodeURIComponent(n))) };
	} catch (e) {
		return { problem: e instanceof ta ? e.message.toLowerCase() : "the link is damaged" };
	}
}
// src/drift/builder/myLevels.ts
var Ta = {
	id: "built",
	title: "Your levels"
}, Ea = 100;
function Da(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return `built:${(t >>> 0).toString(36)}`;
}
function Oa(e, t) {
	let { track: n, lot: r } = da(e), i = {
		id: t,
		label: e.name === "" ? "Unnamed level" : e.name,
		track: n,
		built: !0,
		made: e
	};
	return r !== void 0 && (i.lot = r), e.ground === "ice" && (i.ice = !0), (e.ground === "sand" || e.ground === "concrete") && (i.floor = e.ground), e.shape === "course" && (i.course = !0), i;
}
var ka = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "texts", void 0), this.storage = t, this.key = `${e}:levels`;
		let n = [];
		try {
			n = JSON.parse(t?.getItem(this.key) ?? "[]");
		} catch {
			n = [];
		}
		this.texts = (Array.isArray(n) ? n : []).filter((e) => {
			if (typeof e != "string") return !1;
			try {
				return ya(e), !0;
			} catch {
				return !1;
			}
		});
	}
	choices() {
		return this.texts.map((e) => Oa(ya(e), Da(e)));
	}
	add(e, t) {
		let n = va(e), r = t === void 0 ? n : va(t);
		this.texts = [n, ...this.texts.filter((e) => e !== n && e !== r)].slice(0, Ea);
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.texts));
		} catch {}
		return Da(n);
	}
}, Aa = {
	id: "gallery",
	title: "Gallery"
}, ja = Yi.levels.flatMap((e) => {
	try {
		return [{
			by: String(e.by).slice(0, 40),
			level: oa(e.level)
		}];
	} catch {
		return [];
	}
}), Ma = (e, t) => `gallery:${e}:${t.name}`;
function Na() {
	return ja.map(({ by: e, level: t }, n) => ({
		id: Ma(n, t),
		by: e,
		level: t
	}));
}
function Pa() {
	return ja.map(({ by: e, level: t }, n) => {
		let r = Oa(t, Ma(n, t));
		return {
			...r,
			label: `${r.label} (by ${e})`
		};
	});
}
// src/drift/ice/place.ts
function Fa(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function L(e, t) {
	return new ht(Fa(e, t));
}
function R(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Ia(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function La(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function Ra(e, t, n) {
	if (e.finish === 0) return La(e, n, La(e, t));
	let r = e.centreX.length, i = new Path2D();
	for (let a = 0; a < 2 * r; a++) {
		let o = a < r ? a : 2 * r - 1 - a, s = a < r ? t : n, c = e.centreX[o] + s * e.normalX[o], l = e.centreY[o] + s * e.normalY[o];
		a === 0 ? i.moveTo(c, l) : i.lineTo(c, l);
	}
	return i.closePath(), i;
}
// src/drift/ice/banks.ts
var z = {
	out: .55,
	spacing: 1.1,
	radius: [.6, 1.25],
	shadow: .45,
	body: "#f7fafc",
	shade: "rgba(84, 116, 140, 0.3)",
	cap: .55,
	capShift: .2,
	capColour: "rgba(255, 255, 255, 0.9)",
	driftEvery: 6,
	driftLength: [6, 18],
	driftWidth: [1.5, 4],
	driftOut: [3, 34],
	drift: "rgba(120, 150, 175, 0.06)",
	ridge: 1.3
};
function za(e) {
	let t = L(e, 5), n = e.width / 2 + z.out, r = [];
	for (let i of [-1, 1]) for (let a = 0; a < e.length; a += z.spacing) {
		let [o, s] = R(e, a + t.between(-.3, .3), i * (n + t.between(-.15, .25)));
		r.push({
			x: o,
			y: s,
			r: t.between(z.radius[0], z.radius[1])
		});
	}
	return r;
}
function Ba(e) {
	let t = L(e, 6), n = t.between(0, Math.PI), r = Math.round(e.length / z.driftEvery);
	return Array.from({ length: r }, () => {
		let r = t.nextFloat() < .5 ? -1 : 1, i = e.width / 2 + t.between(z.driftOut[0], z.driftOut[1]), [a, o] = R(e, t.between(0, e.length), r * i);
		return {
			x: a,
			y: o,
			rx: t.between(z.driftLength[0], z.driftLength[1]),
			ry: t.between(z.driftWidth[0], z.driftWidth[1]),
			angle: n + t.between(-.2, .2)
		};
	});
}
function Va(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function Ha(e) {
	let t = za(e), n = new Path2D();
	for (let t of Ba(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + z.out;
	return {
		ridge: La(e, -r, La(e, r)),
		body: Va(t, 1, 0),
		cap: Va(t, z.cap, z.capShift),
		drifts: n
	};
}
function Ua(e, t) {
	e.fillStyle = z.drift, e.fill(t.drifts);
}
function Wa(e, t) {
	e.save(), e.translate(z.shadow, -z.shadow), e.fillStyle = z.shade, e.strokeStyle = z.shade, e.lineWidth = z.ridge, e.stroke(t.ridge), e.fill(t.body), e.restore(), e.fillStyle = z.body, e.strokeStyle = z.body, e.lineWidth = z.ridge, e.stroke(t.ridge), e.fill(t.body), e.fillStyle = z.capColour, e.fill(t.cap);
}
// src/drift/ice/cracks.ts
var B = {
	every: 9,
	legs: [3, 7],
	leg: [.6, 1.8],
	turn: .7,
	branch: .3,
	scratchEvery: 7,
	scratchLength: [5, 16],
	wander: 1.2,
	colour: "rgba(250, 253, 255, 0.75)",
	shadow: "rgba(70, 120, 150, 0.3)",
	scratch: "rgba(255, 255, 255, 0.32)",
	width: .07,
	scratchWidth: .05,
	least: .8
};
function Ga(e, t, n) {
	let r = [t], i = [r], a = Math.round(e.between(B.legs[0], B.legs[1])), [o, s] = t;
	for (let t = 0; t < a; t++) {
		n += e.between(-B.turn, B.turn);
		let t = e.between(B.leg[0], B.leg[1]);
		if (o += t * Math.cos(n), s += t * Math.sin(n), r.push([o, s]), e.nextFloat() < B.branch) {
			let t = e.nextFloat() < .5 ? -1 : 1, r = [[o, s]], a = n + t * e.between(.5, 1.2), c = e.between(B.leg[0], B.leg[1]);
			r.push([o + c * Math.cos(a), s + c * Math.sin(a)]), i.push(r);
		}
	}
	return i;
}
function Ka(e) {
	let t = L(e, 3), n = e.width / 2, r = Math.round(e.length / B.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = R(e, r, t.between(-n, n) * .9);
		return Ga(t, i, Ia(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function qa(e) {
	let t = L(e, 4), n = e.width / 2, r = Math.round(e.length / B.scratchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(B.scratchLength[0], B.scratchLength[1]), a = t.between(-n, n) * .8, o = t.between(-B.wander, B.wander), s = [];
		for (let t = 0; t <= i; t += 1) {
			let n = t / i;
			s.push(R(e, r + t, a + o * n * n));
		}
		return s;
	});
}
function Ja(e) {
	let t = new Path2D();
	for (let n of e) n.forEach(([e, n], r) => r === 0 ? t.moveTo(e, n) : t.lineTo(e, n));
	return t;
}
function Ya(e) {
	return {
		road: Ra(e, -e.width / 2, e.width / 2),
		cracks: Ja(Ka(e).flat()),
		scratches: Ja(qa(e))
	};
}
function Xa(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = B.scratch, e.lineWidth = Math.max(B.scratchWidth, B.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(B.width, B.least * n);
	e.translate(r, -r), e.strokeStyle = B.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = B.colour, e.stroke(t.cracks), e.restore();
}
// src/drift/ice/glints.ts
var Za = {
	shift: .55,
	layers: [1.08, 1.3],
	alpha: .13,
	every: 1.6,
	bankEvery: 6,
	reach: 16,
	arm: [.5, 1.3],
	rate: [1.2, 3],
	brightest: .95,
	colour: "#ffffff"
};
function Qa(e, t, n, r, i) {
	let a = n.car;
	if (an(t, St(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - Za.shift, a.y + Za.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = Za.alpha * i;
		for (let t of Za.layers) {
			let [n, r] = [M.carLength * t, M.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function $a(e) {
	let t = L(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = R(e, n, r);
		return {
			x: i,
			y: a,
			arm: t.between(Za.arm[0], Za.arm[1]),
			rate: t.between(Za.rate[0], Za.rate[1]),
			phase: t.between(0, 2 * Math.PI)
		};
	}, i = [];
	for (let a = 0; a < Math.round(e.length / Za.every); a++) i.push(r(t.between(0, e.length), t.between(-n, n) * .9));
	for (let a of [-1, 1]) for (let o = 0; o < Math.round(e.length / Za.bankEvery); o++) i.push(r(t.between(0, e.length), a * (n + .6)));
	return i;
}
function eo(e, t, n, r) {
	let i = 1 - Math.hypot(e.x - t, e.y - n) / Za.reach;
	if (i <= 0) return 0;
	let a = Math.sin(e.phase + 2 * Math.PI * e.rate * r);
	return Math.sqrt(i) * Math.max(0, a);
}
var to = class {
	constructor() {
		_(this, "track", void 0), _(this, "all", []), _(this, "time", 0), _(this, "car", [0, 0]), _(this, "on", !1);
	}
	advance(e, t, n) {
		let { track: r, you: i } = n.session;
		this.on = r.ice && !n.calm, this.on && (r !== this.track && (this.track = r, this.all = $a(r)), this.time += e, this.car = [i.car.x, i.car.y]);
	}
	drawWorld(e, t) {
		if (this.on) {
			e.save(), e.strokeStyle = Za.colour, e.fillStyle = Za.colour, e.lineCap = "round", e.lineWidth = Math.max(.07, 1.5 * t);
			for (let n of this.all) {
				let r = eo(n, this.car[0], this.car[1], this.time);
				if (r < .04) continue;
				let i = n.arm * (.5 + .5 * r), a = i * .45;
				e.globalAlpha = Za.brightest * r, e.beginPath(), e.moveTo(n.x - i, n.y), e.lineTo(n.x + i, n.y), e.moveTo(n.x, n.y - i), e.lineTo(n.x, n.y + i), e.moveTo(n.x - a, n.y - a), e.lineTo(n.x + a, n.y + a), e.moveTo(n.x - a, n.y + a), e.lineTo(n.x + a, n.y - a), e.stroke(), e.beginPath(), e.arc(n.x, n.y, Math.max(.08, 1.5 * t), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {}
}, no = {
	radius: 45,
	least: 6,
	out: 2.3,
	size: .25,
	leastPixels: 3.4,
	shadow: 1.8,
	pole: "#f26b1d",
	edge: "#3a1a06",
	band: "#f8f4ee",
	shade: "rgba(52, 72, 88, 0.35)",
	flag: [1.5, .95],
	flagPixels: 14,
	cloth: "#e2402a",
	stripe: "#fff3e6"
};
function ro(e) {
	let t = e.centreX.length, n = (n) => Math.abs(e.curvature[(n % t + t) % t]) > 1 / no.radius, r = 0;
	for (; r < t && n(r);) r++;
	if (r === t) return [];
	let i = [], a = Math.ceil(no.least / (e.length / t));
	for (let o = 0; o < t; o++) {
		let s = r + o;
		if (!n(s) || n(s - 1)) continue;
		let c = s, l = s;
		for (; n(c + 1) && c + 1 < r + t && (c++, Math.abs(e.curvature[c % t]) > Math.abs(e.curvature[l % t]) && (l = c), Math.sign(e.curvature[c % t]) === Math.sign(e.curvature[s % t])););
		c - s + 1 >= a && i.push([
			s % t,
			l % t,
			c % t
		]);
	}
	return i;
}
function io(e) {
	let t = e.width / 2 + no.out, n = (n, r, i) => ({
		x: e.centreX[n] + r * t * e.normalX[n],
		y: e.centreY[n] + r * t * e.normalY[n],
		apex: i,
		sample: n,
		side: r
	});
	return ro(e).flatMap(([t, r, i]) => {
		let a = Math.sign(e.curvature[r]);
		return [
			n(t, -a, !1),
			n(r, a, !0),
			n(i, -a, !1)
		];
	});
}
function ao(e) {
	return {
		poles: io(e),
		wind: L(e, 12).between(0, 2 * Math.PI)
	};
}
function oo(e, t, n) {
	let r = Math.max(no.size, no.leastPixels * n), i = Math.max(1, no.flagPixels * n / no.flag[0]), [a, o] = [no.flag[0] * i, no.flag[1] * i];
	e.save(), e.lineCap = "round", e.strokeStyle = no.shade, e.lineWidth = r * 1.4, e.beginPath();
	for (let n of t.poles) e.moveTo(n.x, n.y), e.lineTo(n.x + no.shadow * Math.SQRT1_2, n.y - no.shadow * Math.SQRT1_2);
	e.stroke();
	let [s, c] = [Math.cos(t.wind), Math.sin(t.wind)];
	for (let n of t.poles) {
		if (!n.apex) continue;
		let t = n.x + a * s, r = n.y + a * c, [i, l] = [-c * (o / 2), o / 2 * s];
		e.fillStyle = no.cloth, e.beginPath(), e.moveTo(n.x + i, n.y + l), e.lineTo(t, r), e.lineTo(n.x - i, n.y - l), e.closePath(), e.fill(), e.fillStyle = no.stripe, e.beginPath(), e.moveTo(n.x + .45 * a * s + .55 * i, n.y + .45 * a * c + .55 * l), e.lineTo(n.x + .6 * a * s + .4 * i, n.y + .6 * a * c + .4 * l), e.lineTo(n.x + .6 * a * s - .4 * i, n.y + .6 * a * c - .4 * l), e.lineTo(n.x + .45 * a * s - .55 * i, n.y + .45 * a * c - .55 * l), e.closePath(), e.fill();
	}
	let l = new Path2D(), u = new Path2D();
	for (let e of t.poles) l.moveTo(e.x + r, e.y), l.arc(e.x, e.y, r, 0, 2 * Math.PI), u.moveTo(e.x + r * .45, e.y), u.arc(e.x, e.y, r * .45, 0, 2 * Math.PI);
	e.fillStyle = no.pole, e.fill(l), e.strokeStyle = no.edge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(l), e.fillStyle = no.band, e.fill(u), e.restore();
}
// src/drift/ice/shore.ts
var V = {
	bins: 120,
	smooth: 6,
	margin: 14,
	past: 4,
	extra: 10,
	land: "#eef3f6",
	line: "rgba(92, 106, 116, 0.45)",
	lineWidth: .7,
	treeEvery: 1.5,
	treeOut: [2, 60],
	treeRadius: [1.4, 3.2],
	needles: ["#22402f", "#2f5a3f"],
	treeSnow: "rgba(250, 252, 255, 0.85)",
	shadow: "rgba(52, 72, 88, 0.22)",
	fall: .8,
	rockEvery: 22,
	rockSpread: 3,
	rockRadius: [.6, 1.8],
	rock: "#7f8a93",
	rockSnow: "rgba(250, 252, 255, 0.9)",
	jettyWidth: 2,
	jettyReach: 12,
	plank: "#8a6743",
	plankLine: "rgba(52, 36, 22, 0.55)",
	huts: 2,
	hutSize: [2.6, 3.4],
	hutClear: 9,
	hutApart: 25,
	roof: ["#a8473a", "#83352b"],
	hole: "#4a7593"
};
function so(e) {
	let t = L(e, 7), n = e.centreX.length, r = 0, i = 0;
	for (let t = 0; t < n; t++) r += e.centreX[t] / n, i += e.centreY[t] / n;
	let a = V.bins, o = Array(a).fill(0), s = e.width / 2 + V.margin;
	for (let t = 0; t < n; t++) for (let n of [
		-1,
		0,
		1
	]) {
		let c = e.centreX[t] + n * s * e.normalX[t] - r, l = e.centreY[t] + n * s * e.normalY[t] - i, u = Math.floor((Math.atan2(l, c) + Math.PI) / (2 * Math.PI) * a) % a;
		for (let e of [
			-1,
			0,
			1
		]) o[(u + e + a) % a] = Math.max(o[(u + e + a) % a], Math.hypot(c, l));
	}
	let c = o.map((e) => e + V.past), l = c.map((e) => e + t.between(0, V.extra));
	for (let e = 0; e < V.smooth; e++) l = l.map((e, t) => {
		let n = (l[(t - 1 + a) % a] + l[t] + l[(t + 1) % a]) / 3;
		return Math.max(n, c[t]);
	});
	let u = l.map((e, t) => {
		let n = (t + .5) / a * 2 * Math.PI - Math.PI;
		return [r + e * Math.cos(n), i + e * Math.sin(n)];
	});
	return {
		cx: r,
		cy: i,
		points: u
	};
}
function co(e, t, n) {
	let r = !1, i = e.points;
	for (let e = 0, a = i.length - 1; e < i.length; a = e++) {
		let [o, s] = i[e], [c, l] = i[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function lo(e, t, n) {
	let r = e.points, i = (t % 1 + 1) % 1 * r.length, [a, o] = r[Math.floor(i) % r.length], [s, c] = r[(Math.floor(i) + 1) % r.length], l = i - Math.floor(i), u = a + (s - a) * l, d = o + (c - o) * l, f = Math.hypot(u - e.cx, d - e.cy);
	return [u + (u - e.cx) / f * n, d + (d - e.cy) / f * n];
}
function uo(e) {
	return e.points.reduce((t, [n, r], i) => {
		let [a, o] = e.points[(i + 1) % e.points.length];
		return t + Math.hypot(a - n, o - r);
	}, 0);
}
function fo(e, t) {
	let n = L(e, 8), r = Math.round(uo(t) / V.treeEvery), [i, a] = V.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = lo(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(V.treeRadius[0], V.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function po(e, t) {
	let n = L(e, 9), r = Math.round(uo(t) / V.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = lo(t, r + n.between(-.004, .004), n.between(-V.rockSpread, V.rockSpread));
			Math.abs(St(e, a, o).offset) < e.width / 2 + V.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(V.rockRadius[0], V.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function mo(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(St(e, i, a).offset) - e.width / 2 - V.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(V.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function ho(e, t) {
	let n = L(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < V.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		co(t, o, s) && (Math.abs(St(e, o, s).offset) < e.width / 2 + V.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < V.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(V.hutSize[0], V.hutSize[1]),
			angle: n.between(0, Math.PI)
		}));
	}
	return a;
}
function go(e, t, n, r, i, a) {
	for (let o = 0; o <= 2 * a; o++) {
		let s = i + o * Math.PI / a, c = o % 2 == 0 ? r : r * .62;
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function _o(e, t, n, r, i, a) {
	for (let o = 0; o <= a; o++) {
		let s = i + o * 2 * Math.PI / a, c = r * (.75 + .25 * Math.sin(3 * s + i * 5));
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function vo(e) {
	let t = so(e), n = new Path2D();
	t.points.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t)), n.closePath();
	let r = new Path2D(), i = 5e3;
	r.rect(t.cx - i, t.cy - i, 2 * i, 2 * i), r.addPath(n);
	let a = new Path2D(), o = [new Path2D(), new Path2D()], s = new Path2D();
	for (let n of fo(e, t).sort((e, t) => t.y - e.y)) {
		let e = V.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), go(o[0], n.x, n.y, n.r, n.angle, 9), go(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), go(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of po(e, t)) {
		let e = V.fall * n.r * .6;
		a.moveTo(n.x + e + n.r, n.y - e), a.arc(n.x + e, n.y - e, n.r, 0, 2 * Math.PI), _o(c, n.x, n.y, n.r, n.angle, 7), _o(l, n.x - .22 * n.r, n.y + .22 * n.r, n.r * .55, n.angle, 6);
	}
	return {
		land: r,
		line: n,
		shadows: a,
		needles: o,
		treeSnow: s,
		rocks: c,
		rockSnow: l,
		jetty: mo(e, t),
		huts: ho(e, t)
	};
}
function yo(e, t, n) {
	let r = V.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = V.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = V.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function bo(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = V.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = V.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = V.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = V.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function xo(e, t, n) {
	e.fillStyle = V.land, e.fill(t.land, "evenodd"), e.strokeStyle = V.line, e.lineWidth = Math.max(V.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = V.shadow, e.fill(t.shadows), e.fillStyle = V.rock, e.fill(t.rocks), e.fillStyle = V.rockSnow, e.fill(t.rockSnow), e.fillStyle = V.needles[0], e.fill(t.needles[0]), e.fillStyle = V.needles[1], e.fill(t.needles[1]), e.fillStyle = V.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && yo(e, t.jetty, n);
	for (let n of t.huts) bo(e, n);
}
// src/drift/ice/depth.ts
var So = {
	stops: [
		[0, "rgba(24, 76, 120, 0.45)"],
		[.55, "rgba(40, 96, 140, 0.22)"],
		[.82, "rgba(255, 255, 255, 0)"],
		[1, "rgba(255, 255, 255, 0.28)"]
	],
	margin: 10
};
function Co(e) {
	let t = e.centreX.length, n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e.centreX[i] / t, r += e.centreY[i] / t;
	let i = 0;
	for (let a = 0; a < t; a++) i = Math.max(i, Math.hypot(e.centreX[a] - n, e.centreY[a] - r));
	return {
		cx: n,
		cy: r,
		reach: i + e.width / 2 + So.margin
	};
}
function wo(e) {
	return {
		...Co(e),
		road: Ra(e, -e.width / 2, e.width / 2)
	};
}
function To(e, t) {
	let n = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.reach);
	for (let [e, t] of So.stops) n.addColorStop(e, t);
	e.save(), e.fillStyle = n, e.fill(t.road, "evenodd"), e.restore();
}
// src/drift/ice/lake.ts
var Eo = {
	colour: "#c3e0ee",
	patch: "rgba(96, 150, 186, 0.055)",
	sheen: "rgba(255, 255, 255, 0.22)",
	patchEvery: 14,
	patchLength: [3, 9],
	patchWidth: [1.5, 4],
	rings: [
		1,
		.86,
		.72,
		.58,
		.44,
		.3
	],
	lobes: 3,
	sheenEvery: 45,
	sheenLength: [18, 50],
	sheenWidth: [.4, 1.4]
};
function Do(e) {
	let t = L(e, 1), n = e.width / 2, r = Math.round(e.length / Eo.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(Eo.patchLength[0], Eo.patchLength[1]), o = t.between(Eo.patchWidth[0], Eo.patchWidth[1]);
		return Array.from({ length: Eo.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = R(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: Ia(e, r + n)
			};
		});
	}).flat();
}
function Oo(e) {
	let t = L(e, 2), n = e.width / 2, r = Math.round(e.length / Eo.sheenEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(Eo.sheenWidth[0], Eo.sheenWidth[1]);
		return {
			from: r,
			to: r + t.between(Eo.sheenLength[0], Eo.sheenLength[1]),
			offset: t.between(-(n - i), n - i),
			width: i
		};
	});
}
function ko(e) {
	let t = Ra(e, -e.width / 2, e.width / 2), n = Do(e);
	return {
		road: t,
		rings: Eo.rings.map((e) => {
			let t = new Path2D();
			for (let r of n) {
				let [n, i] = [r.rx * e, r.ry * e];
				t.moveTo(r.x + n * Math.cos(r.angle), r.y + n * Math.sin(r.angle)), t.ellipse(r.x, r.y, n, i, r.angle, 0, 2 * Math.PI);
			}
			return t;
		}),
		sheen: Oo(e).map((t) => {
			let n = new Path2D();
			for (let r = t.from; r <= t.to; r += 2) {
				let [i, a] = R(e, r, t.offset);
				r === t.from ? n.moveTo(i, a) : n.lineTo(i, a);
			}
			return {
				path: n,
				width: t.width
			};
		})
	};
}
function Ao(e, t) {
	e.save(), e.fillStyle = Eo.colour, e.fill(t.road, "evenodd"), e.clip(t.road, "evenodd"), e.fillStyle = Eo.patch;
	for (let n of t.rings) e.fill(n);
	e.strokeStyle = Eo.sheen, e.lineCap = "round", e.lineJoin = "round";
	for (let { path: n, width: r } of t.sheen) e.lineWidth = r, e.stroke(n);
	e.restore();
}
// src/drift/road/asphalt.ts
var H = {
	gain: 90,
	edge: 1.6,
	smooth: [6, 8],
	width: 2.4,
	rubber: "rgba(8, 10, 12, 0.16)",
	patchEvery: 45,
	patchLength: [3, 8],
	patchWidth: [1.5, 3.5],
	patch: "rgba(255, 255, 255, 0.035)",
	seamEvery: 32,
	seam: .08,
	seamColour: "rgba(10, 12, 14, 0.22)",
	slots: 4,
	slotGap: 7,
	slotWidth: 2.6,
	slotDepth: 1.4,
	paint: .18,
	paintColour: "rgba(236, 240, 244, 0.8)"
};
function jo(e, t) {
	let n = e.length, r = Math.ceil(3 * t), i = Array.from({ length: 2 * r + 1 }, (e, n) => Math.exp(-((n - r) ** 2) / (2 * t * t))), a = i.reduce((e, t) => e + t, 0), o = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let s = 0;
		for (let a = -r; a <= r; a++) s += i[a + r] * e[((t + a) % n + n) % n];
		o[t] = s / a;
	}
	return o;
}
function Mo(e) {
	let t = e.length / e.centreX.length, n = jo(e.curvature, H.smooth[0] / t), r = e.width / 2 - H.edge;
	return jo(n.map((e) => Math.max(-r, Math.min(r, H.gain * e))), H.smooth[1] / t);
}
function No(e, t, n, r, i) {
	let [a, o] = R(e, t, n), s = e.centreX.length, c = (Math.round(t / e.length * s) % s + s) % s, [l, u, d, f] = [
		e.tangentX[c],
		e.tangentY[c],
		e.normalX[c],
		e.normalY[c]
	], [p, m] = [r / 2, i / 2];
	return [
		[a - p * l - m * d, o - p * u - m * f],
		[a + p * l - m * d, o + p * u - m * f],
		[a + p * l + m * d, o + p * u + m * f],
		[a - p * l + m * d, o - p * u + m * f]
	];
}
function Po(e) {
	let t = L(e, 30), n = [];
	for (let r = t.between(0, H.patchEvery); r < e.length; r += H.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(H.patchLength[0], H.patchLength[1]), o = t.between(H.patchWidth[0], H.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(No(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function Fo(e, t = !1) {
	let n = [];
	for (let r = 0; r < H.slots; r++) {
		let i = e.length - (r + 1) * H.slotGap;
		(t || !nn(e, i) && !nn(e, i - H.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
	}
	return n;
}
function Io(e) {
	let t = e.centreX.length, n = Mo(e), r = new Path2D();
	for (let i = 0; i <= (e.finish > 0 ? t - 1 : t); i++) {
		let a = i % t, o = e.centreX[a] + n[a] * e.normalX[a], s = e.centreY[a] + n[a] * e.normalY[a];
		i === 0 ? r.moveTo(o, s) : r.lineTo(o, s);
	}
	let i = new Path2D();
	for (let t of Po(e)) {
		i.moveTo(...t[0]);
		for (let e of t.slice(1)) i.lineTo(...e);
		i.closePath();
	}
	let a = new Path2D(), o = e.width / 2, s = L(e, 31);
	for (let t = s.between(0, H.seamEvery); t < e.length; t += H.seamEvery) {
		let n = t + s.between(-6, 6);
		a.moveTo(...R(e, n, o)), a.lineTo(...R(e, n, -o));
	}
	let c = new Path2D();
	for (let [t, n] of Fo(e)) {
		let r = t - H.slotDepth, [i, a] = [n + H.slotWidth / 2, n - H.slotWidth / 2];
		c.moveTo(...R(e, r, i)), c.lineTo(...R(e, t, i)), c.lineTo(...R(e, t, a)), c.lineTo(...R(e, r, a));
	}
	return {
		line: r,
		patches: i,
		seams: a,
		grid: c
	};
}
function Lo(e, t, n) {
	e.save(), e.fillStyle = H.patch, e.fill(t.patches), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = H.rubber, e.lineWidth = H.width, e.stroke(t.line), e.lineCap = "butt", e.strokeStyle = H.seamColour, e.lineWidth = Math.max(H.seam, .6 * n), e.stroke(t.seams), e.lineJoin = "miter", e.strokeStyle = H.paintColour, e.lineWidth = Math.max(H.paint, n), e.stroke(t.grid), e.restore();
}
// src/drift/road/dirt.ts
var U = {
	rutApart: .8,
	rut: .4,
	rutColour: "rgba(58, 42, 26, 0.35)",
	blotchArea: 14,
	blotchRadius: [.6, 2.2],
	light: "rgba(176, 142, 98, 0.16)",
	dark: "rgba(62, 44, 26, 0.14)",
	stoneArea: 2.2,
	stoneRadius: [.06, .16],
	stone: "rgba(196, 184, 166, 0.75)",
	stoneDark: "rgba(66, 54, 42, 0.7)",
	fade: 6,
	fadeSteps: 10,
	fadeColour: [
		125,
		97,
		65
	],
	clods: 28,
	clodReach: 12,
	clodRadius: [.08, .3]
};
function Ro(e) {
	let t = e.centreX.length;
	return e.dirt.map(([e, n]) => {
		let r = Math.floor(e * t), i = Math.ceil(n * t);
		i < r && (i += t);
		let a = Math.min(t, i - r);
		return {
			first: r % t,
			count: a,
			open: a < t
		};
	});
}
function zo(e) {
	return Ro(e).some((e) => !e.open);
}
function Bo(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function Vo(e) {
	let t = L(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of Ro(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / U.blotchArea; n++) {
			let r = t.between(U.blotchRadius[0], U.blotchRadius[1]), [a, o] = Bo(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / U.stoneArea; n++) {
			let r = t.between(U.stoneRadius[0], U.stoneRadius[1]), [i, o] = Bo(e, t, s, c, .3);
			a[n % 2].push({
				x: i,
				y: o,
				r
			});
		}
		if (l) for (let [i, a, l] of [[
			s + c,
			1,
			1
		], [
			s,
			-1,
			.35
		]]) for (let s = 0; s < U.clods * l; s++) {
			let s = U.clodReach * t.nextFloat() ** 2, c = ((i + a * Math.round(s / n)) % r + r) % r, l = t.between(-(e.width / 2 - .4), e.width / 2 - .4);
			o.push({
				x: e.centreX[c] + l * e.normalX[c],
				y: e.centreY[c] + l * e.normalY[c],
				r: t.between(U.clodRadius[0], U.clodRadius[1])
			});
		}
	}
	return {
		blotches: i,
		stones: a,
		clods: o
	};
}
function Ho(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function Uo(e) {
	let t = e.centreX.length, n = e.length / t, r = Mo(e), i = new Path2D(), a = Array.from({ length: U.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of Ro(e)) {
		for (let n of [-1, 1]) for (let a = 0; a <= c; a++) {
			let o = (s + a) % t, c = r[o] + n * U.rutApart, l = [e.centreX[o] + c * e.normalX[o], e.centreY[o] + c * e.normalY[o]];
			a === 0 ? i.moveTo(...l) : i.lineTo(...l);
		}
		if (!l) continue;
		let u = Math.max(1, Math.round(U.fade / U.fadeSteps / n));
		for (let e = 0; e < U.fadeSteps; e++) for (let [n, r] of [[s + c, 1], [s + t, -1]]) {
			a[e].moveTo(...o(n - r));
			for (let t = 0; t <= (e + 1) * u; t++) a[e].lineTo(...o(n + r * t));
		}
	}
	let { blotches: s, stones: c, clods: l } = Vo(e);
	return {
		ruts: i,
		blotches: [Ho(s[0]), Ho(s[1])],
		stones: [Ho(c[0]), Ho(c[1])],
		clods: Ho(l),
		fades: a
	};
}
function Wo(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = U.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = U.light, e.fill(n.blotches[0]), e.fillStyle = U.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = U.rutColour, e.lineWidth = U.rut, e.stroke(n.ruts), e.fillStyle = U.stone, e.fill(n.stones[0]), e.fillStyle = U.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var Go = {
	margin: 80,
	stripe: 7,
	light: "rgba(150, 200, 120, 0.07)",
	patchArea: 450,
	patchRadius: [2.5, 7],
	patch: "rgba(12, 30, 14, 0.08)",
	wear: [.5, 2.2],
	wearRun: 10,
	worn: "rgba(122, 96, 60, 0.62)"
};
function Ko(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - Go.margin,
		maxX: n + Go.margin,
		minY: r - Go.margin,
		maxY: i + Go.margin
	};
}
function qo(e) {
	let t = L(e, 21), n = Ko(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / Go.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(Go.patchRadius[0], Go.patchRadius[1])
	}));
}
function Jo(e) {
	let t = e.centreX.length, n = e.length / t, r = L(e, 22);
	return ro(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Go.wearRun / n), u = r.between(Go.wear[0], Go.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
		for (let e = c; e <= l; e++) {
			let r = (e - c) / Math.max(1, l - c), i = 1 + .25 * Math.sin(d + e * n * .9);
			f.push([
				e % t,
				s,
				u * Math.sin(Math.PI * r) * i
			]);
		}
		return f;
	});
}
function Yo(e) {
	let t = Ko(e), n = new Path2D(), r = L(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !zo(e) && t < c; t += 2 * Go.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + Go.stripe) * -a + c * i, s + (t + Go.stripe) * i + c * a],
			[o + (t + Go.stripe) * -a - c * i, s + (t + Go.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of Jo(e)) {
		let n = ([t, n, r]) => [e.centreX[t] + n * (u + r) * e.normalX[t], e.centreY[t] + n * (u + r) * e.normalY[t]], [r, i] = t[0];
		l.moveTo(e.centreX[r] + i * u * e.normalX[r], e.centreY[r] + i * u * e.normalY[r]);
		for (let e of t) l.lineTo(...n(e));
		for (let n = t.length - 1; n >= 0; n--) {
			let [r, i] = t[n];
			l.lineTo(e.centreX[r] + i * (u - .3) * e.normalX[r], e.centreY[r] + i * (u - .3) * e.normalY[r]);
		}
		l.closePath();
	}
	return {
		stripes: n,
		patches: qo(e),
		worn: l,
		box: t
	};
}
function Xo(e, t) {
	e.fillStyle = Go.light, e.fill(t.stripes), e.fillStyle = Go.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = Go.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var Zo = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function Qo(e, t, n, r = !1) {
	e.fillStyle = Zo.colour;
	for (let [i, a] of Zo.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * Zo.dir[0], s + t * Zo.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function $o(e, t, n) {
	e.fillStyle = Zo.colour;
	for (let [r, i] of Zo.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * Zo.dir[0], o + i * n * Zo.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
			[
				[-p, -m],
				[p, -m],
				[p, m],
				[-p, m]
			].forEach(([n, r], i) => {
				let a = [t + n * d - r * f, u + n * f + r * d];
				i === 0 ? e.moveTo(...a) : e.lineTo(...a);
			}), e.closePath();
		}
		e.fill();
	}
}
// src/drift/road/farm.ts
var W = {
	wall: "#8e2f24",
	roof: ["#a3463a", "#6f2219"],
	ridge: "rgba(30, 12, 8, 0.6)",
	door: "#4a2a1a",
	tractor: [3.4, 1.9],
	tractorGap: 3,
	body: "#3f7a3a",
	cab: "#d9dee3",
	wheel: "#15181b",
	fenceOut: 7.5,
	postEvery: 2.4,
	fenceClear: 6,
	bendClear: 8,
	post: .28,
	rail: .12,
	wood: "#7a5a38",
	shade: {
		barn: 3,
		tractor: .9,
		fence: .35
	}
};
function es(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(W.bendClear / n);
	for (let [n, , a] of ro(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(W.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = fs(e, n, a * (e.width / 2 + W.fenceOut));
		n < t && r[n % t] === 0 && ds(e, i, W.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function ts(e, t) {
	let n;
	if (t !== void 0) {
		let [r, i] = [Math.cos(t.angle), Math.sin(t.angle)], a = t.length / 2 + W.tractorGap + W.tractor[0] / 2, o = {
			x: t.x - a * r,
			y: t.y - a * i,
			length: W.tractor[0],
			depth: W.tractor[1],
			angle: t.angle,
			facing: t.facing
		};
		[...gs(o), [o.x, o.y]].every((t) => ds(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: es(e)
	};
}
function ns(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function rs(e, t) {
	t.barn !== void 0 && $o(e, [ns(t.barn)], W.shade.barn), t.tractor !== void 0 && $o(e, [ns(t.tractor)], W.shade.tractor), $o(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: W.post,
		width: W.post
	})), W.shade.fence);
}
function is(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function as(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = W.wood, e.lineWidth = Math.max(W.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = W.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - W.post / 2, r - W.post / 2, W.post, W.post);
	let r = t.barn;
	r !== void 0 && is(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = W.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = W.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = W.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = W.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && is(e, i, () => {
		let [t, n] = [i.length / 2, i.depth / 2];
		e.fillStyle = W.wheel, e.fillRect(-t, -n, 1.2, .45), e.fillRect(-t, n - .45, 1.2, .45), e.fillRect(t - .8, -n + .15, .7, .35), e.fillRect(t - .8, n - .5, .7, .35), e.fillStyle = W.body, e.fillRect(-t + .2, -n * .55, i.length - .3, n * 1.1), e.fillStyle = W.cab, e.fillRect(-t + .3, -n * .5, 1.1, n);
	}), e.restore();
}
// src/drift/road/spectators.ts
var G = {
	personEvery: 1.1,
	person: .32,
	coats: [
		"#c0392b",
		"#2e6da4",
		"#e0b040",
		"#4c8a3f",
		"#7d4a9a",
		"#e8e2d4",
		"#3a3f46"
	],
	head: "#e9c9a6",
	hedgeAt: 2.2,
	hedge: 1.1,
	leaves: "#26462a",
	leafLight: "rgba(150, 200, 110, 0.25)",
	car: [4.2, 1.8],
	carGap: .9,
	paint: [
		"#9aa3ad",
		"#b33a2e",
		"#2f5e8f",
		"#e5e0d4",
		"#2b2f33",
		"#6e8a3a"
	],
	glass: "rgba(20, 28, 36, 0.55)",
	hut: [3, 2.4],
	hutOut: 4,
	hutAt: [
		-5,
		8,
		-12,
		14
	],
	hutRoof: "#5d4a36",
	hutTrim: "#efe6d0",
	shade: {
		hedge: .9,
		car: .6,
		person: .5,
		hut: 1.6
	}
};
function os(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function ss(e, t, n = []) {
	let r = L(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += G.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = os(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(G.coats.length)
		});
	}
	let a = [], [o, s] = G.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + G.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = os(t, e, G.hedgeAt + G.hedge + .5 + o / 2);
		a.push({
			x: n,
			y: i,
			angle: t.angle + Math.PI / 2 + r.between(-.12, .12),
			paint: r.below(G.paint.length)
		});
	}
	let c = e.centreX.length, l;
	for (let [r, i] of G.hutAt.flatMap((e) => [[e, t.facing], [e, -t.facing]])) {
		if (l !== void 0) break;
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = fs(e, a, i * (e.width / 2 + G.hutOut + G.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: G.hut[0],
			depth: G.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [...gs(u), [o, s]], f = d.every((t) => ds(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => hs(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function cs(e, t) {
	let [n, r] = os(t.area, 0, G.hedgeAt + G.hedge / 2);
	$o(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: G.hedge
	}], G.shade.hedge);
	let [i, a] = G.car;
	if ($o(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), G.shade.car), Qo(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: G.person
	})), G.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		$o(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], G.shade.hut);
	}
}
function ls(e, t, n) {
	e.save();
	let [r, i] = G.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = G.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = G.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + G.hedge / 2; e <= t.area.length / 2 - G.hedge / 2; e += G.hedge * .6) {
		let [n, r] = os(t.area, e, G.hedgeAt + G.hedge / 2);
		a.moveTo(n + G.hedge * .6, r), a.arc(n, r, G.hedge * .6, 0, 2 * Math.PI), o.moveTo(n - .15 + G.hedge * .3, r + .15), o.arc(n - .15, r + .15, G.hedge * .3, 0, 2 * Math.PI);
	}
	e.fillStyle = G.leaves, e.fill(a), e.fillStyle = G.leafLight, e.fill(o);
	let s = Math.max(G.person, 1.6 * n);
	G.coats.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.people) n.coat === r && (e.moveTo(n.x + s, n.y), e.arc(n.x, n.y, s, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = G.head, e.beginPath();
	for (let n of t.people) e.moveTo(n.x + s * .5, n.y), e.arc(n.x, n.y, s * .5, 0, 2 * Math.PI);
	if (e.fill(), t.hut !== void 0) {
		let r = t.hut;
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.fillStyle = G.hutRoof, e.fillRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.strokeStyle = G.hutTrim, e.lineWidth = Math.max(.12, n), e.strokeRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.beginPath(), e.moveTo(-r.length / 2, 0), e.lineTo(r.length / 2, 0), e.stroke(), e.restore();
	}
	e.restore();
}
// src/drift/road/scenery.ts
var K = {
	tight: 22,
	wallOut: 5,
	wallEvery: .95,
	tyre: .45,
	rubber: "#1b1e22",
	tyreInner: "#3a3f46",
	baleOut: 4.2,
	bale: [1.8, .9],
	baleGap: .25,
	straw: "#d4b25e",
	strawLine: "rgba(120, 92, 36, 0.55)",
	treeArea: 160,
	woodArea: 30,
	treeClear: 9,
	treeRadius: [1.6, 3.6],
	leaves: [
		"#1f3d22",
		"#2a4f2c",
		"#36603a"
	],
	leafLight: "rgba(160, 210, 120, 0.22)",
	margin: 50,
	buildingOut: 6,
	stand: [26, 8],
	pits: [22, 7],
	roof: "#5f6b78",
	roofLine: "rgba(20, 26, 32, 0.45)",
	seats: ["#2f6fb2", "#d8dde3"],
	pitRoof: "#b9c0c7",
	door: "#2c3138",
	shade: {
		tyre: .35,
		bale: .45,
		stand: 3,
		pits: 2.2,
		tree: .7
	},
	clear: 3.5
};
function us(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function ds(e, [t, n], r) {
	return us(e, t, n) >= e.width / 2 + r;
}
function fs(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function ps(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of ro(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / K.tight, f = e.width / 2 + (d ? K.wallOut : K.baleOut), p = d ? K.wallEvery : K.bale[0] + K.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = fs(e, s, l * f);
			if (!ds(e, [c, u], K.clear)) continue;
			let h = s % n, g = Math.atan2(e.tangentY[h], e.tangentX[h]);
			if (!d) {
				a.push({
					x: c,
					y: u,
					angle: g
				});
				continue;
			}
			if (t) {
				let [t, n] = fs(e, s, l * (f + K.bale[1] + K.baleGap));
				o % (2 * p) < p && a.push({
					x: c,
					y: u,
					angle: g
				}, {
					x: t,
					y: n,
					angle: g
				});
				continue;
			}
			let [_, v] = fs(e, s, l * (f + K.tyre * 1.75)), [y, b] = [e.tangentX[h] * K.wallEvery * .5, e.tangentY[h] * K.wallEvery * .5];
			i.push({
				x: c,
				y: u,
				angle: g
			}, {
				x: _ + y,
				y: v + b,
				angle: g
			});
		}
	}
	return {
		tyres: i,
		bales: a
	};
}
function ms(e, t, n = K.treeArea) {
	let r = L(e, 50), [i, a, o, s] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) i = Math.min(i, e.centreX[t]), a = Math.max(a, e.centreX[t]), o = Math.min(o, e.centreY[t]), s = Math.max(s, e.centreY[t]);
	[i, a, o, s] = [
		i - K.margin,
		a + K.margin,
		o - K.margin,
		s + K.margin
	];
	let c = Math.round((a - i) * (s - o) / n), l = [];
	for (let n = 0; n < c; n++) {
		let n = l[l.length - 1], c = n !== void 0 && r.nextFloat() < .5, u = r.between(K.treeRadius[0], K.treeRadius[1]), d = c ? n.x + r.between(-1, 1) * 2.2 * u : r.between(i, a), f = c ? n.y + r.between(-1, 1) * 2.2 * u : r.between(o, s), p = r.below(K.leaves.length);
		ds(e, [d, f], K.treeClear + u) && (t.some((e) => hs(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function hs(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function gs(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function _s(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = fs(e, c, s * (e.width / 2 + K.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [...gs(p), [u, d]].every((t) => ds(e, t, K.clear)), h = o === void 0 || !gs(p).some(([e, t]) => hs(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(K.stand, K.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(K.pits, -K.pits[0] / 2 - 4, a)
	};
}
function vs(e, t = !1) {
	let n = zo(e), { tyres: r, bales: i } = ps(e, n), { stand: a, pits: o } = _s(e), s = n ? ts(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? ss(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: ms(e, [
			a,
			o,
			s?.tractor,
			l?.hut
		].filter((e) => e !== void 0), t ? K.woodArea : K.treeArea),
		stand: n ? void 0 : a,
		pits: n ? void 0 : o,
		farm: s,
		crowd: l
	};
}
function ys(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function bs(e, t) {
	ys(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = K.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = K.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = K.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function xs(e, t) {
	ys(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = K.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = K.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Ss(e, t, n) {
	e.save();
	let [r, i] = K.bale;
	Qo(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: K.tyre
	})), K.shade.tyre, !0), $o(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), K.shade.bale);
	for (let [n, r] of [[t.stand, K.shade.stand], [t.pits, K.shade.pits]]) n !== void 0 && $o(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && rs(e, t.farm), t.crowd !== void 0 && cs(e, t.crowd), Qo(e, t.trees, K.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + K.tyre, n), a.arc(e, n, K.tyre, 0, 2 * Math.PI), o.moveTo(e + K.tyre * .45, n), o.arc(e, n, K.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = K.rubber, e.fill(a), e.fillStyle = K.tyreInner, e.fill(o);
	let [s, c] = K.bale;
	e.fillStyle = K.straw, e.strokeStyle = K.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && bs(e, t.stand), t.pits !== void 0 && xs(e, t.pits), t.farm !== void 0 && as(e, t.farm, n), t.crowd !== void 0 && ls(e, t.crowd, n), K.leaves.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.trees) n.shade === r && (e.moveTo(n.x + n.r, n.y), e.arc(n.x, n.y, n.r, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = K.leafLight, e.beginPath();
	for (let n of t.trees) {
		let t = n.r * .55;
		e.moveTo(n.x - n.r * .25 + t, n.y + n.r * .25), e.arc(n.x - n.r * .25, n.y + n.r * .25, t, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
// src/drift/road/runoff.ts
var Cs = {
	radius: [22, 45],
	gap: .8,
	reach: 3,
	run: 12,
	gravel: "#b9ab92",
	rim: "rgba(92, 80, 60, 0.45)",
	pebbleArea: .9,
	pebble: [.05, .12],
	pebbles: ["rgba(240, 232, 216, 0.7)", "rgba(110, 98, 80, 0.55)"]
};
function ws(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of ro(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < Cs.radius[0] || s > Cs.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Cs.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, Cs.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function Ts(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function Es(e) {
	if (zo(e)) return;
	let t = L(e, 60), n = e.width / 2 + Cs.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of ws(e)) {
		o.forEach(([t, i], o) => {
			let s = Ts(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...Ts(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / Cs.pebbleArea; o++) {
			let [o, l] = Ts(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between(Cs.pebble[0], Cs.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function Ds(e, t, n) {
	e.fillStyle = Cs.gravel, e.fill(t.gravel), e.strokeStyle = Cs.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = Cs.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = Cs.pebbles[1], e.fill(t.pebbles[1]);
}
// src/drift/road/gantry.ts
var q = {
	ahead: 4,
	beam: .7,
	post: 1.2,
	postSize: .8,
	steel: "#4b5560",
	steelEdge: "rgba(12, 16, 20, 0.6)",
	lights: 5,
	light: .22,
	waiting: "#e5372b",
	going: "#3ccf5a",
	tight: 22,
	run: 40,
	at: [
		30,
		20,
		10
	],
	out: 2.4,
	board: [1.6, .55],
	leastPixels: 12,
	face: "#f4f6f8",
	bar: "#1b2026",
	timber: "#7b5a36",
	grain: "rgba(40, 26, 14, 0.45)",
	log: .45,
	banner: 1.1,
	cloth: "#efe4c8",
	stripe: "#b8332a",
	plank: "#8a6a44",
	paint: "#f1ead8",
	shade: 2.6,
	boardShade: .5
};
function Os(e) {
	let t = e.centreX.length, n = e.length / t, r = ro(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / q.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < q.run) return;
		let l = -Math.sign(e.curvature[o]);
		q.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + q.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			us(e, u, d) < e.width / 2 + q.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: q.at.length - o
			});
		});
	}), i;
}
function ks(e) {
	let t = Math.round(q.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + q.post
	};
}
function As(e) {
	return {
		gantry: ks(e),
		boards: Os(e),
		country: zo(e)
	};
}
function js(e, t, n) {
	let r = Math.max(1, q.leastPixels * n / q.board[0]), [i, a] = [q.board[0] * r, q.board[1] * r];
	e.save(), $o(e, t.boards.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle + Math.PI / 2,
		length: i,
		width: a
	})), q.boardShade);
	let { x: o, y: s, angle: c, half: l } = t.gantry, [u, d] = [Math.cos(c), Math.sin(c)], f = [-1, 1].map((e) => ({
		x: o - e * l * d,
		y: s + e * l * u,
		angle: c,
		length: q.postSize,
		width: q.postSize
	}));
	$o(e, [{
		x: o,
		y: s,
		angle: c,
		length: q.beam,
		width: 2 * l
	}, ...f], q.shade);
	for (let r of t.boards) {
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle + Math.PI / 2), e.fillStyle = t.country ? q.plank : q.face, e.fillRect(-i / 2, -a / 2, i, a), e.fillStyle = t.country ? q.paint : q.bar;
		let o = i / (2 * r.bars + 1);
		for (let t = 0; t < r.bars; t++) e.fillRect(-i / 2 + (2 * t + 1) * o, -a / 2, o, a);
		e.strokeStyle = q.bar, e.lineWidth = Math.max(.05, n), e.strokeRect(-i / 2, -a / 2, i, a), e.restore();
	}
	e.restore();
}
function Ms(e, t, n, r) {
	if (t.country) {
		Ns(e, t.gantry, n);
		return;
	}
	let { x: i, y: a, angle: o, half: s } = t.gantry;
	e.save(), e.translate(i, a), e.rotate(o), e.fillStyle = q.steel, e.strokeStyle = q.steelEdge, e.lineWidth = Math.max(.05, n), e.fillRect(-q.beam / 2, -s, q.beam, 2 * s), e.strokeRect(-q.beam / 2, -s, q.beam, 2 * s);
	for (let t of [-1, 1]) {
		let n = q.postSize;
		e.fillRect(-n / 2, t * s - n / 2, n, n), e.strokeRect(-n / 2, t * s - n / 2, n, n);
	}
	e.fillStyle = r ? q.going : q.waiting, e.beginPath();
	let c = Math.max(q.light, 1.2 * n);
	for (let t = 0; t < q.lights; t++) {
		let n = (t - (q.lights - 1) / 2) * (s * .7) / ((q.lights - 1) / 2);
		e.moveTo(c, n), e.arc(0, n, c, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
function Ns(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = q.cloth, e.fillRect(-q.beam / 2 - q.banner, -i * .75, q.banner, 1.5 * i), e.fillStyle = q.stripe, e.fillRect(-q.beam / 2 - q.banner * .65, -i * .75, q.banner * .3, 1.5 * i), e.fillStyle = q.timber, e.fillRect(-q.beam / 2, -i, q.beam, 2 * i), e.strokeStyle = q.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * q.beam, -i), e.lineTo(t * q.beam, i);
	e.stroke(), e.fillStyle = q.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, q.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var Ps = {
	every: 16,
	length: [2, 6],
	width: [1, 2.8],
	nearEdge: .7,
	countryEvery: 10,
	dryShare: 4,
	gloss: "rgba(214, 224, 236, 0.07)",
	damp: "rgba(4, 8, 14, 0.22)",
	water: "rgba(62, 80, 102, 0.6)",
	mud: "rgba(70, 52, 32, 0.62)",
	sheen: "rgba(190, 210, 230, 0.3)",
	rim: "rgba(210, 225, 240, 0.35)"
};
function Fs(e, t = Ps.every) {
	let n = L(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(Ps.length[0], Ps.length[1]) / 2, o = n.between(Ps.width[0], Ps.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = R(e, t, n.nextFloat() < Ps.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: nn(e, t)
		});
	}
	return r;
}
function Is(e) {
	let t = new Path2D(), n = new Path2D(), r = new Path2D();
	for (let i of e) {
		let e = i.dirt ? n : t;
		e.moveTo(i.x + i.rx * Math.cos(i.angle), i.y + i.rx * Math.sin(i.angle)), e.ellipse(i.x, i.y, i.rx, i.ry, i.angle, 0, 2 * Math.PI);
		let [a, o] = [i.x - .25 * i.ry, i.y + .25 * i.ry];
		r.moveTo(a + .6 * i.rx * Math.cos(i.angle), o + .6 * i.rx * Math.sin(i.angle)), r.ellipse(a, o, .6 * i.rx, .45 * i.ry, i.angle, 0, 2 * Math.PI);
	}
	return {
		water: t,
		mud: n,
		sheen: r
	};
}
function Ls(e) {
	return zo(e) ? Fs(e, Ps.countryEvery).filter((e, t) => t % Ps.dryShare === 0) : [];
}
function Rs(e) {
	let t = zo(e);
	return {
		wet: Is(Fs(e, t ? Ps.countryEvery : Ps.every)),
		dry: t ? Is(Ls(e)) : void 0,
		gloss: t
	};
}
function zs(e, t, n) {
	e.fillStyle = Ps.water, e.fill(t.water), e.fillStyle = Ps.mud, e.fill(t.mud), e.fillStyle = Ps.sheen, e.fill(t.sheen), e.strokeStyle = Ps.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function Bs(e, t, n, r, i, a) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = Ps.damp, e.lineWidth = n, e.stroke(t), r.gloss && (e.strokeStyle = Ps.gloss, e.lineWidth = n * .55, e.stroke(t)), zs(e, r.wet, i)) : r.dry !== void 0 && zs(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var Vs = {
	reach: 1.3,
	fringe: .7,
	earth: "#5a4630",
	fringeColour: "rgba(90, 70, 48, 0.4)",
	lip: .16,
	lipPixels: 1.3,
	lipColour: "rgba(232, 214, 176, 0.9)",
	clodEvery: .9,
	clodRadius: [.12, .32],
	clod: "rgba(48, 36, 24, 0.55)"
};
function Hs(e) {
	let t = L(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += Vs.clodEvery) {
		let a = t.between(Vs.clodRadius[0], Vs.clodRadius[1]), o = e.width / 2 + t.between(.25, Vs.reach - .1), [s, c] = R(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function Us(e) {
	if (!zo(e)) return;
	let t = La(e, e.width / 2, La(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of Hs(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function Ws(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = Vs.fringeColour, e.lineWidth = n + 2 * (Vs.reach + Vs.fringe), e.stroke(t), e.strokeStyle = Vs.earth, e.lineWidth = n + 2 * Vs.reach, e.stroke(t), e.fillStyle = Vs.clod, e.fill(r.clods), e.restore();
}
function Gs(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = Vs.lipColour, e.lineWidth = Math.max(Vs.lip, Vs.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var Ks = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function qs(e) {
	let t = e.centreX.length, n = e.length / t;
	return ro(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(Ks.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, Ks.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function Js(e) {
	if (!zo(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + Ks.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of qs(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * Ks.light[0] + e.normalY[c] * Ks.light[1]);
			for (let [e, r] of [[[0, .5], -f], [[.5, 1], f]]) {
				let s = r > 0 ? t : n, f = [
					a(c, o * (i + e[0] * l)),
					a(u, o * (i + e[0] * d)),
					a(u, o * (i + e[1] * d)),
					a(c, o * (i + e[1] * l))
				];
				s.moveTo(...f[0]);
				for (let e of f.slice(1)) s.lineTo(...e);
				s.closePath();
			}
		}
		s.forEach(([e, t], n) => {
			let s = a(e, o * (i + t / 2));
			n === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
	}
	return {
		lit: t,
		shade: n,
		crest: r
	};
}
function Ys(e, t, n) {
	e.save(), e.fillStyle = Ks.lit, e.fill(t.lit), e.fillStyle = Ks.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = Ks.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var Xs = {
	apart: .8,
	fan: 3,
	spread: .55,
	run: 10,
	tight: 22,
	brake: 18,
	brakeOffsets: [
		-1.25,
		-.45,
		.45,
		1.25
	],
	edge: .4,
	fanColour: "rgba(58, 42, 26, 0.22)",
	brakeColour: "rgba(46, 32, 20, 0.3)",
	width: .3
};
function Zs(e, t) {
	let n = [], r = [];
	for (let i of t) nn(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function Qs(e) {
	let t = e.centreX.length, n = e.length / t, r = Mo(e), i = e.width / 2 - Xs.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of ro(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(Xs.run / n);
		for (let n = 1; n <= Xs.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * Xs.apart + u * n * Xs.spread * Math.max(0, c))]);
			}
			o.push(...Zs(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / Xs.tight) continue;
		let p = i - Math.round(Xs.brake / n);
		for (let n of Xs.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...Zs(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function $s(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function ec(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = Qs(e);
	return {
		fans: $s(e, t),
		brakes: $s(e, n)
	};
}
function tc(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = Xs.width, e.strokeStyle = Xs.fanColour, e.stroke(t.fans), e.strokeStyle = Xs.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var nc = {
	line: .7,
	slotWidth: 2.6,
	slotDepth: 1.4,
	width: .22,
	colour: "rgba(244, 242, 232, 0.88)",
	specksPerMetre: 6,
	scatter: .35,
	speck: .05,
	speckColour: "rgba(244, 242, 232, 0.6)"
};
function rc(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of Fo(e, !0)) {
		let i = t - nc.slotDepth, [a, o] = [r + nc.slotWidth / 2, r - nc.slotWidth / 2];
		n.push([
			R(e, i, a),
			R(e, t, a),
			R(e, t, o),
			R(e, i, o)
		]);
	}
	return n.push([R(e, 0, t), R(e, 0, -t)]), n;
}
function ic(e) {
	if (!zo(e)) return;
	let t = L(e, 90), n = new Path2D(), r = new Path2D(), i = rc(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * nc.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * nc.scatter, a + e * (s - a) + t.between(-1, 1) * nc.scatter];
				r.moveTo(n + nc.speck, c), r.arc(n, c, nc.speck, 0, 2 * Math.PI);
			}
		}
	}
	let [[a, o], [s, c]] = i[i.length - 1], l = new Path2D();
	return l.moveTo(a, o), l.lineTo(s, c), {
		marks: n,
		line: l,
		specks: r
	};
}
function ac(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = nc.colour, e.lineWidth = nc.line, e.stroke(t.line), e.lineWidth = Math.max(nc.width, n), e.stroke(t.marks), e.fillStyle = nc.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var oc = {
	margin: 80,
	tuftArea: 28,
	blade: [.35, .75],
	tufts: ["rgba(26, 50, 24, 0.55)", "rgba(120, 156, 82, 0.45)"],
	longArea: 260,
	longRadius: [3, 9],
	long: "rgba(170, 182, 100, 0.08)",
	specks: 120,
	spatter: [3, 11],
	speck: [.06, .2],
	dirt: "rgba(110, 82, 52, 0.7)"
};
function sc(e) {
	let t = L(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - oc.margin,
		r + oc.margin,
		i - oc.margin,
		a + oc.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / oc.tuftArea) }, () => s(oc.blade)), l = Array.from({ length: Math.round(o / oc.longArea) }, () => s(oc.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of ro(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < oc.specks; n++) {
			let n = oc.spatter[0] + (oc.spatter[1] - oc.spatter[0]) * t.nextFloat() ** 2, [r, i] = R(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(oc.speck[0], oc.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function cc(e) {
	if (!zo(e)) return;
	let { tufts: t, long: n, spatter: r } = sc(e), i = [new Path2D(), new Path2D()];
	t.forEach(({ x: e, y: t, r: n }, r) => {
		let a = i[r % 2];
		for (let r of [
			-.5,
			.05,
			.6
		]) a.moveTo(e, t), a.lineTo(e + n * Math.sin(r), t + n * Math.cos(r));
	});
	let a = (e) => {
		let t = new Path2D();
		for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
		return t;
	};
	return {
		tufts: i,
		long: a(n),
		spatter: a(r)
	};
}
function lc(e, t, n) {
	e.save(), e.fillStyle = oc.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = oc.tufts[n], e.stroke(t);
	}), e.fillStyle = oc.dirt, e.fill(t.spatter), e.restore();
}
// src/drift/road/rocks.ts
var J = {
	every: 9,
	out: [2.5, 14],
	radius: [.35, 1.1],
	corners: 7,
	stone: "#8a8c86",
	lit: "rgba(226, 228, 220, 0.4)",
	edge: "rgba(40, 42, 40, 0.5)",
	shadow: .5,
	roots: 4,
	reach: [.6, 1.6],
	root: .16,
	rootColour: "rgba(84, 62, 40, 0.7)",
	oldRuts: 5,
	gauge: 1.6,
	oldLength: [30, 70],
	oldColour: "rgba(40, 58, 30, 0.35)"
};
function uc(e) {
	let t = L(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += J.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + J.out[0] + (J.out[1] - J.out[0]) * t.nextFloat() ** 1.5, c = t.between(J.radius[0], J.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: J.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / J.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		us(e, l, u) - c * 1.15 < e.width / 2 + J.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function dc(e, t) {
	let n = L(e, 111);
	return t.flatMap((e) => Array.from({ length: J.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(J.reach[0], J.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function fc(e, t) {
	if (!zo(e)) return;
	let n = uc(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of dc(e, t)) a.moveTo(n, r), a.lineTo(i, o);
	let o = L(e, 112), s = new Path2D(), [c, l, u, d] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) c = Math.min(c, e.centreX[t]), l = Math.max(l, e.centreX[t]), u = Math.min(u, e.centreY[t]), d = Math.max(d, e.centreY[t]);
	for (let t = 0; t < J.oldRuts; t++) {
		let [t, n] = [o.between(c - 40, l + 40), o.between(u - 40, d + 40)], r = o.between(0, 2 * Math.PI), i = o.between(J.oldLength[0], J.oldLength[1]), a = o.between(-.012, .012);
		for (let o of [-J.gauge / 2, J.gauge / 2]) {
			let c = !1;
			for (let l = 0; l <= i; l += 2) {
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = us(e, u, d) > e.width / 2 + 3;
				f && c ? s.lineTo(u, d) : f && s.moveTo(u, d), c = f;
			}
		}
	}
	return {
		rocks: n,
		stones: r,
		lit: i,
		roots: a,
		oldRuts: s
	};
}
function pc(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = J.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = J.rootColour, e.lineWidth = Math.max(J.root, .8 * n), e.stroke(t.roots), Qo(e, t.rocks, J.shadow), e.fillStyle = J.stone, e.fill(t.stones), e.strokeStyle = J.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = J.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var mc = {
	width: .9,
	block: 2,
	exitRun: 6,
	red: "#c8332b",
	white: "#eef1f3"
};
function hc(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !nn(e, e.distance[n % t]), i = [], a = (e, n, a) => {
		let o = -1;
		for (let s = e; s <= n + 1; s++) {
			let e = s <= n && r(s);
			e && o < 0 && (o = s), !e && o >= 0 && (s - o > 1 && i.push({
				first: o % t,
				count: s - o,
				side: a
			}), o = -1);
		}
	};
	for (let [r, i, o] of ro(e)) {
		let s = Math.sign(e.curvature[i]), c = o < r ? o + t : o, l = i < r ? i + t : i;
		a(r, c, s), a(l, c + Math.round(mc.exitRun / n), -s);
	}
	return i;
}
function gc(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(mc.block / n)), i = e.width / 2, a = i - mc.width, o = new Path2D(), s = new Path2D(), c = (n, r) => [e.centreX[n % t] + r * e.normalX[n % t], e.centreY[n % t] + r * e.normalY[n % t]];
	for (let t of hc(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
		let l = Math.min(e + r, t.count - 1), u = n % 2 == 0 ? o : s, d = [];
		for (let n = e; n <= l; n++) d.push(c(t.first + n, t.side * i));
		for (let n = l; n >= e; n--) d.push(c(t.first + n, t.side * a));
		u.moveTo(d[0][0], d[0][1]);
		for (let [e, t] of d.slice(1)) u.lineTo(e, t);
		u.closePath();
	}
	return {
		red: o,
		white: s
	};
}
function _c(e, t) {
	e.fillStyle = mc.red, e.fill(t.red), e.fillStyle = mc.white, e.fill(t.white);
}
// src/drift/concrete/floor.ts
var vc = {
	floor: "#4f5250",
	outside: "#121315",
	rubber: "rgba(10, 10, 12, 0.16)",
	marks: "rgba(8, 8, 10, 0.75)"
}, Y = {
	bayWidth: M.carWidth + 1.4,
	bayDepth: M.carLength + 1.6,
	bayClear: 2.5,
	run: 3,
	oily: .35,
	aisle: 7,
	paint: "rgba(236, 238, 240, 0.78)",
	paintWidth: .12,
	wheelStop: "#85867f",
	oil: "rgba(10, 10, 12, 0.22)",
	number: .7,
	numberColour: "rgba(236, 238, 240, 0.7)",
	pillarEvery: 3,
	pillarSide: 1,
	bandSide: 1.6,
	pillarClear: 2,
	pillarColour: "#9a9b97",
	hazard: "#e8b923",
	hazardDark: "#1c1c1c",
	lampGap: 12,
	pool: 8.5,
	poolColour: "rgba(255, 222, 160, 0.2)",
	joint: 7.5,
	jointColour: "rgba(20, 20, 22, 0.22)",
	arrow: 3.2,
	arrowGap: 22,
	arrowClear: 1,
	rampWidth: 6,
	rampLength: 14,
	rampClear: 1.5,
	rampColour: "#646663",
	rampGroove: "rgba(20, 20, 22, 0.35)",
	wall: 2.4,
	wallColour: "#34373a",
	wallTop: "rgba(170, 174, 180, 0.45)",
	kerb: .4,
	kerbColour: "#8b8c87",
	kerbEdge: "#e8b923",
	sign: 3.4,
	signColour: "#1f5fa8",
	level: "P2"
};
function yc(e, t, n, r) {
	return Math.abs(St(e, t, n).offset) > e.width / 2 + e.apron + r;
}
function bc(e, t, n, r, i, a) {
	let [o, s] = [Math.max(1, Math.ceil(r / 1.5)), Math.max(1, Math.ceil(i / 1.5))];
	for (let c = 0; c <= o; c++) for (let l = 0; l <= s; l++) if (!yc(e, t + r * c / o, n + i * l / s, a)) return !1;
	return !0;
}
function xc(e) {
	let { bayDepth: t, aisle: n } = Y, r = [{
		y: e.minY,
		opens: 1
	}], i = [], a = [], o = e.minY + t;
	for (; o + n + 2 * t + n + t <= e.maxY;) {
		a.push(o + n / 2);
		let e = o + n + t;
		i.push(e), r.push({
			y: e - t,
			opens: -1
		}, {
			y: e,
			opens: 1
		}), o = e + t;
	}
	return a.push((o + e.maxY - t) / 2), r.push({
		y: e.maxY - t,
		opens: -1
	}), {
		rows: r,
		spines: i,
		aisles: a
	};
}
function Sc(e, t) {
	let n = new ht(Fa(e, 400)), { bayWidth: r, bayDepth: i } = Y, a = xc(t), o = [], s = [], c = t.minX + Y.kerb + 1;
	a.rows.forEach((a, s) => {
		let l = String.fromCharCode(65 + s), u = 0, d = [], f = () => {
			d.length >= Y.run && o.push(...d), d = [];
		};
		for (let o = c; o + r <= t.maxX - Y.kerb - 1; o += r) u += 1, bc(e, o, a.y, r, i, Y.bayClear) ? d.push({
			x: o,
			y: a.y,
			opens: a.opens,
			label: `${l}${u}`,
			oil: n.between(0, 1) < Y.oily
		}) : f();
		f();
	}), a.spines.forEach((n, i) => {
		let a = 0;
		for (let o = c + Y.pillarEvery * r; o < t.maxX - r; o += Y.pillarEvery * r) a += 1, yc(e, o, n, Y.pillarClear) && s.push({
			x: o,
			y: n,
			label: `${String.fromCharCode(65 + 2 * i + 1)}${a}`
		});
	});
	let l = [];
	for (let e of a.aisles) for (let n = t.minX + Y.lampGap / 2; n < t.maxX; n += Y.lampGap) l.push({
		x: n,
		y: e
	});
	let u = [];
	a.aisles.forEach((n, r) => {
		let i = r % 2 == 0 ? 1 : -1;
		for (let r = t.minX + Y.arrowGap / 2; r < t.maxX - Y.arrow; r += Y.arrowGap) bc(e, r - Y.arrow / 2, n - 1, Y.arrow, 2, Y.arrowClear) && u.push({
			x: r,
			y: n,
			dir: i
		});
	});
	let d = new Path2D();
	for (let e = Math.ceil(t.minX / Y.joint) * Y.joint; e < t.maxX; e += Y.joint) d.moveTo(e, t.minY), d.lineTo(e, t.maxY);
	for (let e of a.spines) d.moveTo(t.minX, e), d.lineTo(t.maxX, e);
	return {
		box: t,
		joints: d,
		lamps: l,
		bays: o,
		pillars: s,
		arrows: u,
		ramp: Cc(e, t),
		signs: wc(t)
	};
}
function Cc(e, t) {
	let { rampWidth: n, rampLength: r } = Y, i = [];
	for (let e = t.minY + Y.bayDepth + 1; e + n <= t.maxY - Y.bayDepth - 1; e += 1) i.push(e);
	for (let a of [t.maxX - r, t.minX]) {
		let o = i.find((t) => bc(e, a, t, r, n, Y.rampClear));
		if (o !== void 0) return {
			x: a,
			y: o,
			w: r,
			h: n,
			up: a === t.minX ? -1 : 1
		};
	}
}
function wc(e) {
	let t = Y.wall / 2;
	return [{
		x: e.minX - t,
		y: e.maxY - .3 * (e.maxY - e.minY)
	}, {
		x: e.maxX + t,
		y: e.minY + .3 * (e.maxY - e.minY)
	}];
}
function Tc(e, t, n, r, i, a) {
	e.save(), e.translate(n, r), e.scale(i / 100, -i / 100), e.fillStyle = a, e.font = "bold 100px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, 0, 0), e.restore();
}
function Ec(e, t, n, r, i, a) {
	e.save(), e.beginPath(), e.rect(t, n, r, i), e.clip(), e.fillStyle = Y.hazard, e.fillRect(t, n, r, i), e.fillStyle = Y.hazardDark;
	for (let o = -i; o < r; o += 2 * a) e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + o + a, n), e.lineTo(t + o + a + i, n + i), e.lineTo(t + o + i, n + i), e.fill();
	e.restore();
}
function Dc(e, t, n) {
	let { bayWidth: r, bayDepth: i } = Y;
	for (let n of t) {
		if (!n.oil) continue;
		let t = e.createRadialGradient(n.x + r / 2, n.y + i / 2, 0, n.x + r / 2, n.y + i / 2, 1.1);
		t.addColorStop(0, Y.oil), t.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = t, e.fillRect(n.x, n.y + i / 2 - 1.1, r, 2.2);
	}
	let a = new Path2D();
	for (let e of t) for (let t of [e.x, e.x + r]) a.moveTo(t, e.y), a.lineTo(t, e.y + i);
	e.lineCap = "butt", e.strokeStyle = Y.paint, e.lineWidth = Math.max(Y.paintWidth, n), e.stroke(a), e.fillStyle = Y.wheelStop;
	for (let n of t) {
		let t = n.opens === 1 ? n.y + .5 : n.y + i - .7;
		e.fillRect(n.x + .5, t, r - 1, .2);
	}
	if (!(Y.number / n < 4)) for (let n of t) {
		let t = n.opens === 1 ? n.y + i - 1 : n.y + 1;
		Tc(e, n.label, n.x + r / 2, t, Y.number, Y.numberColour);
	}
}
function Oc(e, { x: t, y: n, dir: r }) {
	let i = Y.arrow;
	e.save(), e.translate(t, n), e.scale(r, 1), e.fillStyle = Y.paint, e.beginPath(), e.moveTo(-i / 2, -.25), e.lineTo(i / 2 - 1, -.25), e.lineTo(i / 2 - 1, -.8), e.lineTo(i / 2, 0), e.lineTo(i / 2 - 1, .8), e.lineTo(i / 2 - 1, .25), e.lineTo(-i / 2, .25), e.closePath(), e.fill(), e.restore();
}
function kc(e, t, n) {
	let { x: r, y: i, w: a, h: o, up: s } = t;
	e.fillStyle = Y.rampColour, e.fillRect(r, i, a, o);
	let c = new Path2D();
	for (let e = r + .4; e < r + a; e += .6) c.moveTo(e, i), c.lineTo(e, i + o);
	e.strokeStyle = Y.rampGroove, e.lineWidth = Math.max(.08, .5 * n), e.stroke(c), Ec(e, r, i, a, .5, .5), Ec(e, r, i + o - .5, a, .5, .5), e.strokeStyle = Y.paint, e.lineWidth = Math.max(.25, n), e.lineJoin = "miter";
	for (let t of [
		.3,
		.5,
		.7
	]) {
		let n = r + t * a;
		e.beginPath(), e.moveTo(n - s * .8, i + o / 2 - 1.6), e.lineTo(n + s * .8, i + o / 2), e.lineTo(n - s * .8, i + o / 2 + 1.6), e.stroke();
	}
	Tc(e, s === 1 ? "P3" : "P1", r + (s === 1 ? .88 : .12) * a, i + o / 2, 1.4, Y.paint);
}
function Ac(e, t, n) {
	let { box: r } = t, [i, a] = [r.maxX - r.minX, r.maxY - r.minY];
	e.fillStyle = vc.floor, e.fillRect(r.minX, r.minY, i, a), e.save(), e.beginPath(), e.rect(r.minX, r.minY, i, a), e.clip();
	for (let n of t.lamps) {
		let t = e.createRadialGradient(n.x, n.y, 0, n.x, n.y, Y.pool);
		t.addColorStop(0, Y.poolColour), t.addColorStop(.5, "rgba(255, 222, 160, 0.08)"), t.addColorStop(1, "rgba(255, 222, 160, 0)"), e.fillStyle = t, e.fillRect(n.x - Y.pool, n.y - Y.pool, 2 * Y.pool, 2 * Y.pool);
	}
	e.strokeStyle = Y.jointColour, e.lineWidth = Math.max(.04, .6 * n), e.stroke(t.joints), t.ramp !== void 0 && kc(e, t.ramp, n), Dc(e, t.bays, n);
	for (let n of t.arrows) Oc(e, n);
	e.restore();
	for (let r of t.pillars) {
		let [t, i] = [Y.bandSide, Y.pillarSide];
		Ec(e, r.x - t / 2, r.y - t / 2, t, t, .3), e.fillStyle = Y.pillarColour, e.fillRect(r.x - i / 2, r.y - i / 2, i, i), .6 / n >= 3.5 && Tc(e, r.label, r.x, r.y, .6, Y.hazardDark);
	}
	e.lineJoin = "miter", e.strokeStyle = Y.kerbColour, e.lineWidth = Y.kerb, e.strokeRect(r.minX + Y.kerb / 2, r.minY + Y.kerb / 2, i - Y.kerb, a - Y.kerb), e.strokeStyle = Y.kerbEdge, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX + Y.kerb, r.minY + Y.kerb, i - 2 * Y.kerb, a - 2 * Y.kerb), e.strokeStyle = Y.wallColour, e.lineWidth = Y.wall, e.strokeRect(r.minX - Y.wall / 2, r.minY - Y.wall / 2, i + Y.wall, a + Y.wall), e.strokeStyle = Y.wallTop, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX - Y.wall, r.minY - Y.wall, i + 2 * Y.wall, a + 2 * Y.wall);
	for (let r of t.signs) {
		let t = Y.sign;
		e.fillStyle = Y.signColour, e.fillRect(r.x - t / 2, r.y - t / 2, t, t), e.strokeStyle = "#ffffff", e.lineWidth = Math.max(.12, n), e.strokeRect(r.x - t / 2 + .25, r.y - t / 2 + .25, t - .5, t - .5), Tc(e, Y.level, r.x, r.y, 1.8, "#ffffff");
	}
}
// src/drift/sand/beach.ts
var jc = {
	dune: "#dcc28c",
	road: "#c4a26a",
	verge: "#e6d3a2",
	marks: "rgba(112, 82, 44, 0.42)"
}, X = {
	margin: 80,
	verge: 1.4,
	lanes: {
		offset: 1.7,
		width: 1.1,
		colour: "rgba(150, 118, 72, 0.16)"
	},
	rippleArea: 22,
	rippleLength: [3, 8],
	rippleWave: .35,
	rippleClear: 3,
	ripple: "rgba(150, 118, 70, 0.32)",
	rippleLight: "rgba(255, 244, 214, 0.35)",
	wind: .6,
	windSpread: .25,
	clumps: 70,
	blades: 14,
	clumpSpread: 2,
	blade: [.8, 1.8],
	clumpClear: 6,
	grass: "rgba(112, 128, 70, 0.75)",
	postOut: 2.2,
	postGap: 4,
	postRadius: .16,
	post: "#5a4128",
	rope: "rgba(70, 52, 34, 0.7)",
	logs: 12,
	logLength: [2.5, 5.5],
	logWidth: [.3, .55],
	logClear: 9,
	log: "#8a7458",
	logEdge: "rgba(60, 44, 28, 0.8)"
};
function Mc(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return [
		t - X.margin,
		n + X.margin,
		r - X.margin,
		i + X.margin
	];
}
function Nc(e, t, n, r) {
	return Math.abs(St(e, t, n).offset) > e.width / 2 + r;
}
function Pc(e) {
	let t = L(e, 300), [n, r, i, a] = Mc(e), o = new Path2D(), s = new Path2D(), c = Math.round((r - n) * (a - i) / X.rippleArea);
	for (let l = 0; l < c; l++) {
		let c = t.between(n, r), l = t.between(i, a), u = t.between(X.rippleLength[0], X.rippleLength[1]);
		if (!Nc(e, c, l, X.rippleClear + u / 2)) continue;
		let d = X.wind + Math.PI / 2 + t.between(-X.windSpread, X.windSpread), [f, p] = [Math.cos(d), Math.sin(d)];
		for (let [e, t] of [[o, 0], [s, .18]]) for (let n = 0; n <= 6; n++) {
			let r = (n / 6 - .5) * u, i = X.rippleWave * Math.sin(n / 6 * Math.PI) + t, a = c + r * f - i * p, o = l + r * p + i * f;
			n === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
		}
	}
	return [o, s];
}
function Fc(e) {
	let t = L(e, 301), [n, r, i, a] = Mc(e), o = new Path2D(), s = 0;
	for (let c = 0; s < X.clumps && c < X.clumps * 20; c++) {
		let c = t.between(n, r), l = t.between(i, a);
		if (Nc(e, c, l, X.clumpClear)) {
			s += 1;
			for (let e = 0; e < X.blades; e++) {
				let e = c + t.between(-X.clumpSpread, X.clumpSpread) * .4, n = l + t.between(-X.clumpSpread, X.clumpSpread) * .4, r = t.between(0, 2 * Math.PI), i = t.between(X.blade[0], X.blade[1]);
				o.moveTo(e, n), o.lineTo(e + i * Math.cos(r), n + i * Math.sin(r));
			}
		}
	}
	return o;
}
function Ic(e) {
	let t = La(e, X.lanes.offset);
	return La(e, -X.lanes.offset, t);
}
function Lc(e) {
	let t = new Path2D(), n = new Path2D(), r = e.centreX.length, i = e.length / r;
	for (let [a, o, s] of ro(e)) {
		let c = -Math.sign(e.curvature[o]) * (e.width / 2 + X.postOut), l = (s - a + r) % r, u = !1;
		for (let r = a * i; r <= (a + l) * i; r += X.postGap) {
			let [i, a] = R(e, r, c);
			t.moveTo(i + X.postRadius, a), t.arc(i, a, X.postRadius, 0, 2 * Math.PI), u ? n.lineTo(i, a) : n.moveTo(i, a), u = !0;
		}
	}
	return [t, n];
}
function Rc(e) {
	let t = L(e, 302), [n, r, i, a] = Mc(e), o = [];
	for (let s = 0; o.length < X.logs && s < X.logs * 30; s++) {
		let s = t.between(n + X.margin / 2, r - X.margin / 2), c = t.between(i + X.margin / 2, a - X.margin / 2);
		Nc(e, s, c, X.logClear) && o.push({
			x: s,
			y: c,
			angle: t.between(0, Math.PI),
			length: t.between(X.logLength[0], X.logLength[1]),
			width: t.between(X.logWidth[0], X.logWidth[1])
		});
	}
	return o;
}
function zc(e) {
	let [t, n] = Pc(e), [r, i] = Lc(e);
	return {
		verge: X.verge,
		ripples: t,
		ripplesLight: n,
		grass: Fc(e),
		lanes: Ic(e),
		posts: r,
		rope: i,
		logs: Rc(e)
	};
}
function Bc(e, t, n) {
	e.lineCap = "round", e.lineWidth = Math.max(.12, n), e.strokeStyle = X.rippleLight, e.stroke(t.ripplesLight), e.strokeStyle = X.ripple, e.stroke(t.ripples);
	for (let r of t.logs) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.roundRect(-r.length / 2, -r.width / 2, r.length, r.width, r.width / 2), e.fillStyle = X.log, e.fill(), e.strokeStyle = X.logEdge, e.lineWidth = Math.max(.06, n), e.stroke(), e.restore();
	e.strokeStyle = X.grass, e.lineWidth = Math.max(.12, n), e.stroke(t.grass);
}
function Vc(e, t, n, r) {
	e.lineJoin = "round", e.strokeStyle = jc.verge, e.lineWidth = n + 2 * r.verge, e.stroke(t), e.strokeStyle = jc.road, e.lineWidth = n, e.stroke(t), e.strokeStyle = X.lanes.colour, e.lineWidth = X.lanes.width, e.stroke(r.lanes);
}
function Hc(e, t, n) {
	e.strokeStyle = X.rope, e.lineWidth = Math.max(.08, n), e.stroke(t.rope), e.fillStyle = X.post, e.fill(t.posts);
}
// src/drift/garage/paint.ts
var Uc = 9, Wc = 2.6;
function Gc(e, t, n, r, i) {
	if (t.glow === "") return;
	e.save(), e.globalCompositeOperation = "lighter", e.scale(1, r * 1.5 / n);
	let a = n * .78, o = e.createRadialGradient(0, 0, a * .2, 0, 0, a);
	o.addColorStop(0, `rgba(${t.glow}, ${.35 + .4 * i})`), o.addColorStop(1, `rgba(${t.glow}, 0)`), e.fillStyle = o, e.beginPath(), e.arc(0, 0, a, 0, 2 * Math.PI), e.fill(), e.restore();
}
function Kc(e, t, n, r, i) {
	if (i <= 0) return;
	let a = n / 2, o = t.lamps === "bar" ? [0] : [r * .3, -r * .3];
	e.save(), e.globalCompositeOperation = "lighter";
	let s = e.createLinearGradient(a, 0, a + Uc, 0);
	s.addColorStop(0, `rgba(${t.beam}, ${.24 * i})`), s.addColorStop(1, `rgba(${t.beam}, 0)`), e.fillStyle = s;
	for (let n of o) {
		let i = t.lamps === "bar" ? Wc * 1.3 : Wc;
		e.beginPath(), e.moveTo(a, n - r * .12), e.lineTo(a + Uc, n - i), e.lineTo(a + Uc, n + i), e.lineTo(a, n + r * .12), e.closePath(), e.fill();
	}
	e.restore();
}
function qc(e, t, n, r, i) {
	if (t === "plain") return;
	let a = r / 2, o = i / 2;
	e.save(), e.beginPath(), e.rect(-a, -o, r, i), e.clip(), e.fillStyle = n, e.strokeStyle = n, {
		stripes: () => {
			for (let t of [-.14, .04]) e.fillRect(-a, t * i, r, i * .1);
		},
		band: () => {
			for (let t of [-.4, .28]) e.fillRect(-a * .85, t * i, r * .85, i * .12);
		},
		chevrons: () => {
			e.lineWidth = i * .1;
			for (let t of [
				.42,
				.34,
				-.3,
				-.38
			]) e.beginPath(), e.moveTo(t * r - r * .06, -o * .7), e.lineTo(t * r, 0), e.lineTo(t * r - r * .06, o * .7), e.stroke();
		},
		checker: () => {
			let t = i / 4;
			for (let n = 0; n < 4; n++) for (let r = 0; r < 3; r++) (n + r) % 2 == 0 && e.fillRect(-a + r * t, -o + n * t, t, t);
		},
		split: () => {
			e.beginPath(), e.moveTo(-a, -o), e.lineTo(r * .12, -o), e.lineTo(-r * .12, o), e.lineTo(-a, o), e.closePath(), e.fill();
		},
		bolt: () => {
			for (let t of [1, -1]) e.beginPath(), e.moveTo(-a, t * o * .55), e.lineTo(-r * .05, t * o * .75), e.lineTo(-r * .02, t * o * .5), e.lineTo(a, t * o * .85), e.lineTo(r * .02, t * o * .98), e.lineTo(r * .05, t * o * 1.2), e.closePath(), e.fill();
		},
		dots: () => {
			for (let [t, n, a] of [
				[
					-.38,
					.55,
					.13
				],
				[
					-.2,
					-.6,
					.1
				],
				[
					.36,
					.5,
					.1
				],
				[
					.42,
					-.45,
					.14
				],
				[
					-.42,
					-.35,
					.08
				],
				[
					0,
					.75,
					.07
				]
			]) e.beginPath(), e.arc(t * r, n * o, a * i, 0, 2 * Math.PI), e.fill();
		}
	}[t](), e.restore();
}
function Jc(e, t, n, r, i) {
	let a = n / 2, o = r / 2, s = n * .035, c = t.lamps === "bar" ? [[0, o * 1.6]] : t.lamps === "quad" ? [
		.62,
		.36,
		-.36,
		-.62
	].map((e) => [e * o, r * .12]) : [[o * .58, r * .2], [-o * .58, r * .2]], l = (t, n, r) => {
		e.fillStyle = t;
		for (let [t, i] of c) e.fillRect(n - s - r, t - i / 2 - r, s * 2 + r * 2, i + r * 2);
	};
	i > 0 && l(`rgba(${t.beam}, ${.35 * i})`, a - s, r * .08), l(`rgb(${t.beam})`, a - s, 0), e.fillStyle = i > 0 ? "#ff3b30" : "#b3261e";
	for (let t of [o * .62, -o * .62]) e.fillRect(-a, t - r * .08, s * 1.4, r * .16);
}
function Yc(e, t, n, r) {
	let i = Math.cos(e.heading), a = Math.sin(e.heading), o = (t, n) => ({
		x: e.x + t * i - n * a,
		y: e.y + t * a + n * i
	}), s = t.lamps === "bar" ? [0] : [r * .3, -r * .3], c = Math.atan2(t.lamps === "bar" ? Wc * 1.3 : Wc, Uc), l = s.map((t) => ({
		...o(n / 2, t),
		radius: Uc,
		heading: e.heading,
		spread: c
	}));
	return t.glow === "" ? l : [...l, {
		...o(0, 0),
		radius: n * .78
	}];
}
// src/drift/draw.ts
var Z = {
	grass: "#2c4a2f",
	edge: "#d6dbe1",
	asphalt: "#3b4149",
	dirt: "#7d6141",
	start: "#f4f6f8",
	line: "rgba(236, 240, 244, 0.7)",
	check: "#14181d",
	marks: "rgba(15, 18, 22, 0.55)",
	carved: "rgba(255, 255, 255, 0.55)",
	groove: "rgba(96, 138, 166, 0.35)",
	ghost: "#8fb5e4",
	out: "#6b7480",
	label: "#e4ebf3",
	shade: "rgba(11, 17, 24, 0.78)",
	lot: "#474c53",
	lotEdge: "#8a9098",
	rubber: "rgba(20, 23, 27, 0.28)",
	bay: "rgba(232, 236, 240, 0.4)",
	apron: "rgba(236, 196, 74, 0.8)",
	cone: "#f26b1d",
	coneBand: "#f8f4ee",
	coneEdge: "#3a1a06",
	snow: "#dde6ec",
	iceEdge: "#6f9ab4"
}, Q = {
	margin: 10,
	indoorMargin: 14,
	bayWidth: 3.6,
	bayDepth: 7,
	rowSpacing: 30,
	clear: 2.5,
	paint: .2,
	dash: 1.6,
	cone: .3,
	coneLying: [.75, .32]
}, Xc = 110, Zc = 5, Qc = .5, $c = 20, el = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, tl = /* @__PURE__ */ new Set(["Mudlark Woods"]), nl = 8;
function rl(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function il(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function al(e, t, n) {
	return Math.abs(St(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function ol(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => al(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function sl(e, t, n) {
	let r = new Path2D();
	r.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let i = il(e, e.width / 2 + e.apron);
	i.addPath(il(e, -(e.width / 2 + e.apron)));
	let a = new Path2D();
	if (!n) return {
		slab: r,
		apron: i,
		bays: a
	};
	ol(e, a, t.minX, t.maxX, t.maxY, -1), ol(e, a, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) ol(e, a, t.minX, t.maxX, n, 1), ol(e, a, t.minX, t.maxX, n, -1);
	return {
		slab: r,
		apron: i,
		bays: a
	};
}
function cl(e, t = void 0, n = "") {
	let r = e.centreX.length, i = rl(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = e.dirt.map(([t, n]) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), rl(e, i, o);
	}), s = new Path2D(), c = !1;
	for (let t = 0; !e.ice && e.floor !== "sand" && t <= (e.finish > 0 ? r - 1 : r); t++) {
		let n = e.distance[t % r], i = ![
			-el.clear,
			0,
			el.clear
		].some((t) => nn(e, (n + t + e.length) % e.length));
		i && c ? s.lineTo(e.centreX[t % r], e.centreY[t % r]) : i && s.moveTo(e.centreX[t % r], e.centreY[t % r]), c = i;
	}
	let l = e.width / 2, u = [
		e.centreX[0] + l * e.normalX[0],
		e.centreY[0] + l * e.normalY[0],
		e.centreX[0] - l * e.normalX[0],
		e.centreY[0] - l * e.normalY[0]
	], d = e.finish > 0 ? ((t) => [
		e.centreX[t] + l * e.normalX[t],
		e.centreY[t] + l * e.normalY[t],
		e.centreX[t] - l * e.normalX[t],
		e.centreY[t] - l * e.normalY[t]
	])(Math.round(e.finish / a)) : void 0, f = 1e400, p = -1e400, m = 1e400, h = -1e400;
	for (let t = 0; t < r; t++) f = Math.min(f, e.centreX[t]), p = Math.max(p, e.centreX[t]), m = Math.min(m, e.centreY[t]), h = Math.max(h, e.centreY[t]);
	let g = e.floor === "concrete" ? Q.indoorMargin : Q.margin, _ = t === void 0 ? e.width : e.width / 2 + e.apron + g, v = {
		minX: f - _,
		maxX: p + _,
		minY: m - _,
		maxY: h + _
	};
	if (t !== void 0) {
		let t = e.floor === "concrete" ? Sc(e, v) : void 0;
		return {
			road: i,
			lot: sl(e, v, t === void 0),
			concrete: t,
			sand: void 0,
			dirt: o,
			line: new Path2D(),
			start: u,
			bounds: v,
			lake: void 0,
			cracks: void 0,
			banks: void 0,
			shore: void 0,
			poles: void 0,
			depth: void 0,
			curbs: void 0,
			grass: void 0,
			asphalt: void 0,
			dirtLook: void 0,
			scenery: void 0,
			runoff: void 0,
			gantry: void 0,
			puddles: void 0,
			berm: void 0,
			banking: void 0,
			ruts: void 0,
			chalk: void 0,
			rough: void 0,
			rocks: void 0
		};
	}
	if (e.floor === "sand") return ll(e, i, o, s, u, d, v);
	let y = e.ice ? void 0 : vs(e, tl.has(n));
	return {
		road: i,
		lot: void 0,
		concrete: void 0,
		sand: void 0,
		dirt: o,
		line: s,
		start: u,
		finish: d,
		bounds: v,
		lake: e.ice ? ko(e) : void 0,
		cracks: e.ice ? Ya(e) : void 0,
		banks: e.ice ? Ha(e) : void 0,
		shore: e.ice ? vo(e) : void 0,
		poles: e.ice ? ao(e) : void 0,
		depth: e.ice ? wo(e) : void 0,
		curbs: e.ice ? void 0 : gc(e),
		grass: e.ice ? void 0 : Yo(e),
		asphalt: e.ice ? void 0 : Io(e),
		dirtLook: e.ice ? void 0 : Uo(e),
		scenery: y,
		runoff: e.ice ? void 0 : Es(e),
		gantry: e.ice ? void 0 : As(e),
		puddles: e.ice ? void 0 : Rs(e),
		berm: e.ice ? void 0 : Us(e),
		banking: e.ice ? void 0 : Js(e),
		ruts: e.ice ? void 0 : ec(e),
		chalk: e.ice ? void 0 : ic(e),
		rough: e.ice ? void 0 : cc(e),
		rocks: y === void 0 ? void 0 : fc(e, y.trees)
	};
}
function ll(e, t, n, r, i, a, o) {
	return {
		road: t,
		lot: void 0,
		concrete: void 0,
		sand: zc(e),
		dirt: n,
		line: r,
		start: i,
		finish: a,
		bounds: o,
		lake: void 0,
		cracks: void 0,
		banks: void 0,
		shore: void 0,
		poles: void 0,
		depth: void 0,
		curbs: void 0,
		grass: void 0,
		asphalt: void 0,
		dirtLook: void 0,
		scenery: void 0,
		runoff: void 0,
		gantry: void 0,
		puddles: void 0,
		berm: void 0,
		banking: void 0,
		ruts: void 0,
		chalk: void 0,
		rough: void 0,
		rocks: void 0
	};
}
function ul(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min($c, e));
	return {
		x: n.x + a(Qc * (n.vx * r - n.vy * i)),
		y: n.y + a(Qc * (n.vx * i + n.vy * r)),
		scale: Math.max(t / Xc, Zc)
	};
}
function dl(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function fl(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function pl(e, t, n, r) {
	let i = n.lot;
	n.concrete === void 0 ? (e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab)) : Ac(e, n.concrete, r), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = n.concrete === void 0 ? Z.rubber : vc.rubber, e.lineWidth = n.concrete === void 0 ? t.width : .6 * t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), _l(e, n.start);
}
function ml(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function hl(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function gl(e, t, n, r, i) {
	if (n.lot !== void 0) pl(e, t, n, r);
	else if (n.sand !== void 0) Bc(e, n.sand, r), Vc(e, n.road, t.width, n.sand), Hc(e, n.sand, r), _l(e, n.start);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && xo(e, n.shore, r), n.grass !== void 0 && Xo(e, n.grass), n.rough !== void 0 && lc(e, n.rough, r), n.rocks !== void 0 && pc(e, n.rocks, r), n.runoff !== void 0 && Ds(e, n.runoff, r), n.banking !== void 0 && Ys(e, n.banking, r), n.scenery !== void 0 && Ss(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Z.iceEdge : Z.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road)) : Ws(e, n.road, t.width, n.berm) : Ua(e, n.banks), n.lake === void 0 ? (e.strokeStyle = Z.asphalt, e.lineWidth = t.width, e.stroke(n.road)) : Ao(e, n.lake), n.depth !== void 0 && To(e, n.depth), n.asphalt !== void 0 && Lo(e, n.asphalt, r), n.curbs !== void 0 && _c(e, n.curbs), n.cracks !== void 0 && Xa(e, n.cracks, r), n.banks !== void 0 && Wa(e, n.banks), n.poles !== void 0 && oo(e, n.poles, r), e.strokeStyle = Z.dirt;
		for (let t of n.dirt) e.stroke(t);
		n.dirtLook !== void 0 && Wo(e, t, n.dirtLook), n.ruts !== void 0 && tc(e, n.ruts), n.berm !== void 0 && Gs(e, n.berm, r), n.puddles !== void 0 && Bs(e, n.road, t.width, n.puddles, r, i), e.strokeStyle = Z.line, e.lineWidth = Math.max(el.width, r), e.setLineDash([el.dash, el.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? _l(e, n.start) : ac(e, n.chalk, r), n.finish !== void 0 && _l(e, n.finish), n.gantry !== void 0 && js(e, n.gantry, r);
	}
}
function _l(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / nl;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < nl; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function vl(e, t, n) {
	let r = n.ice;
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = r ? Z.carved : n.floor === "sand" ? jc.marks : n.floor === "concrete" ? vc.marks : Z.marks, e.lineWidth = yl.wheel[1] * 1.2, e.stroke(), r && (e.strokeStyle = Z.groove, e.lineWidth = yl.wheel[1] * .35, e.stroke());
}
var yl = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function bl(e, t, n, r, i, a = [1, 1], o, s = 0) {
	let c = t.car, l = M.carLength, u = M.carWidth;
	e.save(), e.globalAlpha = r, $o(e, [{
		x: c.x,
		y: c.y,
		angle: c.heading,
		length: l * a[0],
		width: u * a[1]
	}], yl.shadow), e.translate(c.x, c.y), e.rotate(c.heading), e.scale(a[0], a[1]), o !== void 0 && !t.disqualified && (Gc(e, o, l, u, s), Kc(e, o, l, u, s));
	let [d, f] = yl.wheel;
	e.fillStyle = yl.tyre;
	for (let [t, n] of Sr) e.save(), e.translate(t, n), t > 0 && e.rotate(c.steer), e.fillRect(-d / 2, -f / 2, d, f), e.restore();
	let p = Math.max(-yl.mostRoll, Math.min(yl.mostRoll, -yl.roll * c.vx * c.yawRate));
	e.translate(0, p);
	let m = u * .86;
	e.fillStyle = t.disqualified ? Z.out : n, e.fillRect(-l / 2, -m / 2, l, m), o !== void 0 && !t.disqualified && qc(e, o.decal, o.trim, l, m), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-l / 2, -m / 2, l, m), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(l * .08, -m * .38, l * .2, m * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-l * .22, -m * .36, l * .3, m * .72), o !== void 0 && Jc(e, o, l, m, t.disqualified ? 0 : s), e.restore();
}
function xl(e, t, n, r) {
	bl(e, {
		car: {
			x: 0,
			y: 0,
			heading: 0,
			steer: .25,
			vx: 0,
			yawRate: 0
		},
		disqualified: !1
	}, t.paint, 1, n, [1, 1], t, r);
}
function Sl(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = dl(t.paths, i - 8, i - 8);
	fl(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, t.look.paint]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Cl(e) {
	return e.ice ? Z.snow : e.floor === "sand" ? jc.dune : e.floor === "concrete" ? vc.outside : Z.grass;
}
function wl(e, t, n, r, i, a, o) {
	e.setTransform(o, 0, 0, o, 0, 0), e.fillStyle = Cl(t), e.fillRect(0, 0, a[0], a[1]), fl(e, i, o, [0, 0], a), gl(e, t, n, 1 / i.scale, !1), r !== void 0 && ml(e, r, new Uint8Array(r.conesX.length), 1 / i.scale), e.setTransform(1, 0, 0, 1, 0, 0);
}
function Tl(e, t, n, r, i, a) {
	wl(e, t, n, r, dl(n, i[0], i[1]), i, a);
}
function El(e, t, n) {
	return [...Yc(e, t, M.carLength, M.carWidth), {
		x: e.x,
		y: e.y,
		radius: 4
	}].map((e) => ({
		...e,
		strength: n
	}));
}
var Dl, Ol;
function kl() {
	return Ol ??= import("./chunks/night-DgCSwbS7.js").then((e) => {
		Dl = e;
	}, () => {
		Ol = void 0;
	});
}
function Al(e, t, n, r) {
	let { daylight: i } = t;
	if (i.shade <= 0 && i.fog === "") return;
	if (Dl === void 0) {
		kl();
		return;
	}
	let a = [...El(t.ghost.car, t.look, .6), ...El(t.you.car, t.look, 1)];
	Dl.drawNight(e, i, t.track, a, t.you.car, r, n, t.lot, t.knocked);
}
function jl(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Cl(t.track), e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? dl(t.paths, n[0], n[1]) : ul(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	fl(e, a, r, t.shake, n), gl(e, t.track, t.paths, 1 / a.scale, t.wet), vl(e, t.marks, t.track), t.lot !== void 0 && (hl(e, t.flights, 1 / a.scale), ml(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (Qa(e, t.track, t.ghost, Z.ghost, .6), Qa(e, t.track, t.you, t.look.paint, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	bl(e, t.ghost, Z.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-M.carLength / 2, -M.carWidth / 2, M.carLength, M.carWidth), e.restore()), bl(e, t.you, t.look.paint, 1, 1 / a.scale, t.carScale, t.look, t.daylight.dark), t.paths.gantry !== void 0 && Ms(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), Al(e, t, 1 / a.scale, Math.hypot(n[0], n[1]) / a.scale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || Sl(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), Ui(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/gamepad.ts
var Ml = {
	deadZone: .15,
	triggerDeadZone: .05,
	button: {
		a: 0,
		rightBumper: 5,
		leftTrigger: 6,
		rightTrigger: 7,
		select: 8,
		start: 9,
		left: 14,
		right: 15
	}
};
function Nl(e, t) {
	let n = Math.abs(e);
	return n <= t ? 0 : Math.sign(e) * (n - t) / (1 - t);
}
function Pl(e, t) {
	return e.buttons[t]?.value ?? 0;
}
function Fl(e, t) {
	return e.buttons[t]?.pressed ?? !1;
}
function Il(e) {
	let { button: t } = Ml, n = -Nl(e.axes[0] ?? 0, Ml.deadZone), r = +!!Fl(e, t.left) - !!Fl(e, t.right), i = Math.max(-1, Math.min(1, n + r)), a = Nl(Pl(e, t.rightTrigger), Ml.triggerDeadZone), o = Nl(Pl(e, t.leftTrigger), Ml.triggerDeadZone), s = Fl(e, t.a) || Fl(e, t.rightBumper) ? 1 : 0;
	if (i !== 0 || a !== 0 || o !== 0 || s !== 0) return {
		steer: i,
		throttle: o > 0 ? -o : a,
		handbrake: s
	};
}
function Ll(e, t) {
	return [...e.navigator.getGamepads?.() ?? []].filter((e) => e !== null && e.connected && e.mapping === "standard")[t];
}
function Rl(e, t) {
	let n = {
		pause: e !== void 0 && Fl(e, Ml.button.start),
		reset: e !== void 0 && Fl(e, Ml.button.select)
	};
	return {
		presses: {
			pause: n.pause && !t.pause,
			reset: n.reset && !t.reset
		},
		now: n
	};
}
// src/drift/builder/kit.ts
var zl = {
	button: S,
	el: x,
	uniqueId: C,
	injectCss: s,
	buildLevel: da,
	GROUNDS: Xi,
	LevelError: ta,
	LIMITS: Zi,
	parseLevel: oa,
	shareAt: fa,
	levelFile: Sa,
	levelLink: xa,
	readLevelFile: Ca,
	encodeLevel: va,
	decodeLevel: ya,
	padFor: Ll,
	trackPaths: cl,
	drawTrackView: wl,
	drawTrackArt: Tl
}, Bl = { url: "" };
// src/drift/together/logButton.ts
function Vl(e, t) {
	return `drift-run-${e.track.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").toLowerCase()}-${t.toISOString().slice(0, 16).replace(/[-:T]/g, "")}.json`;
}
function Hl(e, t) {
	let n = S("Save run log", () => {
		let n = t();
		if (n === void 0) return;
		let r = URL.createObjectURL(new Blob([dr(n)], { type: "application/json" })), i = e.createElement("a");
		i.href = r, i.download = Vl(n, /* @__PURE__ */ new Date()), i.click(), setTimeout(() => URL.revokeObjectURL(r), 0);
	}, { title: "Download every control of this run, to replay it or send with a report about the handling" });
	return {
		element: n,
		refresh: (e) => {
			n.disabled = !e;
		}
	};
}
// src/drift/together/replay.ts
function Ul(e, t, n) {
	let { inputs: r, checks: i } = e.recorder, a = r.length / 3;
	if (a === 0) return;
	let o = i.length < nr(a) ? [...i, Zn(e.you)] : i;
	return {
		...t,
		build: n,
		physics: $n,
		shape: er(e.track),
		inputs: Int8Array.from(r),
		checks: Uint32Array.from(o),
		finish: e.you.lapSteps >= 0 ? e.you.lapSteps : void 0,
		result: Br(e, t.drift)
	};
}
function Wl(e, t, n) {
	let r = wr(t, e.wet ? yr : 1, void 0, e.laps, n);
	return r.started = !0, r;
}
function Gl(e, t, n, r) {
	let i = Wl(e, t, n), a, o = ir(e);
	for (let t = 0; t < o; t++) {
		Pr(i, rr(e, t)), r?.(i);
		let n = t + 1 === o;
		if (a === void 0 && ((t + 1) % Wn === 0 || n)) {
			let n = Math.ceil((t + 1) / Wn) - 1;
			e.checks[n] !== Zn(i.you) && (a = t + 1);
		}
	}
	let s = [...e.physics === $n ? [] : ["the handling has changed since the run was recorded"], ...e.shape === er(t) ? [] : ["the track has changed since the run was recorded"]];
	return {
		session: i,
		differsAt: a,
		changed: s,
		result: Br(i, e.drift)
	};
}
// src/drift/together/bests.ts
function Kl(e, t) {
	return `${e}:run:${t}`;
}
function ql(e, t) {
	let n = null;
	try {
		n = e?.getItem(t) ?? null;
	} catch {
		return;
	}
	if (n === null) return;
	let r = gr(n);
	return typeof r == "string" || r.result === void 0 ? void 0 : r;
}
function Jl(e, t, n) {
	if (e === void 0 || n?.result === void 0) return !1;
	let r = ql(e, t);
	if (r?.result !== void 0 && r.result <= n.result) return !1;
	try {
		return e.setItem(t, dr(n)), !0;
	} catch {
		return !1;
	}
}
function Yl(e) {
	let t = ir(e), n = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	};
	return (r, i) => i.steps < t ? rr(e, i.steps) : n;
}
function Xl(e, t, n) {
	let r = Gl(e, t, n);
	if (r.differsAt === void 0 && r.result !== void 0 && r.result === e.result) return {
		driver: Yl(e),
		lap: r.result
	};
}
// src/drift/garage/look.ts
var Zl = [
	{
		id: "ember",
		name: "Ember",
		colour: "#e0a43a"
	},
	{
		id: "signal",
		name: "Signal red",
		colour: "#d8413a"
	},
	{
		id: "flare",
		name: "Flare pink",
		colour: "#e0479e"
	},
	{
		id: "violet",
		name: "Violet",
		colour: "#7a4fd6"
	},
	{
		id: "cobalt",
		name: "Cobalt",
		colour: "#2547b8"
	},
	{
		id: "teal",
		name: "Teal",
		colour: "#14a394"
	},
	{
		id: "moss",
		name: "Moss",
		colour: "#3f8f3a"
	},
	{
		id: "lime",
		name: "Lime",
		colour: "#a6d63a"
	},
	{
		id: "sun",
		name: "Sun",
		colour: "#f2d33c"
	},
	{
		id: "chalk",
		name: "Chalk",
		colour: "#eef0ea"
	},
	{
		id: "graphite",
		name: "Graphite",
		colour: "#3b4048"
	},
	{
		id: "night",
		name: "Night",
		colour: "#15181d"
	}
], Ql = [
	"plain",
	"stripes",
	"band",
	"chevrons",
	"checker",
	"split",
	"bolt",
	"dots"
], $l = {
	plain: "Plain",
	stripes: "Twin stripes",
	band: "Side band",
	chevrons: "Chevrons",
	checker: "Checker tail",
	split: "Two tone",
	bolt: "Bolt",
	dots: "Dots"
}, eu = [
	{
		id: "off",
		name: "Off",
		rgb: ""
	},
	{
		id: "cyan",
		name: "Cyan",
		rgb: "64, 226, 255"
	},
	{
		id: "magenta",
		name: "Magenta",
		rgb: "255, 70, 200"
	},
	{
		id: "green",
		name: "Green",
		rgb: "90, 255, 120"
	},
	{
		id: "amber",
		name: "Amber",
		rgb: "255, 170, 40"
	},
	{
		id: "red",
		name: "Red",
		rgb: "255, 60, 60"
	},
	{
		id: "white",
		name: "White",
		rgb: "235, 240, 255"
	}
], tu = [
	"twin",
	"quad",
	"bar"
], nu = {
	twin: "Twin",
	quad: "Quad",
	bar: "Light bar"
}, ru = [
	{
		id: "warm",
		name: "Warm",
		rgb: "255, 232, 180"
	},
	{
		id: "cold",
		name: "Cold",
		rgb: "205, 228, 255"
	},
	{
		id: "amber",
		name: "Amber",
		rgb: "255, 190, 70"
	},
	{
		id: "violet",
		name: "Violet",
		rgb: "200, 160, 255"
	}
], iu = {
	paint: "ember",
	decal: "plain",
	trim: "night",
	glow: "off",
	lamps: "twin",
	beam: "warm"
};
function au(e) {
	let t = typeof e == "object" && e ? e : {}, n = (e, n) => e.find((e) => e === t[n]) ?? iu[n];
	return {
		paint: n(Zl.map((e) => e.id), "paint"),
		decal: n(Ql, "decal"),
		trim: n(Zl.map((e) => e.id), "trim"),
		glow: n(eu.map((e) => e.id), "glow"),
		lamps: n(tu, "lamps"),
		beam: n(ru.map((e) => e.id), "beam")
	};
}
var ou = (e, t) => e.find((e) => e.id === t) ?? e[0];
function su(e) {
	return {
		paint: ou(Zl, e.paint).colour,
		decal: e.decal,
		trim: ou(Zl, e.trim).colour,
		glow: ou(eu, e.glow).rgb,
		lamps: e.lamps,
		beam: ou(ru, e.beam).rgb
	};
}
// src/drift/light/daylight.ts
var cu = [
	"day",
	"dawn",
	"dusk",
	"night"
], lu = {
	day: "Day",
	dawn: "Dawn",
	dusk: "Dusk",
	night: "Night"
}, uu = {
	day: {
		shade: 0,
		tint: "#000000",
		dark: 0,
		lamps: !1
	},
	dawn: {
		shade: .38,
		tint: "#3a3058",
		dark: .45,
		lamps: !1
	},
	dusk: {
		shade: .5,
		tint: "#4a2038",
		dark: .6,
		lamps: !0
	},
	night: {
		shade: .84,
		tint: "#050a1c",
		dark: 1,
		lamps: !0
	}
}, du = {
	day: "205, 213, 220",
	dawn: "168, 156, 184",
	dusk: "132, 104, 120",
	night: "38, 46, 66"
}, fu = {
	shade: .12,
	dark: .7
};
function pu(e, t, n, r = !1) {
	if (n.floor === "concrete") return {
		shade: 0,
		tint: "#000000",
		dark: 1,
		lamps: !1,
		fog: ""
	};
	let i = {
		...uu[e],
		fog: r ? du[e] : ""
	};
	return t ? {
		...i,
		shade: Math.max(i.shade, fu.shade),
		dark: Math.max(i.dark, fu.dark)
	} : i;
}
// src/drift/settings.ts
var mu = {
	camera: "auto",
	car: iu,
	time: "day",
	fog: !1
}, hu = [
	"auto",
	"follow",
	"whole"
];
function gu(e) {
	let t;
	try {
		t = e === null ? {} : JSON.parse(e);
	} catch {
		t = {};
	}
	let n = typeof t == "object" && t ? t : {}, r = hu.find((e) => e === n.camera) ?? mu.camera, i = cu.find((e) => e === n.time) ?? mu.time;
	return {
		camera: r,
		car: au(n.car),
		time: i,
		fog: n.fog === !0
	};
}
var _u = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "current", void 0), this.storage = t, this.key = `${e}:settings`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.current = gu(n);
	}
	get() {
		return this.current;
	}
	set(e) {
		this.current = {
			...this.current,
			...e
		};
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.current));
		} catch {}
	}
};
// src/drift/garage/showroom.ts
function vu(e, t, n, r, i) {
	e.fillStyle = t.bg, e.fillRect(0, 0, r, i);
	let a = e.createRadialGradient(r / 2, i / 2, 0, r / 2, i / 2, Math.max(r, i) * .6);
	a.addColorStop(0, n === "" ? t.line : `rgba(${n}, 0.28)`), a.addColorStop(1, "rgba(16, 20, 28, 0)"), e.fillStyle = a, e.fillRect(0, 0, r, i);
}
var yu = {
	angle: .6,
	reach: 10,
	dark: 1,
	back: .3,
	down: .4
};
function bu(e, t, n, r = yu) {
	let { angle: i, reach: a, dark: o, back: s } = r, c = e.ownerDocument.defaultView?.devicePixelRatio ?? 1, l = e.clientWidth || e.width, u = e.clientHeight || e.height;
	e.width = Math.round(l * c), e.height = Math.round(u * c);
	let d = e.getContext("2d");
	if (d === null) return;
	let f = su(t);
	d.setTransform(c, 0, 0, c, 0, 0), vu(d, n, f.glow, l, u);
	let p = Math.min(l, u) / a;
	d.translate(l / 2, u * r.down), d.scale(p, p), d.rotate(-Math.PI / 2 + i), d.translate(-M.carLength * s, 0), xl(d, f, 1 / p, o);
}
// src/drift/tally.ts
function xu(e, t) {
	return {
		won: e.won + t.won,
		total: e.total + t.total
	};
}
function Su(e, t) {
	let n = {
		title: e.title,
		bronze: {
			won: 0,
			total: 0
		},
		silver: {
			won: 0,
			total: 0
		},
		gold: {
			won: 0,
			total: 0
		}
	};
	for (let r of e.tracks) {
		for (let e of oi(r)) {
			for (let i of pi(r, e)) n.bronze = xu(n.bronze, {
				won: Number(t(li(r, e, i))),
				total: 1
			});
			n.silver = xu(n.silver, {
				won: Number(t(ui(r, e))),
				total: 1
			});
		}
		n.gold = xu(n.gold, {
			won: Number(t(di(r))),
			total: 1
		});
	}
	return n;
}
function Cu(e, t) {
	let n = e.filter((e) => e.tracks.length > 0).map((e) => Su(e, t)), r = n.reduce((e, t) => ({
		...e,
		bronze: xu(e.bronze, t.bronze),
		silver: xu(e.silver, t.silver),
		gold: xu(e.gold, t.gold)
	}), {
		title: "All tracks",
		bronze: {
			won: 0,
			total: 0
		},
		silver: {
			won: 0,
			total: 0
		},
		gold: {
			won: 0,
			total: 0
		}
	});
	return [...n, r];
}
function wu(e) {
	return `${e.won} / ${e.total}`;
}
var Tu = {
	gold: {
		base: "#f5c842",
		light: "#fff1b0",
		dark: "#b8861b"
	},
	silver: {
		base: "#c9d3de",
		light: "#ffffff",
		dark: "#7d8794"
	},
	bronze: {
		base: "#c07a43",
		light: "#f0b986",
		dark: "#7a4a24"
	}
}, Eu = ["#3b6fd8", "#e4ebf3"], Du = {
	asphalt: {
		road: "#3d434b",
		edge: "#e4ebf3",
		ground: "#2c4a2f"
	},
	dirt: {
		road: "#8a6440",
		edge: "#b98a5a",
		ground: "#3a4a27"
	},
	ice: {
		road: "#cfe6f2",
		edge: "#ffffff",
		ground: "#8fb3c8"
	},
	sand: {
		road: "#d9c08e",
		edge: "#f1dfb6",
		ground: "#b8955c"
	},
	concrete: {
		road: "#b9bcbf",
		edge: "#e8eaec",
		ground: "#8c9196"
	},
	lot: {
		road: "#3d434b",
		edge: "#e4ebf3",
		ground: "#3d434b"
	}
}, Ou = /* @__PURE__ */ new Set(["lot", "concrete"]), ku = [
	"gold",
	"silver",
	"bronze"
], Au = {
	gold: "Gold",
	silver: "Silver",
	bronze: "Bronze"
}, ju = "http://www.w3.org/2000/svg";
function Mu(e, t, n, ...r) {
	let i = e.createElementNS(ju, t);
	for (let [e, t] of Object.entries(n)) i.setAttribute(e, String(t));
	return i.append(...r), i;
}
function Nu(e) {
	return `M${Array.from({ length: 10 }, (t, n) => {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? e : e * .45;
		return `${(i * Math.cos(r)).toFixed(2)},${(i * Math.sin(r)).toFixed(2)}`;
	}).join("L")}Z`;
}
function Pu(e, t, n, r) {
	let i = Tu[t], a = n.total === 0 ? 0 : n.won / n.total, o = 2 * Math.PI * 44, s = Mu(e, "radialGradient", {
		id: r,
		cx: "35%",
		cy: "35%",
		r: "75%"
	}, Mu(e, "stop", {
		offset: "0%",
		"stop-color": i.light
	}), Mu(e, "stop", {
		offset: "55%",
		"stop-color": i.base
	}), Mu(e, "stop", {
		offset: "100%",
		"stop-color": i.dark
	})), c = [-1, 1].map((t) => Mu(e, "path", {
		d: `M${t * 26 * .9},${-26 * 1.3} L${t * 26 * .1},${-26 * 1.3} L${t * 26 * .45},-10.4 L${t * 26 * .95},-15.6Z`,
		fill: Eu[t < 0 ? 0 : 1]
	}));
	return Mu(e, "svg", {
		viewBox: "-50 -50 100 100",
		class: `dr-medal-badge${n.won === 0 ? " dr-none" : ""}`,
		"aria-hidden": "true"
	}, Mu(e, "defs", {}, s), Mu(e, "circle", {
		r: 44,
		fill: "none",
		class: "dr-ring-track"
	}), Mu(e, "circle", {
		r: 44,
		fill: "none",
		stroke: i.base,
		"stroke-width": 5,
		"stroke-linecap": "round",
		"stroke-dasharray": `${(o * a).toFixed(2)} ${o.toFixed(2)}`,
		transform: "rotate(-90)",
		class: "dr-ring-fill"
	}), Mu(e, "g", { transform: "translate(0 6)" }, ...c, Mu(e, "circle", {
		r: 26,
		fill: `url(#${r})`,
		stroke: "rgba(11, 17, 24, 0.85)",
		"stroke-width": 2.5
	}), Mu(e, "circle", {
		r: 19.24,
		fill: "none",
		stroke: i.dark,
		"stroke-width": 1.5
	}), Mu(e, "path", {
		d: Nu(26 * .45),
		fill: i.light,
		stroke: i.dark,
		"stroke-width": 1
	})));
}
function Fu(e, t) {
	let n = Du[t.surface], r = [Mu(e, "rect", {
		width: 64,
		height: 64,
		rx: 10,
		fill: n.ground
	})], i = t.outline;
	if (i !== void 0 && i.x.length > 2) {
		let a = Array.from(i.x), o = Array.from(i.y), [s, c, l, u] = [
			Math.min(...a),
			Math.max(...a),
			Math.min(...o),
			Math.max(...o)
		], d = 46 / (Math.max(c - s, u - l) || 1), f = Math.max(1, Math.floor(a.length / 120)), p = [];
		for (let e = 0; e < a.length; e += f) {
			let t = 9 + (a[e] - s) * d + (46 - (c - s) * d) / 2, n = 9 + (u - o[e]) * d + (46 - (u - l) * d) / 2;
			p.push(`${t.toFixed(1)},${n.toFixed(1)}`);
		}
		if (Ou.has(t.surface)) for (let t = 0; t < p.length; t += 6) {
			let [n, i] = p[t].split(",");
			r.push(Mu(e, "circle", {
				cx: n,
				cy: i,
				r: 2.2,
				fill: "#f07a2a",
				stroke: "#ffffff",
				"stroke-width": .8
			}));
		}
		else {
			let t = {
				d: `M${p.join("L")}Z`,
				fill: "none",
				"stroke-linejoin": "round",
				"stroke-linecap": "round"
			};
			r.push(Mu(e, "path", {
				...t,
				stroke: n.edge,
				"stroke-width": 7.5
			})), r.push(Mu(e, "path", {
				...t,
				stroke: n.road,
				"stroke-width": 5
			}));
		}
	}
	return Mu(e, "svg", {
		viewBox: "0 0 64 64",
		class: "dr-type-badge",
		"aria-hidden": "true"
	}, ...r);
}
function Iu(e, t) {
	let n = t.total === 0 ? 0 : 100 * t.won / t.total;
	return x("div", {
		class: "dr-bar-row",
		title: `${Au[e]}: ${wu(t)}`
	}, x("span", { class: `dr-pip dr-pip-${e}` }), x("span", { class: "dr-bar" }, x("span", {
		class: `dr-bar-fill dr-fill-${e}`,
		style: `width: ${n.toFixed(1)}%`
	})), x("span", { class: "dr-bar-count" }, wu(t)));
}
var Lu = "\n.ai-game--drift-racers .dr-medals { position: relative; overflow: hidden; padding: 16px; border-radius: var(--ag-radius);\n  background: radial-gradient(120% 80% at 50% 0%, #22344a 0%, var(--ag-panel) 60%), var(--ag-panel); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-medals-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 4px; }\n.ai-game--drift-racers .dr-medals-title { margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ag-muted); font-weight: 600; }\n.ai-game--drift-racers .dr-medals-done { font-size: 13px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-medals-done strong { color: var(--ag-ink); font-size: 15px; }\n.ai-game--drift-racers .dr-hero { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin: 6px 0 14px; }\n.ai-game--drift-racers .dr-hero-item { display: flex; flex-direction: column; align-items: center; text-align: center; }\n.ai-game--drift-racers .dr-medal-badge { width: 84px; height: 84px; filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.45)); }\n.ai-game--drift-racers .dr-medal-badge.dr-none g { opacity: 0.35; filter: grayscale(0.6); }\n.ai-game--drift-racers .dr-ring-track { stroke: rgba(255, 255, 255, 0.08); stroke-width: 5; }\n.ai-game--drift-racers .dr-hero-count { font-size: 26px; font-weight: 800; line-height: 1; color: var(--ag-ink); font-variant-numeric: tabular-nums; margin-top: 2px; }\n.ai-game--drift-racers .dr-hero-of { font-size: 12px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-hero-kind { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700; margin-top: 3px; }\n.ai-game--drift-racers .dr-kind-gold { color: #f5c842; }\n.ai-game--drift-racers .dr-kind-silver { color: #c9d3de; }\n.ai-game--drift-racers .dr-kind-bronze { color: #d99561; }\n.ai-game--drift-racers .dr-cards { display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 0; }\n.ai-game--drift-racers .dr-card { display: grid; grid-template-columns: 64px 1fr; gap: 12px; align-items: center; padding: 8px;\n  border-radius: 10px; background: rgba(13, 20, 29, 0.55); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-card.dr-complete { border-color: #b8861b; box-shadow: inset 0 0 0 1px rgba(245, 200, 66, 0.25), 0 0 14px rgba(245, 200, 66, 0.15); }\n.ai-game--drift-racers .dr-type-badge { width: 64px; height: 64px; display: block; }\n.ai-game--drift-racers .dr-card-title { font-size: 14px; font-weight: 700; color: var(--ag-ink); margin: 0 0 5px; display: flex; justify-content: space-between; gap: 6px; }\n.ai-game--drift-racers .dr-card-tracks { font-size: 12px; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-bar-row { display: grid; grid-template-columns: 8px 1fr 52px; gap: 6px; align-items: center; height: 14px; }\n.ai-game--drift-racers .dr-pip { width: 8px; height: 8px; border-radius: 50%; }\n.ai-game--drift-racers .dr-bar { height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.07); overflow: hidden; }\n.ai-game--drift-racers .dr-bar-fill { display: block; height: 100%; border-radius: 3px; }\n.ai-game--drift-racers .dr-pip-gold, .ai-game--drift-racers .dr-fill-gold { background: linear-gradient(90deg, #b8861b, #f5c842); }\n.ai-game--drift-racers .dr-pip-silver, .ai-game--drift-racers .dr-fill-silver { background: linear-gradient(90deg, #7d8794, #e4ebf3); }\n.ai-game--drift-racers .dr-pip-bronze, .ai-game--drift-racers .dr-fill-bronze { background: linear-gradient(90deg, #7a4a24, #d99561); }\n.ai-game--drift-racers .dr-bar-count { font-size: 11px; color: var(--ag-muted); text-align: right; font-variant-numeric: tabular-nums; }\n";
function Ru(e) {
	e.getElementById("dr-medals-css") || e.head.append(x("style", { id: "dr-medals-css" }, Lu));
}
function zu(e, t, n) {
	Ru(e);
	let r = n.filter((e) => e.tracks.length > 0), i = x("span", { class: "dr-medals-done" }), a = x("div", { class: "dr-hero" }), o = x("ul", { class: "dr-cards" }), s = x("section", {
		class: "dr-medals",
		"aria-label": "Your medals"
	}, x("div", { class: "dr-medals-head" }, x("h3", { class: "dr-medals-title" }, "Your medals"), i), a, o), c = () => {
		let n = Cu(r, (e) => t.has(e)), s = n[n.length - 1], c = s.gold.won + s.silver.won + s.bronze.won, l = s.gold.total + s.silver.total + s.bronze.total;
		i.replaceChildren(x("strong", {}, `${l === 0 ? 0 : Math.floor(100 * c / l)}%`), " complete"), a.replaceChildren(...ku.map((t) => x("div", { class: "dr-hero-item" }, Pu(e, t, s[t], `dr-medal-${t}`), x("span", { class: "dr-hero-count" }, String(s[t].won)), x("span", { class: "dr-hero-of" }, `of ${s[t].total}`), x("span", { class: `dr-hero-kind dr-kind-${t}` }, Au[t])))), o.replaceChildren(...r.map((t, r) => {
			let i = n[r];
			return x("li", { class: `dr-card${i.gold.total > 0 && i.gold.won === i.gold.total ? " dr-complete" : ""}` }, Fu(e, t), x("div", {}, x("p", { class: "dr-card-title" }, t.title, x("span", { class: "dr-card-tracks" }, `${t.tracks.length} tracks`)), ...ku.map((e) => Iu(e, i[e]))));
		}));
	};
	return c(), {
		element: s,
		refresh: c
	};
}
// src/drift/ui/kit.ts
var Bu = {
	el: x,
	drawTrackArt: Tl,
	trackPaths: cl,
	drawShowroom: bu,
	padFor: Ll,
	countText: wu
}, Vu = {
	el: x,
	injectCss: s,
	drawShowroom: bu,
	padFor: Ll,
	BEAMS: ru,
	DECAL_NAMES: $l,
	DECALS: Ql,
	GLOWS: eu,
	LAMP_NAMES: nu,
	LAMPS: tu,
	PAINTS: Zl
};
// src/drift/trophyBoard.ts
function Hu(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return x("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, jn(e), x("span", { class: "ag-sr-only" }, i));
}
function Uu(e, t) {
	let n = x("p", { class: "dr-gold-line" }), r = x("table", { class: "dr-trophies" }), i = x("p", { class: "ag-muted" });
	return {
		element: ne("Trophies on this track", n, r, i, x("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps, and a win gives only the cup of the ghost that raced. When a ghost cannot finish a track and an easier one races in its place, it has no cup there, its square shows a dash and the silver does not need it. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Sand tracks and concrete lots are raced only in the dry, and only the rule driver races there, so each has one cup per condition and two silvers. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots, ice tracks, sand tracks and concrete lots. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = oi(a), c = t.has(di(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(Hu(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = ri(a), d = x("tr", {}, x("th", {}, ""), ...u.map((e) => x("th", {}, Xr[e])), x("th", {}, "Silver")), f = s.map((n) => x("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, x("th", { scope: "row" }, n.label), ...u.map((r) => fi(a, n).includes(r) ? x("td", {
				class: "dr-off",
				title: `The ${Xr[r].toLowerCase()} ghost goes off this track here, so it does not race and has no cup`
			}, "-") : x("td", {}, Hu(e, t.has(li(a, n, r)), "ghost", `${Xr[r]}, ${n.label.toLowerCase()}`))), x("td", {}, Hu(e, t.has(ui(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(x("thead", {}, d), x("tbody", {}, ...f));
			let p = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = p === 0 ? "" : `You hold gold trophies on ${p} ${p === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/snowfall.ts
var Wu = {
	area: 5200,
	most: 170,
	radius: [.8, 2.6],
	speed: [22, 70],
	alpha: [.45, .9],
	sway: [6, 18],
	rate: [.15, .45],
	wind: 9,
	colour: "#ffffff"
};
function Gu([e, t], n) {
	return e + (t - e) * n;
}
var Ku = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += Gu(Wu.speed, t.depth) * e, t.x += Wu.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / Wu.area), Wu.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: Gu(Wu.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = Wu.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + Gu(Wu.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = Gu(Wu.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = Gu(Wu.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, qu = {
	rate: 10,
	most: 80,
	narrow: .3,
	broad: .8,
	wide: {
		rate: 1.6,
		alpha: 1.6,
		size: 1.35
	},
	from: .35,
	carry: .15,
	drag: 1.8,
	alpha: .18,
	ghostAlpha: .1
}, Ju = {
	smoke: {
		colour: "#dfe3e8",
		life: .5,
		to: 1.4,
		alpha: 1
	},
	dust: {
		colour: "#e8d8b8",
		life: .9,
		to: 2.4,
		alpha: 1.9
	},
	grass: {
		colour: "#9aa36c",
		life: .5,
		to: 1.3,
		alpha: 1.1
	},
	spray: {
		colour: "#cfe2f2",
		life: .3,
		to: 1.1,
		alpha: 1.3
	},
	mud: {
		colour: "#b89f7e",
		life: .45,
		to: 1.4,
		alpha: 1.7
	},
	frost: {
		colour: "#f4f9fc",
		life: .4,
		to: 1.2,
		alpha: 1.4,
		spray: !0
	},
	snow: {
		colour: "#ffffff",
		life: .6,
		to: 1.8,
		alpha: 1.8,
		spray: !0
	},
	sand: {
		colour: "#efdcae",
		life: .7,
		to: 2,
		alpha: 1.8
	}
}, Yu = {
	per: 7,
	most: 240,
	carry: .35,
	throw: [2.5, 6],
	back: [.5, 2.5],
	spread: .5,
	drag: 4,
	life: [.25, .55],
	radius: [.1, .26],
	least: 1.1,
	alpha: .85
};
function Xu(e, t) {
	return e === 1 ? t ? Ju.mud : Ju.dust : e === 2 ? Ju.grass : e === 3 ? Ju.frost : e === 4 ? Ju.snow : e === 5 || e === 6 ? Ju.sand : t ? Ju.spray : Ju.smoke;
}
var Zu = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-qu.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-Yu.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, qu.alpha], [r.ghost, qu.ghostAlpha]].forEach(([e, i], a) => {
			if (!Er(e) || P(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = hd((md(o) - qu.narrow) / (qu.broad - qu.narrow)), c = o.x - j.cgToRear * Math.cos(o.heading), l = o.y - j.cgToRear * Math.sin(o.heading), u = Xu(an(r.track, St(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (qu.wide[e] - 1) * s;
			for (this.owed[a] += qu.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / qu.alpha * Yu.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > qu.most && this.puffs.splice(0, this.puffs.length - qu.most), this.specks.length > Yu.most && this.specks.splice(0, this.specks.length - Yu.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - j.cgToRear * i + e * (M.carWidth / 2) * c, f = r.y - j.cgToRear * a + e * (M.carWidth / 2) * l;
			for (let e = 0; e < Yu.per; e++) {
				let e = gd(Yu.throw) * n, r = gd(Yu.back), p = (Math.random() - .5) * 2 * Yu.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: Yu.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: Yu.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: gd(Yu.life),
					r: gd(Yu.radius)
				});
			}
		}
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - j.cgToRear * a - e * (M.carWidth / 2) * o + l(),
				y: i.y - j.cgToRear * o + e * (M.carWidth / 2) * a + l(),
				vx: qu.carry * s + l(),
				vy: qu.carry * c + l(),
				age: Math.random() * .1,
				alpha: t,
				size: n,
				kick: r
			});
		}
	}
	drawWorld(e, t) {
		if (this.puffs.length !== 0 || this.specks.length !== 0) {
			e.save(), e.fillStyle = "#ffffff";
			for (let n of this.specks) {
				let r = n.age / n.life;
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, Yu.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (qu.from + (t.kick.to - qu.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, Qu = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, $u = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * Qu.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * Qu.slant) - i * Qu.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * Qu.slant) - t * Qu.slant,
			y: Math.random() * t,
			speed: gd(Qu.speed),
			length: gd(Qu.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = Qu.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / Qu.area), Qu.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * Qu.slant, t.y - t.length);
			e.strokeStyle = Qu.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, ed = {
	life: 3,
	width: .55,
	quiet: .12,
	bright: .7,
	x1: "#ffffff",
	sparkRate: 14,
	sparkLife: .35,
	sparkSpeed: [4, 10],
	mostSparks: 140,
	mostPoints: 600
}, td = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < ed.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < ed.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && P(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = un(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - j.cgToRear * c, d = s.y - j.cgToRear * l, f = o < 2 ? ed.x1 : id(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? ed.quiet : ed.bright,
			start: !this.was
		}), this.was = !0, this.points.length > ed.mostPoints && this.points.splice(0, this.points.length - ed.mostPoints), !(o < 2)) {
			for (this.owed += ed.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = gd(ed.sparkSpeed);
				this.sparks.push({
					x: u - e * (M.carWidth / 2) * l,
					y: d + e * (M.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > ed.mostSparks && this.sparks.splice(0, this.sparks.length - ed.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(ed.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / ed.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / ed.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, nd = {
	colours: [
		"#f5c842",
		"#f0903a",
		"#f06b7a",
		"#c27bd6"
	],
	popLife: 1.1,
	rise: 46,
	font: 26,
	fontStep: 6,
	glow: .6,
	reach: .5,
	pulse: 2.4,
	leastEarned: .1,
	earned: "#4fd1a5"
}, rd = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < nd.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? un(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: id(a),
			size: nd.font + nd.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= nd.leastEarned && this.pops.push({
				text: `-${Jr(e)}`,
				colour: nd.earned,
				size: nd.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		od(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (sn.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * nd.pulse * this.time);
		ad(e, t, id(this.level), nd.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function id(e) {
	return nd.colours[Math.min(e - 2, nd.colours.length - 1)];
}
function ad(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - nd.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function od(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / nd.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : Li(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : nd.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var sd = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, cd = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < nd.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!Er(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - j.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= sd.gap && (this.pops.push({
			text: "Switch!",
			colour: sd.colour,
			size: nd.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		od(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= sd.pulse || ad(e, t, sd.colour, sd.glow * (1 - this.since / sd.pulse));
	}
	clear() {
		this.side = 0, this.since = 1e400, this.pops = [];
	}
}, $ = {
	radius: 30,
	width: 5,
	from: 160,
	to: 20,
	most: 1.2,
	shows: .15,
	fade: .25,
	colours: {
		grip: "#7d8794",
		building: "#f5c842",
		sweet: "#4fd1a5",
		spinning: "#f06b7a"
	}
}, ld = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = P(r.you, r.laps) === "racing" && r.started;
		this.slip = md(i);
		let o = n.driftMode && a && this.slip > $.shows ? 1 : 0, s = e / $.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				j.driftStart,
				$.colours.grip
			],
			[
				j.driftStart,
				j.driftFull,
				$.colours.building
			],
			[
				j.driftFull,
				j.driftHold,
				$.colours.sweet
			],
			[
				j.driftHold,
				j.driftSpin,
				$.colours.building
			],
			[
				j.driftSpin,
				$.most,
				$.colours.spinning
			]
		], r = (e) => ($.from - ($.from - $.to) * Math.min(e / $.most, 1)) * Math.PI / 180, i = Math.min(this.slip, $.most), [, , a] = n.find(([e, t]) => i >= e && i < t) ?? n[n.length - 1];
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt", e.globalAlpha = this.alpha, e.lineWidth = $.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, $.radius, r(0), r($.most), !0), e.stroke(), e.lineWidth = $.width;
		for (let [t, i, a] of n) e.globalAlpha = this.alpha * .35, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, $.radius, r(t), r(i), !0), e.stroke();
		e.globalAlpha = this.alpha, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, $.radius, r(0), r(i), !0), e.stroke(), e.fillStyle = "#ffffff", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2, e.beginPath(), e.arc($.radius * Math.cos(r(i)), $.radius * Math.sin(r(i)), 4, 0, 2 * Math.PI), e.fill(), e.stroke(), e.restore();
	}
	clear() {
		this.alpha = 0, this.slip = 0;
	}
}, ud = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, dd = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && P(r.you, r.laps) === "racing", o = e / $.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = un(i.run), this.share = i.run * j.dt % sn.stepSeconds / sn.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = sn.most - 1, r = ud.from * Math.PI / 180, i = (ud.to - ud.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + ud.gap / 2, o = r + i * (t + 1) / n - ud.gap / 2, s = id(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = $.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), e.lineWidth = $.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : ud.dim), e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = ud.glow, e.beginPath(), e.arc(0, 0, $.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, fd = {
	last: 3.5,
	every: [.3, .6],
	sparks: 48,
	speed: [90, 210],
	sparkLife: 1.2,
	confetti: 160,
	fall: [70, 150],
	gravity: 140,
	most: 420,
	colours: [
		"#4fd1a5",
		"#f5c842",
		"#e0a43a",
		"#8fb5e4",
		"#f06b7a",
		"#c27bd6",
		"#ffffff"
	]
}, pd = class {
	constructor() {
		_(this, "pieces", []), _(this, "since", void 0), _(this, "untilLaunch", 0), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (!n.won || !n.shown || n.calm) {
			this.clear();
			return;
		}
		let [r, i] = this.size;
		if (r !== 0) {
			if (this.since === void 0) {
				this.since = 0;
				for (let e = 0; e < fd.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < fd.last && this.untilLaunch <= 0 && (this.untilLaunch = gd(fd.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += fd.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > fd.most && this.pieces.splice(0, this.pieces.length - fd.most);
		}
	}
	colour() {
		return fd.colours[Math.floor(Math.random() * fd.colours.length)];
	}
	confetto(e, t) {
		let n = gd(fd.fall);
		this.pieces.push({
			x: Math.random() * e,
			y: -Math.random() * t * .6,
			vx: (Math.random() - .5) * 40,
			vy: n,
			age: 0,
			life: t * 1.6 / n,
			colour: this.colour(),
			spin: 3 + Math.random() * 5,
			turn: Math.random() * Math.PI
		});
	}
	burst(e, t) {
		let n = this.colour();
		for (let r = 0; r < fd.sparks; r++) {
			let i = 2 * Math.PI * r / fd.sparks + Math.random() * .2, a = gd(fd.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: fd.sparkLife * (.7 + .3 * Math.random()),
				colour: n,
				spin: 0,
				turn: 0
			});
		}
	}
	drawScreen(e, t) {
		if (this.size = t, this.pieces.length !== 0) {
			e.save();
			for (let t of this.pieces) {
				let n = 1 - t.age / t.life;
				if (e.fillStyle = t.colour, t.spin === 0) e.globalAlpha = n, e.fillRect(t.x - 2, t.y - 2, 4, 4);
				else {
					e.globalAlpha = Math.min(1, n * 3);
					let r = 7 * Math.abs(Math.cos(t.turn)) + 1;
					e.fillRect(t.x - r / 2, t.y - 2.5, r, 5);
				}
			}
			e.restore();
		}
	}
	clear() {
		this.pieces = [], this.since = void 0, this.untilLaunch = 0;
	}
};
function md(e) {
	return Math.abs(Math.atan2(e.vy - j.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), j.minSlipSpeed)));
}
function hd(e) {
	return Math.min(Math.max(e, 0), 1);
}
function gd([e, t]) {
	return e + Math.random() * (t - e);
}
var _d = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, vd = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < _d.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || P(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > _d.look || Math.abs(r) > _d.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - M.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - M.carWidth / 2, 0), u = Math.hypot(c, l);
			u < _d.near ? this.close.add(e) : u > _d.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < _d.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: _d.colour,
			size: 18,
			age: 0,
			x: n.lot.conesX[e],
			y: n.lot.conesY[e]
		}));
	}
	drawWorld(e, t) {
		if (this.pops.length !== 0) {
			e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
			for (let n of this.pops) {
				let r = n.age / _d.life, [i, a] = this.calm ? [1, 1] : Li(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, yd = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, bd = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${Jr(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? yd.ahead : yd.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= yd.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / yd.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : Li(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${yd.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, xd = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, Sd = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - xd.from) / (xd.full - xd.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / xd.ease, 1);
		for (let t of this.streaks) t.along -= xd.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - xd.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - xd.linesFrom) / (1 - xd.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: xd.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = xd.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: gd(xd.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, Cd = {
	mean: 12,
	least: 1.5,
	again: .25,
	soon: [.4, 1.6],
	life: .45,
	flicker: .12,
	flash: .16,
	bolt: .9,
	steps: 14,
	swing: .05,
	colour: "#e9f1ff"
}, wd = { count: 0 }, Td = class {
	constructor() {
		_(this, "wait", Ed()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= Cd.life && (this.age = void 0)), !n.wet || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < Cd.again ? gd(Cd.soon) : Ed(), this.age = 0, this.bolts = Dd(), wd.count += 1));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / Cd.life, i = this.age < Cd.flicker ? 1 : this.age < 2 * Cd.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = Cd.flash * i, e.fillStyle = Cd.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = Cd.colour, e.shadowColor = Cd.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = Cd.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = Ed();
	}
};
function Ed() {
	return Cd.least + -Math.log(1 - Math.random()) * (Cd.mean - Cd.least);
}
function Dd() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= Cd.steps; r++) e.push([t, n * r / Cd.steps]), t += (Math.random() - .5) * 2 * Cd.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * (Cd.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * Cd.swing, i += n / Cd.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function Od() {
	return [
		new td(),
		new to(),
		new Zu(),
		new $u(),
		new Td(),
		new Ku(),
		new vd(),
		new ld(),
		new dd(),
		new rd(),
		new cd(),
		new pd()
	];
}
// src/drift/countdown.ts
var kd = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, Ad = kd.light * kd.lights, jd = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? Ad + kd.after : 0 : Math.min(this.age + e, Ad + kd.after) : void 0;
	}
	lights() {
		return this.age === void 0 || this.age >= Ad + kd.after ? 0 : this.age >= Ad ? kd.lights + 1 : Math.floor(this.age / kd.light) + 1;
	}
	holding() {
		return this.age === void 0 || this.age < Ad;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= Ad + kd.after) return;
		let n = this.age, r = n >= Ad, i = r ? 1 - (n - Ad) / kd.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = kd.lights * 2 * 11 + (kd.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = kd.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < kd.lights; t++) {
			let i = r || n >= t * kd.light;
			e.fillStyle = r ? kd.green : i ? kd.red : kd.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - Ad : n % kd.light, u = r ? "GO!" : String(kd.lights - Math.floor(n / kd.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : Li(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? kd.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
};
// src/drift/audio/heard.ts
function Md(e, t) {
	return e.ice ? "ice" : e.floor === "sand" ? "sand" : e.floor === "concrete" ? "garage" : e.apron > 0 ? "harbour" : t.startsWith("circuit:") || t.startsWith("dirt:") ? "crowd" : "country";
}
var Nd = [
	"asphalt",
	"dirt",
	"grass",
	"ice",
	"snow",
	"sand",
	"softSand",
	"concrete"
];
function Pd(e, t, n, r) {
	let { session: i } = e, a = i.you, o = P(a, i.laps), s = i.started && o === "racing", [, , c, l] = pt(a.car), u = an(i.track, St(i.track, c, l, a.sample));
	return {
		racing: s,
		paused: n === 0,
		speed: Math.hypot(a.car.vx, a.car.vy),
		throttle: s ? Math.max(t.throttle, 0) : 0,
		slip: Math.atan2(a.car.vy, Math.max(Math.abs(a.car.vx), 1)),
		ground: Nd[u] ?? "asphalt",
		wet: e.wet,
		lights: r.lights,
		cones: Ar(i.yourCones),
		level: e.driftMode && i.yourDrift.run > 0 ? un(i.yourDrift.run) : 0,
		finished: o === "finished",
		out: o === "disqualified",
		won: e.won,
		lost: e.lost,
		shown: e.shown,
		medals: r.medals,
		place: Md(i.track, r.track),
		strikes: wd.count,
		menu: r.menu,
		music: r.music
	};
}
// src/drift/audio/sounds.ts
var Fd = class {
	constructor(e, t, n) {
		_(this, "speaker", void 0), _(this, "controls", void 0), _(this, "overlay", void 0), _(this, "player", void 0), _(this, "loading", !1), _(this, "stopped", !1), this.speaker = e, this.controls = t, this.overlay = n, e.onClick(() => {
			let t = e.live();
			t !== void 0 && this.player?.cue(t, { kind: "click" });
		});
	}
	advance(e, t, n) {
		let r = this.speaker.live();
		r !== void 0 && this.player === void 0 && this.load(), this.player?.play(r, Pd(n, this.controls(), e, this.overlay()));
	}
	clear() {}
	stop() {
		this.stopped = !0, this.player?.stop();
	}
	load() {
		this.loading || (this.loading = !0, import("./chunks/play-C1jUjiZg.js").then(({ createPlayer: e }) => {
			this.stopped || (this.player = e());
		}).catch(() => {
			this.loading = !1;
		}));
	}
}, Id = "drift-racers:sound", Ld = "drift-racers:music", Rd = [
	"drift",
	"loop",
	"off"
], zd = {
	master: .8,
	engine: .32,
	tyres: .5,
	cues: .6,
	place: .35,
	music: .3
}, Bd = .15, Vd = 2, Hd = class {
	constructor(e, t) {
		_(this, "view", void 0), _(this, "storage", void 0), _(this, "graph", void 0), _(this, "wanted", void 0), _(this, "listeners", []), _(this, "clicker", void 0), _(this, "tune", void 0), this.view = e, this.storage = t, this.wanted = t?.getItem(Id) === "on";
		let n = t?.getItem(Ld);
		this.tune = Rd.find((e) => e === n) ?? "drift";
	}
	get music() {
		return this.tune;
	}
	setMusic(e) {
		this.tune = e;
		try {
			this.storage?.setItem(Ld, e);
		} catch {}
	}
	get on() {
		return this.wanted;
	}
	live() {
		return this.wanted && this.graph?.ctx.state === "running" ? this.graph : void 0;
	}
	setOn(e) {
		this.wanted = e;
		try {
			e ? this.storage?.setItem(Id, "on") : this.storage?.removeItem(Id);
		} catch {}
		e ? this.wake() : this.sleep();
		for (let e of this.listeners) e();
	}
	onChange(e) {
		this.listeners.push(e);
	}
	click() {
		this.clicker?.();
	}
	onClick(e) {
		this.clicker = e;
	}
	wake() {
		if (!this.wanted) return;
		let e = this.graph ?? this.build();
		if (e === void 0) return;
		let t = e.ctx.currentTime;
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(zd.master, t, Bd / 3), e.ctx.state === "suspended" && e.ctx.resume().catch(() => void 0);
	}
	close() {
		this.graph?.ctx.close().catch(() => void 0), this.graph = void 0;
	}
	sleep() {
		let e = this.graph;
		if (e === void 0) return;
		let t = e.ctx.currentTime;
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(0, t, Bd / 3), this.view.setTimeout(() => {
			this.wanted || e.ctx.suspend().catch(() => void 0);
		}, Bd * 1e3 * 2);
	}
	build() {
		let e = this.view, t = e.AudioContext ?? e.webkitAudioContext;
		if (t === void 0) return;
		let n;
		try {
			n = new t();
		} catch {
			return;
		}
		let r = n.createGain();
		r.gain.value = 0;
		let i = n.createDynamicsCompressor();
		i.threshold.value = -10, i.knee.value = 6, i.ratio.value = 8, r.connect(i).connect(n.destination);
		let a = (e) => {
			let t = n.createGain();
			return t.gain.value = zd[e], t.connect(r), t;
		}, o = {
			engine: a("engine"),
			tyres: a("tyres"),
			cues: a("cues"),
			place: a("place"),
			music: a("music")
		};
		return this.graph = {
			ctx: n,
			master: r,
			buses: o,
			noise: Ud(n)
		}, this.graph;
	}
};
function Ud(e) {
	let t = e.createBuffer(1, Math.round(e.sampleRate * Vd), e.sampleRate), n = t.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return t;
}
// src/drift/view.ts
var Wd = "drift-racers", Gd = [
	.25,
	.5,
	1,
	2,
	4
], Kd = 40, qd = 560, Jd = 3, Yd = 4, Xd = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Glide School is one straight into one bend to practise on: get up to speed, start the swing about 15 m before the bend, hold the countersteer round it and cross the finish line after it. Hairpin School adds a second bend: a turn all the way back on itself to the left, then a quarter turn to the right, so you catch one slide and swing into the next. The practice courses after it get a little narrower and tighter each time, with more bends and quicker switches of side, up to Final Exam, which is nearly as tight as the full ice tracks.", Zd = `On a sand track the tyres hold about ${Math.round(100 * en.sand.grip)}% of what they hold on asphalt and the sand drags at the car all the time, so lifting off slows you hard and a big slide digs the tyres in and costs speed, and the fast way round is to keep the gas on and take wide, round lines with small slides. Soft sand past the edge is far heavier still, sand tracks are always dry since rain only packs sand harder, and the rule driver is the only ghost here.`, Qd = `A concrete lot is the polished floor of a parking garage, where the tyres hold about ${Math.round(100 * en.concrete.grip)}% of what they hold on asphalt but the car rolls just as freely, so the back steps out at lower speeds, slides go on for longer and a hard launch spins the wheels. Concrete lots are always dry, since a wet polished floor is close to ice, and the rule driver is the only ghost here.`, $d = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${N.penalty} s to your result and going more than ${N.apron} m past them puts you out.`, ef = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n/* A picker's label stays on the same line as its drop-down when the row wraps on a phone. */\n.ai-game--drift-racers .dr-pick { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }\n";
function tf(e) {
	return !nf(e) && e?.course !== !0 && e?.built !== !0 && e?.daily === void 0;
}
function nf(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function rf(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function af(e) {
	return {
		dirt: "dirt",
		ice: "ice",
		sand: "sand",
		concrete: "concrete",
		lots: "lot"
	}[e] ?? "asphalt";
}
function of(e = /* @__PURE__ */ new Date()) {
	let t = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, n = It(), r = Wt(), i = (e) => n.filter((t) => t.kind === e).map(({ name: n, level: r, track: i }) => ({
		id: `${e}:${n}`,
		label: `${n} (${t[r].toLowerCase()})`,
		track: i
	}));
	return [
		{
			id: "roads",
			title: "Roads",
			tracks: [...Nt().map(({ name: e, level: n, track: r }) => ({
				id: `made:${e}`,
				label: `${e} (${t[n].toLowerCase()})`,
				track: r
			})), ...i("road")]
		},
		{
			id: "circuits",
			title: "Race circuits",
			tracks: i("circuit")
		},
		{
			id: "dirt",
			title: "Dirt tracks",
			tracks: i("dirt")
		},
		{
			id: "lots",
			title: "Cone lots",
			tracks: [{
				id: "lot:random",
				label: "Random lot",
				randomLot: !0
			}, ...r.filter((e) => e.track.floor === "").map((e) => ({
				id: `lot:${e.name}`,
				label: e.name,
				track: e.track,
				lot: e
			}))]
		},
		{
			id: "ice",
			title: "Ice tracks",
			tracks: [...zt().map(({ name: e, track: t }) => ({
				id: `course:${e}`,
				label: `${e} (practice)`,
				track: t,
				ice: !0,
				course: !0
			})), ...Rt().map(({ name: e, track: t }) => ({
				id: `ice:${e}`,
				label: e,
				track: t,
				ice: !0
			}))]
		},
		{
			id: "sand",
			title: "Sand tracks",
			tracks: i("sand").map((e) => ({
				...e,
				floor: "sand"
			}))
		},
		{
			id: "concrete",
			title: "Concrete lots",
			tracks: r.filter((e) => e.track.floor === "concrete").map((e) => ({
				id: `concrete:${e.name}`,
				label: e.name,
				track: e.track,
				lot: e,
				floor: "concrete"
			}))
		},
		{
			id: "seed",
			title: "Made from a seed",
			tracks: [sf(e), ...Object.keys(Ot).map((e) => ({
				id: `level:${e}`,
				label: t[e],
				level: e
			}))]
		}
	];
}
function sf(e) {
	let t = Ei(xi(e)), n = Di(t.kind).toLowerCase();
	return {
		id: t.id,
		label: `Today (${n})`,
		track: t.track,
		...t.lot === void 0 ? {} : { lot: t.lot },
		daily: {
			day: t.day,
			seed: t.seed,
			kind: n
		}
	};
}
function cf() {
	return 1 + Math.floor(Math.random() * 99999);
}
function lf(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: Mt(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function uf(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: $t(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function df(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, Wd, ef + ie);
	let i = oe(e, Wd);
	e.dataset.version = "751f265";
	let a = of(), o = new ka(Wd, Dn(r)), c = wa(r.location?.hash ?? "", o), l = o.choices();
	a.push({
		...Aa,
		tracks: Pa()
	}), l.length > 0 && a.push({
		...Ta,
		tracks: l
	});
	let u = a.flatMap((e) => e.tracks), d = (e) => a.find((t) => t.tracks.includes(e)), f = u.find((e) => e.id === c.id) ?? a[0].tracks[0], m = 0, h, g = !1, _ = !1, v = 1, y = "ppo", b = !1, ee = !1, te = {}, w = !1, T = new _u(Wd, Dn(r)), ce = T.get().camera, E = T.get().time, le = T.get().fog, ue = () => {
		(E !== "day" || le) && kl();
	};
	ue();
	let D = ce === "auto" ? void 0 : ce === "whole", de = su(T.get().car), fe = !1, pe = 1, me = Gr(), he = {
		pause: !1,
		reset: !1
	}, ge = () => {
		let e = Ll(r, 0);
		return (e && Il(e)) ?? Kr(me);
	}, O = wr(f.track, 1), _e = {
		track: f.id,
		seed: 0,
		wet: !1,
		drift: !1,
		laps: 1
	}, ve, ye = "751f265", be = () => {
		ve = Ul(O, _e, ye) ?? ve;
	}, xe = Hl(n, () => Ul(O, _e, ye) ?? ve), Se = cl(O.track), Ce = new Ri(), we = new jd(), Te = new Sd(), Ee = new bd(), De = new Ji(), Oe = [
		Te,
		...Od(),
		Ee,
		Ce,
		De,
		we
	], ke = {
		best: void 0,
		bestHalf: void 0,
		half: void 0,
		finished: !1
	}, Ae = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, je, Me = 0, Ne = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), Pe, Fe = () => {
		if (Bl.url !== "") return Pe ??= import("./chunks/online-UDP0zQVD.js").then((e) => e.levelServer(Bl.url, r.fetch.bind(r), Ne, {
			encode: zl.encodeLevel,
			decode: zl.decodeLevel
		}));
	}, Ie = new Hd(r, Ne), Le = new Fd(Ie, ge, () => ({
		lights: we.lights(),
		medals: De.landed(),
		track: f.id,
		menu: Hn?.visible() === !0,
		music: Ie.music
	}));
	Oe.push(Le);
	let k = (e, t = "best") => {
		let n = Number(Ne?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, A = (e, t, n = "best") => {
		try {
			Ne?.setItem(`${Wd}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, Re = () => Number(Ne?.getItem("drift-racers:runs") ?? 0) || 0, ze = Re(), Be, Ve = () => {
		if (Be !== O && O.started) {
			Be = O, ze = Re();
			try {
				Ne?.setItem(`${Wd}:runs`, String(ze + 1));
			} catch {}
		}
	}, He = () => ze >= Jd ? 0 : Math.min(Math.max(Yd - Fr(O), 0), 1), Ue = !1, We = "", Ge = y, Ke = [], qe = "", Je = !1, Ye = !1, Xe = new On(Wd, Dn(r)), Ze = new Ni(Wd, Dn(r));
	Xe.forget(ai), Xe.forget(mi);
	let Qe = Uu(n, Xe), $e = zu(n, Xe, a.map((e) => {
		let t = e.tracks.filter(tf), n = t.find((e) => e.track !== void 0)?.track;
		return {
			title: e.title,
			tracks: t.map((e) => e.id),
			outline: n && {
				x: n.centreX,
				y: n.centreY
			},
			surface: af(e.id)
		};
	})), et = x("p", { class: "dr-trophy" }), tt = x("p", { class: "dr-trophy" }), nt = x("select", {
		id: C("dr-type"),
		class: "ag-select"
	});
	for (let e of a) nt.append(x("option", { value: e.id }, e.title));
	let rt = x("select", {
		id: C("dr-track"),
		class: "ag-select"
	}), it = /* @__PURE__ */ new Map(), at = (e) => {
		rt.replaceChildren(...e.tracks.map((e) => x("option", {
			value: e.id,
			"data-label": e.label
		}, e.label)));
	};
	nt.value = d(f).id, at(d(f)), rt.value = f.id;
	let ot = ae(nt, C("dr-type-pick")), st = ae(rt, C("dr-track-pick")), ct = S("Menu", () => Zn()), lt = S("New track", () => {
		m = cf(), $t();
	}), ut = S("Build a level", async () => {
		let e = f.made;
		ut.disabled = !0;
		try {
			let { openBuilder: t } = await import("./chunks/editor-DpgOLE9k.js");
			t(n, zl, {
				testDrive: (t) => fn(t, e),
				close: Qt,
				publish: ln()
			}, e);
		} catch {
			tt.textContent = "The level builder could not be loaded. Check the connection and try again.";
		} finally {
			ut.disabled = !1;
		}
	}), dt = x("span", { class: "ag-muted ag-numbers" }), ft = x("span", { class: "ag-muted ag-numbers" }), pt = S("Wet track", () => {
		g = !g, $t(!1);
	}, { "aria-pressed": "false" }), mt = S("Drift mode", () => {
		_ = !_, rn(), $t(!1);
	}, { "aria-pressed": "false" }), ht = C("dr-time"), M = x("select", {
		id: ht,
		class: "ag-select"
	});
	for (let e of cu) M.append(x("option", { value: e }, lu[e]));
	M.value = E, M.addEventListener("change", () => {
		E = cu.find((e) => e === M.value) ?? "day", T.set({ time: E }), ue();
	});
	let gt = S("Fog", () => {
		le = !le, T.set({ fog: le }), ue(), gt.setAttribute("aria-pressed", String(le));
	}, { "aria-pressed": String(le) }), _t = S("Sound", () => Ie.setOn(!Ie.on), { "aria-pressed": String(Ie.on) });
	Ie.onChange(() => _t.setAttribute("aria-pressed", String(Ie.on)));
	let vt = C("dr-music"), yt = x("select", {
		id: vt,
		class: "ag-select"
	}), bt = {
		drift: "Builds with the drift",
		loop: "Quiet loop",
		off: "Off"
	};
	for (let e of Rd) yt.append(x("option", { value: e }, bt[e]));
	yt.value = Ie.music, yt.addEventListener("change", () => Ie.setMusic(Rd.find((e) => e === yt.value) ?? "drift"));
	let xt = async (e) => {
		St.disabled = !0;
		try {
			let { openGarage: t } = await import("./chunks/screen-C7EfesuN.js");
			O.started && cn(!0), t(n, Vu, T.get().car, {
				change: (e) => {
					T.set({ car: e }), de = su(e);
				},
				close: e
			});
		} catch {
			tt.textContent = "The garage could not be loaded. Check the connection and try again.", e();
		} finally {
			St.disabled = !1;
		}
	}, St = S("Garage", () => void xt(Qt)), Ct = S("Reset", () => sn(), { class: "ag-button ag-primary" }), wt = C("dr-laps"), Tt = x("select", {
		id: wt,
		class: "ag-select"
	});
	for (let e of vr) Tt.append(x("option", { value: String(e) }, String(e)));
	Tt.value = "1";
	let Et = C("dr-ghost"), Dt = x("select", {
		id: Et,
		class: "ag-select"
	});
	for (let e of Yr) Dt.append(x("option", {
		value: e,
		"data-label": Xr[e]
	}, Xr[e]));
	Dt.append(x("option", {
		value: "best",
		"data-label": "Your best"
	}, "Your best")), Dt.value = y, i.top.append(x("div", { class: "ag-row" }, x("span", { class: "dr-pick" }, x("label", {
		for: ot.id,
		class: "ag-muted"
	}, "Type"), ot.element), x("span", { class: "dr-pick" }, x("label", {
		for: st.id,
		class: "ag-muted"
	}, "Track"), st.element), ct, lt, ut, dt, ft), x("div", { class: "ag-row" }, x("label", {
		for: Et,
		class: "ag-muted"
	}, "Ghost"), Dt, x("label", {
		for: wt,
		class: "ag-muted"
	}, "Laps"), Tt, pt, x("label", {
		for: ht,
		class: "ag-muted"
	}, "Time"), M, gt, mt, _t, x("label", {
		for: vt,
		class: "ag-muted"
	}, "Music"), yt, St, Ct));
	let Ot = x("strong", {}, "None yet"), kt = x("span", {}, "Your best on this track"), At = x("strong", {}, ""), jt = "", Mt = x("span", {}, "The ghost's lap"), Nt = x("div", { class: "ag-stats dr-times" }, x("div", { class: "ag-stat" }, Ot, kt), x("div", { class: "ag-stat" }, At, Mt)), Pt = x("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), Ft = Pt.getContext("2d");
	if (Ft === null) throw Error("This browser cannot draw on a canvas.");
	let It = S("Pause", () => cn(!fe), { "aria-pressed": "false" }), Lt = S("Step", () => {
		O.started = !0, Pr(O, ge()), zn(0, j.dt);
	}), Rt = C("dr-speed"), zt = x("select", {
		id: Rt,
		class: "ag-select"
	});
	for (let e of Gd) zt.append(x("option", { value: String(e) }, `${e}x`));
	zt.value = "1";
	let Bt = S("Follow car", () => {
		D = !(D ?? Bn()), T.set({ camera: D ? "whole" : "follow" }), Bt.setAttribute("aria-pressed", String(!D)), Qt();
	}, { "aria-pressed": "false" }), Vt = (e, t, n) => {
		let r = x("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), me = {
				...me,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (O.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Ht = x("div", { class: "dr-pads" }, x("div", { class: "ag-row" }, Vt("◀", "left", "Steer left"), Vt("▶", "right", "Steer right")), x("div", { class: "ag-row" }, Vt("Brake", "brake", "Brake"), Vt("Slide", "handbrake", "Handbrake"), Vt("Gas", "gas", "Gas"))), Ut = x("p", { class: "ag-muted" }, x("span", { class: "ag-keys-only" }, "You drive the car you painted in the garage and the ghost is the pale blue see-through one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset, P to pause and M to turn the sound on or off. A game controller works too: steer with the left stick, the right trigger is the gas, the left trigger brakes, and A pulls the handbrake. Start pauses and Select resets.", " ", $d, " ", Xd, " ", Zd, " ", Qd), x("span", { class: "ag-touch-only" }, "You drive the car you painted in the garage and the ghost is the pale blue see-through one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", $d, " ", Xd, " ", Zd, " ", Qd));
	i.stage.append(Nt, Pt, Ht, x("div", { class: "ag-row" }, It, Lt, x("label", {
		for: Rt,
		class: "ag-muted"
	}, "Speed"), zt, Bt, xe.element), Ut);
	let Wt = x("p", {
		class: "ag-status",
		role: "status"
	}), Gt = {
		you: x("tr"),
		ghost: x("tr")
	}, Kt = x("tr"), qt = x("table", { class: "dr-table" }, x("thead", {}, Kt), x("tbody", {}, Gt.you, Gt.ghost)), Jt = x("p", { class: "ag-muted ag-numbers" }), Yt = x("p", { class: "ag-muted ag-numbers" }), Xt = x("p", { class: "ag-muted" });
	i.side.append(ne("Race", qt, Wt, tt, et, Jt, Yt), ne("The ghosts", x("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), x("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), x("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), Xt, x("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), Qe.element, $e.element);
	function Zt() {
		return `${f.id}:${m}:${g ? "wet" : "dry"}${_ ? ":drift" : ""}${v > 1 ? `:laps${v}` : ""}`;
	}
	function Qt() {
		Pt.focus({ preventScroll: !0 });
	}
	function $t(e = !0, t = !0) {
		f = u.find((e) => e.id === rt.value) ?? f, qn(f);
		let n;
		if (f.randomLot === !0) {
			if (e || m === 0 || h === void 0) {
				let e = uf(m === 0 ? cf() : m);
				m = e.seed, h = e.lot;
			}
			n = h.track, dt.textContent = `Lot ${m}`;
		} else if (f.level !== void 0) {
			if (h = void 0, e || m === 0) {
				let e = lf(f.level, m === 0 ? cf() : m);
				m = e.seed, n = e.track;
			} else n = O.track;
			dt.textContent = `Track ${m}`;
		} else m = f.daily?.seed ?? 0, h = f.lot, n = f.track, dt.textContent = f.daily === void 0 ? "" : `Today, ${f.daily.day}`;
		lt.disabled = !nf(f), ut.textContent = f.built === !0 ? "Edit this level" : "Build a level", f.ice === !0 && (g = !1, _ && (_ = !1, rn())), f.floor !== void 0 && (g = !1), pt.disabled = f.ice === !0 || f.floor !== void 0, mt.disabled = f.ice === !0, gt.disabled = f.floor === "concrete", pt.setAttribute("aria-pressed", String(g)), mt.setAttribute("aria-pressed", String(_)), Tt.disabled = f.course === !0, f.course === !0 && (v = 1, Tt.value = "1");
		let r = v > 1 ? ` over ${v} laps` : "";
		kt.textContent = _ ? `Your best drift score${r}` : v > 1 ? `Your best${r}` : "Your best on this track", Mt.textContent = _ ? `The ghost's drift score${r}` : v > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = g ? yr : 1, a = f.floor !== void 0, o = b ? ql(Ne, Kl(Wd, Zt())) : void 0, s = o === void 0 ? void 0 : Xl(o, n, h), c = s === void 0 ? $r(n, i, _, a ? "rule" : y, te, v, h) : {
			name: y,
			driver: s.driver,
			lap: s.lap,
			offTrack: []
		};
		be(), O = wr(n, i, c.driver, v, h), _e = {
			track: f.id,
			seed: m,
			wet: g,
			drift: _,
			laps: v
		}, Se = cl(n, h, f.id.split(":")[1] ?? ""), an();
		let l = Wr(n);
		ft.textContent = h === void 0 ? n.ice ? "100% ice" : n.floor === "sand" ? "100% sand" : l.dirt === 0 ? "100% road" : l.road === 0 ? "100% dirt" : `${l.road}% road, ${l.dirt}% dirt` : `${h.conesX.length} cones on ${n.floor === "concrete" ? "polished concrete" : "asphalt"}`, jt = c.lap === void 0 ? "Does not finish" : Jr(c.lap), qe = b ? s === void 0 ? `${o === void 0 ? "You have no finished run here in these conditions yet" : "Your best run here was driven with an older version of the handling or the track, so it no longer replays"}, so the ${Zr[c.name]} races instead. Finish a race to make your best the ghost.` : "Your best run on this track in these conditions races as the ghost, driven by the same controls you gave it. Beating it sets a new best, which races next time. It earns no cup." : a ? `No learned ghost has been trained on ${f.floor === "sand" ? "sand" : "polished concrete"} yet, so the rule driver is the only ghost here and has the only cup in each condition.` : nn(c.name), Xt.textContent = qe, Ge = c.name, Ye = s !== void 0, ee = !1;
		let d = en();
		Ke = a ? [] : d === void 0 ? c.offTrack : fi(d, si(g, _));
		let p = ei(y, Ge, Ke, a);
		for (let e of Dt.options) e.value !== "best" && (e.hidden = a && e.value !== "rule", e.disabled = !p.offered.includes(e.value));
		Dt.value = b ? "best" : p.shown, tn(), Ue = !1, We = "", Je = !1, et.textContent = qe, t && Qt();
	}
	function en() {
		return ci(f.id, !tf(f));
	}
	function tn() {
		let e = en(), t = si(g, _);
		Qe.element.hidden = e === void 0, e !== void 0 && Qe.show(e, t), $e.refresh();
		let n = (e) => e ? " 🏆" : "";
		for (let r of Dt.options) {
			let i = e !== void 0 && Xe.has(li(e, t, r.value)), a = Ke.includes(r.value) ? " (goes off here)" : "";
			r.textContent = r.dataset.label + a + n(i);
		}
		for (let e of rt.options) tf(u.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(Xe.has(di(e.value))));
		ot.sync(), st.sync();
	}
	function nn(e) {
		if (e === y) return "";
		let t = `so the ${Zr[e]} races instead`;
		return w ? `The learned ghosts could not be loaded, ${t}.` : Qr(y, _).every((e) => te[e] === void 0) ? `The ${Zr[y]} is still loading, ${t} for now.` : `The ${Zr[y]} goes off on this track, ${t}.`;
	}
	function rn() {
		for (let e of Yr.slice(Yr.indexOf(y)).flatMap((e) => Qr(e, _))) te[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => wn(bn(e, i), r.hold ?? 1));
		}).then((t) => {
			te[e] = t, O.started || $t(!1, !1);
		}).catch(() => {
			w = !0, O.started || $t(!1, !1);
		});
	}
	function an() {
		for (let e of Oe) e.clear();
		je = void 0;
		let e = Zt();
		ke = {
			best: k(e),
			bestHalf: k(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function on() {
		ke.half === void 0 && Lr(O, O.you) >= .5 && P(O.you, O.laps) === "racing" && (ke.half = O.you.steps * j.dt, ke.bestHalf !== void 0 && Ee.show("Halfway", ke.half - ke.bestHalf));
		let e = Br(O, _);
		e === void 0 || ke.finished || (ke.finished = !0, ke.best !== void 0 && Ee.show(_ ? "Drift score" : "Finish", e - ke.best), ke.half !== void 0 && e < (ke.best ?? 1e400) && A(Zt(), ke.half, "split"));
	}
	function sn() {
		b ? $t(!1) : (be(), O = wr(O.track, O.grip, O.ghostDriver, O.laps, O.lot), an(), Ue = !1, We = "", Je = !1, et.textContent = qe, Qt());
	}
	function cn(e) {
		fe = e, It.textContent = fe ? "Resume" : "Pause", It.setAttribute("aria-pressed", String(fe)), Lt.disabled = !fe;
	}
	function ln() {
		if (Bl.url !== "") return async (e) => (await (await Fe()).publish(e), "Published. Find it under New in the levels from the menu.");
	}
	async function dn() {
		try {
			let [{ openBrowser: e }, t] = await Promise.all([import("./chunks/browser-BjQUz7M8.js"), Fe()]);
			e(n, zl, {
				server: t,
				picks: Na(),
				race: (e, t) => {
					cn(!1), t === void 0 ? fn(e, void 0) : Qn(t), Qt();
				},
				close: Zn
			});
		} catch {
			tt.textContent = "The level browser could not be loaded. Check the connection and try again.", Zn();
		}
	}
	function fn(e, t) {
		let n = o.add(e, t), r = a.find((e) => e.id === Ta.id);
		r === void 0 && (r = {
			...Ta,
			tracks: []
		}, a.push(r), nt.append(x("option", { value: r.id }, r.title))), r.tracks = o.choices(), u = a.flatMap((e) => e.tracks), nt.value = r.id, at(r), rt.value = n, pn();
	}
	function pn() {
		m = 0;
		let e = rf(f);
		rf(u.find((e) => e.id === rt.value)) && !e && !_ && (_ = !0, rn()), $t(), it.set(d(f).id, f.id);
	}
	rt.addEventListener("change", pn), nt.addEventListener("change", () => {
		let e = a.find((e) => e.id === nt.value);
		at(e), rt.value = it.get(e.id) ?? e.tracks[0].id, pn();
	}), Tt.addEventListener("change", () => {
		v = Number(Tt.value), $t(!1);
	}), Dt.addEventListener("change", () => {
		b = Dt.value === "best", b || (y = Dt.value), rn(), $t(!1);
	}), zt.addEventListener("change", () => {
		pe = Number(zt.value), Qt();
	});
	function mn(e, t, n, r, i, a) {
		let o = P(r, O.laps), s = zr(r, i, _, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : O.laps > 1 ? `Lap ${Rr(O, r)} of ${O.laps}` : `${Math.floor(100 * Lr(O, r))}%`, l = Jr(s === void 0 ? Math.min(r.steps * j.dt, 180 * O.laps) : s);
		e.replaceChildren(x("td", {}, x("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), x("td", o === "disqualified" ? { class: "dr-out" } : {}, c), x("td", {}, l), ...O.lot === void 0 ? [] : [x("td", {}, String(a))]);
	}
	function hn() {
		let e = P(O.you, O.laps), t = P(O.ghost, O.laps), n = Br(O, _), r = Vr(O, _), i = `the ${Zr[Ge]}`, a = `The ${Zr[Ge]}`;
		if (e === "disqualified" && O.lot !== void 0) return `You are out because all four wheels went more than ${N.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat ${i} by ${Jr(e)}.` : n > r ? `${a} beat you by ${Jr(e)}.` : `You tied with ${i}.`;
		}
		return n !== void 0 && t === "disqualified" ? `You finished and ${i} went off the track.` : n !== void 0 && Hr(O, _) ? `You crossed the line first, so you beat ${i}.` : n === void 0 ? r === void 0 ? "" : `${a} has finished, so the clock is now yours to beat.` : `You finished, and ${i} is still racing.`;
	}
	function gn() {
		At.textContent = Tr(O) ? jt : "Hidden", Bt.setAttribute("aria-pressed", String(!(D ?? Bn()))), Kt.replaceChildren(x("th", {}, "Car"), x("th", {}, "Lap"), x("th", {}, "Time"), ...O.lot === void 0 ? [] : [x("th", {}, "Cones")]), mn(Gt.you, "You", "#e0a43a", O.you, O.yourDrift, Ar(O.yourCones)), mn(Gt.ghost, Xr[Ge], "#8fb5e4", O.ghost, O.ghostDrift, Ar(O.ghostCones));
		let e = hn();
		Wt.textContent = e;
		let t = P(O.you, O.laps);
		Wt.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Br(O, _), r = Zt();
		n !== void 0 && !ee && (ee = !0, Jl(Ne, Kl(Wd, r), Ul(O, _e, ye))), n !== void 0 && !Ue && (k(r) ?? 1e400) > n && (A(r, n), Ue = !0, i.live.textContent = `New best ${_ ? "drift score" : "lap"} of ${Jr(n)}.`);
		let a = Jr(O.driftSteps * j.dt), o = Jr(O.longestRun * j.dt), s = Ar(O.yourCones);
		Yt.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${Jr(s * N.penalty)} to your ${_ ? "drift score" : "time"}.`, Jt.textContent = O.driftSteps === 0 ? "" : _ ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${Jr(O.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${O.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = k(r);
		Ot.textContent = c === void 0 ? "None yet" : Jr(c), Ot.classList.toggle("dr-new", Ue), e !== We && (We = e, e !== "" && (i.live.textContent = e)), _n(e);
	}
	function _n(e) {
		if (Je) return;
		let t = en();
		if (Ye) return;
		if (f.daily !== void 0) {
			vn(e, f.daily.day);
			return;
		}
		let n = si(g, _), r = _i(Xe, t, n, Ge, O);
		if (r.text === "") return;
		Je = !0;
		let a = qe === "" ? r.text : `${r.text} ${qe}`;
		et.textContent = a, r.won !== void 0 && t !== void 0 && (i.live.textContent = `${e} ${a}`, De.show(yn(t, n, r.won)), tn());
	}
	function vn(e, t) {
		if (!Hr(O, _)) return;
		Je = !0;
		let n = Ze.stamp(t), r = Mi(Ze.streak(t), n);
		et.textContent = qe === "" ? r : `${r} ${qe}`, n && (i.live.textContent = `${e} ${r}`);
	}
	function yn(e, t, n) {
		let r = pi(e, t), i = r.filter((n) => Xe.has(li(e, t, n))).length, a = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${i} of ${r.length} ${r.length === 1 ? "cup" : "cups"}`
		}];
		if (n.silver) {
			let t = oi(e), n = t.filter((t) => Xe.has(ui(e, t))).length;
			a.push({
				kind: "silver",
				count: 1,
				caption: `${n} of ${t.length} silvers`
			});
		}
		return n.gold && a.push({
			kind: "gold",
			count: 1,
			caption: ""
		}), a;
	}
	function xn() {
		let e = O.yourDrift, t = e.run > 0 ? [`Drift ${Jr(e.run * j.dt)}${_ ? ` x${un(e.run)}` : ""}`] : [];
		return _ && e.bonus >= .05 ? [...t, `-${Jr(e.bonus)}`] : t;
	}
	function Sn() {
		let e = Ar(O.yourCones);
		return O.lot !== void 0 && e > 0 ? [`Cones ${e} +${Jr(e * N.penalty)}`] : [];
	}
	function Cn() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return O.started ? fe ? "Paused" : O.you.disqualified ? "You are out, so press Reset to race again" : Tr(O) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function Tn() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let En = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !Tn()) return;
		if (Ie.wake(), e.code === "KeyM" && !e.repeat) {
			e.preventDefault(), Ie.setOn(!Ie.on);
			return;
		}
		if (Hn?.visible() === !0) return;
		if (e.code === "Escape" && !e.repeat) {
			e.preventDefault(), Zn();
			return;
		}
		let t = qr(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), sn()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), cn(!fe)) : (e.preventDefault(), me = {
			...me,
			[t]: !0
		}, t !== "handbrake" && (O.started = !0));
	}, kn = (e) => {
		let t = qr(e.code);
		t !== void 0 && (Tn() && e.preventDefault(), me = {
			...me,
			[t]: !1
		});
	}, An = () => {
		me = Gr();
	};
	function jn() {
		if (Hn?.visible() === !0) return;
		let e = Ll(r, 0), t = e && Il(e);
		t !== void 0 && (t.steer !== 0 || t.throttle !== 0) && (O.started = !0);
		let { presses: n, now: i } = Rl(e, he);
		he = i, n.pause && cn(!fe), n.reset && sn();
	}
	let Mn = () => Ie.wake();
	e.addEventListener("pointerdown", Mn);
	let Nn = (e) => {
		e.target instanceof Element && e.target.closest("button") !== null && Ie.click();
	};
	e.addEventListener("click", Nn), r.addEventListener("keydown", En), r.addEventListener("keyup", kn), r.addEventListener("blur", An);
	let Pn = 0, Fn, In = 0, Ln = 0, Rn = (e) => {
		let t = Fn === void 0 ? 0 : Math.min((e - Fn) / 1e3, .25);
		Fn = e, Me = e / 1e3, Ve(), jn();
		let n = 0;
		if (!fe && O.started && !Ce.holding() && !we.holding()) {
			for (Pn += t * pe; Pn >= j.dt && n < Kd;) Pr(O, ge()), Pn -= j.dt, n += 1;
			n === Kd && (Pn = 0);
		} else Pn = 0;
		zn(fe ? 0 : t, n * j.dt), Vn(), Ln += 1, Ln % 4 == 0 && (gn(), xe.refresh(O.recorder.inputs.length > 0 || ve !== void 0)), In = r.requestAnimationFrame(Rn);
	};
	function zn(e, t) {
		let n = zi(O, _), r = n === "win" && !Ce.revealed() ? void 0 : n, i = {
			session: O,
			wet: g,
			calm: Ae,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: _,
			follow: !(D ?? Bn())
		};
		on();
		for (let n of Oe) n.advance(e, t, i);
		r === void 0 ? je = void 0 : je?.result !== r && (je = {
			result: r,
			at: Me
		});
	}
	function Bn() {
		return Pt.getBoundingClientRect().width >= qd;
	}
	function Vn() {
		let e = Pt.getBoundingClientRect();
		if (e.width < 2 || e.height < 2) return;
		let t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(Pt.width !== Math.round(n * t) || Pt.height !== Math.round(i * t)) && (Pt.width = Math.round(n * t), Pt.height = Math.round(i * t));
		let a = Math.round(Math.hypot(O.you.car.vx, O.you.car.vy) * 3.6);
		jl(Ft, {
			track: O.track,
			paths: Se,
			lot: O.lot,
			knocked: O.yourCones,
			flights: O.flights,
			you: O.you,
			ghost: O.ghost,
			look: de,
			marks: O.marks,
			whole: D ?? Bn(),
			readout: [
				`${Jr(Fr(O))}`,
				`${a} km/h`,
				...xn(),
				...Sn()
			],
			banner: Cn(),
			glow: He(),
			effects: Oe,
			verdict: je === void 0 ? void 0 : {
				result: je.result,
				age: Me - je.at
			},
			shake: Ce.shake(),
			carScale: Ce.carScale(),
			zoom: Ce.zoom() * Te.zoom(),
			wet: g,
			calm: Ae,
			daylight: pu(E, g, O.track, le)
		}, [n, i], t);
	}
	cn(!1), $t(!0, !1), c.problem !== void 0 && (tt.textContent = `The level in this link could not be opened: ${c.problem}.`), rn(), gn(), In = r.requestAnimationFrame(Rn);
	let Hn, Un = (e) => e, Wn = !1, Gn = c.id === void 0;
	Gn && cn(!0), import("./chunks/screens-D9UNa52m.js").then((t) => {
		Wn || (Un = t.trackName, Hn = t.mountHub(e, Bu, $n), Gn && Zn());
	}).catch(() => {
		Gn && !Wn && cn(!1);
	});
	function Kn() {
		let e = null;
		try {
			e = Ne?.getItem("drift-racers:last") ?? null;
		} catch {}
		return u.find((t) => t.id === e && t.track !== void 0) ?? a[0].tracks.find((e) => e.track !== void 0);
	}
	function qn(e) {
		if (e.track !== void 0 && e.level === void 0 && e.randomLot !== !0 && e.course !== !0 && e.daily === void 0) try {
			Ne?.setItem(`${Wd}:last`, e.id);
		} catch {}
	}
	function Jn(e) {
		return {
			key: e.id,
			name: Un(e.id),
			track: e.track,
			lot: e.lot
		};
	}
	function Yn() {
		let e = Kn(), t = k(`${e.id}:0:dry`), n = a.find((e) => e.id === "lots").tracks.filter((e) => e.lot !== void 0), r = rf(e) && e.lot !== void 0 ? e : n[0], i = Cu(a.map((e) => ({
			title: e.title,
			tracks: e.tracks.filter(tf).map((e) => e.id)
		})), (e) => Xe.has(e)), o = i[i.length - 1], s = a.find((e) => e.id === Aa.id)?.tracks.filter((e) => e.track !== void 0) ?? [];
		return {
			continueOn: Jn(e),
			continueLine: t === void 0 ? "Not raced yet in the dry" : `Your best lap in the dry: ${Jr(t)}`,
			drift: Jn(r),
			medals: {
				gold: o.gold,
				silver: o.silver,
				bronze: o.bronze
			},
			gallery: {
				count: s.length,
				first: s[0] && Jn(s[0])
			},
			car: T.get().car,
			...Xn()
		};
	}
	function Xn() {
		let e = a.find((e) => e.id === "seed")?.tracks.find((e) => e.daily !== void 0);
		if (e?.daily === void 0 || e.track === void 0) return {};
		let { day: t, seed: n, kind: r } = e.daily, i = k(`${e.id}:${n}:dry${rf(e) ? ":drift" : ""}`), o = Ze.streak(t);
		return { daily: {
			key: e.id,
			name: "Today's track",
			track: e.track,
			lot: e.lot,
			line: i === void 0 ? `A new ${r} each day, the same for everyone` : `${r[0].toUpperCase()}${r.slice(1)}, your best today ${Jr(i)}`,
			tag: Ze.has(t) ? o > 1 ? `${o} days in a row` : "Stamped" : o > 0 ? `${o} days in a row` : "Daily"
		} };
	}
	function Zn() {
		Hn !== void 0 && (cn(!0), Hn.show(Yn()));
	}
	function Qn(e) {
		let t = u.find((t) => t.id === e);
		if (t === void 0) return;
		let n = d(t);
		nt.value = n.id, at(n), rt.value = e, pn();
	}
	function $n(e) {
		let t = Yn();
		Hn?.hide(), cn(!1), e === "continue" ? (f.id !== t.continueOn.key && Qn(t.continueOn.key), Qt()) : e === "drift" ? (f.id !== t.drift.key && Qn(t.drift.key), _ || mt.click(), Qt()) : e === "medals" ? re($e.element) : e === "build" ? ut.click() : e === "daily" ? (t.daily !== void 0 && f.id !== t.daily.key && Qn(t.daily.key), Qt()) : e === "garage" ? xt(Zn) : e === "gallery" && (cn(!0), dn());
	}
	return { destroy() {
		Wn = !0, Hn?.hide(), r.cancelAnimationFrame(In), Le.stop(), Ie.close(), e.removeEventListener("pointerdown", Mn), e.removeEventListener("click", Nn), r.removeEventListener("keydown", En), r.removeEventListener("keyup", kn), r.removeEventListener("blur", An), se(e, Wd);
	} };
}
// src/games/drift-racers.ts
var ff = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), pf = new URL(
	/* @vite-ignore */
	"./fonts/",
	import.meta.url
), mf = u(Wd, (e) => (ee(e.ownerDocument, pf), df(e, ff)));
export { mf as mount };
