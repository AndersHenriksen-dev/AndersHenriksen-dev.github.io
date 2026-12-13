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
var D = ue(le), O = D.car;
function de(e, t, n) {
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
function k(e) {
	let t = Math.max(Math.abs(e.vx), O.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - O.cgToRear * e.yawRate, t));
	return T((n - O.driftStart) / (O.driftFull - O.driftStart), 0, 1) * T((O.driftSpin - n) / (O.driftSpin - O.driftHold), 0, 1);
}
function fe(e, t) {
	return -t * Math.sin(O.tyreShape * Math.atan(O.tyreStiffness * e));
}
function pe(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return T(e, -r, r);
}
function me(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), O.minSlipSpeed)), r = T(t.steer, -1, 1), i = T(Math.abs(r) / O.releaseBand, 0, 1), a = O.releaseCountersteer + (O.countersteer - O.releaseCountersteer) * i, o = T(r * O.maxSteer / (1 + (e.vx / O.steerSpeed) ** 2) + a * k(e) * n, -2 * O.maxSteer, 2 * O.maxSteer), s = O.steerRate * O.dt;
	return e.steer + T(o - e.steer, -s, s);
}
function he(e, t, n, r) {
	let i = O.cgToFront + O.cgToRear, a = O.mass * O.gravity, o = k(e), s = 1 + O.driftGrip * o, c = T(n.throttle, -1, 1), l = Math.max(-c, 0), u = O.liftShift * (1 - Math.max(c, 0)) + O.brakeShift * l, d = (1 + u) * s * r.frontGrip * O.grip * a * O.cgToRear / i, f = (1 - u) * s * r.rearGrip * O.grip * O.rearGrip * a * O.cgToFront / i, p = (1 - u) * s * r.traction * O.grip * O.rearGrip * a * O.cgToFront / i, m = Math.max(Math.abs(e.vx), O.minSlipSpeed), h = Math.atan2(e.vy + O.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Math.atan2(e.vy - O.cgToRear * e.yawRate, m), _ = T(e.vx / O.stopSpeed, -1, 1), v = T(n.handbrake, 0, 1), y = T(e.vx / O.stopSpeed, 0, 1), b = l * O.brakeForce * y, ee = l * O.reverseForce * (1 - y) * T(1 + e.vx / O.reverseSpeed, 0, 1), x = -b * (O.cgToRear / i), S = Math.max(c, 0) * O.driveForce, te = -b * (O.cgToFront / i) - ee - v * O.handbrakeForce * _, C = T(S + te, -p, p), ne = T(O.driftCoupling + O.driftHoldGain * (O.driftAngle - Math.abs(g)), 0, 1), re = O.gripCoupling + (ne - O.gripCoupling) * o, ie = Math.min(re * S + Math.abs(te), f);
	return [
		pe(fe(h, d), x, d),
		pe(fe(g, f), ie, f),
		C + x * Math.cos(t)
	];
}
function ge(e, t, n, r, i) {
	if (Math.abs(e) > O.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > O.iceStraight)) return O.iceSwing * T(n / O.iceTurnIn, 0, 1) * e;
		let r = O.iceHoldAngle - O.iceStraight;
		return i === 0 ? O.iceSettle * e : (O.iceCatch + (O.iceSettle - O.iceCatch) * T((O.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > O.iceGrace ? T(-O.iceRelease * t, -O.iceReleaseMost, O.iceReleaseMost) : 0;
}
function _e(e, t, n) {
	let r = O.iceSteerRate * O.dt, i = e.steer + T(T(t.steer, -1, 1) * O.iceLock - e.steer, -r, r), a = i / O.iceLock, o = Math.abs(a) > O.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + O.dt, l = o === 0 ? e.iceIdle + O.dt : 0, u = o === 0 ? l > O.iceForget ? 0 : e.iceSide : o, d = O.cgToFront + O.cgToRear, f = O.mass * O.gravity, p = n.frontGrip * O.grip * f * O.cgToRear / d, m = n.rearGrip * O.grip * O.rearGrip * f * O.cgToFront / d, h = n.traction * O.grip * O.rearGrip * f * O.cgToFront / d, g = (e.vy + O.cgToFront * e.yawRate) * Math.cos(i) - e.vx * Math.sin(i), _ = e.vy - O.cgToRear * e.yawRate, v = T(Math.abs(i) / O.iceLock, 0, 1), y = v > O.iceBand ? v : 0, b = T((Math.abs(g) - O.iceAcrossLow) / (O.iceAcrossHigh - O.iceAcrossLow), 0, 1), ee = T(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + O.iceBoost * b * y ** 1.5, x = s ? 1 : e.iceBoost, S = Math.min(x + O.iceRamp * O.dt, ee), te = Math.min(c < O.iceHold ? 1 : c < O.iceFull ? S : ee, ee), C = -p * te * T(g / O.iceSlipSpeed, -1, 1), ne = -m * T(_ / O.iceSlipSpeed, -1, 1), re = T(t.throttle, -1, 1), ie = Math.max(-re, 0), ae = T(e.vx / O.stopSpeed, -1, 1), oe = Math.max(Math.hypot(e.vx, e.vy), O.minSlipSpeed), se = e.vx / oe, w = e.vy / oe, ce = T(oe / O.stopSpeed, 0, 1), E = Math.min(ie * O.brakeForce * ce, h), le = ie * O.reverseForce * (1 - ce) * T(1 + e.vx / O.reverseSpeed, 0, 1), ue = T(Math.max(re, 0) * O.driveForce - le - T(t.handbrake, 0, 1) * O.handbrakeForce * ae, -h, h), D = re > 0 ? ue : 0, de = D * (O.iceSpin + (1 - O.iceSpin) * Math.abs(w)), k = de - C * Math.sin(i), fe = C * Math.cos(i) + ne, pe = Math.min(k * se + fe * w, 0) * (1 - O.iceScrub), me = Math.max(O.iceGlide * de * Math.abs(w) - Math.max(de * se, 0), 0);
	k += (me - pe) * se, fe += (me - pe) * w;
	let he = O.drag * oe * oe + (O.rolling + n.rolling) * oe, _e = k + (ue - D) - (E + he) * se, ve = fe - (E + he) * w, ye = -Math.atan2(e.vy, e.vx), be = (e.vx * ve - e.vy * _e) / (O.mass * oe * oe), xe = ge(T(i / O.iceLock, -1, 1), ye, c, l, re), Se = T(oe / O.iceSpeed, 0, 1), A = e.vx * Math.tan(i) / (O.cgToFront + O.cgToRear), Ce = (be + xe) * Se + A * (1 - Se);
	return {
		steer: i,
		forceX: _e,
		forceY: ve,
		torque: O.yawInertia * (Ce - e.yawRate) / O.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: te
	};
}
function ve(e, t) {
	return t.plough * Math.abs(e.vy) / Math.max(Math.hypot(e.vx, e.vy), 1e-9);
}
function ye(e, t, n) {
	let r = me(e, t), [i, a, o] = he(e, r, t, n), s = O.drag * e.vx * Math.abs(e.vx) + (O.rolling + n.rolling) * e.vx, c = ve(e, n), l = o - i * Math.sin(r) - s - c * e.vx, u = i * Math.cos(r) + a - c * e.vy, d = O.cgToFront * i * Math.cos(r) - O.cgToRear * a, f = 0, p = 0, m = 0, h = 1;
	if (n.ice > .5) {
		let i = _e(e, t, n);
		({steer: r, forceX: l, forceY: u, torque: d} = i), f = i.side, p = i.clock, m = i.idle, h = i.boost;
	}
	let g = e.vx + O.dt * (l / O.mass + e.vy * e.yawRate), _ = e.vy + O.dt * (u / O.mass - e.vx * e.yawRate), v = e.yawRate + O.dt * d / O.yawInertia, y = e.heading + O.dt * v, b = Math.cos(y), ee = Math.sin(y);
	return {
		x: e.x + O.dt * (g * b - _ * ee),
		y: e.y + O.dt * (g * ee + _ * b),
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
function be(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + O.cgToFront * t,
		e.y + O.cgToFront * n,
		e.x - O.cgToRear * t,
		e.y - O.cgToRear * n
	];
}
function xe(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var Se = class {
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
}, A = D.layout;
function Ce(e, t) {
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
function we(e, t, n) {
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
function Te(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(ce(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [we(u, o, i), we(u, o, a)];
}
function Ee(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = w(a - n, r), s = w(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function De(e, t, n = [], r = 0, i = !1, a = "") {
	let [o, s] = Te(...Ce(e, A.splineSamples), A.spacing), c = o.length, l = new Float64Array(c), u = new Float64Array(c), d = new Float64Array(c), f = new Float64Array(c), p = new Float64Array(c);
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
		curvature: Ee(o, s, A.bendWindow),
		length: p[c - 1] + E(o[0] - o[c - 1], s[0] - s[c - 1])
	};
}
function Oe(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = A.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / A.spacing);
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
function ke(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -A.searchWindow; e <= A.searchWindow; e++) c(w(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function Ae(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = A.carLength / 2, o = A.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = ke(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron || je(e, s.along);
	});
}
function je(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function Me(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function Ne(e, t, n) {
	return t === 0 ? [e * Math.cos(n), e * Math.sin(n)] : [(Math.sin(n + t * e) - Math.sin(n)) / t, (Math.cos(n) - Math.cos(n + t * e)) / t];
}
function Pe(e, t, n, r, i) {
	let a = [e], o = [0];
	for (let [e, n, r] of t) a.push(Math.abs(e) * n, r), o.push(Math.sign(e) / n, 0);
	a.push(n + r), o.push(0);
	let s = [], c = [], l = [], u = [], d = 0, f = 0, p = 0, m = 0;
	for (let e = 0; e < a.length; e++) {
		s.push(d), c.push(f), l.push(p), u.push(m);
		let [t, n] = Ne(a[e], o[e], f);
		p += t, m += n, d += a[e], f += a[e] * o[e];
	}
	let h = s[s.length - 1] + n, g = Math.ceil(d / A.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), ee = new Float64Array(g), x = new Float64Array(g), S = new Float64Array(g), te = new Float64Array(g), C = 0;
	for (let e = 0; e < g; e++) {
		let t = e * A.spacing;
		for (; C + 1 < s.length && s[C + 1] <= t;) C++;
		let n = t - s[C], [r, i] = Ne(n, o[C], c[C]), a = c[C] + n * o[C];
		_[e] = l[C] + r, v[e] = u[C] + i, y[e] = Math.cos(a), b[e] = Math.sin(a), ee[e] = -b[e], x[e] = y[e], S[e] = t, te[e] = o[C];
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
var Fe = D.generate.levels;
function Ie(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function Le(e, t, n) {
	let r = e, i = De(r, t);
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
		}), i = De(r, t);
	}
	return i;
}
function Re(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function ze(e, t) {
	let n = Fe[t], r = new Se(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = Le(Ie(r, n), n.width, n.minBendRadius);
		if (Oe(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: Re(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Be() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: De(e.control, Fe[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var Ve = [[0, 1]];
function He(e) {
	return e.kind === "dirt" ? Ve : e.kind === "road" ? e.dirt : [];
}
function Ue() {
	return D.circuits.map((e) => ({
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: De(e.control, Fe[e.level].width, He(e), 0, !1, e.kind === "sand" ? "sand" : "")
	}));
}
// src/race/ice.ts
var We = D.ice;
function Ge() {
	return We.tracks.map((e) => ({
		name: e.name,
		track: De(e.control, We.width, [], 0, !0)
	}));
}
function Ke() {
	return We.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: Pe(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var j = D.cones;
function qe(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + E(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(ce(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [we(u, s, a), we(u, s, o)];
}
function Je(e, t) {
	let [n, r] = qe(e, 1, t), [i, a] = qe(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Ye(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= A.carLength / 2 + j.coneRadius && Math.abs(-r * o + i * a) <= A.carWidth / 2 + j.coneRadius;
}
function Xe(e, t, n) {
	let r = [], i = A.carLength / 2 + A.carWidth / 2 + j.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Ye(e, a, n) && r.push(a));
	return r;
}
function Ze() {
	return j.lots.map(({ name: e, width: t, minBendRadius: n, control: r, floor: i }) => {
		let a = De(r, t, [], j.apron, !1, i), [o, s] = Je(a, j.coneGap);
		return {
			name: e,
			track: a,
			minBendRadius: n,
			conesX: o,
			conesY: s
		};
	});
}
function Qe(e, t) {
	let n = Math.sign(t);
	return [n * (Math.sin(e + t) - Math.sin(e)), n * (Math.cos(e) - Math.cos(e + t))];
}
function $e(e, t, n, r, i) {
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
	return Math.hypot(l, u) < 1e-6 && d ? o : void 0;
}
function et(e, t) {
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
		let [n, r] = Qe(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(Math.cos(u[t] + e)), p.push(Math.sin(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = $e(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Qe(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Qe(i, e);
		_ += a * c, v += a * l;
		let d = Math.cos(i + e), f = Math.sin(i + e);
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
	let te = g.length, C = .5 * Math.atan2(2 * ee / te, x / te - S / te), ne = Math.cos(C), re = Math.sin(C), ie = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [ne * n + re * r, ne * r - re * n];
	}), ae = 0;
	return ie.forEach(([, e], t) => {
		e < ie[ae][1] && (ae = t);
	}), [...ie.slice(ae), ...ie.slice(0, ae)];
}
function tt(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function nt(e, t, n, r) {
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
function rt(e, t = j.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, nt(n, r, s, c));
	};
	for (let e = t.leastTurn; e <= 360 - t.leastTurn + 1e-9; e += t.step) {
		let t = e * Math.PI / 180;
		s(Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t));
	}
	for (let e = 0; e < 180; e += t.step) {
		let t = 2 * e * Math.PI / 180;
		s(Math.cos(t), Math.sin(t), Math.sin(t), -Math.cos(t));
	}
	return o;
}
function it(e, t = j.bends) {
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
function at(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || tt(e, t.straightRadius) > t.mostStraight || it(e).length > 0 || Oe(e, t.minBendRadius).length > 0 ? !1 : rt(e) >= j.symmetry.leastGap;
}
function ot(e) {
	let t = j.random, n = new Se(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = et(n, t);
		if (i === void 0) continue;
		let a = De(i, r, [], j.apron);
		if (at(a, t)) {
			let [n, r] = Je(a, j.coneGap);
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
var st = D.surface, ct = [
	st.asphalt,
	st.dirt,
	st.grass,
	st.ice,
	st.snow,
	st.sand,
	st.softSand,
	st.concrete
];
function lt(e, t) {
	let n = w(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function ut(e, t) {
	return e.ice ? st.ice.grip : e.floor === "sand" ? st.sand.grip : e.floor === "concrete" ? st.concrete.grip : lt(e, t) ? st.dirt.grip : st.asphalt.grip;
}
function dt(e, t) {
	let n = Math.abs(t.offset) > e.width / 2 || je(e, t.along);
	return e.ice ? n ? 4 : 3 : e.floor === "sand" ? n ? 6 : 5 : e.apron > 0 ? e.floor === "concrete" ? 7 : 0 : n ? 2 : +!!lt(e, t.along);
}
function ft(e, t, n, r) {
	let [i, a, o, s] = be(t), c = ct[dt(e, ke(e, i, a, n))], l = ct[dt(e, ke(e, o, s, n))];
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
var pt = D.driftScore;
function mt() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function ht(e) {
	return k(e) > pt.driftingShare && Math.abs(e.vx) > pt.minSpeed;
}
function gt(e) {
	return Math.min(1 + Math.floor(e * O.dt / pt.stepSeconds), pt.most);
}
function _t(e, t) {
	return !t && e.run > 0 && e.lapse < pt.switchSeconds / O.dt;
}
function vt(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + pt.rate * O.dt * gt(t)
		};
	}
	return _t(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function yt(e, t) {
	return e - t;
}
// src/race/observe.ts
var bt = D.observe, xt = 7 + bt.rayAngles.length + bt.bendsAhead.length + 3;
function St(e, t, n) {
	return w(t + ce(n / e.distance[1]), e.centreX.length);
}
function Ct(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = w(t.sample + n, a);
		for (let [t, n] of [[0, 1], [1, -1]]) c[t].push(e.centreX[r] + n * s * e.normalX[r]), l[t].push(e.centreY[r] + n * s * e.normalY[r]);
	}
	return n.map((e) => {
		let t = Math.cos(i.heading + e), n = Math.sin(i.heading + e), a = 1e400;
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
function wt(e, t, n) {
	let { car: r } = t, i = ke(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = w(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / bt.speedScale,
		r.vy / bt.sideSpeedScale,
		r.yawRate / bt.yawRateScale,
		xe(r),
		r.steer / O.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = Ct(e, t, bt.rayAngles, bt.rayLength).map((e) => e / bt.rayLength), l = bt.bendsAhead.map((n) => e.curvature[St(e, t.sample, n)] * bt.bendScale), u = ft(e, r, t.sample, n), d = ut(e, e.distance[St(e, t.sample, bt.gripAhead)]);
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
var Tt = 3;
function Et(e, t) {
	let n = [
		xt,
		...t,
		Tt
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
function Dt(e, t) {
	let n = t;
	return e.layers.forEach((t, r) => {
		let i = new Float64Array(t.outputs);
		for (let a = 0; a < t.outputs; a++) {
			let o = 0, s = a * t.inputs;
			for (let e = 0; e < t.inputs; e++) o += t.weights[s + e] * n[e];
			o += t.biases[a], i[a] = r < e.layers.length - 1 ? Math.tanh(o) : o;
		}
		n = i;
	}), n;
}
function Ot(e) {
	return {
		steer: T(e[0], -1, 1),
		throttle: T(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function kt(e, t, n, r) {
	return Ot(Dt(e, wt(t, n, r)));
}
function At(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = kt(e, r, i, a)), n);
}
// src/shell/trophies.ts
var jt = 2e4;
function Mt(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, jt)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Nt(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var Pt = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = Mt(n);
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
}, Ft = "http://www.w3.org/2000/svg", It = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Lt(e) {
	let t = e.createElementNS(Ft, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(Ft, "path");
	return n.setAttribute("d", It), t.append(n), t;
}
// src/race/control.ts
var Rt = D.control, zt = Rt.ice;
function Bt(e) {
	return w(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Vt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(Rt.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = w(t + s, r), c = ut(e, e.distance[a]) * n * O.grip * O.gravity * Rt.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * Rt.brakeDecel * (s * i)));
	}
	return o;
}
function Ht(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(zt.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = w(t + o, n), s = Math.sqrt(zt.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * zt.brakeDecel * (o * r)));
	}
	return a;
}
function Ut(e, t) {
	let n = t.car, r = e.centreX.length, i = Math.hypot(n.vx, n.vy), a = T(zt.lookaheadTime * i, zt.lookaheadMin, zt.lookaheadMax), o = w(t.sample + ce(a / e.distance[1]), r), s = n.heading + Math.atan2(n.vy, n.vx), c = Bt(Math.atan2(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = T(zt.aimGain * c, -zt.mostAngle, zt.mostAngle), u = Bt(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < zt.straight, p = Math.abs(d) > zt.releaseBand || Math.abs(u) < zt.straight;
	return {
		steer: f ? T(zt.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: T(zt.speedGain * (Ht(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function Wt(e, t, n) {
	if (e.ice) return Ut(e, t);
	let r = t.car, i = e.centreX.length, a = T(Rt.lookaheadTime * Math.abs(r.vx), Rt.lookaheadMin, Rt.lookaheadMax), o = w(t.sample + ce(a / e.distance[1]), i), s = r.heading + xe(r), c = Bt(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = O.cgToFront + O.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = ke(e, r.x, r.y, t.sample).offset, f = T(u / (O.maxSteer / (1 + (r.vx / O.steerSpeed) ** 2)) - Rt.offsetGain * d, -1, 1), p = T(Rt.speedGain * (Vt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(xe(r)) > Rt.slideSlip && (p = Math.min(p, Rt.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Gt(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: de(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Kt(e) {
	return e.lapSteps >= 0;
}
function qt(e) {
	return !Kt(e) && !e.disqualified;
}
function Jt(e, t, n) {
	return w(n - t + e.length / 2, e.length) - e.length / 2;
}
function Yt(e, t, n, r, i = 1) {
	let a = ye(t.car, n, ft(e, t.car, t.sample, r)), o = ke(e, a.x, a.y, t.sample), s = qt(t), c = s ? t.progress + Jt(e, t.along, o.along) : t.progress, l = t.disqualified || s && Ae(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= Me(e, i);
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
var Xt = Math.round(1 / D.car.dt), Zt = 127;
Math.round(900 / D.car.dt);
function Qt(e) {
	let t = (e) => Math.max(-127, Math.min(Zt, Math.round(e * Zt))) / Zt;
	return {
		steer: t(e.steer),
		throttle: t(e.throttle),
		handbrake: +(e.handbrake >= .5)
	};
}
function $t() {
	return {
		inputs: [],
		checks: []
	};
}
function en(e, t = 0x811c9dc5) {
	let n = t;
	for (let t of e) n = Math.imul(n ^ t, 16777619) >>> 0;
	return n;
}
function tn(e) {
	return en(new Uint8Array(Float64Array.from(e).buffer));
}
function nn(e) {
	let t = e.car;
	return tn([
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
var rn = (e) => e.toString(16).padStart(8, "0"), an = rn(en(new TextEncoder().encode(JSON.stringify(D))));
function on(e) {
	return rn(tn([
		...e.centreX,
		...e.centreY,
		e.width,
		e.length,
		e.finish
	]));
}
function sn(e, t, n, r) {
	e.inputs.push(Math.round(t.steer * Zt), Math.round(t.throttle * Zt), t.handbrake), (n.steps % Xt === 0 || r) && e.checks.push(nn(n));
}
function cn(e) {
	return Math.floor(e / Xt) + (e % Xt === 0 ? 0 : 1);
}
function ln(e) {
	return e.inputs.length / 3;
}
function un(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = 1;
		for (; r < 65535 && n + 3 * r < e.length && e[n + 3 * r] === e[n] && e[n + 3 * r + 1] === e[n + 1] && e[n + 3 * r + 2] === e[n + 2];) r += 1;
		t.push(r >> 8, r & 255, e[n] & 255, e[n + 1] & 255, e[n + 2] & 255), n += 3 * r;
	}
	return Uint8Array.from(t);
}
function dn(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var fn = "drift-racers run log", pn = 1;
function mn(e) {
	let t = new Uint8Array(4 * e.checks.length), n = new DataView(t.buffer);
	return e.checks.forEach((e, t) => n.setUint32(4 * t, e)), JSON.stringify({
		kind: fn,
		version: pn,
		track: e.track,
		seed: e.seed,
		wet: e.wet,
		drift: e.drift,
		laps: e.laps,
		build: e.build,
		physics: e.physics,
		shape: e.shape,
		steps: ln(e),
		finish: e.finish ?? null,
		result: e.result ?? null,
		inputs: dn(un(e.inputs)),
		checks: dn(t)
	});
}
var hn = [
	1,
	2,
	3,
	5
], gn = .7, _n = .5, vn = 8e3, yn = (() => {
	let e = A.carLength * .3, t = A.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), bn = Math.tan(Math.PI / (2 * O.tyreShape)) / O.tyreStiffness;
function xn(e, t, n = Wt, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: Gt(e),
		ghost: Gt(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: yn.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: mt(),
		ghostDrift: mt(),
		recorder: $t()
	};
}
function M(e, t = 1) {
	return Kt(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * O.dt >= 180 * t ? "out of time" : "racing";
}
function Sn(e) {
	return M(e.you, e.laps) !== "racing" && M(e.ghost, e.laps) !== "racing";
}
function Cn(e) {
	return ht(e.car) && qt(e);
}
function wn(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > pt.minSpeed, i = Cn(e.you), a = i || _t(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), O.minSlipSpeed), s = Math.atan2(n.vy + O.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > bn;
	return [
		c,
		c,
		a,
		a
	];
}
function Tn(e, t) {
	let n = M(e.you, e.laps) === "racing" ? wn(e, t) : yn.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = yn[t], s = r.x + n * i - o * a, c = r.y + n * a + o * i, l = e[e.length - 1];
			if (l !== void 0 && !l.gap && Math.hypot(s - l.x, c - l.y) < _n) return;
			e.push({
				x: s,
				y: c,
				gap: !1
			}), e.length > vn && e.splice(0, e.length - vn);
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
function En(e, t) {
	Tn(e, t);
	let n = Cn(e.you) && M(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = vt(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = vt(e.ghostDrift, Cn(e.ghost) && M(e.ghost, e.laps) === "racing");
}
function Dn(e) {
	return e.reduce((e, t) => e + t, 0);
}
function On(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = j.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = j.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * j.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function kn(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - j.knock.friction * O.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * O.dt, t.y += t.vy * O.dt, t.angle += t.launch > 0 ? t.spin * n * O.dt / t.launch : 0;
	}
}
function An(e) {
	let t = e.lot;
	if (t !== void 0) {
		kn(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (M(n, e.laps) === "racing") for (let a of Xe(t, r, n.car)) r[a] = 1, i && e.flights.set(a, On(n, t.conesX[a], t.conesY[a]));
	}
}
function jn(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = Qt(t), s = M(e.you, i) === "racing", c = M(e.you, i) === "out of time" || Kt(e.you) ? a : o;
	e.you = Yt(n, e.you, c, r, i), s && sn(e.recorder, o, e.you, M(e.you, i) !== "racing");
	let l = qt(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Yt(n, e.ghost, l, r, i), e.steps += 1, En(e, c), An(e);
}
function Mn(e) {
	return e.steps * O.dt;
}
function Nn(e) {
	return Kt(e) ? e.lapSteps * O.dt : void 0;
}
function Pn(e, t) {
	return Math.min(Math.max(t.progress / Me(e.track, e.laps), 0), 1);
}
function Fn(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function In(e, t, n, r = 0) {
	let i = Nn(e);
	if (i !== void 0) return (n ? yt(i, t.bonus) : i) + r * j.penalty;
}
function Ln(e, t) {
	return In(e.you, e.yourDrift, t, Dn(e.yourCones));
}
function Rn(e, t) {
	return In(e.ghost, e.ghostDrift, t, Dn(e.ghostCones));
}
function zn(e, t) {
	let n = Ln(e, t);
	if (n === void 0) return !1;
	if (M(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * O.dt + Dn(e.ghostCones) * j.penalty;
		return !t && n < r;
	}
	let r = Rn(e, t);
	return r === void 0 || n < r;
}
function Bn(e, t, n = !1, r = Wt, i = 1, a = void 0) {
	let o = xn(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; M(o.ghost, i) === "racing";) jn(o, s);
	return Rn(o, n);
}
function Vn(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + w(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Hn() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Un(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Wn(e) {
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
function Gn(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var Kn = [
	"ppo",
	"imitation",
	"rule"
], qn = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Jn(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo-race", "ppo-all"] : [e];
}
function Yn(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of Kn.slice(Kn.indexOf(r))) {
		let r = Jn(c, n), l = r.length === 0 ? [Wt] : r.map((e) => i[e]), u = !1, d;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Bn(e, t, n, r, a, o);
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
// src/drift/offTrack.ts
var Xn = {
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
	"lot:Ferry Queue|wet": ["imitation"],
	"lot:Ferry Queue|drift": ["ppo"],
	"lot:Ferry Queue|drift-wet": ["ppo", "imitation"],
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
}, Zn = [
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
function Qn(e) {
	return $n(e) ? ["rule"] : Kn;
}
function $n(e) {
	return e.startsWith("sand:") || e.startsWith("concrete:");
}
function er(e) {
	let [t, , n] = e.split("|");
	return t !== void 0 && $n(t) && n !== void 0 && n !== "rule" && n !== "all";
}
function tr(e) {
	return e.startsWith("ice:") ? Zn.slice(0, 1) : $n(e) ? Zn.filter((e) => !e.wet) : Zn;
}
function nr(e, t) {
	return Zn.find((n) => n.wet === e && n.drift === t);
}
function rr(e, t) {
	return t ? void 0 : e;
}
function ir(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function ar(e, t) {
	return `${e}|${t.id}|all`;
}
function or(e) {
	return `${e}|gold`;
}
function sr(e, t) {
	return e ? [t] : [];
}
function cr(e, t) {
	return Xn[`${e}|${t.id}`] ?? [];
}
function lr(e, t) {
	let n = cr(e, t);
	return Qn(e).filter((e) => !n.includes(e));
}
function ur(e) {
	let [t, n, r] = e.split("|");
	return r !== void 0 && (Xn[`${t}|${n}`] ?? []).includes(r);
}
function dr(e, t, n, r) {
	let i = lr(t, n);
	return {
		ghosts: r.filter((r) => i.includes(r) && e.award(ir(t, n, r))),
		silver: i.every((r) => e.has(ir(t, n, r))) && e.award(ar(t, n)),
		gold: tr(t).every((n) => e.has(ar(t, n))) && e.award(or(t))
	};
}
// src/drift/impact.ts
var fr = {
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
function pr(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function mr(e, t) {
	let n = (e - 1) / (pt.most - 1);
	return {
		hold: 0,
		flash: .15 + .2 * n,
		colour: t,
		shake: 1.5 + 2.5 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var N = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (pt.most - 1) * pt.stepSeconds,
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
function hr(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-N.settle * e) * Math.cos(2 * Math.PI * N.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var gr = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: N.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		if (this.hold = Math.max(0, this.hold - e), this.calm = n.calm, this.winAge !== void 0) {
			let t = this.winding();
			this.winAge = Math.min(this.winAge + e, N.windup + 10), t && !this.winding() ? this.hit(fr.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, N.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > N.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < N.ringLife), this.shakeLeft *= Math.exp(-N.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * O.dt,
			level: n.driftMode && i.run > 0 ? gt(i.run) : 1,
			cones: Dn(r.yourCones),
			state: M(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = N.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= N.leastBanked ? this.hit(pr(this.charge.level, this.charge.colour), n) : this.charge.fading = N.fizzle), t.level > e.level && this.hit(mr(t.level, N.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= N.coneGap && (this.lastCone = 0, this.hit(fr.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(fr.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(fr.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(fr.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / N.fullCharge, 1), this.charge.colour = N.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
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
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / N.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < N.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	zoom() {
		if (this.calm || this.winAge === void 0) return 1;
		if (this.winding()) {
			let e = this.windup(), t = e * e * (3 - 2 * e);
			return 1 - (1 - N.pullOut) * t;
		}
		let e = this.winAge - N.windup;
		if (e < N.punchIn) {
			let t = 1 - (1 - e / N.punchIn) ** 3;
			return N.pullOut + (1 + N.punch - N.pullOut) * t;
		}
		let t = e - N.punchIn;
		return 1 + N.punch * Math.exp(-N.punchSettle * t) * Math.cos(2 * Math.PI * N.punchWobble * t);
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - N.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return hr(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / N.fizzle : 1, [c, l] = N.chargeRadius, [u, d] = N.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(N.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + N.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = fr.win.colour, e.fillStyle = fr.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
				let r = n.age / N.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = N.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / N.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: N.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function _r(e, t) {
	let n = M(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (zn(e, t)) return "win";
	if (Sn(e)) return Ln(e, t) === Rn(e, t) ? "tie" : "lose";
}
var vr = {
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
}, yr = .35;
function br(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function xr(e, t, n, r, i = !1) {
	let { text: a, colour: o } = vr[t], s = 1 - (1 - Math.min(n / yr, 1)) ** 3, { y: c, fontSize: l } = br(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : hr(n, .3);
	e.scale(d, f), e.lineJoin = "round", e.lineWidth = Math.max(4, u / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/medals.ts
var P = {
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
function Sr(e) {
	let { y: t, fontSize: n } = br(e);
	return t + n / 2 + P.gap;
}
function Cr(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function wr(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function Tr(e, t, n, r, i, a, o = 1) {
	let s = P.looks[t.kind], c = t.kind === "gold" ? P.goldRadius : P.radius, l = a ? n - P.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / P.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / P.drop, 1) : a ? Math.min(n / (P.drop / 2), 1) : 1, e.translate(0, -P.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * P.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : hr(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = P.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, Cr(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < P.glint) {
		e.save(), e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.clip();
		let t = -c * 1.6 + c * 3.2 * l / P.glint;
		e.globalAlpha *= .7, e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(t - c * .25, -c), e.lineTo(t + c * .05, -c), e.lineTo(t - c * .35, c), e.lineTo(t - c * .65, c), e.closePath(), e.fill(), e.restore();
	}
	if (e.restore(), !i && !a && l < P.sparkle) {
		let t = l / P.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.strokeStyle = s.light, e.lineWidth = 4 * (1 - t) + 1, e.beginPath(), e.arc(0, 0, c * (1 + 1.6 * t), 0, 2 * Math.PI), e.stroke(), e.restore();
	}
	if (!i && l > 0 && l < P.sparkle) {
		let t = l / P.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.fillStyle = s.light;
		for (let n = 0; n < 8; n++) {
			let r = n * Math.PI / 4 + .3, i = c * (1.1 + .9 * t);
			wr(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, P.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, P.goldRadius + 8), e.restore());
}
var Er = class {
	constructor() {
		_(this, "medals", []), _(this, "age", void 0), _(this, "time", 0), _(this, "calm", !1);
	}
	show(e) {
		this.medals = [...e];
	}
	landed() {
		if (this.age === void 0 || this.medals.length === 0) return [];
		let e = this.age - P.delay;
		if (e <= 0) return [];
		let t = Math.min(Math.floor(e / P.swap), this.medals.length - 1), n = t === 0 || e - t * P.swap >= P.flip ? t + 1 : t;
		return this.medals.slice(0, n).map((e) => e.kind);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e, this.age = n.shown ? (this.age ?? 0) + e : void 0;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.medals.length === 0) return;
		let n = this.age - P.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / P.swap), this.medals.length - 1), i = n - r * P.swap;
		if (e.save(), e.translate(t[0] / 2, Sr(t) + 2 * P.goldRadius), r === 0) Tr(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) Tr(e, this.medals[r], i, this.time, !0, !1);
		else if (i < P.flip) {
			let t = Math.cos(i / P.flip * (Math.PI / 2));
			Tr(e, this.medals[r - 1], P.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - P.flip) / P.flip, 1);
			Tr(e, this.medals[r], i - P.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
}, Dr = {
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
}, Or = [
	"road",
	"lot",
	"ice",
	"sand",
	"concrete"
], kr = {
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
}, Ar = 30, jr = A.splineSamples, Mr = .5, Nr = class extends Error {};
function Pr(e) {
	throw new Nr(e);
}
function Fr(e, t) {
	return typeof e == "number" && Number.isFinite(e) || Pr(`${t} is not a number`), e;
}
function Ir(e) {
	return typeof e == "string" ? [...e.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").replace(/\s+/g, " ").trim()].slice(0, kr.name).join("") : "";
}
function Lr(e, t) {
	let n = 0, r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		n += E(i[0] - r[0], i[1] - r[1]);
	}
	return n;
}
function Rr(e) {
	(typeof e != "object" || !e || Array.isArray(e)) && Pr("This is not a level");
	let t = e, n = t.shape === "course" ? "course" : t.shape === "loop" || t.shape === void 0 ? "loop" : Pr("The shape is neither a loop nor a course"), r = t.ground ?? "road";
	Or.includes(r) || Pr(`Unknown ground "${String(t.ground).slice(0, 20)}"`);
	let i = Math.round(Fr(t.width, "The width") * 10) / 10;
	(i < kr.width[0] || i > kr.width[1]) && Pr(`The width must be ${kr.width[0]} to ${kr.width[1]} m`), Array.isArray(t.points) || Pr("The level has no points");
	let a = kr.points[n];
	t.points.length < a && Pr(`A ${n} needs at least ${a} points`), t.points.length > kr.points.most && Pr(`A level has at most ${kr.points.most} points`);
	let o = t.points.map((e, t) => {
		Array.isArray(e) && e.length === 2 || Pr(`Point ${t + 1} is not an x and a y`);
		let n = Math.round(Fr(e[0], `Point ${t + 1}`) * 10) / 10, r = Math.round(Fr(e[1], `Point ${t + 1}`) * 10) / 10;
		return (Math.abs(n) > kr.reach || Math.abs(r) > kr.reach) && Pr(`Point ${t + 1} is more than ${kr.reach} m out`), [n, r];
	}), s = n === "loop";
	for (let e = 0; e < (s ? o.length : o.length - 1); e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		E(n[0] - t[0], n[1] - t[1]) < kr.pointGap && Pr(`Points ${e + 1} and ${(e + 1) % o.length + 1} are on top of each other`);
	}
	let c = Lr(o, s);
	c < kr.length[0] && Pr(`The track must be at least ${kr.length[0]} m long`), c > kr.length[1] && Pr(`The track must be at most ${kr.length[1] / 1e3} km long`), r === "lot" && !s && Pr("A cone lot has to be a loop");
	let l = t.dirt ?? [];
	Array.isArray(l) || Pr("The dirt stretches are not a list"), l.length > kr.dirt && Pr(`A level has at most ${kr.dirt} dirt stretches`);
	let u = r === "road" ? l.map((e, t) => {
		Array.isArray(e) && e.length === 2 || Pr(`Dirt stretch ${t + 1} is not a start and an end`);
		let [n, r] = [Fr(e[0], "A dirt stretch"), Fr(e[1], "A dirt stretch")];
		return (n < 0 || n > 1 || r < 0 || r > 1) && Pr(`Dirt stretch ${t + 1} is outside the lap`), [Math.round(n * 1e3) / 1e3, Math.round(r * 1e3) / 1e3];
	}) : [];
	return {
		name: Ir(t.name),
		shape: n,
		ground: r,
		width: i,
		points: o,
		dirt: u
	};
}
function zr(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = Math.max(a - n, 0), s = Math.min(a + n, r - 1);
		if (o === a || s === a) continue;
		let c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * (c * d - l * u) / Math.max(m, 1e-12);
	}
	return i;
}
function Br(e, t) {
	let n = e.length, r = (t) => t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= n ? [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1]] : e[t], i = [], a = [];
	for (let e = 0; e < n - 1; e++) {
		let [t, n, o, s] = [
			r(e - 1),
			r(e),
			r(e + 1),
			r(e + 2)
		];
		for (let e = 0; e < jr; e++) {
			let r = e / jr, c = [0, 1].map((e) => .5 * (2 * n[e] + (o[e] - t[e]) * r + (2 * t[e] - 5 * n[e] + 4 * o[e] - s[e]) * r * r + (3 * n[e] - t[e] - 3 * o[e] + s[e]) * r * r * r));
			i.push(c[0]), a.push(c[1]);
		}
	}
	i.push(e[n - 1][0]), a.push(e[n - 1][1]);
	let o = i.length - 1, s = i[o] - i[o - 1], c = a[o] - a[o - 1], l = Math.max(E(s, c), 1e-9);
	i.push(i[o] + Ar * s / l), a.push(a[o] + Ar * c / l);
	let u = new Float64Array(i.length);
	for (let e = 1; e < i.length; e++) u[e] = u[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let d = u[o], f = u[i.length - 1], p = Math.max(Math.round(f / A.spacing), 8) + 1, m = new Float64Array(p);
	for (let e = 0; e < p; e++) m[e] = e * f / (p - 1);
	let h = we(m, u, Float64Array.from(i)), g = we(m, u, Float64Array.from(a)), _ = new Float64Array(p), v = new Float64Array(p), y = new Float64Array(p), b = new Float64Array(p), ee = new Float64Array(p);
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
		curvature: zr(h, g, A.bendWindow),
		length: ee[p - 1] + ee[1]
	};
}
function Vr(e, t, n) {
	let r = [];
	for (let i = 0; i < t.length; i++) Math.abs(ke(e, t[i], n[i]).offset) >= e.width / 2 - Mr && r.push(i);
	return [Float64Array.from(r, (e) => t[e]), Float64Array.from(r, (e) => n[e])];
}
function Hr(e) {
	return e === "sand" ? "sand" : e === "concrete" ? "concrete" : "";
}
function Ur(e) {
	let t = e.ground === "ice", n = Hr(e.ground), r = e.ground === "lot";
	if (e.shape === "course") return {
		track: {
			...Br(e.points, e.width),
			ice: t,
			floor: n,
			dirt: e.dirt
		},
		lot: void 0
	};
	let i = De(e.points, e.width, e.dirt, r ? j.apron : 0, t, n);
	if (!r) return {
		track: i,
		lot: void 0
	};
	let [a, o] = Vr(i, ...Je(i, j.coneGap));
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
function Wr(e, t, n) {
	let r = 0, i = 1e400;
	for (let a = 0; a < e.centreX.length; a++) {
		let o = e.centreX[a] - t, s = e.centreY[a] - n, c = o * o + s * s;
		c < i && (i = c, r = a);
	}
	return w(e.distance[r] / e.length, 1);
}
// src/drift/builder/share.ts
var Gr = "level=", Kr = "1", qr = 12e3;
function Jr(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e of t) n += String.fromCharCode(e);
	return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Yr(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) throw new Nr("The link is damaged");
	let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = Uint8Array.from(t, (e) => e.charCodeAt(0));
	return new TextDecoder("utf-8", {
		fatal: !0,
		ignoreBOM: !1
	}).decode(n);
}
function Xr(e) {
	let t = {
		n: e.name,
		s: e.shape === "loop" ? "l" : "c",
		g: e.ground,
		w: e.width,
		p: e.points.flatMap(([e, t]) => [Math.round(e * 10), Math.round(t * 10)])
	};
	return e.dirt.length > 0 && (t.d = e.dirt), `${Kr}.${Jr(JSON.stringify(t))}`;
}
function Zr(e) {
	if (e.length > qr) throw new Nr("The link is too long to be a level");
	let t = e.indexOf(".");
	if (t < 0 || e.slice(0, t) !== Kr) throw new Nr("This level was made by a newer version of the game");
	let n;
	try {
		n = JSON.parse(Yr(e.slice(t + 1)));
	} catch (e) {
		throw e instanceof Nr ? e : new Nr("The link is damaged");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) throw new Nr("This is not a level");
	let r = n, i = Array.isArray(r.p) ? r.p : [];
	if (i.length % 2 != 0) throw new Nr("The level's points are damaged");
	let a = [];
	for (let e = 0; e < i.length; e += 2) {
		let [t, n] = [i[e], i[e + 1]];
		a.push([typeof t == "number" ? t / 10 : t, typeof n == "number" ? n / 10 : n]);
	}
	return Rr({
		name: r.n,
		shape: r.s === "c" ? "course" : r.s === "l" ? "loop" : r.s,
		ground: r.g,
		width: r.w,
		points: a,
		dirt: r.d
	});
}
function Qr(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("level=")) return e.slice(6);
}
function $r(e, t) {
	return `${e.split("#")[0]}#${Gr}${Xr(t)}`;
}
function ei(e) {
	return JSON.stringify({
		drift_racers_level: Number(Kr),
		...e
	}, null, 1);
}
function ti(e) {
	if (e.length > qr * 2) throw new Nr("The file is too large to be a level");
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		throw new Nr("The file is not a level");
	}
	return Rr(t);
}
function ni(e, t) {
	let n = Qr(e);
	if (n === void 0) return {};
	try {
		return { id: t.add(Zr(decodeURIComponent(n))) };
	} catch (e) {
		return { problem: e instanceof Nr ? e.message.toLowerCase() : "the link is damaged" };
	}
}
// src/drift/builder/myLevels.ts
var ri = {
	id: "built",
	title: "Your levels"
}, ii = 100;
function ai(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return `built:${(t >>> 0).toString(36)}`;
}
function oi(e, t) {
	let { track: n, lot: r } = Ur(e), i = {
		id: t,
		label: e.name === "" ? "Unnamed level" : e.name,
		track: n,
		built: !0,
		made: e
	};
	return r !== void 0 && (i.lot = r), e.ground === "ice" && (i.ice = !0), (e.ground === "sand" || e.ground === "concrete") && (i.floor = e.ground), e.shape === "course" && (i.course = !0), i;
}
var si = class {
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
				return Zr(e), !0;
			} catch {
				return !1;
			}
		});
	}
	choices() {
		return this.texts.map((e) => oi(Zr(e), ai(e)));
	}
	add(e, t) {
		let n = Xr(e), r = t === void 0 ? n : Xr(t);
		this.texts = [n, ...this.texts.filter((e) => e !== n && e !== r)].slice(0, ii);
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.texts));
		} catch {}
		return ai(n);
	}
}, ci = {
	id: "gallery",
	title: "Gallery"
}, li = Dr.levels.flatMap((e) => {
	try {
		return [{
			by: String(e.by).slice(0, 40),
			level: Rr(e.level)
		}];
	} catch {
		return [];
	}
});
function ui() {
	return li.map(({ by: e, level: t }, n) => {
		let r = oi(t, `gallery:${n}:${t.name}`);
		return {
			...r,
			label: `${r.label} (by ${e})`
		};
	});
}
// src/drift/builder/kit.ts
var di = {
	button: S,
	el: x,
	uniqueId: C,
	injectCss: s,
	buildLevel: Ur,
	GROUNDS: Or,
	LevelError: Nr,
	LIMITS: kr,
	parseLevel: Rr,
	shareAt: Wr,
	levelFile: ei,
	levelLink: $r,
	readLevelFile: ti
}, fi = {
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
function pi(e, t) {
	let n = Math.abs(e);
	return n <= t ? 0 : Math.sign(e) * (n - t) / (1 - t);
}
function mi(e, t) {
	return e.buttons[t]?.value ?? 0;
}
function hi(e, t) {
	return e.buttons[t]?.pressed ?? !1;
}
function gi(e) {
	let { button: t } = fi, n = -pi(e.axes[0] ?? 0, fi.deadZone), r = +!!hi(e, t.left) - !!hi(e, t.right), i = Math.max(-1, Math.min(1, n + r)), a = pi(mi(e, t.rightTrigger), fi.triggerDeadZone), o = pi(mi(e, t.leftTrigger), fi.triggerDeadZone), s = hi(e, t.a) || hi(e, t.rightBumper) ? 1 : 0;
	if (i !== 0 || a !== 0 || o !== 0 || s !== 0) return {
		steer: i,
		throttle: o > 0 ? -o : a,
		handbrake: s
	};
}
function _i(e, t) {
	return [...e.navigator.getGamepads?.() ?? []].filter((e) => e !== null && e.connected && e.mapping === "standard")[t];
}
function vi(e, t) {
	let n = {
		pause: e !== void 0 && hi(e, fi.button.start),
		reset: e !== void 0 && hi(e, fi.button.select)
	};
	return {
		presses: {
			pause: n.pause && !t.pause,
			reset: n.reset && !t.reset
		},
		now: n
	};
}
// src/drift/together/logButton.ts
function yi(e, t) {
	return `drift-run-${e.track.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").toLowerCase()}-${t.toISOString().slice(0, 16).replace(/[-:T]/g, "")}.json`;
}
function bi(e, t) {
	let n = S("Save run log", () => {
		let n = t();
		if (n === void 0) return;
		let r = URL.createObjectURL(new Blob([mn(n)], { type: "application/json" })), i = e.createElement("a");
		i.href = r, i.download = yi(n, /* @__PURE__ */ new Date()), i.click(), setTimeout(() => URL.revokeObjectURL(r), 0);
	}, { title: "Download every control of this run, to replay it or send with a report about the handling" });
	return {
		element: n,
		refresh: (e) => {
			n.disabled = !e;
		}
	};
}
// src/drift/together/replay.ts
function xi(e, t, n) {
	let { inputs: r, checks: i } = e.recorder, a = r.length / 3;
	if (a === 0) return;
	let o = i.length < cn(a) ? [...i, nn(e.you)] : i;
	return {
		...t,
		build: n,
		physics: an,
		shape: on(e.track),
		inputs: Int8Array.from(r),
		checks: Uint32Array.from(o),
		finish: e.you.lapSteps >= 0 ? e.you.lapSteps : void 0,
		result: Ln(e, t.drift)
	};
}
// src/drift/garage/look.ts
var Si = [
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
], Ci = [
	"plain",
	"stripes",
	"band",
	"chevrons",
	"checker",
	"split",
	"bolt",
	"dots"
], wi = {
	plain: "Plain",
	stripes: "Twin stripes",
	band: "Side band",
	chevrons: "Chevrons",
	checker: "Checker tail",
	split: "Two tone",
	bolt: "Bolt",
	dots: "Dots"
}, Ti = [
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
], Ei = [
	"twin",
	"quad",
	"bar"
], Di = {
	twin: "Twin",
	quad: "Quad",
	bar: "Light bar"
}, Oi = [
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
], ki = {
	paint: "ember",
	decal: "plain",
	trim: "night",
	glow: "off",
	lamps: "twin",
	beam: "warm"
};
function Ai(e) {
	let t = typeof e == "object" && e ? e : {}, n = (e, n) => e.find((e) => e === t[n]) ?? ki[n];
	return {
		paint: n(Si.map((e) => e.id), "paint"),
		decal: n(Ci, "decal"),
		trim: n(Si.map((e) => e.id), "trim"),
		glow: n(Ti.map((e) => e.id), "glow"),
		lamps: n(Ei, "lamps"),
		beam: n(Oi.map((e) => e.id), "beam")
	};
}
var ji = (e, t) => e.find((e) => e.id === t) ?? e[0];
function Mi(e) {
	return {
		paint: ji(Si, e.paint).colour,
		decal: e.decal,
		trim: ji(Si, e.trim).colour,
		glow: ji(Ti, e.glow).rgb,
		lamps: e.lamps,
		beam: ji(Oi, e.beam).rgb
	};
}
// src/drift/settings.ts
var Ni = {
	camera: "auto",
	car: ki
}, Pi = [
	"auto",
	"follow",
	"whole"
];
function Fi(e) {
	let t;
	try {
		t = e === null ? {} : JSON.parse(e);
	} catch {
		t = {};
	}
	let n = typeof t == "object" && t ? t : {};
	return {
		camera: Pi.find((e) => e === n.camera) ?? Ni.camera,
		car: Ai(n.car)
	};
}
var Ii = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "current", void 0), this.storage = t, this.key = `${e}:settings`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.current = Fi(n);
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
// src/drift/tally.ts
function Li(e, t) {
	return {
		won: e.won + t.won,
		total: e.total + t.total
	};
}
function Ri(e, t) {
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
		for (let e of tr(r)) {
			for (let i of lr(r, e)) n.bronze = Li(n.bronze, {
				won: Number(t(ir(r, e, i))),
				total: 1
			});
			n.silver = Li(n.silver, {
				won: Number(t(ar(r, e))),
				total: 1
			});
		}
		n.gold = Li(n.gold, {
			won: Number(t(or(r))),
			total: 1
		});
	}
	return n;
}
function zi(e, t) {
	let n = e.filter((e) => e.tracks.length > 0).map((e) => Ri(e, t)), r = n.reduce((e, t) => ({
		...e,
		bronze: Li(e.bronze, t.bronze),
		silver: Li(e.silver, t.silver),
		gold: Li(e.gold, t.gold)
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
function Bi(e) {
	return `${e.won} / ${e.total}`;
}
var Vi = {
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
}, Hi = ["#3b6fd8", "#e4ebf3"], Ui = {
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
}, Wi = /* @__PURE__ */ new Set(["lot", "concrete"]), Gi = [
	"gold",
	"silver",
	"bronze"
], Ki = {
	gold: "Gold",
	silver: "Silver",
	bronze: "Bronze"
}, qi = "http://www.w3.org/2000/svg";
function Ji(e, t, n, ...r) {
	let i = e.createElementNS(qi, t);
	for (let [e, t] of Object.entries(n)) i.setAttribute(e, String(t));
	return i.append(...r), i;
}
function Yi(e) {
	return `M${Array.from({ length: 10 }, (t, n) => {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? e : e * .45;
		return `${(i * Math.cos(r)).toFixed(2)},${(i * Math.sin(r)).toFixed(2)}`;
	}).join("L")}Z`;
}
function Xi(e, t, n, r) {
	let i = Vi[t], a = n.total === 0 ? 0 : n.won / n.total, o = 2 * Math.PI * 44, s = Ji(e, "radialGradient", {
		id: r,
		cx: "35%",
		cy: "35%",
		r: "75%"
	}, Ji(e, "stop", {
		offset: "0%",
		"stop-color": i.light
	}), Ji(e, "stop", {
		offset: "55%",
		"stop-color": i.base
	}), Ji(e, "stop", {
		offset: "100%",
		"stop-color": i.dark
	})), c = [-1, 1].map((t) => Ji(e, "path", {
		d: `M${t * 26 * .9},${-26 * 1.3} L${t * 26 * .1},${-26 * 1.3} L${t * 26 * .45},-10.4 L${t * 26 * .95},-15.6Z`,
		fill: Hi[t < 0 ? 0 : 1]
	}));
	return Ji(e, "svg", {
		viewBox: "-50 -50 100 100",
		class: `dr-medal-badge${n.won === 0 ? " dr-none" : ""}`,
		"aria-hidden": "true"
	}, Ji(e, "defs", {}, s), Ji(e, "circle", {
		r: 44,
		fill: "none",
		class: "dr-ring-track"
	}), Ji(e, "circle", {
		r: 44,
		fill: "none",
		stroke: i.base,
		"stroke-width": 5,
		"stroke-linecap": "round",
		"stroke-dasharray": `${(o * a).toFixed(2)} ${o.toFixed(2)}`,
		transform: "rotate(-90)",
		class: "dr-ring-fill"
	}), Ji(e, "g", { transform: "translate(0 6)" }, ...c, Ji(e, "circle", {
		r: 26,
		fill: `url(#${r})`,
		stroke: "rgba(11, 17, 24, 0.85)",
		"stroke-width": 2.5
	}), Ji(e, "circle", {
		r: 19.24,
		fill: "none",
		stroke: i.dark,
		"stroke-width": 1.5
	}), Ji(e, "path", {
		d: Yi(26 * .45),
		fill: i.light,
		stroke: i.dark,
		"stroke-width": 1
	})));
}
function Zi(e, t) {
	let n = Ui[t.surface], r = [Ji(e, "rect", {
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
		if (Wi.has(t.surface)) for (let t = 0; t < p.length; t += 6) {
			let [n, i] = p[t].split(",");
			r.push(Ji(e, "circle", {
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
			r.push(Ji(e, "path", {
				...t,
				stroke: n.edge,
				"stroke-width": 7.5
			})), r.push(Ji(e, "path", {
				...t,
				stroke: n.road,
				"stroke-width": 5
			}));
		}
	}
	return Ji(e, "svg", {
		viewBox: "0 0 64 64",
		class: "dr-type-badge",
		"aria-hidden": "true"
	}, ...r);
}
function Qi(e, t) {
	let n = t.total === 0 ? 0 : 100 * t.won / t.total;
	return x("div", {
		class: "dr-bar-row",
		title: `${Ki[e]}: ${Bi(t)}`
	}, x("span", { class: `dr-pip dr-pip-${e}` }), x("span", { class: "dr-bar" }, x("span", {
		class: `dr-bar-fill dr-fill-${e}`,
		style: `width: ${n.toFixed(1)}%`
	})), x("span", { class: "dr-bar-count" }, Bi(t)));
}
var $i = "\n.ai-game--drift-racers .dr-medals { position: relative; overflow: hidden; padding: 16px; border-radius: var(--ag-radius);\n  background: radial-gradient(120% 80% at 50% 0%, #22344a 0%, var(--ag-panel) 60%), var(--ag-panel); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-medals-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 4px; }\n.ai-game--drift-racers .dr-medals-title { margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ag-muted); font-weight: 600; }\n.ai-game--drift-racers .dr-medals-done { font-size: 13px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-medals-done strong { color: var(--ag-ink); font-size: 15px; }\n.ai-game--drift-racers .dr-hero { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin: 6px 0 14px; }\n.ai-game--drift-racers .dr-hero-item { display: flex; flex-direction: column; align-items: center; text-align: center; }\n.ai-game--drift-racers .dr-medal-badge { width: 84px; height: 84px; filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.45)); }\n.ai-game--drift-racers .dr-medal-badge.dr-none g { opacity: 0.35; filter: grayscale(0.6); }\n.ai-game--drift-racers .dr-ring-track { stroke: rgba(255, 255, 255, 0.08); stroke-width: 5; }\n.ai-game--drift-racers .dr-hero-count { font-size: 26px; font-weight: 800; line-height: 1; color: var(--ag-ink); font-variant-numeric: tabular-nums; margin-top: 2px; }\n.ai-game--drift-racers .dr-hero-of { font-size: 12px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-hero-kind { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700; margin-top: 3px; }\n.ai-game--drift-racers .dr-kind-gold { color: #f5c842; }\n.ai-game--drift-racers .dr-kind-silver { color: #c9d3de; }\n.ai-game--drift-racers .dr-kind-bronze { color: #d99561; }\n.ai-game--drift-racers .dr-cards { display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 0; }\n.ai-game--drift-racers .dr-card { display: grid; grid-template-columns: 64px 1fr; gap: 12px; align-items: center; padding: 8px;\n  border-radius: 10px; background: rgba(13, 20, 29, 0.55); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-card.dr-complete { border-color: #b8861b; box-shadow: inset 0 0 0 1px rgba(245, 200, 66, 0.25), 0 0 14px rgba(245, 200, 66, 0.15); }\n.ai-game--drift-racers .dr-type-badge { width: 64px; height: 64px; display: block; }\n.ai-game--drift-racers .dr-card-title { font-size: 14px; font-weight: 700; color: var(--ag-ink); margin: 0 0 5px; display: flex; justify-content: space-between; gap: 6px; }\n.ai-game--drift-racers .dr-card-tracks { font-size: 12px; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-bar-row { display: grid; grid-template-columns: 8px 1fr 52px; gap: 6px; align-items: center; height: 14px; }\n.ai-game--drift-racers .dr-pip { width: 8px; height: 8px; border-radius: 50%; }\n.ai-game--drift-racers .dr-bar { height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.07); overflow: hidden; }\n.ai-game--drift-racers .dr-bar-fill { display: block; height: 100%; border-radius: 3px; }\n.ai-game--drift-racers .dr-pip-gold, .ai-game--drift-racers .dr-fill-gold { background: linear-gradient(90deg, #b8861b, #f5c842); }\n.ai-game--drift-racers .dr-pip-silver, .ai-game--drift-racers .dr-fill-silver { background: linear-gradient(90deg, #7d8794, #e4ebf3); }\n.ai-game--drift-racers .dr-pip-bronze, .ai-game--drift-racers .dr-fill-bronze { background: linear-gradient(90deg, #7a4a24, #d99561); }\n.ai-game--drift-racers .dr-bar-count { font-size: 11px; color: var(--ag-muted); text-align: right; font-variant-numeric: tabular-nums; }\n";
function ea(e) {
	e.getElementById("dr-medals-css") || e.head.append(x("style", { id: "dr-medals-css" }, $i));
}
function ta(e, t, n) {
	ea(e);
	let r = n.filter((e) => e.tracks.length > 0), i = x("span", { class: "dr-medals-done" }), a = x("div", { class: "dr-hero" }), o = x("ul", { class: "dr-cards" }), s = x("section", {
		class: "dr-medals",
		"aria-label": "Your medals"
	}, x("div", { class: "dr-medals-head" }, x("h3", { class: "dr-medals-title" }, "Your medals"), i), a, o), c = () => {
		let n = zi(r, (e) => t.has(e)), s = n[n.length - 1], c = s.gold.won + s.silver.won + s.bronze.won, l = s.gold.total + s.silver.total + s.bronze.total;
		i.replaceChildren(x("strong", {}, `${l === 0 ? 0 : Math.floor(100 * c / l)}%`), " complete"), a.replaceChildren(...Gi.map((t) => x("div", { class: "dr-hero-item" }, Xi(e, t, s[t], `dr-medal-${t}`), x("span", { class: "dr-hero-count" }, String(s[t].won)), x("span", { class: "dr-hero-of" }, `of ${s[t].total}`), x("span", { class: `dr-hero-kind dr-kind-${t}` }, Ki[t])))), o.replaceChildren(...r.map((t, r) => {
			let i = n[r];
			return x("li", { class: `dr-card${i.gold.total > 0 && i.gold.won === i.gold.total ? " dr-complete" : ""}` }, Zi(e, t), x("div", {}, x("p", { class: "dr-card-title" }, t.title, x("span", { class: "dr-card-tracks" }, `${t.tracks.length} tracks`)), ...Gi.map((e) => Qi(e, i[e]))));
		}));
	};
	return c(), {
		element: s,
		refresh: c
	};
}
// src/drift/ui/focus.ts
function na(e, t, n) {
	let r = (e.left + e.right) / 2, i = (e.top + e.bottom) / 2, a, o = 1e400;
	return t.forEach((t, s) => {
		if (t === e) return;
		let c = (t.left + t.right) / 2, l = (t.top + t.bottom) / 2, u, d;
		if (n === "right" ? [u, d] = [t.left - r, ra(l, t.top, t.bottom, e.top, e.bottom)] : n === "left" ? [u, d] = [r - t.right, ra(l, t.top, t.bottom, e.top, e.bottom)] : n === "down" ? [u, d] = [t.top - i, ra(c, t.left, t.right, e.left, e.right)] : [u, d] = [i - t.bottom, ra(c, t.left, t.right, e.left, e.right)], u < 0) return;
		let f = u + 4 * d;
		f < o && ([a, o] = [s, f]);
	}), a;
}
function ra(e, t, n, r, i) {
	return n >= r && t <= i ? 0 : e < r ? r - e : e - i;
}
var ia = {
	first: .32,
	then: .11
}, aa = .5, oa = {
	a: 0,
	b: 1,
	y: 3,
	leftBumper: 4,
	rightBumper: 5,
	up: 12,
	down: 13,
	left: 14,
	right: 15
}, sa = {
	ArrowUp: "up",
	ArrowDown: "down",
	ArrowLeft: "left",
	ArrowRight: "right"
}, ca = {
	Escape: "back",
	Backspace: "back",
	KeyQ: "previous",
	KeyE: "next"
};
function la(e) {
	let t = (t) => e.buttons[t]?.pressed ?? !1, [n, r] = [e.axes[0] ?? 0, e.axes[1] ?? 0];
	if (t(oa.up) || r < -.5) return "up";
	if (t(oa.down) || r > aa) return "down";
	if (t(oa.left) || n < -.5) return "left";
	if (t(oa.right) || n > aa) return "right";
}
var ua = class {
	constructor(e, t = {}) {
		_(this, "root", void 0), _(this, "options", void 0), _(this, "focused", void 0), _(this, "frame", 0), _(this, "held", {
			direction: void 0,
			wait: 0
		}), _(this, "buttonsBefore", /* @__PURE__ */ new Set()), _(this, "lastTime", void 0), _(this, "device", "keys"), _(this, "onKey", (e) => {
			if (e.ctrlKey || e.metaKey || e.altKey || !this.root.isConnected) return;
			let t = sa[e.code], n = ca[e.code];
			(t !== void 0 || n !== void 0 || e.code === "Enter" || e.code === "Space") && (e.preventDefault(), this.use("keys"), t === void 0 ? n === void 0 ? e.repeat || this.press() : this.options.onAction?.(n) : this.move(t));
		}), _(this, "onPointer", (e) => {
			if (e.pointerType === "touch") return;
			let t = e.target.closest("[data-focus]");
			this.use("pointer"), t && this.root.contains(t) && this.focus(t);
		}), _(this, "onPointerDown", (e) => {
			this.use(e.pointerType === "touch" ? "touch" : "pointer");
			let t = e.target.closest("[data-focus]");
			t && this.root.contains(t) && this.focus(t);
		}), _(this, "poll", (e) => {
			let t = this.root.ownerDocument.defaultView;
			this.frame = t.requestAnimationFrame(this.poll);
			let n = this.lastTime === void 0 ? 0 : (e - this.lastTime) / 1e3;
			this.lastTime = e;
			let r = _i(t, 0);
			if (r === void 0) return;
			let i = la(r);
			i === void 0 ? this.held = {
				direction: void 0,
				wait: 0
			} : (this.use("pad"), i === this.held.direction ? (this.held.wait -= n) <= 0 && (this.held.wait = ia.then, this.move(i)) : (this.held = {
				direction: i,
				wait: ia.first
			}, this.move(i)));
			let a = new Set(r.buttons.flatMap((e, t) => e.pressed ? [t] : [])), o = (e) => a.has(e) && !this.buttonsBefore.has(e);
			this.buttonsBefore = a;
			let s = [
				[oa.b, "back"],
				[oa.y, "secondary"],
				[oa.leftBumper, "previous"],
				[oa.rightBumper, "next"]
			];
			o(oa.a) && (this.use("pad"), this.press());
			for (let [e, t] of s) o(e) && (this.use("pad"), this.options.onAction?.(t));
		}), this.root = e, this.options = t;
		let n = e.ownerDocument.defaultView;
		n.addEventListener("keydown", this.onKey), e.addEventListener("pointermove", this.onPointer), e.addEventListener("pointerdown", this.onPointerDown), this.frame = n.requestAnimationFrame(this.poll), this.focus(this.items()[0]);
	}
	items() {
		return [...this.root.querySelectorAll("[data-focus]")].filter((e) => !e.hidden);
	}
	current() {
		return this.focused;
	}
	focus(e) {
		let t = e && this.root.contains(e) ? e : this.items()[0];
		t !== this.focused && (this.focused?.classList.remove("ui-focused"), this.focused = t, t !== void 0 && (t.classList.add("ui-focused"), t.focus({ preventScroll: !0 }), t.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		})));
	}
	move(e) {
		let t = this.items();
		if (this.focused === void 0 || !this.root.contains(this.focused)) return this.focus(t[0]);
		let n = t.map((e) => e.getBoundingClientRect()), r = na(n[t.indexOf(this.focused)], n, e);
		r !== void 0 && this.focus(t[r]);
	}
	press() {
		this.focused?.click();
	}
	destroy() {
		let e = this.root.ownerDocument.defaultView;
		e.removeEventListener("keydown", this.onKey), this.root.removeEventListener("pointermove", this.onPointer), this.root.removeEventListener("pointerdown", this.onPointerDown), e.cancelAnimationFrame(this.frame), this.focused?.classList.remove("ui-focused");
	}
	use(e) {
		e !== this.device && (this.device = e, this.options.onDevice?.(e));
	}
};
// src/drift/ice/place.ts
function da(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function F(e, t) {
	return new Se(da(e, t));
}
function I(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function fa(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function pa(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function ma(e, t, n) {
	if (e.finish === 0) return pa(e, n, pa(e, t));
	let r = e.centreX.length, i = new Path2D();
	for (let a = 0; a < 2 * r; a++) {
		let o = a < r ? a : 2 * r - 1 - a, s = a < r ? t : n, c = e.centreX[o] + s * e.normalX[o], l = e.centreY[o] + s * e.normalY[o];
		a === 0 ? i.moveTo(c, l) : i.lineTo(c, l);
	}
	return i.closePath(), i;
}
// src/drift/ice/banks.ts
var L = {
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
function ha(e) {
	let t = F(e, 5), n = e.width / 2 + L.out, r = [];
	for (let i of [-1, 1]) for (let a = 0; a < e.length; a += L.spacing) {
		let [o, s] = I(e, a + t.between(-.3, .3), i * (n + t.between(-.15, .25)));
		r.push({
			x: o,
			y: s,
			r: t.between(L.radius[0], L.radius[1])
		});
	}
	return r;
}
function ga(e) {
	let t = F(e, 6), n = t.between(0, Math.PI), r = Math.round(e.length / L.driftEvery);
	return Array.from({ length: r }, () => {
		let r = t.nextFloat() < .5 ? -1 : 1, i = e.width / 2 + t.between(L.driftOut[0], L.driftOut[1]), [a, o] = I(e, t.between(0, e.length), r * i);
		return {
			x: a,
			y: o,
			rx: t.between(L.driftLength[0], L.driftLength[1]),
			ry: t.between(L.driftWidth[0], L.driftWidth[1]),
			angle: n + t.between(-.2, .2)
		};
	});
}
function _a(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function va(e) {
	let t = ha(e), n = new Path2D();
	for (let t of ga(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + L.out;
	return {
		ridge: pa(e, -r, pa(e, r)),
		body: _a(t, 1, 0),
		cap: _a(t, L.cap, L.capShift),
		drifts: n
	};
}
function ya(e, t) {
	e.fillStyle = L.drift, e.fill(t.drifts);
}
function ba(e, t) {
	e.save(), e.translate(L.shadow, -L.shadow), e.fillStyle = L.shade, e.strokeStyle = L.shade, e.lineWidth = L.ridge, e.stroke(t.ridge), e.fill(t.body), e.restore(), e.fillStyle = L.body, e.strokeStyle = L.body, e.lineWidth = L.ridge, e.stroke(t.ridge), e.fill(t.body), e.fillStyle = L.capColour, e.fill(t.cap);
}
// src/drift/ice/cracks.ts
var R = {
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
function xa(e, t, n) {
	let r = [t], i = [r], a = Math.round(e.between(R.legs[0], R.legs[1])), [o, s] = t;
	for (let t = 0; t < a; t++) {
		n += e.between(-R.turn, R.turn);
		let t = e.between(R.leg[0], R.leg[1]);
		if (o += t * Math.cos(n), s += t * Math.sin(n), r.push([o, s]), e.nextFloat() < R.branch) {
			let t = e.nextFloat() < .5 ? -1 : 1, r = [[o, s]], a = n + t * e.between(.5, 1.2), c = e.between(R.leg[0], R.leg[1]);
			r.push([o + c * Math.cos(a), s + c * Math.sin(a)]), i.push(r);
		}
	}
	return i;
}
function Sa(e) {
	let t = F(e, 3), n = e.width / 2, r = Math.round(e.length / R.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = I(e, r, t.between(-n, n) * .9);
		return xa(t, i, fa(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function Ca(e) {
	let t = F(e, 4), n = e.width / 2, r = Math.round(e.length / R.scratchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(R.scratchLength[0], R.scratchLength[1]), a = t.between(-n, n) * .8, o = t.between(-R.wander, R.wander), s = [];
		for (let t = 0; t <= i; t += 1) {
			let n = t / i;
			s.push(I(e, r + t, a + o * n * n));
		}
		return s;
	});
}
function wa(e) {
	let t = new Path2D();
	for (let n of e) n.forEach(([e, n], r) => r === 0 ? t.moveTo(e, n) : t.lineTo(e, n));
	return t;
}
function Ta(e) {
	return {
		road: ma(e, -e.width / 2, e.width / 2),
		cracks: wa(Sa(e).flat()),
		scratches: wa(Ca(e))
	};
}
function Ea(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = R.scratch, e.lineWidth = Math.max(R.scratchWidth, R.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(R.width, R.least * n);
	e.translate(r, -r), e.strokeStyle = R.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = R.colour, e.stroke(t.cracks), e.restore();
}
// src/drift/ice/glints.ts
var Da = {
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
function Oa(e, t, n, r, i) {
	let a = n.car;
	if (dt(t, ke(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - Da.shift, a.y + Da.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = Da.alpha * i;
		for (let t of Da.layers) {
			let [n, r] = [A.carLength * t, A.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function ka(e) {
	let t = F(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = I(e, n, r);
		return {
			x: i,
			y: a,
			arm: t.between(Da.arm[0], Da.arm[1]),
			rate: t.between(Da.rate[0], Da.rate[1]),
			phase: t.between(0, 2 * Math.PI)
		};
	}, i = [];
	for (let a = 0; a < Math.round(e.length / Da.every); a++) i.push(r(t.between(0, e.length), t.between(-n, n) * .9));
	for (let a of [-1, 1]) for (let o = 0; o < Math.round(e.length / Da.bankEvery); o++) i.push(r(t.between(0, e.length), a * (n + .6)));
	return i;
}
function Aa(e, t, n, r) {
	let i = 1 - Math.hypot(e.x - t, e.y - n) / Da.reach;
	if (i <= 0) return 0;
	let a = Math.sin(e.phase + 2 * Math.PI * e.rate * r);
	return Math.sqrt(i) * Math.max(0, a);
}
var ja = class {
	constructor() {
		_(this, "track", void 0), _(this, "all", []), _(this, "time", 0), _(this, "car", [0, 0]), _(this, "on", !1);
	}
	advance(e, t, n) {
		let { track: r, you: i } = n.session;
		this.on = r.ice && !n.calm, this.on && (r !== this.track && (this.track = r, this.all = ka(r)), this.time += e, this.car = [i.car.x, i.car.y]);
	}
	drawWorld(e, t) {
		if (this.on) {
			e.save(), e.strokeStyle = Da.colour, e.fillStyle = Da.colour, e.lineCap = "round", e.lineWidth = Math.max(.07, 1.5 * t);
			for (let n of this.all) {
				let r = Aa(n, this.car[0], this.car[1], this.time);
				if (r < .04) continue;
				let i = n.arm * (.5 + .5 * r), a = i * .45;
				e.globalAlpha = Da.brightest * r, e.beginPath(), e.moveTo(n.x - i, n.y), e.lineTo(n.x + i, n.y), e.moveTo(n.x, n.y - i), e.lineTo(n.x, n.y + i), e.moveTo(n.x - a, n.y - a), e.lineTo(n.x + a, n.y + a), e.moveTo(n.x - a, n.y + a), e.lineTo(n.x + a, n.y - a), e.stroke(), e.beginPath(), e.arc(n.x, n.y, Math.max(.08, 1.5 * t), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {}
}, Ma = {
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
function Na(e) {
	let t = e.centreX.length, n = (n) => Math.abs(e.curvature[(n % t + t) % t]) > 1 / Ma.radius, r = 0;
	for (; r < t && n(r);) r++;
	if (r === t) return [];
	let i = [], a = Math.ceil(Ma.least / (e.length / t));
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
function Pa(e) {
	let t = e.width / 2 + Ma.out, n = (n, r, i) => ({
		x: e.centreX[n] + r * t * e.normalX[n],
		y: e.centreY[n] + r * t * e.normalY[n],
		apex: i,
		sample: n,
		side: r
	});
	return Na(e).flatMap(([t, r, i]) => {
		let a = Math.sign(e.curvature[r]);
		return [
			n(t, -a, !1),
			n(r, a, !0),
			n(i, -a, !1)
		];
	});
}
function Fa(e) {
	return {
		poles: Pa(e),
		wind: F(e, 12).between(0, 2 * Math.PI)
	};
}
function Ia(e, t, n) {
	let r = Math.max(Ma.size, Ma.leastPixels * n), i = Math.max(1, Ma.flagPixels * n / Ma.flag[0]), [a, o] = [Ma.flag[0] * i, Ma.flag[1] * i];
	e.save(), e.lineCap = "round", e.strokeStyle = Ma.shade, e.lineWidth = r * 1.4, e.beginPath();
	for (let n of t.poles) e.moveTo(n.x, n.y), e.lineTo(n.x + Ma.shadow * Math.SQRT1_2, n.y - Ma.shadow * Math.SQRT1_2);
	e.stroke();
	let [s, c] = [Math.cos(t.wind), Math.sin(t.wind)];
	for (let n of t.poles) {
		if (!n.apex) continue;
		let t = n.x + a * s, r = n.y + a * c, [i, l] = [-c * (o / 2), o / 2 * s];
		e.fillStyle = Ma.cloth, e.beginPath(), e.moveTo(n.x + i, n.y + l), e.lineTo(t, r), e.lineTo(n.x - i, n.y - l), e.closePath(), e.fill(), e.fillStyle = Ma.stripe, e.beginPath(), e.moveTo(n.x + .45 * a * s + .55 * i, n.y + .45 * a * c + .55 * l), e.lineTo(n.x + .6 * a * s + .4 * i, n.y + .6 * a * c + .4 * l), e.lineTo(n.x + .6 * a * s - .4 * i, n.y + .6 * a * c - .4 * l), e.lineTo(n.x + .45 * a * s - .55 * i, n.y + .45 * a * c - .55 * l), e.closePath(), e.fill();
	}
	let l = new Path2D(), u = new Path2D();
	for (let e of t.poles) l.moveTo(e.x + r, e.y), l.arc(e.x, e.y, r, 0, 2 * Math.PI), u.moveTo(e.x + r * .45, e.y), u.arc(e.x, e.y, r * .45, 0, 2 * Math.PI);
	e.fillStyle = Ma.pole, e.fill(l), e.strokeStyle = Ma.edge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(l), e.fillStyle = Ma.band, e.fill(u), e.restore();
}
// src/drift/ice/shore.ts
var z = {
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
function La(e) {
	let t = F(e, 7), n = e.centreX.length, r = 0, i = 0;
	for (let t = 0; t < n; t++) r += e.centreX[t] / n, i += e.centreY[t] / n;
	let a = z.bins, o = Array(a).fill(0), s = e.width / 2 + z.margin;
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
	let c = o.map((e) => e + z.past), l = c.map((e) => e + t.between(0, z.extra));
	for (let e = 0; e < z.smooth; e++) l = l.map((e, t) => {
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
function Ra(e, t, n) {
	let r = !1, i = e.points;
	for (let e = 0, a = i.length - 1; e < i.length; a = e++) {
		let [o, s] = i[e], [c, l] = i[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function za(e, t, n) {
	let r = e.points, i = (t % 1 + 1) % 1 * r.length, [a, o] = r[Math.floor(i) % r.length], [s, c] = r[(Math.floor(i) + 1) % r.length], l = i - Math.floor(i), u = a + (s - a) * l, d = o + (c - o) * l, f = Math.hypot(u - e.cx, d - e.cy);
	return [u + (u - e.cx) / f * n, d + (d - e.cy) / f * n];
}
function Ba(e) {
	return e.points.reduce((t, [n, r], i) => {
		let [a, o] = e.points[(i + 1) % e.points.length];
		return t + Math.hypot(a - n, o - r);
	}, 0);
}
function Va(e, t) {
	let n = F(e, 8), r = Math.round(Ba(t) / z.treeEvery), [i, a] = z.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = za(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(z.treeRadius[0], z.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function Ha(e, t) {
	let n = F(e, 9), r = Math.round(Ba(t) / z.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = za(t, r + n.between(-.004, .004), n.between(-z.rockSpread, z.rockSpread));
			Math.abs(ke(e, a, o).offset) < e.width / 2 + z.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(z.rockRadius[0], z.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function Ua(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(ke(e, i, a).offset) - e.width / 2 - z.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(z.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function Wa(e, t) {
	let n = F(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < z.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		Ra(t, o, s) && (Math.abs(ke(e, o, s).offset) < e.width / 2 + z.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < z.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(z.hutSize[0], z.hutSize[1]),
			angle: n.between(0, Math.PI)
		}));
	}
	return a;
}
function Ga(e, t, n, r, i, a) {
	for (let o = 0; o <= 2 * a; o++) {
		let s = i + o * Math.PI / a, c = o % 2 == 0 ? r : r * .62;
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function Ka(e, t, n, r, i, a) {
	for (let o = 0; o <= a; o++) {
		let s = i + o * 2 * Math.PI / a, c = r * (.75 + .25 * Math.sin(3 * s + i * 5));
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function qa(e) {
	let t = La(e), n = new Path2D();
	t.points.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t)), n.closePath();
	let r = new Path2D(), i = 5e3;
	r.rect(t.cx - i, t.cy - i, 2 * i, 2 * i), r.addPath(n);
	let a = new Path2D(), o = [new Path2D(), new Path2D()], s = new Path2D();
	for (let n of Va(e, t).sort((e, t) => t.y - e.y)) {
		let e = z.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), Ga(o[0], n.x, n.y, n.r, n.angle, 9), Ga(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), Ga(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of Ha(e, t)) {
		let e = z.fall * n.r * .6;
		a.moveTo(n.x + e + n.r, n.y - e), a.arc(n.x + e, n.y - e, n.r, 0, 2 * Math.PI), Ka(c, n.x, n.y, n.r, n.angle, 7), Ka(l, n.x - .22 * n.r, n.y + .22 * n.r, n.r * .55, n.angle, 6);
	}
	return {
		land: r,
		line: n,
		shadows: a,
		needles: o,
		treeSnow: s,
		rocks: c,
		rockSnow: l,
		jetty: Ua(e, t),
		huts: Wa(e, t)
	};
}
function Ja(e, t, n) {
	let r = z.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = z.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = z.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = z.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function Ya(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = z.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = z.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = z.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = z.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = z.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function Xa(e, t, n) {
	e.fillStyle = z.land, e.fill(t.land, "evenodd"), e.strokeStyle = z.line, e.lineWidth = Math.max(z.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = z.shadow, e.fill(t.shadows), e.fillStyle = z.rock, e.fill(t.rocks), e.fillStyle = z.rockSnow, e.fill(t.rockSnow), e.fillStyle = z.needles[0], e.fill(t.needles[0]), e.fillStyle = z.needles[1], e.fill(t.needles[1]), e.fillStyle = z.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && Ja(e, t.jetty, n);
	for (let n of t.huts) Ya(e, n);
}
// src/drift/ice/depth.ts
var Za = {
	stops: [
		[0, "rgba(24, 76, 120, 0.45)"],
		[.55, "rgba(40, 96, 140, 0.22)"],
		[.82, "rgba(255, 255, 255, 0)"],
		[1, "rgba(255, 255, 255, 0.28)"]
	],
	margin: 10
};
function Qa(e) {
	let t = e.centreX.length, n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e.centreX[i] / t, r += e.centreY[i] / t;
	let i = 0;
	for (let a = 0; a < t; a++) i = Math.max(i, Math.hypot(e.centreX[a] - n, e.centreY[a] - r));
	return {
		cx: n,
		cy: r,
		reach: i + e.width / 2 + Za.margin
	};
}
function $a(e) {
	return {
		...Qa(e),
		road: ma(e, -e.width / 2, e.width / 2)
	};
}
function eo(e, t) {
	let n = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.reach);
	for (let [e, t] of Za.stops) n.addColorStop(e, t);
	e.save(), e.fillStyle = n, e.fill(t.road, "evenodd"), e.restore();
}
// src/drift/ice/lake.ts
var to = {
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
function no(e) {
	let t = F(e, 1), n = e.width / 2, r = Math.round(e.length / to.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(to.patchLength[0], to.patchLength[1]), o = t.between(to.patchWidth[0], to.patchWidth[1]);
		return Array.from({ length: to.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = I(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: fa(e, r + n)
			};
		});
	}).flat();
}
function ro(e) {
	let t = F(e, 2), n = e.width / 2, r = Math.round(e.length / to.sheenEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(to.sheenWidth[0], to.sheenWidth[1]);
		return {
			from: r,
			to: r + t.between(to.sheenLength[0], to.sheenLength[1]),
			offset: t.between(-(n - i), n - i),
			width: i
		};
	});
}
function io(e) {
	let t = ma(e, -e.width / 2, e.width / 2), n = no(e);
	return {
		road: t,
		rings: to.rings.map((e) => {
			let t = new Path2D();
			for (let r of n) {
				let [n, i] = [r.rx * e, r.ry * e];
				t.moveTo(r.x + n * Math.cos(r.angle), r.y + n * Math.sin(r.angle)), t.ellipse(r.x, r.y, n, i, r.angle, 0, 2 * Math.PI);
			}
			return t;
		}),
		sheen: ro(e).map((t) => {
			let n = new Path2D();
			for (let r = t.from; r <= t.to; r += 2) {
				let [i, a] = I(e, r, t.offset);
				r === t.from ? n.moveTo(i, a) : n.lineTo(i, a);
			}
			return {
				path: n,
				width: t.width
			};
		})
	};
}
function ao(e, t) {
	e.save(), e.fillStyle = to.colour, e.fill(t.road, "evenodd"), e.clip(t.road, "evenodd"), e.fillStyle = to.patch;
	for (let n of t.rings) e.fill(n);
	e.strokeStyle = to.sheen, e.lineCap = "round", e.lineJoin = "round";
	for (let { path: n, width: r } of t.sheen) e.lineWidth = r, e.stroke(n);
	e.restore();
}
// src/drift/road/asphalt.ts
var B = {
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
function oo(e, t) {
	let n = e.length, r = Math.ceil(3 * t), i = Array.from({ length: 2 * r + 1 }, (e, n) => Math.exp(-((n - r) ** 2) / (2 * t * t))), a = i.reduce((e, t) => e + t, 0), o = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let s = 0;
		for (let a = -r; a <= r; a++) s += i[a + r] * e[((t + a) % n + n) % n];
		o[t] = s / a;
	}
	return o;
}
function so(e) {
	let t = e.length / e.centreX.length, n = oo(e.curvature, B.smooth[0] / t), r = e.width / 2 - B.edge;
	return oo(n.map((e) => Math.max(-r, Math.min(r, B.gain * e))), B.smooth[1] / t);
}
function co(e, t, n, r, i) {
	let [a, o] = I(e, t, n), s = e.centreX.length, c = (Math.round(t / e.length * s) % s + s) % s, [l, u, d, f] = [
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
function lo(e) {
	let t = F(e, 30), n = [];
	for (let r = t.between(0, B.patchEvery); r < e.length; r += B.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(B.patchLength[0], B.patchLength[1]), o = t.between(B.patchWidth[0], B.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(co(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function uo(e, t = !1) {
	let n = [];
	for (let r = 0; r < B.slots; r++) {
		let i = e.length - (r + 1) * B.slotGap;
		(t || !lt(e, i) && !lt(e, i - B.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
	}
	return n;
}
function fo(e) {
	let t = e.centreX.length, n = so(e), r = new Path2D();
	for (let i = 0; i <= (e.finish > 0 ? t - 1 : t); i++) {
		let a = i % t, o = e.centreX[a] + n[a] * e.normalX[a], s = e.centreY[a] + n[a] * e.normalY[a];
		i === 0 ? r.moveTo(o, s) : r.lineTo(o, s);
	}
	let i = new Path2D();
	for (let t of lo(e)) {
		i.moveTo(...t[0]);
		for (let e of t.slice(1)) i.lineTo(...e);
		i.closePath();
	}
	let a = new Path2D(), o = e.width / 2, s = F(e, 31);
	for (let t = s.between(0, B.seamEvery); t < e.length; t += B.seamEvery) {
		let n = t + s.between(-6, 6);
		a.moveTo(...I(e, n, o)), a.lineTo(...I(e, n, -o));
	}
	let c = new Path2D();
	for (let [t, n] of uo(e)) {
		let r = t - B.slotDepth, [i, a] = [n + B.slotWidth / 2, n - B.slotWidth / 2];
		c.moveTo(...I(e, r, i)), c.lineTo(...I(e, t, i)), c.lineTo(...I(e, t, a)), c.lineTo(...I(e, r, a));
	}
	return {
		line: r,
		patches: i,
		seams: a,
		grid: c
	};
}
function po(e, t, n) {
	e.save(), e.fillStyle = B.patch, e.fill(t.patches), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = B.rubber, e.lineWidth = B.width, e.stroke(t.line), e.lineCap = "butt", e.strokeStyle = B.seamColour, e.lineWidth = Math.max(B.seam, .6 * n), e.stroke(t.seams), e.lineJoin = "miter", e.strokeStyle = B.paintColour, e.lineWidth = Math.max(B.paint, n), e.stroke(t.grid), e.restore();
}
// src/drift/road/dirt.ts
var V = {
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
function mo(e) {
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
function ho(e) {
	return mo(e).some((e) => !e.open);
}
function go(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function _o(e) {
	let t = F(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of mo(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / V.blotchArea; n++) {
			let r = t.between(V.blotchRadius[0], V.blotchRadius[1]), [a, o] = go(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / V.stoneArea; n++) {
			let r = t.between(V.stoneRadius[0], V.stoneRadius[1]), [i, o] = go(e, t, s, c, .3);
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
		]]) for (let s = 0; s < V.clods * l; s++) {
			let s = V.clodReach * t.nextFloat() ** 2, c = ((i + a * Math.round(s / n)) % r + r) % r, l = t.between(-(e.width / 2 - .4), e.width / 2 - .4);
			o.push({
				x: e.centreX[c] + l * e.normalX[c],
				y: e.centreY[c] + l * e.normalY[c],
				r: t.between(V.clodRadius[0], V.clodRadius[1])
			});
		}
	}
	return {
		blotches: i,
		stones: a,
		clods: o
	};
}
function vo(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function yo(e) {
	let t = e.centreX.length, n = e.length / t, r = so(e), i = new Path2D(), a = Array.from({ length: V.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of mo(e)) {
		for (let n of [-1, 1]) for (let a = 0; a <= c; a++) {
			let o = (s + a) % t, c = r[o] + n * V.rutApart, l = [e.centreX[o] + c * e.normalX[o], e.centreY[o] + c * e.normalY[o]];
			a === 0 ? i.moveTo(...l) : i.lineTo(...l);
		}
		if (!l) continue;
		let u = Math.max(1, Math.round(V.fade / V.fadeSteps / n));
		for (let e = 0; e < V.fadeSteps; e++) for (let [n, r] of [[s + c, 1], [s + t, -1]]) {
			a[e].moveTo(...o(n - r));
			for (let t = 0; t <= (e + 1) * u; t++) a[e].lineTo(...o(n + r * t));
		}
	}
	let { blotches: s, stones: c, clods: l } = _o(e);
	return {
		ruts: i,
		blotches: [vo(s[0]), vo(s[1])],
		stones: [vo(c[0]), vo(c[1])],
		clods: vo(l),
		fades: a
	};
}
function bo(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = V.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = V.light, e.fill(n.blotches[0]), e.fillStyle = V.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = V.rutColour, e.lineWidth = V.rut, e.stroke(n.ruts), e.fillStyle = V.stone, e.fill(n.stones[0]), e.fillStyle = V.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var xo = {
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
function So(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - xo.margin,
		maxX: n + xo.margin,
		minY: r - xo.margin,
		maxY: i + xo.margin
	};
}
function Co(e) {
	let t = F(e, 21), n = So(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / xo.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(xo.patchRadius[0], xo.patchRadius[1])
	}));
}
function wo(e) {
	let t = e.centreX.length, n = e.length / t, r = F(e, 22);
	return Na(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(xo.wearRun / n), u = r.between(xo.wear[0], xo.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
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
function To(e) {
	let t = So(e), n = new Path2D(), r = F(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !ho(e) && t < c; t += 2 * xo.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + xo.stripe) * -a + c * i, s + (t + xo.stripe) * i + c * a],
			[o + (t + xo.stripe) * -a - c * i, s + (t + xo.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of wo(e)) {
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
		patches: Co(e),
		worn: l,
		box: t
	};
}
function Eo(e, t) {
	e.fillStyle = xo.light, e.fill(t.stripes), e.fillStyle = xo.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = xo.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var Do = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function Oo(e, t, n, r = !1) {
	e.fillStyle = Do.colour;
	for (let [i, a] of Do.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * Do.dir[0], s + t * Do.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function ko(e, t, n) {
	e.fillStyle = Do.colour;
	for (let [r, i] of Do.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * Do.dir[0], o + i * n * Do.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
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
var H = {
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
function Ao(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(H.bendClear / n);
	for (let [n, , a] of Na(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(H.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = Ho(e, n, a * (e.width / 2 + H.fenceOut));
		n < t && r[n % t] === 0 && Vo(e, i, H.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function jo(e, t) {
	let n;
	if (t !== void 0) {
		let [r, i] = [Math.cos(t.angle), Math.sin(t.angle)], a = t.length / 2 + H.tractorGap + H.tractor[0] / 2, o = {
			x: t.x - a * r,
			y: t.y - a * i,
			length: H.tractor[0],
			depth: H.tractor[1],
			angle: t.angle,
			facing: t.facing
		};
		[...Ko(o), [o.x, o.y]].every((t) => Vo(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: Ao(e)
	};
}
function Mo(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function No(e, t) {
	t.barn !== void 0 && ko(e, [Mo(t.barn)], H.shade.barn), t.tractor !== void 0 && ko(e, [Mo(t.tractor)], H.shade.tractor), ko(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: H.post,
		width: H.post
	})), H.shade.fence);
}
function Po(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Fo(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = H.wood, e.lineWidth = Math.max(H.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = H.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - H.post / 2, r - H.post / 2, H.post, H.post);
	let r = t.barn;
	r !== void 0 && Po(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = H.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = H.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = H.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = H.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && Po(e, i, () => {
		let [t, n] = [i.length / 2, i.depth / 2];
		e.fillStyle = H.wheel, e.fillRect(-t, -n, 1.2, .45), e.fillRect(-t, n - .45, 1.2, .45), e.fillRect(t - .8, -n + .15, .7, .35), e.fillRect(t - .8, n - .5, .7, .35), e.fillStyle = H.body, e.fillRect(-t + .2, -n * .55, i.length - .3, n * 1.1), e.fillStyle = H.cab, e.fillRect(-t + .3, -n * .5, 1.1, n);
	}), e.restore();
}
// src/drift/road/spectators.ts
var U = {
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
function Io(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function Lo(e, t, n = []) {
	let r = F(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += U.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = Io(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(U.coats.length)
		});
	}
	let a = [], [o, s] = U.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + U.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = Io(t, e, U.hedgeAt + U.hedge + .5 + o / 2);
		a.push({
			x: n,
			y: i,
			angle: t.angle + Math.PI / 2 + r.between(-.12, .12),
			paint: r.below(U.paint.length)
		});
	}
	let c = e.centreX.length, l;
	for (let [r, i] of U.hutAt.flatMap((e) => [[e, t.facing], [e, -t.facing]])) {
		if (l !== void 0) break;
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = Ho(e, a, i * (e.width / 2 + U.hutOut + U.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: U.hut[0],
			depth: U.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [...Ko(u), [o, s]], f = d.every((t) => Vo(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => Go(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function Ro(e, t) {
	let [n, r] = Io(t.area, 0, U.hedgeAt + U.hedge / 2);
	ko(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: U.hedge
	}], U.shade.hedge);
	let [i, a] = U.car;
	if (ko(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), U.shade.car), Oo(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: U.person
	})), U.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		ko(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], U.shade.hut);
	}
}
function zo(e, t, n) {
	e.save();
	let [r, i] = U.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = U.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = U.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + U.hedge / 2; e <= t.area.length / 2 - U.hedge / 2; e += U.hedge * .6) {
		let [n, r] = Io(t.area, e, U.hedgeAt + U.hedge / 2);
		a.moveTo(n + U.hedge * .6, r), a.arc(n, r, U.hedge * .6, 0, 2 * Math.PI), o.moveTo(n - .15 + U.hedge * .3, r + .15), o.arc(n - .15, r + .15, U.hedge * .3, 0, 2 * Math.PI);
	}
	e.fillStyle = U.leaves, e.fill(a), e.fillStyle = U.leafLight, e.fill(o);
	let s = Math.max(U.person, 1.6 * n);
	U.coats.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.people) n.coat === r && (e.moveTo(n.x + s, n.y), e.arc(n.x, n.y, s, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = U.head, e.beginPath();
	for (let n of t.people) e.moveTo(n.x + s * .5, n.y), e.arc(n.x, n.y, s * .5, 0, 2 * Math.PI);
	if (e.fill(), t.hut !== void 0) {
		let r = t.hut;
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.fillStyle = U.hutRoof, e.fillRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.strokeStyle = U.hutTrim, e.lineWidth = Math.max(.12, n), e.strokeRect(-r.length / 2, -r.depth / 2, r.length, r.depth), e.beginPath(), e.moveTo(-r.length / 2, 0), e.lineTo(r.length / 2, 0), e.stroke(), e.restore();
	}
	e.restore();
}
// src/drift/road/scenery.ts
var W = {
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
function Bo(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function Vo(e, [t, n], r) {
	return Bo(e, t, n) >= e.width / 2 + r;
}
function Ho(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Uo(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of Na(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / W.tight, f = e.width / 2 + (d ? W.wallOut : W.baleOut), p = d ? W.wallEvery : W.bale[0] + W.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = Ho(e, s, l * f);
			if (!Vo(e, [c, u], W.clear)) continue;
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
				let [t, n] = Ho(e, s, l * (f + W.bale[1] + W.baleGap));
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
			let [_, v] = Ho(e, s, l * (f + W.tyre * 1.75)), [y, b] = [e.tangentX[h] * W.wallEvery * .5, e.tangentY[h] * W.wallEvery * .5];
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
function Wo(e, t, n = W.treeArea) {
	let r = F(e, 50), [i, a, o, s] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) i = Math.min(i, e.centreX[t]), a = Math.max(a, e.centreX[t]), o = Math.min(o, e.centreY[t]), s = Math.max(s, e.centreY[t]);
	[i, a, o, s] = [
		i - W.margin,
		a + W.margin,
		o - W.margin,
		s + W.margin
	];
	let c = Math.round((a - i) * (s - o) / n), l = [];
	for (let n = 0; n < c; n++) {
		let n = l[l.length - 1], c = n !== void 0 && r.nextFloat() < .5, u = r.between(W.treeRadius[0], W.treeRadius[1]), d = c ? n.x + r.between(-1, 1) * 2.2 * u : r.between(i, a), f = c ? n.y + r.between(-1, 1) * 2.2 * u : r.between(o, s), p = r.below(W.leaves.length);
		Vo(e, [d, f], W.treeClear + u) && (t.some((e) => Go(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function Go(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function Ko(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function qo(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = Ho(e, c, s * (e.width / 2 + W.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [...Ko(p), [u, d]].every((t) => Vo(e, t, W.clear)), h = o === void 0 || !Ko(p).some(([e, t]) => Go(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(W.stand, W.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(W.pits, -W.pits[0] / 2 - 4, a)
	};
}
function Jo(e, t = !1) {
	let n = ho(e), { tyres: r, bales: i } = Uo(e, n), { stand: a, pits: o } = qo(e), s = n ? jo(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? Lo(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: Wo(e, [
			a,
			o,
			s?.tractor,
			l?.hut
		].filter((e) => e !== void 0), t ? W.woodArea : W.treeArea),
		stand: n ? void 0 : a,
		pits: n ? void 0 : o,
		farm: s,
		crowd: l
	};
}
function Yo(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Xo(e, t) {
	Yo(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = W.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = W.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = W.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = W.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function Zo(e, t) {
	Yo(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = W.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = W.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = W.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Qo(e, t, n) {
	e.save();
	let [r, i] = W.bale;
	Oo(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: W.tyre
	})), W.shade.tyre, !0), ko(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), W.shade.bale);
	for (let [n, r] of [[t.stand, W.shade.stand], [t.pits, W.shade.pits]]) n !== void 0 && ko(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && No(e, t.farm), t.crowd !== void 0 && Ro(e, t.crowd), Oo(e, t.trees, W.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + W.tyre, n), a.arc(e, n, W.tyre, 0, 2 * Math.PI), o.moveTo(e + W.tyre * .45, n), o.arc(e, n, W.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = W.rubber, e.fill(a), e.fillStyle = W.tyreInner, e.fill(o);
	let [s, c] = W.bale;
	e.fillStyle = W.straw, e.strokeStyle = W.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && Xo(e, t.stand), t.pits !== void 0 && Zo(e, t.pits), t.farm !== void 0 && Fo(e, t.farm, n), t.crowd !== void 0 && zo(e, t.crowd, n), W.leaves.forEach((n, r) => {
		e.fillStyle = n, e.beginPath();
		for (let n of t.trees) n.shade === r && (e.moveTo(n.x + n.r, n.y), e.arc(n.x, n.y, n.r, 0, 2 * Math.PI));
		e.fill();
	}), e.fillStyle = W.leafLight, e.beginPath();
	for (let n of t.trees) {
		let t = n.r * .55;
		e.moveTo(n.x - n.r * .25 + t, n.y + n.r * .25), e.arc(n.x - n.r * .25, n.y + n.r * .25, t, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
// src/drift/road/runoff.ts
var $o = {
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
function es(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of Na(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < $o.radius[0] || s > $o.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round($o.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, $o.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function ts(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function ns(e) {
	if (ho(e)) return;
	let t = F(e, 60), n = e.width / 2 + $o.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of es(e)) {
		o.forEach(([t, i], o) => {
			let s = ts(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...ts(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / $o.pebbleArea; o++) {
			let [o, l] = ts(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between($o.pebble[0], $o.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function rs(e, t, n) {
	e.fillStyle = $o.gravel, e.fill(t.gravel), e.strokeStyle = $o.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = $o.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = $o.pebbles[1], e.fill(t.pebbles[1]);
}
// src/drift/road/gantry.ts
var G = {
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
function is(e) {
	let t = e.centreX.length, n = e.length / t, r = Na(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / G.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < G.run) return;
		let l = -Math.sign(e.curvature[o]);
		G.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + G.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			Bo(e, u, d) < e.width / 2 + G.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: G.at.length - o
			});
		});
	}), i;
}
function as(e) {
	let t = Math.round(G.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + G.post
	};
}
function os(e) {
	return {
		gantry: as(e),
		boards: is(e),
		country: ho(e)
	};
}
function ss(e, t, n) {
	let r = Math.max(1, G.leastPixels * n / G.board[0]), [i, a] = [G.board[0] * r, G.board[1] * r];
	e.save(), ko(e, t.boards.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle + Math.PI / 2,
		length: i,
		width: a
	})), G.boardShade);
	let { x: o, y: s, angle: c, half: l } = t.gantry, [u, d] = [Math.cos(c), Math.sin(c)], f = [-1, 1].map((e) => ({
		x: o - e * l * d,
		y: s + e * l * u,
		angle: c,
		length: G.postSize,
		width: G.postSize
	}));
	ko(e, [{
		x: o,
		y: s,
		angle: c,
		length: G.beam,
		width: 2 * l
	}, ...f], G.shade);
	for (let r of t.boards) {
		e.save(), e.translate(r.x, r.y), e.rotate(r.angle + Math.PI / 2), e.fillStyle = t.country ? G.plank : G.face, e.fillRect(-i / 2, -a / 2, i, a), e.fillStyle = t.country ? G.paint : G.bar;
		let o = i / (2 * r.bars + 1);
		for (let t = 0; t < r.bars; t++) e.fillRect(-i / 2 + (2 * t + 1) * o, -a / 2, o, a);
		e.strokeStyle = G.bar, e.lineWidth = Math.max(.05, n), e.strokeRect(-i / 2, -a / 2, i, a), e.restore();
	}
	e.restore();
}
function cs(e, t, n, r) {
	if (t.country) {
		ls(e, t.gantry, n);
		return;
	}
	let { x: i, y: a, angle: o, half: s } = t.gantry;
	e.save(), e.translate(i, a), e.rotate(o), e.fillStyle = G.steel, e.strokeStyle = G.steelEdge, e.lineWidth = Math.max(.05, n), e.fillRect(-G.beam / 2, -s, G.beam, 2 * s), e.strokeRect(-G.beam / 2, -s, G.beam, 2 * s);
	for (let t of [-1, 1]) {
		let n = G.postSize;
		e.fillRect(-n / 2, t * s - n / 2, n, n), e.strokeRect(-n / 2, t * s - n / 2, n, n);
	}
	e.fillStyle = r ? G.going : G.waiting, e.beginPath();
	let c = Math.max(G.light, 1.2 * n);
	for (let t = 0; t < G.lights; t++) {
		let n = (t - (G.lights - 1) / 2) * (s * .7) / ((G.lights - 1) / 2);
		e.moveTo(c, n), e.arc(0, n, c, 0, 2 * Math.PI);
	}
	e.fill(), e.restore();
}
function ls(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = G.cloth, e.fillRect(-G.beam / 2 - G.banner, -i * .75, G.banner, 1.5 * i), e.fillStyle = G.stripe, e.fillRect(-G.beam / 2 - G.banner * .65, -i * .75, G.banner * .3, 1.5 * i), e.fillStyle = G.timber, e.fillRect(-G.beam / 2, -i, G.beam, 2 * i), e.strokeStyle = G.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * G.beam, -i), e.lineTo(t * G.beam, i);
	e.stroke(), e.fillStyle = G.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, G.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var us = {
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
function ds(e, t = us.every) {
	let n = F(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(us.length[0], us.length[1]) / 2, o = n.between(us.width[0], us.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = I(e, t, n.nextFloat() < us.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: lt(e, t)
		});
	}
	return r;
}
function fs(e) {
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
function ps(e) {
	return ho(e) ? ds(e, us.countryEvery).filter((e, t) => t % us.dryShare === 0) : [];
}
function ms(e) {
	let t = ho(e);
	return {
		wet: fs(ds(e, t ? us.countryEvery : us.every)),
		dry: t ? fs(ps(e)) : void 0,
		gloss: t
	};
}
function hs(e, t, n) {
	e.fillStyle = us.water, e.fill(t.water), e.fillStyle = us.mud, e.fill(t.mud), e.fillStyle = us.sheen, e.fill(t.sheen), e.strokeStyle = us.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function gs(e, t, n, r, i, a) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = us.damp, e.lineWidth = n, e.stroke(t), r.gloss && (e.strokeStyle = us.gloss, e.lineWidth = n * .55, e.stroke(t)), hs(e, r.wet, i)) : r.dry !== void 0 && hs(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var _s = {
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
function vs(e) {
	let t = F(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += _s.clodEvery) {
		let a = t.between(_s.clodRadius[0], _s.clodRadius[1]), o = e.width / 2 + t.between(.25, _s.reach - .1), [s, c] = I(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function ys(e) {
	if (!ho(e)) return;
	let t = pa(e, e.width / 2, pa(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of vs(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function bs(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = _s.fringeColour, e.lineWidth = n + 2 * (_s.reach + _s.fringe), e.stroke(t), e.strokeStyle = _s.earth, e.lineWidth = n + 2 * _s.reach, e.stroke(t), e.fillStyle = _s.clod, e.fill(r.clods), e.restore();
}
function xs(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = _s.lipColour, e.lineWidth = Math.max(_s.lip, _s.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var Ss = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function Cs(e) {
	let t = e.centreX.length, n = e.length / t;
	return Na(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(Ss.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, Ss.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function ws(e) {
	if (!ho(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + Ss.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of Cs(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * Ss.light[0] + e.normalY[c] * Ss.light[1]);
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
function Ts(e, t, n) {
	e.save(), e.fillStyle = Ss.lit, e.fill(t.lit), e.fillStyle = Ss.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = Ss.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var Es = {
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
function Ds(e, t) {
	let n = [], r = [];
	for (let i of t) lt(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function Os(e) {
	let t = e.centreX.length, n = e.length / t, r = so(e), i = e.width / 2 - Es.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of Na(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(Es.run / n);
		for (let n = 1; n <= Es.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * Es.apart + u * n * Es.spread * Math.max(0, c))]);
			}
			o.push(...Ds(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / Es.tight) continue;
		let p = i - Math.round(Es.brake / n);
		for (let n of Es.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...Ds(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function ks(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function As(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = Os(e);
	return {
		fans: ks(e, t),
		brakes: ks(e, n)
	};
}
function js(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = Es.width, e.strokeStyle = Es.fanColour, e.stroke(t.fans), e.strokeStyle = Es.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var Ms = {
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
function Ns(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of uo(e, !0)) {
		let i = t - Ms.slotDepth, [a, o] = [r + Ms.slotWidth / 2, r - Ms.slotWidth / 2];
		n.push([
			I(e, i, a),
			I(e, t, a),
			I(e, t, o),
			I(e, i, o)
		]);
	}
	return n.push([I(e, 0, t), I(e, 0, -t)]), n;
}
function Ps(e) {
	if (!ho(e)) return;
	let t = F(e, 90), n = new Path2D(), r = new Path2D(), i = Ns(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * Ms.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * Ms.scatter, a + e * (s - a) + t.between(-1, 1) * Ms.scatter];
				r.moveTo(n + Ms.speck, c), r.arc(n, c, Ms.speck, 0, 2 * Math.PI);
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
function Fs(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = Ms.colour, e.lineWidth = Ms.line, e.stroke(t.line), e.lineWidth = Math.max(Ms.width, n), e.stroke(t.marks), e.fillStyle = Ms.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var Is = {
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
function Ls(e) {
	let t = F(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - Is.margin,
		r + Is.margin,
		i - Is.margin,
		a + Is.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / Is.tuftArea) }, () => s(Is.blade)), l = Array.from({ length: Math.round(o / Is.longArea) }, () => s(Is.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of Na(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < Is.specks; n++) {
			let n = Is.spatter[0] + (Is.spatter[1] - Is.spatter[0]) * t.nextFloat() ** 2, [r, i] = I(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(Is.speck[0], Is.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function Rs(e) {
	if (!ho(e)) return;
	let { tufts: t, long: n, spatter: r } = Ls(e), i = [new Path2D(), new Path2D()];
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
function zs(e, t, n) {
	e.save(), e.fillStyle = Is.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = Is.tufts[n], e.stroke(t);
	}), e.fillStyle = Is.dirt, e.fill(t.spatter), e.restore();
}
// src/drift/road/rocks.ts
var K = {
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
function Bs(e) {
	let t = F(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += K.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + K.out[0] + (K.out[1] - K.out[0]) * t.nextFloat() ** 1.5, c = t.between(K.radius[0], K.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: K.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / K.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		Bo(e, l, u) - c * 1.15 < e.width / 2 + K.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function Vs(e, t) {
	let n = F(e, 111);
	return t.flatMap((e) => Array.from({ length: K.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(K.reach[0], K.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function Hs(e, t) {
	if (!ho(e)) return;
	let n = Bs(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of Vs(e, t)) a.moveTo(n, r), a.lineTo(i, o);
	let o = F(e, 112), s = new Path2D(), [c, l, u, d] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) c = Math.min(c, e.centreX[t]), l = Math.max(l, e.centreX[t]), u = Math.min(u, e.centreY[t]), d = Math.max(d, e.centreY[t]);
	for (let t = 0; t < K.oldRuts; t++) {
		let [t, n] = [o.between(c - 40, l + 40), o.between(u - 40, d + 40)], r = o.between(0, 2 * Math.PI), i = o.between(K.oldLength[0], K.oldLength[1]), a = o.between(-.012, .012);
		for (let o of [-K.gauge / 2, K.gauge / 2]) {
			let c = !1;
			for (let l = 0; l <= i; l += 2) {
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = Bo(e, u, d) > e.width / 2 + 3;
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
function Us(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = K.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = K.rootColour, e.lineWidth = Math.max(K.root, .8 * n), e.stroke(t.roots), Oo(e, t.rocks, K.shadow), e.fillStyle = K.stone, e.fill(t.stones), e.strokeStyle = K.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = K.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var Ws = {
	width: .9,
	block: 2,
	exitRun: 6,
	red: "#c8332b",
	white: "#eef1f3"
};
function Gs(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !lt(e, e.distance[n % t]), i = [], a = (e, n, a) => {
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
	for (let [r, i, o] of Na(e)) {
		let s = Math.sign(e.curvature[i]), c = o < r ? o + t : o, l = i < r ? i + t : i;
		a(r, c, s), a(l, c + Math.round(Ws.exitRun / n), -s);
	}
	return i;
}
function Ks(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(Ws.block / n)), i = e.width / 2, a = i - Ws.width, o = new Path2D(), s = new Path2D(), c = (n, r) => [e.centreX[n % t] + r * e.normalX[n % t], e.centreY[n % t] + r * e.normalY[n % t]];
	for (let t of Gs(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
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
function qs(e, t) {
	e.fillStyle = Ws.red, e.fill(t.red), e.fillStyle = Ws.white, e.fill(t.white);
}
// src/drift/concrete/floor.ts
var Js = {
	floor: "#4f5250",
	outside: "#121315",
	rubber: "rgba(10, 10, 12, 0.16)",
	marks: "rgba(8, 8, 10, 0.75)"
}, q = {
	bayWidth: A.carWidth + 1.4,
	bayDepth: A.carLength + 1.6,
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
function Ys(e, t, n, r) {
	return Math.abs(ke(e, t, n).offset) > e.width / 2 + e.apron + r;
}
function Xs(e, t, n, r, i, a) {
	let [o, s] = [Math.max(1, Math.ceil(r / 1.5)), Math.max(1, Math.ceil(i / 1.5))];
	for (let c = 0; c <= o; c++) for (let l = 0; l <= s; l++) if (!Ys(e, t + r * c / o, n + i * l / s, a)) return !1;
	return !0;
}
function Zs(e) {
	let { bayDepth: t, aisle: n } = q, r = [{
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
function Qs(e, t) {
	let n = new Se(da(e, 400)), { bayWidth: r, bayDepth: i } = q, a = Zs(t), o = [], s = [], c = t.minX + q.kerb + 1;
	a.rows.forEach((a, s) => {
		let l = String.fromCharCode(65 + s), u = 0, d = [], f = () => {
			d.length >= q.run && o.push(...d), d = [];
		};
		for (let o = c; o + r <= t.maxX - q.kerb - 1; o += r) u += 1, Xs(e, o, a.y, r, i, q.bayClear) ? d.push({
			x: o,
			y: a.y,
			opens: a.opens,
			label: `${l}${u}`,
			oil: n.between(0, 1) < q.oily
		}) : f();
		f();
	}), a.spines.forEach((n, i) => {
		let a = 0;
		for (let o = c + q.pillarEvery * r; o < t.maxX - r; o += q.pillarEvery * r) a += 1, Ys(e, o, n, q.pillarClear) && s.push({
			x: o,
			y: n,
			label: `${String.fromCharCode(65 + 2 * i + 1)}${a}`
		});
	});
	let l = [];
	for (let e of a.aisles) for (let n = t.minX + q.lampGap / 2; n < t.maxX; n += q.lampGap) l.push({
		x: n,
		y: e
	});
	let u = [];
	a.aisles.forEach((n, r) => {
		let i = r % 2 == 0 ? 1 : -1;
		for (let r = t.minX + q.arrowGap / 2; r < t.maxX - q.arrow; r += q.arrowGap) Xs(e, r - q.arrow / 2, n - 1, q.arrow, 2, q.arrowClear) && u.push({
			x: r,
			y: n,
			dir: i
		});
	});
	let d = new Path2D();
	for (let e = Math.ceil(t.minX / q.joint) * q.joint; e < t.maxX; e += q.joint) d.moveTo(e, t.minY), d.lineTo(e, t.maxY);
	for (let e of a.spines) d.moveTo(t.minX, e), d.lineTo(t.maxX, e);
	return {
		box: t,
		joints: d,
		lamps: l,
		bays: o,
		pillars: s,
		arrows: u,
		ramp: $s(e, t),
		signs: ec(t)
	};
}
function $s(e, t) {
	let { rampWidth: n, rampLength: r } = q, i = [];
	for (let e = t.minY + q.bayDepth + 1; e + n <= t.maxY - q.bayDepth - 1; e += 1) i.push(e);
	for (let a of [t.maxX - r, t.minX]) {
		let o = i.find((t) => Xs(e, a, t, r, n, q.rampClear));
		if (o !== void 0) return {
			x: a,
			y: o,
			w: r,
			h: n,
			up: a === t.minX ? -1 : 1
		};
	}
}
function ec(e) {
	let t = q.wall / 2;
	return [{
		x: e.minX - t,
		y: e.maxY - .3 * (e.maxY - e.minY)
	}, {
		x: e.maxX + t,
		y: e.minY + .3 * (e.maxY - e.minY)
	}];
}
function tc(e, t, n, r, i, a) {
	e.save(), e.translate(n, r), e.scale(i / 100, -i / 100), e.fillStyle = a, e.font = "bold 100px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, 0, 0), e.restore();
}
function nc(e, t, n, r, i, a) {
	e.save(), e.beginPath(), e.rect(t, n, r, i), e.clip(), e.fillStyle = q.hazard, e.fillRect(t, n, r, i), e.fillStyle = q.hazardDark;
	for (let o = -i; o < r; o += 2 * a) e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + o + a, n), e.lineTo(t + o + a + i, n + i), e.lineTo(t + o + i, n + i), e.fill();
	e.restore();
}
function rc(e, t, n) {
	let { bayWidth: r, bayDepth: i } = q;
	for (let n of t) {
		if (!n.oil) continue;
		let t = e.createRadialGradient(n.x + r / 2, n.y + i / 2, 0, n.x + r / 2, n.y + i / 2, 1.1);
		t.addColorStop(0, q.oil), t.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = t, e.fillRect(n.x, n.y + i / 2 - 1.1, r, 2.2);
	}
	let a = new Path2D();
	for (let e of t) for (let t of [e.x, e.x + r]) a.moveTo(t, e.y), a.lineTo(t, e.y + i);
	e.lineCap = "butt", e.strokeStyle = q.paint, e.lineWidth = Math.max(q.paintWidth, n), e.stroke(a), e.fillStyle = q.wheelStop;
	for (let n of t) {
		let t = n.opens === 1 ? n.y + .5 : n.y + i - .7;
		e.fillRect(n.x + .5, t, r - 1, .2);
	}
	if (!(q.number / n < 4)) for (let n of t) {
		let t = n.opens === 1 ? n.y + i - 1 : n.y + 1;
		tc(e, n.label, n.x + r / 2, t, q.number, q.numberColour);
	}
}
function ic(e, { x: t, y: n, dir: r }) {
	let i = q.arrow;
	e.save(), e.translate(t, n), e.scale(r, 1), e.fillStyle = q.paint, e.beginPath(), e.moveTo(-i / 2, -.25), e.lineTo(i / 2 - 1, -.25), e.lineTo(i / 2 - 1, -.8), e.lineTo(i / 2, 0), e.lineTo(i / 2 - 1, .8), e.lineTo(i / 2 - 1, .25), e.lineTo(-i / 2, .25), e.closePath(), e.fill(), e.restore();
}
function ac(e, t, n) {
	let { x: r, y: i, w: a, h: o, up: s } = t;
	e.fillStyle = q.rampColour, e.fillRect(r, i, a, o);
	let c = new Path2D();
	for (let e = r + .4; e < r + a; e += .6) c.moveTo(e, i), c.lineTo(e, i + o);
	e.strokeStyle = q.rampGroove, e.lineWidth = Math.max(.08, .5 * n), e.stroke(c), nc(e, r, i, a, .5, .5), nc(e, r, i + o - .5, a, .5, .5), e.strokeStyle = q.paint, e.lineWidth = Math.max(.25, n), e.lineJoin = "miter";
	for (let t of [
		.3,
		.5,
		.7
	]) {
		let n = r + t * a;
		e.beginPath(), e.moveTo(n - s * .8, i + o / 2 - 1.6), e.lineTo(n + s * .8, i + o / 2), e.lineTo(n - s * .8, i + o / 2 + 1.6), e.stroke();
	}
	tc(e, s === 1 ? "P3" : "P1", r + (s === 1 ? .88 : .12) * a, i + o / 2, 1.4, q.paint);
}
function oc(e, t, n) {
	let { box: r } = t, [i, a] = [r.maxX - r.minX, r.maxY - r.minY];
	e.fillStyle = Js.floor, e.fillRect(r.minX, r.minY, i, a), e.save(), e.beginPath(), e.rect(r.minX, r.minY, i, a), e.clip();
	for (let n of t.lamps) {
		let t = e.createRadialGradient(n.x, n.y, 0, n.x, n.y, q.pool);
		t.addColorStop(0, q.poolColour), t.addColorStop(.5, "rgba(255, 222, 160, 0.08)"), t.addColorStop(1, "rgba(255, 222, 160, 0)"), e.fillStyle = t, e.fillRect(n.x - q.pool, n.y - q.pool, 2 * q.pool, 2 * q.pool);
	}
	e.strokeStyle = q.jointColour, e.lineWidth = Math.max(.04, .6 * n), e.stroke(t.joints), t.ramp !== void 0 && ac(e, t.ramp, n), rc(e, t.bays, n);
	for (let n of t.arrows) ic(e, n);
	e.restore();
	for (let r of t.pillars) {
		let [t, i] = [q.bandSide, q.pillarSide];
		nc(e, r.x - t / 2, r.y - t / 2, t, t, .3), e.fillStyle = q.pillarColour, e.fillRect(r.x - i / 2, r.y - i / 2, i, i), .6 / n >= 3.5 && tc(e, r.label, r.x, r.y, .6, q.hazardDark);
	}
	e.lineJoin = "miter", e.strokeStyle = q.kerbColour, e.lineWidth = q.kerb, e.strokeRect(r.minX + q.kerb / 2, r.minY + q.kerb / 2, i - q.kerb, a - q.kerb), e.strokeStyle = q.kerbEdge, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX + q.kerb, r.minY + q.kerb, i - 2 * q.kerb, a - 2 * q.kerb), e.strokeStyle = q.wallColour, e.lineWidth = q.wall, e.strokeRect(r.minX - q.wall / 2, r.minY - q.wall / 2, i + q.wall, a + q.wall), e.strokeStyle = q.wallTop, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX - q.wall, r.minY - q.wall, i + 2 * q.wall, a + 2 * q.wall);
	for (let r of t.signs) {
		let t = q.sign;
		e.fillStyle = q.signColour, e.fillRect(r.x - t / 2, r.y - t / 2, t, t), e.strokeStyle = "#ffffff", e.lineWidth = Math.max(.12, n), e.strokeRect(r.x - t / 2 + .25, r.y - t / 2 + .25, t - .5, t - .5), tc(e, q.level, r.x, r.y, 1.8, "#ffffff");
	}
}
// src/drift/sand/beach.ts
var sc = {
	dune: "#dcc28c",
	road: "#c4a26a",
	verge: "#e6d3a2",
	marks: "rgba(112, 82, 44, 0.42)"
}, J = {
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
function cc(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return [
		t - J.margin,
		n + J.margin,
		r - J.margin,
		i + J.margin
	];
}
function lc(e, t, n, r) {
	return Math.abs(ke(e, t, n).offset) > e.width / 2 + r;
}
function uc(e) {
	let t = F(e, 300), [n, r, i, a] = cc(e), o = new Path2D(), s = new Path2D(), c = Math.round((r - n) * (a - i) / J.rippleArea);
	for (let l = 0; l < c; l++) {
		let c = t.between(n, r), l = t.between(i, a), u = t.between(J.rippleLength[0], J.rippleLength[1]);
		if (!lc(e, c, l, J.rippleClear + u / 2)) continue;
		let d = J.wind + Math.PI / 2 + t.between(-J.windSpread, J.windSpread), [f, p] = [Math.cos(d), Math.sin(d)];
		for (let [e, t] of [[o, 0], [s, .18]]) for (let n = 0; n <= 6; n++) {
			let r = (n / 6 - .5) * u, i = J.rippleWave * Math.sin(n / 6 * Math.PI) + t, a = c + r * f - i * p, o = l + r * p + i * f;
			n === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
		}
	}
	return [o, s];
}
function dc(e) {
	let t = F(e, 301), [n, r, i, a] = cc(e), o = new Path2D(), s = 0;
	for (let c = 0; s < J.clumps && c < J.clumps * 20; c++) {
		let c = t.between(n, r), l = t.between(i, a);
		if (lc(e, c, l, J.clumpClear)) {
			s += 1;
			for (let e = 0; e < J.blades; e++) {
				let e = c + t.between(-J.clumpSpread, J.clumpSpread) * .4, n = l + t.between(-J.clumpSpread, J.clumpSpread) * .4, r = t.between(0, 2 * Math.PI), i = t.between(J.blade[0], J.blade[1]);
				o.moveTo(e, n), o.lineTo(e + i * Math.cos(r), n + i * Math.sin(r));
			}
		}
	}
	return o;
}
function fc(e) {
	let t = pa(e, J.lanes.offset);
	return pa(e, -J.lanes.offset, t);
}
function pc(e) {
	let t = new Path2D(), n = new Path2D(), r = e.centreX.length, i = e.length / r;
	for (let [a, o, s] of Na(e)) {
		let c = -Math.sign(e.curvature[o]) * (e.width / 2 + J.postOut), l = (s - a + r) % r, u = !1;
		for (let r = a * i; r <= (a + l) * i; r += J.postGap) {
			let [i, a] = I(e, r, c);
			t.moveTo(i + J.postRadius, a), t.arc(i, a, J.postRadius, 0, 2 * Math.PI), u ? n.lineTo(i, a) : n.moveTo(i, a), u = !0;
		}
	}
	return [t, n];
}
function mc(e) {
	let t = F(e, 302), [n, r, i, a] = cc(e), o = [];
	for (let s = 0; o.length < J.logs && s < J.logs * 30; s++) {
		let s = t.between(n + J.margin / 2, r - J.margin / 2), c = t.between(i + J.margin / 2, a - J.margin / 2);
		lc(e, s, c, J.logClear) && o.push({
			x: s,
			y: c,
			angle: t.between(0, Math.PI),
			length: t.between(J.logLength[0], J.logLength[1]),
			width: t.between(J.logWidth[0], J.logWidth[1])
		});
	}
	return o;
}
function hc(e) {
	let [t, n] = uc(e), [r, i] = pc(e);
	return {
		verge: J.verge,
		ripples: t,
		ripplesLight: n,
		grass: dc(e),
		lanes: fc(e),
		posts: r,
		rope: i,
		logs: mc(e)
	};
}
function gc(e, t, n) {
	e.lineCap = "round", e.lineWidth = Math.max(.12, n), e.strokeStyle = J.rippleLight, e.stroke(t.ripplesLight), e.strokeStyle = J.ripple, e.stroke(t.ripples);
	for (let r of t.logs) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.roundRect(-r.length / 2, -r.width / 2, r.length, r.width, r.width / 2), e.fillStyle = J.log, e.fill(), e.strokeStyle = J.logEdge, e.lineWidth = Math.max(.06, n), e.stroke(), e.restore();
	e.strokeStyle = J.grass, e.lineWidth = Math.max(.12, n), e.stroke(t.grass);
}
function _c(e, t, n, r) {
	e.lineJoin = "round", e.strokeStyle = sc.verge, e.lineWidth = n + 2 * r.verge, e.stroke(t), e.strokeStyle = sc.road, e.lineWidth = n, e.stroke(t), e.strokeStyle = J.lanes.colour, e.lineWidth = J.lanes.width, e.stroke(r.lanes);
}
function vc(e, t, n) {
	e.strokeStyle = J.rope, e.lineWidth = Math.max(.08, n), e.stroke(t.rope), e.fillStyle = J.post, e.fill(t.posts);
}
// src/drift/garage/paint.ts
var yc = 9, bc = 2.6;
function xc(e, t, n, r, i) {
	if (t.glow === "") return;
	e.save(), e.globalCompositeOperation = "lighter", e.scale(1, r * 1.5 / n);
	let a = n * .78, o = e.createRadialGradient(0, 0, a * .2, 0, 0, a);
	o.addColorStop(0, `rgba(${t.glow}, ${.35 + .4 * i})`), o.addColorStop(1, `rgba(${t.glow}, 0)`), e.fillStyle = o, e.beginPath(), e.arc(0, 0, a, 0, 2 * Math.PI), e.fill(), e.restore();
}
function Sc(e, t, n, r, i) {
	if (i <= 0) return;
	let a = n / 2, o = t.lamps === "bar" ? [0] : [r * .3, -r * .3];
	e.save(), e.globalCompositeOperation = "lighter";
	let s = e.createLinearGradient(a, 0, a + yc, 0);
	s.addColorStop(0, `rgba(${t.beam}, ${.24 * i})`), s.addColorStop(1, `rgba(${t.beam}, 0)`), e.fillStyle = s;
	for (let n of o) {
		let i = t.lamps === "bar" ? bc * 1.3 : bc;
		e.beginPath(), e.moveTo(a, n - r * .12), e.lineTo(a + yc, n - i), e.lineTo(a + yc, n + i), e.lineTo(a, n + r * .12), e.closePath(), e.fill();
	}
	e.restore();
}
function Cc(e, t, n, r, i) {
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
function wc(e, t, n, r, i) {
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
// src/drift/draw.ts
var Y = {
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
}, X = {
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
}, Tc = 110, Ec = 5, Dc = .5, Oc = 20, kc = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, Ac = /* @__PURE__ */ new Set(["Mudlark Woods"]), jc = 8;
function Mc(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function Nc(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function Pc(e, t, n) {
	return Math.abs(ke(e, t, n).offset) > e.width / 2 + e.apron + X.clear;
}
function Fc(e, t, n, r, i, a) {
	for (let o = n + X.bayWidth; o + X.bayWidth <= r - X.bayWidth; o += X.bayWidth) {
		let n = i + a * X.bayDepth;
		[
			[o, i],
			[o, n],
			[o + X.bayWidth, i],
			[o + X.bayWidth, n]
		].every(([t, n]) => Pc(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + X.bayWidth, i), t.lineTo(o + X.bayWidth, n));
	}
}
function Ic(e, t, n) {
	let r = new Path2D();
	r.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let i = Nc(e, e.width / 2 + e.apron);
	i.addPath(Nc(e, -(e.width / 2 + e.apron)));
	let a = new Path2D();
	if (!n) return {
		slab: r,
		apron: i,
		bays: a
	};
	Fc(e, a, t.minX, t.maxX, t.maxY, -1), Fc(e, a, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + X.rowSpacing; n + X.bayDepth < t.maxY - X.bayDepth; n += X.rowSpacing) Fc(e, a, t.minX, t.maxX, n, 1), Fc(e, a, t.minX, t.maxX, n, -1);
	return {
		slab: r,
		apron: i,
		bays: a
	};
}
function Lc(e, t = void 0, n = "") {
	let r = e.centreX.length, i = Mc(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = e.dirt.map(([t, n]) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), Mc(e, i, o);
	}), s = new Path2D(), c = !1;
	for (let t = 0; !e.ice && e.floor !== "sand" && t <= (e.finish > 0 ? r - 1 : r); t++) {
		let n = e.distance[t % r], i = ![
			-kc.clear,
			0,
			kc.clear
		].some((t) => lt(e, (n + t + e.length) % e.length));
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
	let g = e.floor === "concrete" ? X.indoorMargin : X.margin, _ = t === void 0 ? e.width : e.width / 2 + e.apron + g, v = {
		minX: f - _,
		maxX: p + _,
		minY: m - _,
		maxY: h + _
	};
	if (t !== void 0) {
		let t = e.floor === "concrete" ? Qs(e, v) : void 0;
		return {
			road: i,
			lot: Ic(e, v, t === void 0),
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
	if (e.floor === "sand") return Rc(e, i, o, s, u, d, v);
	let y = e.ice ? void 0 : Jo(e, Ac.has(n));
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
		lake: e.ice ? io(e) : void 0,
		cracks: e.ice ? Ta(e) : void 0,
		banks: e.ice ? va(e) : void 0,
		shore: e.ice ? qa(e) : void 0,
		poles: e.ice ? Fa(e) : void 0,
		depth: e.ice ? $a(e) : void 0,
		curbs: e.ice ? void 0 : Ks(e),
		grass: e.ice ? void 0 : To(e),
		asphalt: e.ice ? void 0 : fo(e),
		dirtLook: e.ice ? void 0 : yo(e),
		scenery: y,
		runoff: e.ice ? void 0 : ns(e),
		gantry: e.ice ? void 0 : os(e),
		puddles: e.ice ? void 0 : ms(e),
		berm: e.ice ? void 0 : ys(e),
		banking: e.ice ? void 0 : ws(e),
		ruts: e.ice ? void 0 : As(e),
		chalk: e.ice ? void 0 : Ps(e),
		rough: e.ice ? void 0 : Rs(e),
		rocks: y === void 0 ? void 0 : Hs(e, y.trees)
	};
}
function Rc(e, t, n, r, i, a, o) {
	return {
		road: t,
		lot: void 0,
		concrete: void 0,
		sand: hc(e),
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
function zc(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Oc, e));
	return {
		x: n.x + a(Dc * (n.vx * r - n.vy * i)),
		y: n.y + a(Dc * (n.vx * i + n.vy * r)),
		scale: Math.max(t / Tc, Ec)
	};
}
function Bc(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Vc(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Hc(e, t, n, r) {
	let i = n.lot;
	n.concrete === void 0 ? (e.fillStyle = Y.lot, e.fill(i.slab), e.strokeStyle = Y.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab)) : oc(e, n.concrete, r), e.lineCap = "butt", e.strokeStyle = Y.bay, e.lineWidth = Math.max(X.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = n.concrete === void 0 ? Y.rubber : Js.rubber, e.lineWidth = n.concrete === void 0 ? t.width : .6 * t.width, e.stroke(n.road), e.strokeStyle = Y.apron, e.lineWidth = Math.max(X.paint, r), e.setLineDash([X.dash, X.dash]), e.stroke(i.apron), e.setLineDash([]), Kc(e, n.start);
}
function Uc(e, t, n, r) {
	let i = Math.max(X.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Y.cone, e.fill(a), e.strokeStyle = Y.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Y.coneBand, e.fill(o);
}
function Wc(e, t, n) {
	let r = Math.max(1, 2.4 * n / X.cone), [i, a] = X.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Y.cone, e.fill(), e.strokeStyle = Y.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Y.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Gc(e, t, n, r, i) {
	if (n.lot !== void 0) Hc(e, t, n, r);
	else if (n.sand !== void 0) gc(e, n.sand, r), _c(e, n.road, t.width, n.sand), vc(e, n.sand, r), Kc(e, n.start);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && Xa(e, n.shore, r), n.grass !== void 0 && Eo(e, n.grass), n.rough !== void 0 && zs(e, n.rough, r), n.rocks !== void 0 && Us(e, n.rocks, r), n.runoff !== void 0 && rs(e, n.runoff, r), n.banking !== void 0 && Ts(e, n.banking, r), n.scenery !== void 0 && Qo(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Y.iceEdge : Y.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road)) : bs(e, n.road, t.width, n.berm) : ya(e, n.banks), n.lake === void 0 ? (e.strokeStyle = Y.asphalt, e.lineWidth = t.width, e.stroke(n.road)) : ao(e, n.lake), n.depth !== void 0 && eo(e, n.depth), n.asphalt !== void 0 && po(e, n.asphalt, r), n.curbs !== void 0 && qs(e, n.curbs), n.cracks !== void 0 && Ea(e, n.cracks, r), n.banks !== void 0 && ba(e, n.banks), n.poles !== void 0 && Ia(e, n.poles, r), e.strokeStyle = Y.dirt;
		for (let t of n.dirt) e.stroke(t);
		n.dirtLook !== void 0 && bo(e, t, n.dirtLook), n.ruts !== void 0 && js(e, n.ruts), n.berm !== void 0 && xs(e, n.berm, r), n.puddles !== void 0 && gs(e, n.road, t.width, n.puddles, r, i), e.strokeStyle = Y.line, e.lineWidth = Math.max(kc.width, r), e.setLineDash([kc.dash, kc.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? Kc(e, n.start) : Fs(e, n.chalk, r), n.finish !== void 0 && Kc(e, n.finish), n.gantry !== void 0 && ss(e, n.gantry, r);
	}
}
function Kc(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / jc;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < jc; n++) e.fillStyle = (t + n) % 2 == 0 ? Y.start : Y.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function qc(e, t, n) {
	let r = n.ice;
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = r ? Y.carved : n.floor === "sand" ? sc.marks : n.floor === "concrete" ? Js.marks : Y.marks, e.lineWidth = Jc.wheel[1] * 1.2, e.stroke(), r && (e.strokeStyle = Y.groove, e.lineWidth = Jc.wheel[1] * .35, e.stroke());
}
var Jc = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function Yc(e, t, n, r, i, a = [1, 1], o, s = 0) {
	let c = t.car, l = A.carLength, u = A.carWidth;
	e.save(), e.globalAlpha = r, ko(e, [{
		x: c.x,
		y: c.y,
		angle: c.heading,
		length: l * a[0],
		width: u * a[1]
	}], Jc.shadow), e.translate(c.x, c.y), e.rotate(c.heading), e.scale(a[0], a[1]), o !== void 0 && !t.disqualified && (xc(e, o, l, u, s), Sc(e, o, l, u, s));
	let [d, f] = Jc.wheel;
	e.fillStyle = Jc.tyre;
	for (let [t, n] of yn) e.save(), e.translate(t, n), t > 0 && e.rotate(c.steer), e.fillRect(-d / 2, -f / 2, d, f), e.restore();
	let p = Math.max(-Jc.mostRoll, Math.min(Jc.mostRoll, -Jc.roll * c.vx * c.yawRate));
	e.translate(0, p);
	let m = u * .86;
	e.fillStyle = t.disqualified ? Y.out : n, e.fillRect(-l / 2, -m / 2, l, m), o !== void 0 && !t.disqualified && Cc(e, o.decal, o.trim, l, m), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-l / 2, -m / 2, l, m), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(l * .08, -m * .38, l * .2, m * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-l * .22, -m * .36, l * .3, m * .72), o !== void 0 && wc(e, o, l, m, t.disqualified ? 0 : s), e.restore();
}
function Xc(e, t, n, r) {
	Yc(e, {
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
function Zc(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Y.shade, e.fillRect(a[0], a[1], i, i);
	let o = Bc(t.paths, i - 8, i - 8);
	Vc(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Y.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Y.ghost], [t.you, t.look.paint]]) e.fillStyle = n.disqualified ? Y.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Qc(e, t, n, r, i, a) {
	e.setTransform(a, 0, 0, a, 0, 0), e.fillStyle = t.ice ? Y.snow : t.floor === "sand" ? sc.dune : t.floor === "concrete" ? Js.outside : Y.grass, e.fillRect(0, 0, i[0], i[1]);
	let o = Bc(n, i[0], i[1]);
	Vc(e, o, a, [0, 0], i), Gc(e, t, n, 1 / o.scale, !1), r !== void 0 && Uc(e, r, new Uint8Array(r.conesX.length), 1 / o.scale);
}
function $c(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = t.track.ice ? Y.snow : t.track.floor === "sand" ? sc.dune : t.track.floor === "concrete" ? Js.outside : Y.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Bc(t.paths, n[0], n[1]) : zc(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	Vc(e, a, r, t.shake, n), Gc(e, t.track, t.paths, 1 / a.scale, t.wet), qc(e, t.marks, t.track), t.lot !== void 0 && (Wc(e, t.flights, 1 / a.scale), Uc(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (Oa(e, t.track, t.ghost, Y.ghost, .6), Oa(e, t.track, t.you, t.look.paint, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	Yc(e, t.ghost, Y.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-A.carLength / 2, -A.carWidth / 2, A.carLength, A.carWidth), e.restore());
	let o = t.track.floor === "concrete" ? 1 : t.wet ? .7 : 0;
	Yc(e, t.you, t.look.paint, 1, 1 / a.scale, t.carScale, t.look, o), t.paths.gantry !== void 0 && cs(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Y.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Y.label, e.fillText(t, 14, r + 2);
	}), t.whole || Zc(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Y.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Y.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), xr(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/ui/trackArt.ts
var el = /* @__PURE__ */ new Map(), tl = 720;
function nl(e, t, n, r, i, a) {
	let o = Math.min(1, tl / Math.max(i, a)), [s, c] = [Math.max(1, Math.round(i * o)), Math.max(1, Math.round(a * o))], l = Math.min(e.defaultView?.devicePixelRatio || 1, 2), u = `${t}|${s}x${c}@${l}`, d = el.get(u);
	if (d === void 0) {
		d = e.createElement("canvas"), d.width = Math.round(s * l), d.height = Math.round(c * l);
		let i = d.getContext("2d");
		i !== null && Qc(i, n, Lc(n, r, t.split(":")[1] ?? ""), r, [s, c], l), el.set(u, d);
	}
	let f = e.createElement("canvas");
	return f.width = d.width, f.height = d.height, f.getContext("2d")?.drawImage(d, 0, 0), f.className = "ui-tile-art", f.setAttribute("aria-hidden", "true"), f;
}
// src/drift/ui/theme.ts
var rl = {
	bg: "#10141c",
	surface: "#1a2030",
	raised: "#232c3f",
	line: "#2b3345",
	text: "#ffffff",
	text2: "#c5cad6",
	muted: "#8a93a6",
	accent: "#ffcc00",
	onAccent: "#111111",
	gold: "#f5c542",
	silver: "#d5dbe6",
	bronze: "#cd7f45",
	empty: "#ffffff22",
	p1: "#ffcc00",
	p2: "#00a3e0",
	live: "#e10600"
}, il = `
.dr-ui { ${Object.entries(rl).map(([e, t]) => `--ui-${e.replace(/[A-Z0-9]/g, (e) => `-${e.toLowerCase()}`)}: ${t};`).join(" ")} font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif-condensed, sans-serif; color: var(--ui-text); background: var(--ui-bg); -webkit-font-smoothing: antialiased; }
.dr-ui *, .dr-ui *::before, .dr-ui *::after { box-sizing: border-box; }
.dr-ui :focus { outline: none; }
.dr-ui [data-focus] { cursor: pointer; }
.dr-ui .ui-focused { outline: 3px solid var(--ui-accent); outline-offset: 3px; animation: ui-focus-in 80ms ease-out; }
@keyframes ui-focus-in { from { outline-color: transparent; } }

.dr-ui .ui-header { display: flex; align-items: center; gap: 22px; font-weight: 700; font-size: clamp(14px, 1.6vw, 20px);
  color: var(--ui-muted); text-transform: uppercase; letter-spacing: 1px; }
.dr-ui .ui-title { margin: 0 8px 0 0; font-style: italic; font-weight: 800; font-size: clamp(24px, 2.7vw, 34px); color: var(--ui-text);
  letter-spacing: 0; text-transform: uppercase; line-height: 1; }
.dr-ui .ui-title em { color: var(--ui-accent); font-style: italic; }
.dr-ui .ui-header-end { margin-left: auto; display: flex; align-items: center; gap: 14px; }
.dr-ui .ui-header-end b { color: var(--ui-text); }
.dr-ui .ui-link { background: none; border: 0; padding: 4px 2px; font: inherit; color: inherit; text-transform: inherit; letter-spacing: inherit; }

.dr-ui .ui-tile { position: relative; overflow: hidden; border-radius: 4px; background: var(--ui-surface); border: 0; padding: 0;
  font: inherit; color: inherit; text-align: left; min-height: 48px; }
.dr-ui .ui-tile-art { position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: cover; }
.dr-ui .ui-tile-label { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 20px; background: linear-gradient(transparent, #000c); }
.dr-ui .ui-tile-label h2 { margin: 0; font-style: italic; font-weight: 800; font-size: clamp(20px, 2.5vw, 32px); text-transform: uppercase; line-height: 1; }
.dr-ui .ui-tile-label p { margin: 2px 0 0; color: var(--ui-text-2); font-size: clamp(14px, 1.4vw, 18px); font-weight: 600; }
.dr-ui .ui-tile.ui-hero .ui-tile-label h2 { font-size: clamp(26px, 3.1vw, 40px); }
.dr-ui .ui-tile.ui-accent { background: var(--ui-accent); color: var(--ui-on-accent); }
.dr-ui .ui-tile.ui-accent .ui-tile-label { background: none; }
.dr-ui .ui-tile.ui-accent .ui-tile-label p { color: #333; }

.dr-ui .ui-tag { position: absolute; left: 16px; top: 14px; background: var(--ui-accent); color: var(--ui-on-accent); font-weight: 700;
  font-size: clamp(12px, 1.2vw, 15px); letter-spacing: 1px; padding: 2px 10px; text-transform: uppercase; z-index: 1; }

.dr-ui .ui-big { font-weight: 800; font-style: italic; font-size: clamp(40px, 7vw, 90px); line-height: 1; font-variant-numeric: tabular-nums; }
.dr-ui .ui-bar { height: 8px; background: var(--ui-line); }
.dr-ui .ui-bar > i { display: block; height: 100%; background: var(--ui-accent); }

.dr-ui .ui-dots { display: inline-flex; gap: 5px; vertical-align: middle; }
.dr-ui .ui-dot { width: 13px; height: 13px; border-radius: 50%; background: var(--ui-empty); }
.dr-ui .ui-dot.ui-gold { background: var(--ui-gold); }
.dr-ui .ui-dot.ui-silver { background: var(--ui-silver); }
.dr-ui .ui-dot.ui-bronze { background: var(--ui-bronze); }
.dr-ui .ui-count { font-variant-numeric: tabular-nums; color: var(--ui-muted); }
.dr-ui .ui-count b { color: var(--ui-text); }

.dr-ui .ui-plate { clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%); border: 0; padding: 10px 30px;
  font: inherit; font-style: italic; font-weight: 800; font-size: clamp(16px, 1.8vw, 22px); text-transform: uppercase;
  background: var(--ui-surface); color: var(--ui-text); min-height: 48px; }
.dr-ui .ui-plate.ui-primary { background: var(--ui-accent); color: var(--ui-on-accent); }

.dr-ui .ui-footer { display: flex; justify-content: space-between; gap: 16px; color: var(--ui-muted); font-weight: 700;
  font-size: clamp(14px, 1.6vw, 20px); text-transform: uppercase; letter-spacing: 1px; }
.dr-ui .ui-footer b { color: var(--ui-accent); }

.dr-ui .ui-scrim { position: absolute; inset: 0; background: #000b; display: flex; align-items: center; justify-content: center; z-index: 30; }
.dr-ui .ui-panel { background: var(--ui-surface); border-radius: 4px; padding: 24px; min-width: min(520px, 92%); max-width: 92%; }
.dr-ui .ui-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 56px; padding: 0 18px 0 23px;
  border: 0; width: 100%; font: inherit; font-weight: 700; font-size: clamp(16px, 1.6vw, 20px); text-transform: uppercase;
  background: transparent; color: var(--ui-text); position: relative; }
.dr-ui .ui-row.ui-focused { outline: none; background: var(--ui-raised); }
.dr-ui .ui-row.ui-focused::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--ui-accent); }

.dr-ui .ui-enter { animation: ui-enter 200ms ease-out both; }
@keyframes ui-enter { from { opacity: 0; transform: translateY(12px); } }
@media (prefers-reduced-motion: reduce) { .dr-ui .ui-enter, .dr-ui .ui-focused { animation: none; } }
`;
function al(e) {
	e.getElementById("dr-ui-css") || e.head.append(x("style", { id: "dr-ui-css" }, il));
}
// src/drift/garage/showroom.ts
function ol(e, t, n, r) {
	e.fillStyle = rl.bg, e.fillRect(0, 0, n, r);
	let i = e.createRadialGradient(n / 2, r / 2, 0, n / 2, r / 2, Math.max(n, r) * .6);
	i.addColorStop(0, t === "" ? rl.line : `rgba(${t}, 0.28)`), i.addColorStop(1, "rgba(16, 20, 28, 0)"), e.fillStyle = i, e.fillRect(0, 0, n, r);
}
var sl = {
	angle: .6,
	reach: 10,
	dark: 1,
	back: .3,
	down: .4
};
function cl(e, t, n = sl) {
	let { angle: r, reach: i, dark: a, back: o } = n, s = e.ownerDocument.defaultView?.devicePixelRatio ?? 1, c = e.clientWidth || e.width, l = e.clientHeight || e.height;
	e.width = Math.round(c * s), e.height = Math.round(l * s);
	let u = e.getContext("2d");
	if (u === null) return;
	let d = Mi(t);
	u.setTransform(s, 0, 0, s, 0, 0), ol(u, d.glow, c, l);
	let f = Math.min(c, l) / i;
	u.translate(c / 2, l * n.down), u.scale(f, f), u.rotate(-Math.PI / 2 + r), u.translate(-A.carLength * o, 0), Xc(u, d, 1 / f, a);
}
// src/drift/hub.ts
var ll = ["Drift", "Racers"], ul = "\n.ai-game--drift-racers.dr-in-hub > :not(.dr-hub) { display: none !important; }\n.ai-game--drift-racers .dr-hub { position: relative; width: 100%; aspect-ratio: 16 / 9; min-height: 420px; border-radius: 4px; overflow: hidden;\n  display: flex; flex-direction: column; gap: clamp(10px, 1.6vw, 20px); padding: clamp(14px, 3.1vw, 40px); padding-top: clamp(12px, 2vw, 26px); }\n.ai-game--drift-racers .dr-hub[hidden] { display: none; }\n.ai-game--drift-racers .dr-hub-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.7fr 1fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; }\n.ai-game--drift-racers .dr-hub-grid .ui-hero { grid-row: span 2; }\n.ai-game--drift-racers .dr-hub .ui-big { position: absolute; left: 20px; top: 10px; }\n.ai-game--drift-racers .dr-hub .dr-hub-bar { position: absolute; left: 20px; right: 20px; top: clamp(60px, 8vw, 104px); }\n.ai-game--drift-racers .dr-hub .dr-soon { opacity: 0.55; cursor: default; }\n.ai-game--drift-racers .dr-hub-grid .ui-tile:not(.ui-hero) .ui-tile-label p { font-size: clamp(13px, 1.2vw, 16px); }\n.ai-game--drift-racers .dr-hub .dr-plus { position: absolute; left: 20px; top: 8px; font-size: clamp(36px, 4.4vw, 56px); }\n.ai-game--drift-racers .dr-duo { position: absolute; left: 20px; right: 20px; top: 64px; display: flex; gap: 6px; }\n.ai-game--drift-racers .dr-duo span { flex: 1; background: #fff; color: #111; font-weight: 700; font-size: 15px; padding: 4px 8px; display: flex; justify-content: space-between; }\n.ai-game--drift-racers .dr-duo span:first-child { border-left: 5px solid var(--ui-p1); }\n.ai-game--drift-racers .dr-duo span:last-child { border-left: 5px solid var(--ui-p2); }\n.ai-game--drift-racers .dr-garage-art { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }\n@media (max-width: 760px) {\n  .ai-game--drift-racers .dr-hub { aspect-ratio: auto; }\n  .ai-game--drift-racers .dr-hub-grid { grid-template-columns: 1fr 1fr; grid-template-rows: auto; grid-auto-rows: 150px; }\n  .ai-game--drift-racers .dr-hub-grid .ui-hero { grid-column: span 2; grid-row: auto; aspect-ratio: 16 / 9; height: auto; }\n  .ai-game--drift-racers .dr-hub .ui-header > :not(.ui-title):not(.ui-header-end) { display: none; }\n}\n";
function dl(e, t, n, r = [], i) {
	return x("button", {
		type: "button",
		class: `ui-tile ui-enter ${e}`,
		"data-focus": ""
	}, ...r, ...i === void 0 ? [] : [x("span", { class: "ui-tag" }, i)], x("span", { class: "ui-tile-label" }, x("h2", {}, t), x("p", {}, n)));
}
function fl(e, t, n = []) {
	return x("div", {
		class: "ui-tile ui-enter dr-soon",
		"aria-disabled": "true"
	}, ...n, x("span", { class: "ui-tag" }, "Soon"), x("span", { class: "ui-tile-label" }, x("h2", {}, e), x("p", {}, t)));
}
function pl(e) {
	return e.slice(e.indexOf(":") + 1);
}
function ml(e, t) {
	let n = e.ownerDocument;
	al(n), n.getElementById("dr-hub-css") || n.head.append(x("style", { id: "dr-hub-css" }, ul));
	let r = x("span", {}), i = x("div", { class: "ui-header" }, x("h1", { class: "ui-title" }, `${ll[0]} `, x("em", {}, ll[1])), x("div", { class: "ui-header-end" }, r)), a = x("div", { class: "dr-hub-grid" }), o = x("div", { class: "ui-footer" }), s = x("section", {
		class: "dr-ui dr-hub",
		"aria-label": `${ll.join(" ")} menu`,
		hidden: ""
	}, i, a, o);
	e.prepend(s);
	let c, l = (e) => {
		let [t, n] = e === "pad" ? ["A", "B"] : ["Enter", "Esc"];
		o.replaceChildren(x("span", {}, x("b", {}, t), " Select"), e === "touch" ? x("span", {}) : x("span", {}, x("b", {}, n), " Back to the race")), o.hidden = e === "touch";
	};
	return {
		element: s,
		show: (i) => {
			let o = [
				i.medals.gold,
				i.medals.silver,
				i.medals.bronze
			], u = o.reduce((e, t) => e + t.won, 0), d = o.reduce((e, t) => e + t.total, 0), f = d === 0 ? 0 : Math.floor(100 * u / d);
			r.replaceChildren("Medals ", x("b", {}, String(u)), `/${d}`);
			let p = dl("ui-hero", `Race on ${i.continueOn.name}`, i.continueLine, [], "Continue"), m = dl("", "Drift", `On ${i.drift.name}`), h = dl("", "Medals", `${i.medals.gold.won} gold · ${i.medals.silver.won} silver · ${i.medals.bronze.won} bronze`, [x("span", { class: "ui-big" }, `${f}%`), x("span", { class: "ui-bar dr-hub-bar" }, x("i", { style: `width: ${f}%` }))]);
			h.title = `Gold ${Bi(i.medals.gold)}, silver ${Bi(i.medals.silver)}, bronze ${Bi(i.medals.bronze)}`;
			let g = dl("ui-accent", "Build a track", "Draw anything, share a link", [x("span", { class: "ui-big dr-plus" }, "+")]), _ = i.gallery.count > 0 ? dl("", "Gallery", `${i.gallery.count} picked ${i.gallery.count === 1 ? "level" : "levels"}`) : fl("Gallery", "Levels picked from players"), v = x("canvas", { class: "dr-garage-art" }), y = dl("", "Garage", "Paint, decals, underglow, lights", [v]), b = fl("Two player", "Split keys or a pad each", [x("span", { class: "dr-duo" }, x("span", {}, "You", x("b", {}, "1")), x("span", {}, "P2", x("b", {}, "2")))]), ee = [
				[p, "continue"],
				[m, "drift"],
				[h, "medals"],
				[g, "build"],
				[_, "gallery"],
				[y, "garage"]
			];
			for (let [e, n] of ee) e.addEventListener("click", () => t(n));
			let S = [
				p,
				m,
				h,
				g,
				_,
				y,
				b
			];
			S.forEach((e, t) => e.style.animationDelay = `${t * 40}ms`), a.replaceChildren(...S), e.classList.add("dr-in-hub"), s.hidden = !1;
			let te = [
				[p, i.continueOn],
				[m, i.drift],
				[_, i.gallery.first]
			];
			for (let [e, t] of te) {
				if (t === void 0 || e.classList.contains("dr-soon")) continue;
				let r = e.getBoundingClientRect();
				r.width > 0 && e.prepend(nl(n, t.key, t.track, t.lot, r.width, r.height));
			}
			cl(v, i.car, {
				angle: .5,
				reach: 9,
				dark: 1,
				back: .2,
				down: .32
			}), c?.destroy(), c = new ua(s, {
				onAction: (e) => {
					e === "back" && t("continue");
				},
				onDevice: l
			}), l(c.device);
		},
		hide: () => {
			c?.destroy(), c = void 0, s.hidden = !0, e.classList.remove("dr-in-hub");
		},
		visible: () => !s.hidden
	};
}
// src/drift/garage/kit.ts
var hl = {
	el: x,
	injectCss: s,
	drawShowroom: cl,
	FocusScope: ua,
	addUiCss: al,
	BEAMS: Oi,
	DECAL_NAMES: wi,
	DECALS: Ci,
	GLOWS: Ti,
	LAMP_NAMES: Di,
	LAMPS: Ei,
	PAINTS: Si
};
// src/drift/trophyBoard.ts
function gl(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return x("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, Lt(e), x("span", { class: "ag-sr-only" }, i));
}
function _l(e, t) {
	let n = x("p", { class: "dr-gold-line" }), r = x("table", { class: "dr-trophies" }), i = x("p", { class: "ag-muted" });
	return {
		element: ne("Trophies on this track", n, r, i, x("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps, and a win gives only the cup of the ghost that raced. When a ghost cannot finish a track and an easier one races in its place, it has no cup there, its square shows a dash and the silver does not need it. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Sand tracks and concrete lots are raced only in the dry, and only the rule driver races there, so each has one cup per condition and two silvers. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots, ice tracks, sand tracks and concrete lots. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = tr(a), c = t.has(or(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(gl(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = Qn(a), d = x("tr", {}, x("th", {}, ""), ...u.map((e) => x("th", {}, qn[e])), x("th", {}, "Silver")), f = s.map((n) => x("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, x("th", { scope: "row" }, n.label), ...u.map((r) => cr(a, n).includes(r) ? x("td", {
				class: "dr-off",
				title: `The ${qn[r].toLowerCase()} ghost goes off this track here, so it does not race and has no cup`
			}, "-") : x("td", {}, gl(e, t.has(ir(a, n, r)), "ghost", `${qn[r]}, ${n.label.toLowerCase()}`))), x("td", {}, gl(e, t.has(ar(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(x("thead", {}, d), x("tbody", {}, ...f));
			let p = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = p === 0 ? "" : `You hold gold trophies on ${p} ${p === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/snowfall.ts
var vl = {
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
function yl([e, t], n) {
	return e + (t - e) * n;
}
var bl = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += yl(vl.speed, t.depth) * e, t.x += vl.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / vl.area), vl.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: yl(vl.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = vl.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + yl(vl.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = yl(vl.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = yl(vl.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, xl = {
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
}, Sl = {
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
}, Cl = {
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
function wl(e, t) {
	return e === 1 ? t ? Sl.mud : Sl.dust : e === 2 ? Sl.grass : e === 3 ? Sl.frost : e === 4 ? Sl.snow : e === 5 || e === 6 ? Sl.sand : t ? Sl.spray : Sl.smoke;
}
var Tl = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-xl.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-Cl.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, xl.alpha], [r.ghost, xl.ghostAlpha]].forEach(([e, i], a) => {
			if (!Cn(e) || M(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = Ul((Hl(o) - xl.narrow) / (xl.broad - xl.narrow)), c = o.x - O.cgToRear * Math.cos(o.heading), l = o.y - O.cgToRear * Math.sin(o.heading), u = wl(dt(r.track, ke(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (xl.wide[e] - 1) * s;
			for (this.owed[a] += xl.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / xl.alpha * Cl.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > xl.most && this.puffs.splice(0, this.puffs.length - xl.most), this.specks.length > Cl.most && this.specks.splice(0, this.specks.length - Cl.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - O.cgToRear * i + e * (A.carWidth / 2) * c, f = r.y - O.cgToRear * a + e * (A.carWidth / 2) * l;
			for (let e = 0; e < Cl.per; e++) {
				let e = Wl(Cl.throw) * n, r = Wl(Cl.back), p = (Math.random() - .5) * 2 * Cl.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: Cl.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: Cl.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: Wl(Cl.life),
					r: Wl(Cl.radius)
				});
			}
		}
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - O.cgToRear * a - e * (A.carWidth / 2) * o + l(),
				y: i.y - O.cgToRear * o + e * (A.carWidth / 2) * a + l(),
				vx: xl.carry * s + l(),
				vy: xl.carry * c + l(),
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
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, Cl.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (xl.from + (t.kick.to - xl.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, El = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, Dl = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * El.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * El.slant) - i * El.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * El.slant) - t * El.slant,
			y: Math.random() * t,
			speed: Wl(El.speed),
			length: Wl(El.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = El.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / El.area), El.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * El.slant, t.y - t.length);
			e.strokeStyle = El.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, Ol = {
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
}, kl = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < Ol.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < Ol.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && M(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = gt(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - O.cgToRear * c, d = s.y - O.cgToRear * l, f = o < 2 ? Ol.x1 : Ml(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? Ol.quiet : Ol.bright,
			start: !this.was
		}), this.was = !0, this.points.length > Ol.mostPoints && this.points.splice(0, this.points.length - Ol.mostPoints), !(o < 2)) {
			for (this.owed += Ol.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = Wl(Ol.sparkSpeed);
				this.sparks.push({
					x: u - e * (A.carWidth / 2) * l,
					y: d + e * (A.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > Ol.mostSparks && this.sparks.splice(0, this.sparks.length - Ol.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(Ol.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / Ol.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / Ol.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, Al = {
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
}, jl = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Al.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? gt(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: Ml(a),
			size: Al.font + Al.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Al.leastEarned && this.pops.push({
				text: `-${Gn(e)}`,
				colour: Al.earned,
				size: Al.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		Pl(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (pt.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Al.pulse * this.time);
		Nl(e, t, Ml(this.level), Al.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function Ml(e) {
	return Al.colours[Math.min(e - 2, Al.colours.length - 1)];
}
function Nl(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - Al.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function Pl(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / Al.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : hr(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : Al.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var Fl = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, Il = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Al.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!Cn(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - O.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= Fl.gap && (this.pops.push({
			text: "Switch!",
			colour: Fl.colour,
			size: Al.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		Pl(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= Fl.pulse || Nl(e, t, Fl.colour, Fl.glow * (1 - this.since / Fl.pulse));
	}
	clear() {
		this.side = 0, this.since = 1e400, this.pops = [];
	}
}, Z = {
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
}, Ll = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = M(r.you, r.laps) === "racing" && r.started;
		this.slip = Hl(i);
		let o = n.driftMode && a && this.slip > Z.shows ? 1 : 0, s = e / Z.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				O.driftStart,
				Z.colours.grip
			],
			[
				O.driftStart,
				O.driftFull,
				Z.colours.building
			],
			[
				O.driftFull,
				O.driftHold,
				Z.colours.sweet
			],
			[
				O.driftHold,
				O.driftSpin,
				Z.colours.building
			],
			[
				O.driftSpin,
				Z.most,
				Z.colours.spinning
			]
		], r = (e) => (Z.from - (Z.from - Z.to) * Math.min(e / Z.most, 1)) * Math.PI / 180, i = Math.min(this.slip, Z.most), [, , a] = n.find(([e, t]) => i >= e && i < t) ?? n[n.length - 1];
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt", e.globalAlpha = this.alpha, e.lineWidth = Z.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, Z.radius, r(0), r(Z.most), !0), e.stroke(), e.lineWidth = Z.width;
		for (let [t, i, a] of n) e.globalAlpha = this.alpha * .35, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, Z.radius, r(t), r(i), !0), e.stroke();
		e.globalAlpha = this.alpha, e.strokeStyle = a, e.beginPath(), e.arc(0, 0, Z.radius, r(0), r(i), !0), e.stroke(), e.fillStyle = "#ffffff", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2, e.beginPath(), e.arc(Z.radius * Math.cos(r(i)), Z.radius * Math.sin(r(i)), 4, 0, 2 * Math.PI), e.fill(), e.stroke(), e.restore();
	}
	clear() {
		this.alpha = 0, this.slip = 0;
	}
}, Rl = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, zl = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && M(r.you, r.laps) === "racing", o = e / Z.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = gt(i.run), this.share = i.run * O.dt % pt.stepSeconds / pt.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = pt.most - 1, r = Rl.from * Math.PI / 180, i = (Rl.to - Rl.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + Rl.gap / 2, o = r + i * (t + 1) / n - Rl.gap / 2, s = Ml(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = Z.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, Z.radius, a, o), e.stroke(), e.lineWidth = Z.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : Rl.dim), e.beginPath(), e.arc(0, 0, Z.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = Rl.glow, e.beginPath(), e.arc(0, 0, Z.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, Bl = {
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
}, Vl = class {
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
				for (let e = 0; e < Bl.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < Bl.last && this.untilLaunch <= 0 && (this.untilLaunch = Wl(Bl.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += Bl.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > Bl.most && this.pieces.splice(0, this.pieces.length - Bl.most);
		}
	}
	colour() {
		return Bl.colours[Math.floor(Math.random() * Bl.colours.length)];
	}
	confetto(e, t) {
		let n = Wl(Bl.fall);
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
		for (let r = 0; r < Bl.sparks; r++) {
			let i = 2 * Math.PI * r / Bl.sparks + Math.random() * .2, a = Wl(Bl.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: Bl.sparkLife * (.7 + .3 * Math.random()),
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
function Hl(e) {
	return Math.abs(Math.atan2(e.vy - O.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), O.minSlipSpeed)));
}
function Ul(e) {
	return Math.min(Math.max(e, 0), 1);
}
function Wl([e, t]) {
	return e + Math.random() * (t - e);
}
var Gl = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, Kl = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Gl.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || M(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > Gl.look || Math.abs(r) > Gl.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - A.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - A.carWidth / 2, 0), u = Math.hypot(c, l);
			u < Gl.near ? this.close.add(e) : u > Gl.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < Gl.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: Gl.colour,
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
				let r = n.age / Gl.life, [i, a] = this.calm ? [1, 1] : hr(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, ql = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, Jl = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${Gn(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? ql.ahead : ql.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= ql.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / ql.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : hr(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${ql.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, Yl = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, Xl = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - Yl.from) / (Yl.full - Yl.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / Yl.ease, 1);
		for (let t of this.streaks) t.along -= Yl.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - Yl.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - Yl.linesFrom) / (1 - Yl.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: Yl.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = Yl.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: Wl(Yl.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, Q = {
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
}, Zl = { count: 0 }, Ql = class {
	constructor() {
		_(this, "wait", $l()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= Q.life && (this.age = void 0)), !n.wet || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < Q.again ? Wl(Q.soon) : $l(), this.age = 0, this.bolts = eu(), Zl.count += 1));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / Q.life, i = this.age < Q.flicker ? 1 : this.age < 2 * Q.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = Q.flash * i, e.fillStyle = Q.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = Q.colour, e.shadowColor = Q.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = Q.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = $l();
	}
};
function $l() {
	return Q.least + -Math.log(1 - Math.random()) * (Q.mean - Q.least);
}
function eu() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= Q.steps; r++) e.push([t, n * r / Q.steps]), t += (Math.random() - .5) * 2 * Q.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * (Q.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * Q.swing, i += n / Q.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function tu() {
	return [
		new kl(),
		new ja(),
		new Tl(),
		new Dl(),
		new Ql(),
		new bl(),
		new Kl(),
		new Ll(),
		new zl(),
		new jl(),
		new Il(),
		new Vl()
	];
}
// src/drift/countdown.ts
var $ = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, nu = $.light * $.lights, ru = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? nu + $.after : 0 : Math.min(this.age + e, nu + $.after) : void 0;
	}
	lights() {
		return this.age === void 0 || this.age >= nu + $.after ? 0 : this.age >= nu ? $.lights + 1 : Math.floor(this.age / $.light) + 1;
	}
	holding() {
		return this.age === void 0 || this.age < nu;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= nu + $.after) return;
		let n = this.age, r = n >= nu, i = r ? 1 - (n - nu) / $.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = $.lights * 2 * 11 + ($.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = $.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < $.lights; t++) {
			let i = r || n >= t * $.light;
			e.fillStyle = r ? $.green : i ? $.red : $.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - nu : n % $.light, u = r ? "GO!" : String($.lights - Math.floor(n / $.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : hr(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? $.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
};
// src/drift/audio/heard.ts
function iu(e, t) {
	return e.ice ? "ice" : e.floor === "sand" ? "sand" : e.floor === "concrete" ? "garage" : e.apron > 0 ? "harbour" : t.startsWith("circuit:") || t.startsWith("dirt:") ? "crowd" : "country";
}
var au = [
	"asphalt",
	"dirt",
	"grass",
	"ice",
	"snow",
	"sand",
	"softSand",
	"concrete"
];
function ou(e, t, n, r) {
	let { session: i } = e, a = i.you, o = M(a, i.laps), s = i.started && o === "racing", [, , c, l] = be(a.car), u = dt(i.track, ke(i.track, c, l, a.sample));
	return {
		racing: s,
		paused: n === 0,
		speed: Math.hypot(a.car.vx, a.car.vy),
		throttle: s ? Math.max(t.throttle, 0) : 0,
		slip: Math.atan2(a.car.vy, Math.max(Math.abs(a.car.vx), 1)),
		ground: au[u] ?? "asphalt",
		wet: e.wet,
		lights: r.lights,
		cones: Dn(i.yourCones),
		level: e.driftMode && i.yourDrift.run > 0 ? gt(i.yourDrift.run) : 0,
		finished: o === "finished",
		out: o === "disqualified",
		won: e.won,
		lost: e.lost,
		shown: e.shown,
		medals: r.medals,
		place: iu(i.track, r.track),
		strikes: Zl.count
	};
}
// src/drift/audio/sounds.ts
var su = class {
	constructor(e, t, n) {
		_(this, "speaker", void 0), _(this, "controls", void 0), _(this, "overlay", void 0), _(this, "player", void 0), _(this, "loading", !1), _(this, "stopped", !1), this.speaker = e, this.controls = t, this.overlay = n, e.onClick(() => {
			let t = e.live();
			t !== void 0 && this.player?.cue(t, { kind: "click" });
		});
	}
	advance(e, t, n) {
		let r = this.speaker.live();
		r !== void 0 && this.player === void 0 && this.load(), this.player?.play(r, ou(n, this.controls(), e, this.overlay()));
	}
	clear() {}
	stop() {
		this.stopped = !0, this.player?.stop();
	}
	load() {
		this.loading || (this.loading = !0, import("./chunks/play-N2_2RIpx.js").then(({ createPlayer: e }) => {
			this.stopped || (this.player = e());
		}).catch(() => {
			this.loading = !1;
		}));
	}
}, cu = "drift-racers:sound", lu = {
	master: .8,
	engine: .32,
	tyres: .5,
	cues: .6,
	place: .35,
	music: .3
}, uu = .15, du = 2, fu = class {
	constructor(e, t) {
		_(this, "view", void 0), _(this, "storage", void 0), _(this, "graph", void 0), _(this, "wanted", void 0), _(this, "listeners", []), _(this, "clicker", void 0), this.view = e, this.storage = t, this.wanted = t?.getItem(cu) === "on";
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
			e ? this.storage?.setItem(cu, "on") : this.storage?.removeItem(cu);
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
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(lu.master, t, uu / 3), e.ctx.state === "suspended" && e.ctx.resume().catch(() => void 0);
	}
	close() {
		this.graph?.ctx.close().catch(() => void 0), this.graph = void 0;
	}
	sleep() {
		let e = this.graph;
		if (e === void 0) return;
		let t = e.ctx.currentTime;
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(0, t, uu / 3), this.view.setTimeout(() => {
			this.wanted || e.ctx.suspend().catch(() => void 0);
		}, uu * 1e3 * 2);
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
			return t.gain.value = lu[e], t.connect(r), t;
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
			noise: pu(n)
		}, this.graph;
	}
};
function pu(e) {
	let t = e.createBuffer(1, Math.round(e.sampleRate * du), e.sampleRate), n = t.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return t;
}
// src/drift/view.ts
var mu = "drift-racers", hu = [
	.25,
	.5,
	1,
	2,
	4
], gu = 40, _u = 560, vu = 3, yu = 4, bu = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, xu = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Glide School is one straight into one bend to practise on: get up to speed, start the swing about 15 m before the bend, hold the countersteer round it and cross the finish line after it. Hairpin School adds a second bend: a turn all the way back on itself to the left, then a quarter turn to the right, so you catch one slide and swing into the next. The practice courses after it get a little narrower and tighter each time, with more bends and quicker switches of side, up to Final Exam, which is nearly as tight as the full ice tracks.", Su = `On a sand track the tyres hold about ${Math.round(100 * st.sand.grip)}% of what they hold on asphalt and the sand drags at the car all the time, so lifting off slows you hard and a big slide digs the tyres in and costs speed, and the fast way round is to keep the gas on and take wide, round lines with small slides. Soft sand past the edge is far heavier still, sand tracks are always dry since rain only packs sand harder, and the rule driver is the only ghost here.`, Cu = `A concrete lot is the polished floor of a parking garage, where the tyres hold about ${Math.round(100 * st.concrete.grip)}% of what they hold on asphalt but the car rolls just as freely, so the back steps out at lower speeds, slides go on for longer and a hard launch spins the wheels. Concrete lots are always dry, since a wet polished floor is close to ice, and the rule driver is the only ghost here.`, wu = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${j.penalty} s to your result and going more than ${j.apron} m past them puts you out.`, Tu = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n/* A picker's label stays on the same line as its drop-down when the row wraps on a phone. */\n.ai-game--drift-racers .dr-pick { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }\n";
function Eu(e) {
	return !Du(e) && e?.course !== !0 && e?.built !== !0;
}
function Du(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function Ou(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function ku(e) {
	return {
		dirt: "dirt",
		ice: "ice",
		sand: "sand",
		concrete: "concrete",
		lots: "lot"
	}[e] ?? "asphalt";
}
function Au() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, t = Ue(), n = Ze(), r = (n) => t.filter((e) => e.kind === n).map(({ name: t, level: r, track: i }) => ({
		id: `${n}:${t}`,
		label: `${t} (${e[r].toLowerCase()})`,
		track: i
	}));
	return [
		{
			id: "roads",
			title: "Roads",
			tracks: [...Be().map(({ name: t, level: n, track: r }) => ({
				id: `made:${t}`,
				label: `${t} (${e[n].toLowerCase()})`,
				track: r
			})), ...r("road")]
		},
		{
			id: "circuits",
			title: "Race circuits",
			tracks: r("circuit")
		},
		{
			id: "dirt",
			title: "Dirt tracks",
			tracks: r("dirt")
		},
		{
			id: "lots",
			title: "Cone lots",
			tracks: [{
				id: "lot:random",
				label: "Random lot",
				randomLot: !0
			}, ...n.filter((e) => e.track.floor === "").map((e) => ({
				id: `lot:${e.name}`,
				label: e.name,
				track: e.track,
				lot: e
			}))]
		},
		{
			id: "ice",
			title: "Ice tracks",
			tracks: [...Ke().map(({ name: e, track: t }) => ({
				id: `course:${e}`,
				label: `${e} (practice)`,
				track: t,
				ice: !0,
				course: !0
			})), ...Ge().map(({ name: e, track: t }) => ({
				id: `ice:${e}`,
				label: e,
				track: t,
				ice: !0
			}))]
		},
		{
			id: "sand",
			title: "Sand tracks",
			tracks: r("sand").map((e) => ({
				...e,
				floor: "sand"
			}))
		},
		{
			id: "concrete",
			title: "Concrete lots",
			tracks: n.filter((e) => e.track.floor === "concrete").map((e) => ({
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
			tracks: Object.keys(Fe).map((t) => ({
				id: `level:${t}`,
				label: e[t],
				level: t
			}))
		}
	];
}
function ju() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Mu(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: ze(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Nu(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: ot(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function Pu(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, mu, Tu + ie);
	let i = oe(e, mu);
	e.dataset.version = "1cceaa5";
	let a = Au(), o = new si(mu, Nt(r)), c = ni(r.location?.hash ?? "", o), l = o.choices();
	a.push({
		...ci,
		tracks: ui()
	}), l.length > 0 && a.push({
		...ri,
		tracks: l
	});
	let u = a.flatMap((e) => e.tracks), d = (e) => a.find((t) => t.tracks.includes(e)), f = u.find((e) => e.id === c.id) ?? a[0].tracks[0], m = 0, h, g = !1, _ = !1, v = 1, y = "ppo", b = {}, ee = !1, te = new Ii(mu, Nt(r)), w = te.get().camera, T = w === "auto" ? void 0 : w === "whole", ce = Mi(te.get().car), E = !1, le = 1, ue = Hn(), D = {
		pause: !1,
		reset: !1
	}, de = () => {
		let e = _i(r, 0);
		return (e && gi(e)) ?? Un(ue);
	}, k = xn(f.track, 1), fe = {
		track: f.id,
		seed: 0,
		wet: !1,
		drift: !1,
		laps: 1
	}, pe, me = "1cceaa5", he = () => {
		pe = xi(k, fe, me) ?? pe;
	}, ge = bi(n, () => xi(k, fe, me) ?? pe), _e = Lc(k.track), ve = new gr(), ye = new ru(), be = new Xl(), xe = new Jl(), Se = new Er(), A = [
		be,
		...tu(),
		xe,
		ve,
		Se,
		ye
	], Ce = {
		best: void 0,
		bestHalf: void 0,
		half: void 0,
		finished: !1
	}, we = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, Te, Ee = 0, De = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), Oe = new fu(r, De), ke = new su(Oe, de, () => ({
		lights: ye.lights(),
		medals: Se.landed(),
		track: f.id
	}));
	A.push(ke);
	let Ae = (e, t = "best") => {
		let n = Number(De?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, je = (e, t, n = "best") => {
		try {
			De?.setItem(`${mu}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, Me = () => Number(De?.getItem("drift-racers:runs") ?? 0) || 0, Ne = Me(), Pe, Fe = () => {
		if (Pe !== k && k.started) {
			Pe = k, Ne = Me();
			try {
				De?.setItem(`${mu}:runs`, String(Ne + 1));
			} catch {}
		}
	}, Ie = () => Ne >= vu ? 0 : Math.min(Math.max(yu - Mn(k), 0), 1), Le = !1, Re = "", ze = y, Be = new Pt(mu, Nt(r));
	Be.forget(er), Be.forget(ur);
	let Ve = _l(n, Be), He = ta(n, Be, a.map((e) => {
		let t = e.tracks.filter(Eu), n = t.find((e) => e.track !== void 0)?.track;
		return {
			title: e.title,
			tracks: t.map((e) => e.id),
			outline: n && {
				x: n.centreX,
				y: n.centreY
			},
			surface: ku(e.id)
		};
	})), Ue = x("p", { class: "dr-trophy" }), We = x("p", { class: "dr-trophy" }), Ge = x("select", {
		id: C("dr-type"),
		class: "ag-select"
	});
	for (let e of a) Ge.append(x("option", { value: e.id }, e.title));
	let Ke = x("select", {
		id: C("dr-track"),
		class: "ag-select"
	}), qe = /* @__PURE__ */ new Map(), Je = (e) => {
		Ke.replaceChildren(...e.tracks.map((e) => x("option", {
			value: e.id,
			"data-label": e.label
		}, e.label)));
	};
	Ge.value = d(f).id, Je(d(f)), Ke.value = f.id;
	let Ye = ae(Ge, C("dr-type-pick")), Xe = ae(Ke, C("dr-track-pick")), Ze = S("Menu", () => Xn()), Qe = S("New track", () => {
		m = ju(), Ht();
	}), $e = S("Build a level", async () => {
		let e = f.made;
		$e.disabled = !0;
		try {
			let { openBuilder: t } = await import("./chunks/editor-D85oFzVA.js");
			t(n, di, {
				testDrive: (t) => Zt(t, e),
				close: Vt
			}, e);
		} catch {
			We.textContent = "The level builder could not be loaded. Check the connection and try again.";
		} finally {
			$e.disabled = !1;
		}
	}), et = x("span", { class: "ag-muted ag-numbers" }), tt = x("span", { class: "ag-muted ag-numbers" }), nt = S("Wet track", () => {
		g = !g, Ht(!1);
	}, { "aria-pressed": "false" }), rt = S("Drift mode", () => {
		_ = !_, Kt(), Ht(!1);
	}, { "aria-pressed": "false" }), it = S("Sound", () => Oe.setOn(!Oe.on), { "aria-pressed": String(Oe.on) });
	Oe.onChange(() => it.setAttribute("aria-pressed", String(Oe.on)));
	let at = async (e) => {
		ot.disabled = !0;
		try {
			let { openGarage: t } = await import("./chunks/screen-C7LzE0JM.js");
			k.started && Xt(!0), t(n, hl, te.get().car, {
				change: (e) => {
					te.set({ car: e }), ce = Mi(e);
				},
				close: e
			});
		} catch {
			We.textContent = "The garage could not be loaded. Check the connection and try again.", e();
		} finally {
			ot.disabled = !1;
		}
	}, ot = S("Garage", () => void at(Vt)), st = S("Reset", () => Yt(), { class: "ag-button ag-primary" }), ct = C("dr-laps"), lt = x("select", {
		id: ct,
		class: "ag-select"
	});
	for (let e of hn) lt.append(x("option", { value: String(e) }, String(e)));
	lt.value = "1";
	let ut = C("dr-ghost"), dt = x("select", {
		id: ut,
		class: "ag-select"
	});
	for (let e of Kn) dt.append(x("option", {
		value: e,
		"data-label": qn[e]
	}, qn[e]));
	dt.value = y, i.top.append(x("div", { class: "ag-row" }, x("span", { class: "dr-pick" }, x("label", {
		for: Ye.id,
		class: "ag-muted"
	}, "Type"), Ye.element), x("span", { class: "dr-pick" }, x("label", {
		for: Xe.id,
		class: "ag-muted"
	}, "Track"), Xe.element), Ze, Qe, $e, et, tt), x("div", { class: "ag-row" }, x("label", {
		for: ut,
		class: "ag-muted"
	}, "Ghost"), dt, x("label", {
		for: ct,
		class: "ag-muted"
	}, "Laps"), lt, nt, rt, it, ot, st));
	let ft = x("strong", {}, "None yet"), pt = x("span", {}, "Your best on this track"), mt = x("strong", {}, ""), ht = "", _t = x("span", {}, "The ghost's lap"), vt = x("div", { class: "ag-stats dr-times" }, x("div", { class: "ag-stat" }, ft, pt), x("div", { class: "ag-stat" }, mt, _t)), yt = x("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), bt = yt.getContext("2d");
	if (bt === null) throw Error("This browser cannot draw on a canvas.");
	let xt = S("Pause", () => Xt(!E), { "aria-pressed": "false" }), St = S("Step", () => {
		k.started = !0, jn(k, de()), wn(0, O.dt);
	}), Ct = C("dr-speed"), wt = x("select", {
		id: Ct,
		class: "ag-select"
	});
	for (let e of hu) wt.append(x("option", { value: String(e) }, `${e}x`));
	wt.value = "1";
	let Tt = S("Follow car", () => {
		T = !(T ?? Tn()), te.set({ camera: T ? "whole" : "follow" }), Tt.setAttribute("aria-pressed", String(!T)), Vt();
	}, { "aria-pressed": "false" }), Dt = (e, t, n) => {
		let r = x("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), ue = {
				...ue,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (k.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, Ot = x("div", { class: "dr-pads" }, x("div", { class: "ag-row" }, Dt("◀", "left", "Steer left"), Dt("▶", "right", "Steer right")), x("div", { class: "ag-row" }, Dt("Brake", "brake", "Brake"), Dt("Slide", "handbrake", "Handbrake"), Dt("Gas", "gas", "Gas"))), kt = x("p", { class: "ag-muted" }, x("span", { class: "ag-keys-only" }, "You drive the car you painted in the garage and the ghost is the pale blue see-through one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset, P to pause and M to turn the sound on or off. A game controller works too: steer with the left stick, the right trigger is the gas, the left trigger brakes, and A pulls the handbrake. Start pauses and Select resets.", " ", wu, " ", xu, " ", Su, " ", Cu), x("span", { class: "ag-touch-only" }, "You drive the car you painted in the garage and the ghost is the pale blue see-through one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", wu, " ", xu, " ", Su, " ", Cu));
	i.stage.append(vt, yt, Ot, x("div", { class: "ag-row" }, xt, St, x("label", {
		for: Ct,
		class: "ag-muted"
	}, "Speed"), wt, Tt, ge.element), kt);
	let jt = x("p", {
		class: "ag-status",
		role: "status"
	}), Mt = {
		you: x("tr"),
		ghost: x("tr")
	}, Ft = x("tr"), It = x("table", { class: "dr-table" }, x("thead", {}, Ft), x("tbody", {}, Mt.you, Mt.ghost)), Lt = x("p", { class: "ag-muted ag-numbers" }), Rt = x("p", { class: "ag-muted ag-numbers" }), zt = x("p", { class: "ag-muted" });
	i.side.append(ne("Race", It, jt, We, Ue, Lt, Rt), ne("The ghosts", x("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), x("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), x("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), zt, x("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), Ve.element, He.element);
	function Bt() {
		return `${f.id}:${m}:${g ? "wet" : "dry"}${_ ? ":drift" : ""}${v > 1 ? `:laps${v}` : ""}`;
	}
	function Vt() {
		yt.focus({ preventScroll: !0 });
	}
	function Ht(e = !0, t = !0) {
		f = u.find((e) => e.id === Ke.value) ?? f, An(f);
		let n;
		if (f.randomLot === !0) {
			if (e || m === 0 || h === void 0) {
				let e = Nu(m === 0 ? ju() : m);
				m = e.seed, h = e.lot;
			}
			n = h.track, et.textContent = `Lot ${m}`;
		} else if (f.level !== void 0) {
			if (h = void 0, e || m === 0) {
				let e = Mu(f.level, m === 0 ? ju() : m);
				m = e.seed, n = e.track;
			} else n = k.track;
			et.textContent = `Track ${m}`;
		} else m = 0, h = f.lot, n = f.track, et.textContent = "";
		Qe.disabled = !Du(f), $e.textContent = f.built === !0 ? "Edit this level" : "Build a level", f.ice === !0 && (g = !1, _ && (_ = !1, Kt())), f.floor !== void 0 && (g = !1), nt.disabled = f.ice === !0 || f.floor !== void 0, rt.disabled = f.ice === !0, nt.setAttribute("aria-pressed", String(g)), rt.setAttribute("aria-pressed", String(_)), lt.disabled = f.course === !0, f.course === !0 && (v = 1, lt.value = "1");
		let r = v > 1 ? ` over ${v} laps` : "";
		pt.textContent = _ ? `Your best drift score${r}` : v > 1 ? `Your best${r}` : "Your best on this track", _t.textContent = _ ? `The ghost's drift score${r}` : v > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = g ? gn : 1, a = f.floor !== void 0, o = Yn(n, i, _, a ? "rule" : y, b, v, h);
		he(), k = xn(n, i, o.driver, v, h), fe = {
			track: f.id,
			seed: m,
			wet: g,
			drift: _,
			laps: v
		}, _e = Lc(n, h, f.id.split(":")[1] ?? ""), qt();
		let s = Vn(n);
		tt.textContent = h === void 0 ? n.ice ? "100% ice" : n.floor === "sand" ? "100% sand" : s.dirt === 0 ? "100% road" : s.road === 0 ? "100% dirt" : `${s.road}% road, ${s.dirt}% dirt` : `${h.conesX.length} cones on ${n.floor === "concrete" ? "polished concrete" : "asphalt"}`, ht = o.lap === void 0 ? "Does not finish" : Gn(o.lap), zt.textContent = a ? `No learned ghost has been trained on ${f.floor === "sand" ? "sand" : "polished concrete"} yet, so the rule driver is the only ghost here and has the only cup in each condition.` : Gt(o.name), ze = o.name;
		for (let e of dt.options) e.hidden = a && e.value !== "rule", e.disabled = e.hidden;
		dt.value = a ? "rule" : y, Wt(), Le = !1, Re = "", Ue.textContent = "", t && Vt();
	}
	function Ut() {
		return rr(f.id, !Eu(f));
	}
	function Wt() {
		let e = Ut(), t = nr(g, _);
		Ve.element.hidden = e === void 0, e !== void 0 && Ve.show(e, t), He.refresh();
		let n = (e) => e ? " 🏆" : "";
		for (let r of dt.options) {
			let i = e !== void 0 && Be.has(ir(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of Ke.options) Eu(u.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(Be.has(or(e.value))));
		Ye.sync(), Xe.sync();
	}
	function Gt(e) {
		if (e === y) return "";
		let t = `so the ${bu[e]} races instead`;
		return ee ? `The learned ghosts could not be loaded, ${t}.` : Jn(y, _).every((e) => b[e] === void 0) ? `The ${bu[y]} is still loading, ${t} for now.` : `The ${bu[y]} goes off on this track, ${t}.`;
	}
	function Kt() {
		for (let e of Kn.slice(Kn.indexOf(y)).flatMap((e) => Jn(e, _))) b[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => At(Et(e, i), r.hold ?? 1));
		}).then((t) => {
			b[e] = t, k.started || Ht(!1, !1);
		}).catch(() => {
			ee = !0, k.started || Ht(!1, !1);
		});
	}
	function qt() {
		for (let e of A) e.clear();
		Te = void 0;
		let e = Bt();
		Ce = {
			best: Ae(e),
			bestHalf: Ae(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function Jt() {
		Ce.half === void 0 && Pn(k, k.you) >= .5 && M(k.you, k.laps) === "racing" && (Ce.half = k.you.steps * O.dt, Ce.bestHalf !== void 0 && xe.show("Halfway", Ce.half - Ce.bestHalf));
		let e = Ln(k, _);
		e === void 0 || Ce.finished || (Ce.finished = !0, Ce.best !== void 0 && xe.show(_ ? "Drift score" : "Finish", e - Ce.best), Ce.half !== void 0 && e < (Ce.best ?? 1e400) && je(Bt(), Ce.half, "split"));
	}
	function Yt() {
		he(), k = xn(k.track, k.grip, k.ghostDriver, k.laps, k.lot), qt(), Le = !1, Re = "", Ue.textContent = "", Vt();
	}
	function Xt(e) {
		E = e, xt.textContent = E ? "Resume" : "Pause", xt.setAttribute("aria-pressed", String(E)), St.disabled = !E;
	}
	function Zt(e, t) {
		let n = o.add(e, t), r = a.find((e) => e.id === ri.id);
		r === void 0 && (r = {
			...ri,
			tracks: []
		}, a.push(r), Ge.append(x("option", { value: r.id }, r.title))), r.tracks = o.choices(), u = a.flatMap((e) => e.tracks), Ge.value = r.id, Je(r), Ke.value = n, Qt();
	}
	function Qt() {
		m = 0;
		let e = Ou(f);
		Ou(u.find((e) => e.id === Ke.value)) && !e && !_ && (_ = !0, Kt()), Ht(), qe.set(d(f).id, f.id);
	}
	Ke.addEventListener("change", Qt), Ge.addEventListener("change", () => {
		let e = a.find((e) => e.id === Ge.value);
		Je(e), Ke.value = qe.get(e.id) ?? e.tracks[0].id, Qt();
	}), lt.addEventListener("change", () => {
		v = Number(lt.value), Ht(!1);
	}), dt.addEventListener("change", () => {
		y = dt.value, Kt(), Ht(!1);
	}), wt.addEventListener("change", () => {
		le = Number(wt.value), Vt();
	});
	function $t(e, t, n, r, i, a) {
		let o = M(r, k.laps), s = In(r, i, _, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : k.laps > 1 ? `Lap ${Fn(k, r)} of ${k.laps}` : `${Math.floor(100 * Pn(k, r))}%`, l = Gn(s === void 0 ? Math.min(r.steps * O.dt, 180 * k.laps) : s);
		e.replaceChildren(x("td", {}, x("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), x("td", o === "disqualified" ? { class: "dr-out" } : {}, c), x("td", {}, l), ...k.lot === void 0 ? [] : [x("td", {}, String(a))]);
	}
	function en() {
		let e = M(k.you, k.laps), t = M(k.ghost, k.laps), n = Ln(k, _), r = Rn(k, _);
		if (e === "disqualified" && k.lot !== void 0) return `You are out because all four wheels went more than ${j.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Gn(e)}.` : n > r ? `The ghost beat you by ${Gn(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n !== void 0 && zn(k, _) ? "You crossed the line first, so you beat the ghost." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function tn() {
		mt.textContent = Sn(k) ? ht : "Hidden", Tt.setAttribute("aria-pressed", String(!(T ?? Tn()))), Ft.replaceChildren(x("th", {}, "Car"), x("th", {}, "Lap"), x("th", {}, "Time"), ...k.lot === void 0 ? [] : [x("th", {}, "Cones")]), $t(Mt.you, "You", "#e0a43a", k.you, k.yourDrift, Dn(k.yourCones)), $t(Mt.ghost, "Ghost", "#8fb5e4", k.ghost, k.ghostDrift, Dn(k.ghostCones));
		let e = en();
		jt.textContent = e;
		let t = M(k.you, k.laps);
		jt.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Ln(k, _), r = Bt();
		n !== void 0 && !Le && (Ae(r) ?? 1e400) > n && (je(r, n), Le = !0, i.live.textContent = `New best ${_ ? "drift score" : "lap"} of ${Gn(n)}.`);
		let a = Gn(k.driftSteps * O.dt), o = Gn(k.longestRun * O.dt), s = Dn(k.yourCones);
		Rt.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${Gn(s * j.penalty)} to your ${_ ? "drift score" : "time"}.`, Lt.textContent = k.driftSteps === 0 ? "" : _ ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${Gn(k.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${k.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = Ae(r);
		ft.textContent = c === void 0 ? "None yet" : Gn(c), ft.classList.toggle("dr-new", Le), e !== Re && (Re = e, e !== "" && (i.live.textContent = e)), nn(e);
	}
	function nn(e) {
		let t = Ut();
		if (t === void 0) return;
		let n = sr(zn(k, _), ze);
		if (n.length === 0) return;
		let r = nr(g, _), a = dr(Be, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${bu[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), Ue.textContent = s, i.live.textContent = `${e} ${s}`, Se.show(rn(t, r, a)), Wt();
	}
	function rn(e, t, n) {
		let r = lr(e, t), i = r.filter((n) => Be.has(ir(e, t, n))).length, a = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${i} of ${r.length} ${r.length === 1 ? "cup" : "cups"}`
		}];
		if (n.silver) {
			let t = tr(e), n = t.filter((t) => Be.has(ar(e, t))).length;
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
	function an() {
		let e = k.yourDrift, t = e.run > 0 ? [`Drift ${Gn(e.run * O.dt)}${_ ? ` x${gt(e.run)}` : ""}`] : [];
		return _ && e.bonus >= .05 ? [...t, `-${Gn(e.bonus)}`] : t;
	}
	function on() {
		let e = Dn(k.yourCones);
		return k.lot !== void 0 && e > 0 ? [`Cones ${e} +${Gn(e * j.penalty)}`] : [];
	}
	function sn() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return k.started ? E ? "Paused" : k.you.disqualified ? "You are out, so press Reset to race again" : Sn(k) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function cn() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let ln = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !cn() || (Oe.wake(), On.visible())) return;
		if (e.code === "Escape" && !e.repeat) {
			e.preventDefault(), Xn();
			return;
		}
		let t = Wn(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Yt()) : e.code === "KeyM" && !e.repeat ? (e.preventDefault(), Oe.setOn(!Oe.on)) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Xt(!E)) : (e.preventDefault(), ue = {
			...ue,
			[t]: !0
		}, t !== "handbrake" && (k.started = !0));
	}, un = (e) => {
		let t = Wn(e.code);
		t !== void 0 && (cn() && e.preventDefault(), ue = {
			...ue,
			[t]: !1
		});
	}, dn = () => {
		ue = Hn();
	};
	function fn() {
		if (On.visible()) return;
		let e = _i(r, 0), t = e && gi(e);
		t !== void 0 && (t.steer !== 0 || t.throttle !== 0) && (k.started = !0);
		let { presses: n, now: i } = vi(e, D);
		D = i, n.pause && Xt(!E), n.reset && Yt();
	}
	let pn = () => Oe.wake();
	e.addEventListener("pointerdown", pn);
	let mn = (e) => {
		e.target instanceof Element && e.target.closest("button") !== null && Oe.click();
	};
	e.addEventListener("click", mn), r.addEventListener("keydown", ln), r.addEventListener("keyup", un), r.addEventListener("blur", dn);
	let _n = 0, vn, yn = 0, bn = 0, Cn = (e) => {
		let t = vn === void 0 ? 0 : Math.min((e - vn) / 1e3, .25);
		vn = e, Ee = e / 1e3, Fe(), fn();
		let n = 0;
		if (!E && k.started && !ve.holding() && !ye.holding()) {
			for (_n += t * le; _n >= O.dt && n < gu;) jn(k, de()), _n -= O.dt, n += 1;
			n === gu && (_n = 0);
		} else _n = 0;
		wn(E ? 0 : t, n * O.dt), En(), bn += 1, bn % 4 == 0 && (tn(), ge.refresh(k.recorder.inputs.length > 0 || pe !== void 0)), yn = r.requestAnimationFrame(Cn);
	};
	function wn(e, t) {
		let n = _r(k, _), r = n === "win" && !ve.revealed() ? void 0 : n, i = {
			session: k,
			wet: g,
			calm: we,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: _,
			follow: !(T ?? Tn())
		};
		Jt();
		for (let n of A) n.advance(e, t, i);
		r === void 0 ? Te = void 0 : Te?.result !== r && (Te = {
			result: r,
			at: Ee
		});
	}
	function Tn() {
		return yt.getBoundingClientRect().width >= _u;
	}
	function En() {
		let e = yt.getBoundingClientRect();
		if (e.width < 2 || e.height < 2) return;
		let t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(yt.width !== Math.round(n * t) || yt.height !== Math.round(i * t)) && (yt.width = Math.round(n * t), yt.height = Math.round(i * t));
		let a = Math.round(Math.hypot(k.you.car.vx, k.you.car.vy) * 3.6);
		$c(bt, {
			track: k.track,
			paths: _e,
			lot: k.lot,
			knocked: k.yourCones,
			flights: k.flights,
			you: k.you,
			ghost: k.ghost,
			look: ce,
			marks: k.marks,
			whole: T ?? Tn(),
			readout: [
				`${Gn(Mn(k))}`,
				`${a} km/h`,
				...an(),
				...on()
			],
			banner: sn(),
			glow: Ie(),
			effects: A,
			verdict: Te === void 0 ? void 0 : {
				result: Te.result,
				age: Ee - Te.at
			},
			shake: ve.shake(),
			carScale: ve.carScale(),
			zoom: ve.zoom() * be.zoom(),
			wet: g,
			calm: we
		}, [n, i], t);
	}
	Xt(!1), Ht(!0, !1), c.problem !== void 0 && (We.textContent = `The level in this link could not be opened: ${c.problem}.`), Kt(), tn(), yn = r.requestAnimationFrame(Cn);
	let On = ml(e, Qn);
	c.id === void 0 && Xn();
	function kn() {
		let e = null;
		try {
			e = De?.getItem("drift-racers:last") ?? null;
		} catch {}
		return u.find((t) => t.id === e && t.track !== void 0) ?? a[0].tracks.find((e) => e.track !== void 0);
	}
	function An(e) {
		if (e.track !== void 0 && e.level === void 0 && e.randomLot !== !0 && e.course !== !0) try {
			De?.setItem(`${mu}:last`, e.id);
		} catch {}
	}
	function Nn(e) {
		return {
			key: e.id,
			name: pl(e.id),
			track: e.track,
			lot: e.lot
		};
	}
	function Bn() {
		let e = kn(), t = Ae(`${e.id}:0:dry`), n = a.find((e) => e.id === "lots").tracks.filter((e) => e.lot !== void 0), r = Ou(e) && e.lot !== void 0 ? e : n[0], i = zi(a.map((e) => ({
			title: e.title,
			tracks: e.tracks.filter(Eu).map((e) => e.id)
		})), (e) => Be.has(e)), o = i[i.length - 1], s = a.find((e) => e.id === ci.id)?.tracks.filter((e) => e.track !== void 0) ?? [];
		return {
			continueOn: Nn(e),
			continueLine: t === void 0 ? "Not raced yet in the dry" : `Your best lap in the dry: ${Gn(t)}`,
			drift: Nn(r),
			medals: {
				gold: o.gold,
				silver: o.silver,
				bronze: o.bronze
			},
			gallery: {
				count: s.length,
				first: s[0] && Nn(s[0])
			},
			car: te.get().car
		};
	}
	function Xn() {
		Xt(!0), On.show(Bn());
	}
	function Zn(e) {
		let t = u.find((t) => t.id === e);
		if (t === void 0) return;
		let n = d(t);
		Ge.value = n.id, Je(n), Ke.value = e, Qt();
	}
	function Qn(e) {
		let t = Bn();
		On.hide(), Xt(!1), e === "continue" ? (f.id !== t.continueOn.key && Zn(t.continueOn.key), Vt()) : e === "drift" ? (f.id !== t.drift.key && Zn(t.drift.key), _ || rt.click(), Vt()) : e === "medals" ? re(He.element) : e === "build" ? $e.click() : e === "garage" ? at(Xn) : t.gallery.first !== void 0 && (Zn(t.gallery.first.key), Vt());
	}
	return { destroy() {
		On.hide(), r.cancelAnimationFrame(yn), ke.stop(), Oe.close(), e.removeEventListener("pointerdown", pn), e.removeEventListener("click", mn), r.removeEventListener("keydown", ln), r.removeEventListener("keyup", un), r.removeEventListener("blur", dn), se(e, mu);
	} };
}
// src/games/drift-racers.ts
var Fu = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Iu = new URL(
	/* @vite-ignore */
	"./fonts/",
	import.meta.url
), Lu = u(mu, (e) => (ee(e.ownerDocument, Iu), Pu(e, Fu)));
export { Lu as mount };
