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
// src/drift/picker.ts
var re = "\n.ai-game--drift-racers .dr-picker { position: relative; display: inline-block; min-width: 0; max-width: 16em; }\n.ai-game--drift-racers .dr-picker > select { display: none; }\n.ai-game--drift-racers .dr-picker-button {\n  font: inherit; color: var(--ag-ink); background: var(--ag-bg); border: 1px solid var(--ag-line); border-radius: 6px;\n  padding: 6px 28px 6px 8px; margin: 0; max-width: 100%; min-height: 36px; cursor: pointer; text-align: left;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; position: relative; touch-action: manipulation;\n}\n.ai-game--drift-racers .dr-picker-button::after {\n  content: \"\"; position: absolute; right: 10px; top: 50%; width: 7px; height: 7px; margin-top: -5px;\n  border-right: 2px solid var(--ag-muted); border-bottom: 2px solid var(--ag-muted); transform: rotate(45deg);\n}\n.ai-game--drift-racers .dr-picker-button:disabled { opacity: 0.45; cursor: default; }\n.ai-game--drift-racers .dr-picker-list {\n  position: absolute; left: 0; top: calc(100% + 4px); z-index: 20; min-width: 100%; max-width: min(22em, 90vw);\n  max-height: min(60vh, 22em); overflow-y: auto; margin: 0; padding: 4px; list-style: none;\n  background: var(--ag-raised); border: 1px solid var(--ag-line); border-radius: 6px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);\n}\n.ai-game--drift-racers .dr-picker-list[hidden] { display: none; }\n.ai-game--drift-racers .dr-picker-item {\n  padding: 8px 10px; border-radius: 4px; cursor: pointer; white-space: nowrap; color: var(--ag-ink);\n}\n.ai-game--drift-racers .dr-picker-item.dr-active { background: var(--ag-bg); }\n.ai-game--drift-racers .dr-picker-item[aria-selected=\"true\"] { background: var(--ag-accent); color: #fff; font-weight: 600; }\n";
function ie(e, t) {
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
function ae(e, t) {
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
function oe(e, t) {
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
function se(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function E(e, t) {
	return Math.sqrt(e * e + t * t);
}
var ce = {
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
function le(e) {
	return Array.isArray(e) ? e.map(le) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), le(t)]));
}
var D = le(ce), ue = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
function de(e) {
	return ue.setFloat64(0, e), ue.getInt32(0);
}
function fe(e, t) {
	return ue.setInt32(0, e), ue.setInt32(4, t), ue.getFloat64(0);
}
var pe = 7.450580596923828e-9, O = 1.862645149230957e-9, me = 7378697629483821e4, he = .6366197723675814, ge = 1.5707963267341256, _e = 6077100506506192e-26, ve = 6077100506303966e-26, ye = 20222662487959506e-37, be = 20222662487111665e-37, xe = 84784276603689e-45;
function Se(e) {
	let t = Math.abs(e), n = Math.floor(t * he + .5), r = t - n * ge, i = n * _e, a = de(t) >> 20 & 2047, o = r - i, s = a - (de(o) >> 20 & 2047);
	if (s > 16) {
		let e = r;
		i = n * ve, r = e - i, i = n * ye - (e - r - i), o = r - i, s = a - (de(o) >> 20 & 2047), s > 49 && (e = r, i = n * be, r = e - i, i = n * xe - (e - r - i), o = r - i);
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
var Ce = -.16666666666666632, we = .00833333333332249, Te = -.0001984126982985795, Ee = 27557313707070068e-22, De = -2.5050760253406863e-8, Oe = 158969099521155e-24;
function ke(e, t) {
	let n = e * e, r = n * e, i = we + n * (Te + n * (Ee + n * (De + n * Oe)));
	return e - (n * (.5 * t - r * i) - t - r * Ce);
}
var Ae = .0416666666666666, je = -.001388888888887411, Me = 2480158728947673e-20, Ne = -2.7557314351390663e-7, Pe = 2.087572321298175e-9, Fe = -11359647557788195e-27;
function Ie(e, t) {
	let n = de(e) & 0x7fffffff, r = e * e, i = r * (Ae + r * (je + r * (Me + r * (Ne + r * (Pe + r * Fe)))));
	if (n < 0x3fd33333) return 1 - (.5 * r - (r * i - e * t));
	let a = n > 0x3fe90000 ? .28125 : fe(n - 2097152, 0), o = .5 * r - a;
	return 1 - a - (o - (r * i - e * t));
}
function k(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Math.abs(e) < pe ? e : ke(e, 0);
	let [t, n, r] = Se(e);
	switch (t & 3) {
		case 0: return ke(n, r);
		case 1: return Ie(n, r);
		case 2: return -ke(n, r);
		default: return -Ie(n, r);
	}
}
function A(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Ie(e, 0);
	let [t, n, r] = Se(e);
	switch (t & 3) {
		case 0: return Ie(n, r);
		case 1: return -ke(n, r);
		case 2: return -Ie(n, r);
		default: return ke(n, r);
	}
}
function Le(e) {
	return k(e) / A(e);
}
var Re = [
	.4636476090008061,
	.7853981633974483,
	.982793723247329,
	1.5707963267948966
], ze = [
	22698777452961687e-33,
	3061616997868383e-32,
	13903311031230998e-33,
	6123233995736766e-32
], Be = [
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
function Ve(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t >= me) return e > 0 ? Re[3] + ze[3] : -Re[3] - ze[3];
	let n = -1, r = e;
	if (t < .4375) {
		if (t < O) return e;
	} else t < .6875 ? (n = 0, r = (2 * t - 1) / (2 + t)) : t < 1.1875 ? (n = 1, r = (t - 1) / (t + 1)) : t < 2.4375 ? (n = 2, r = (t - 1.5) / (1 + 1.5 * t)) : (n = 3, r = -1 / t);
	let i = r * r, a = i * i, o = i * (Be[0] + a * (Be[2] + a * (Be[4] + a * (Be[6] + a * (Be[8] + a * Be[10]))))), s = a * (Be[1] + a * (Be[3] + a * (Be[5] + a * (Be[7] + a * Be[9]))));
	if (n < 0) return r - r * (o + s);
	let c = Re[n] - (r * (o + s) - ze[n] - r);
	return e < 0 ? -c : c;
}
var He = 12246467991473532e-32, Ue = (e) => e < 0 || Object.is(e, -0);
function We(e, t) {
	if (Number.isNaN(t) || Number.isNaN(e)) return NaN;
	if (t === 1) return Ve(e);
	let n = +!!Ue(e) | (Ue(t) ? 2 : 0);
	if (e === 0) return n === 0 || n === 1 ? e : n === 2 ? Math.PI : -Math.PI;
	if (t === 0) return Ue(e) ? -Math.PI / 2 : Math.PI / 2;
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
	if (!Number.isFinite(e)) return Ue(e) ? -Math.PI / 2 : Math.PI / 2;
	let r = (de(e) & 0x7fffffff) - (de(t) & 0x7fffffff) >> 20, i;
	switch (i = r > 60 ? Math.PI / 2 + .5 * He : Ue(t) && r < -60 ? 0 : Ve(Math.abs(e / t)), n) {
		case 0: return i;
		case 1: return -i;
		case 2: return Math.PI - (i - He);
		default: return i - He - Math.PI;
	}
}
var Ge = .6931471803691238, Ke = 19082149292705877e-26, qe = 1.4426950408889634, Je = .16666666666666602, Ye = -.0027777777777015593, Xe = 6613756321437934e-20, Ze = -16533902205465252e-22, Qe = 4.1381367970572385e-8;
function $e(e) {
	if (Number.isNaN(e)) return e;
	if (e > 709.782712893384) return 1e400;
	if (e < -745.1332191019411) return 0;
	let t = de(e) & 0x7fffffff, n = 0, r = 0, i = 0, a = e;
	if (t > 0x3fd62e42) t < 0x3ff0a2b2 ? (n = e < 0 ? e + Ge : e - Ge, r = e < 0 ? -19082149292705877e-26 : Ke, i = e < 0 ? -1 : 1) : (i = Math.trunc(qe * e + (e < 0 ? -.5 : .5)), n = e - i * Ge, r = i * Ke), a = n - r;
	else if (t < 0x3e300000) return 1 + e;
	let o = a * a, s = a - o * (Je + o * (Ye + o * (Xe + o * (Ze + o * Qe))));
	if (i === 0) return 1 - (a * s / (s - 2) - a);
	let c = 1 - (r - a * s / (2 - s) - n);
	return i >= -1021 ? c * fe(i + 1023 << 20, 0) : c * fe(i + 1e3 + 1023 << 20, 0) * fe(24117248, 0);
}
function et(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t > 22) return e > 0 ? 1 : -1;
	let n = $e(-2 * t), r = (1 - n) / (1 + n);
	return e < 0 ? -r : r;
}
function tt(e, t) {
	return Math.sqrt(e * e + t * t);
}
// src/race/car.ts
var j = D.car;
function nt(e, t, n) {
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
function rt(e) {
	let t = Math.max(Math.abs(e.vx), j.minSlipSpeed), n = Math.abs(We(e.vy - j.cgToRear * e.yawRate, t));
	return T((n - j.driftStart) / (j.driftFull - j.driftStart), 0, 1) * T((j.driftSpin - n) / (j.driftSpin - j.driftHold), 0, 1);
}
function it(e, t) {
	return -t * k(j.tyreShape * Ve(j.tyreStiffness * e));
}
function at(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return T(e, -r, r);
}
function ot(e, t) {
	let n = We(e.vy, Math.max(Math.abs(e.vx), j.minSlipSpeed)), r = T(t.steer, -1, 1), i = T(Math.abs(r) / j.releaseBand, 0, 1), a = j.releaseCountersteer + (j.countersteer - j.releaseCountersteer) * i, o = T(r * j.maxSteer / (1 + e.vx / j.steerSpeed * (e.vx / j.steerSpeed)) + a * rt(e) * n, -2 * j.maxSteer, 2 * j.maxSteer), s = j.steerRate * j.dt;
	return e.steer + T(o - e.steer, -s, s);
}
function st(e, t, n, r) {
	let i = j.cgToFront + j.cgToRear, a = j.mass * j.gravity, o = rt(e), s = 1 + j.driftGrip * o, c = T(n.throttle, -1, 1), l = Math.max(-c, 0), u = j.liftShift * (1 - Math.max(c, 0)) + j.brakeShift * l, d = (1 + u) * s * r.frontGrip * j.grip * a * j.cgToRear / i, f = (1 - u) * s * r.rearGrip * j.grip * j.rearGrip * a * j.cgToFront / i, p = (1 - u) * s * r.traction * j.grip * j.rearGrip * a * j.cgToFront / i, m = Math.max(Math.abs(e.vx), j.minSlipSpeed), h = We(e.vy + j.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = We(e.vy - j.cgToRear * e.yawRate, m), _ = T(e.vx / j.stopSpeed, -1, 1), v = T(n.handbrake, 0, 1), y = T(e.vx / j.stopSpeed, 0, 1), b = l * j.brakeForce * y, ee = l * j.reverseForce * (1 - y) * T(1 + e.vx / j.reverseSpeed, 0, 1), x = -b * (j.cgToRear / i), S = Math.max(c, 0) * j.driveForce, te = -b * (j.cgToFront / i) - ee - v * j.handbrakeForce * _, C = T(S + te, -p, p), ne = T(j.driftCoupling + j.driftHoldGain * (j.driftAngle - Math.abs(g)), 0, 1), re = j.gripCoupling + (ne - j.gripCoupling) * o, ie = Math.min(re * S + Math.abs(te), f);
	return [
		at(it(h, d), x, d),
		at(it(g, f), ie, f),
		C + x * A(t)
	];
}
function ct(e, t, n, r, i) {
	if (Math.abs(e) > j.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > j.iceStraight)) return j.iceSwing * T(n / j.iceTurnIn, 0, 1) * e;
		let r = j.iceHoldAngle - j.iceStraight;
		return i === 0 ? j.iceSettle * e : (j.iceCatch + (j.iceSettle - j.iceCatch) * T((j.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > j.iceGrace ? T(-j.iceRelease * t, -j.iceReleaseMost, j.iceReleaseMost) : 0;
}
function lt(e, t, n) {
	let r = j.iceSteerRate * j.dt, i = e.steer + T(T(t.steer, -1, 1) * j.iceLock - e.steer, -r, r), a = i / j.iceLock, o = Math.abs(a) > j.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + j.dt, l = o === 0 ? e.iceIdle + j.dt : 0, u = o === 0 ? l > j.iceForget ? 0 : e.iceSide : o, d = j.cgToFront + j.cgToRear, f = j.mass * j.gravity, p = n.frontGrip * j.grip * f * j.cgToRear / d, m = n.rearGrip * j.grip * j.rearGrip * f * j.cgToFront / d, h = n.traction * j.grip * j.rearGrip * f * j.cgToFront / d, g = (e.vy + j.cgToFront * e.yawRate) * A(i) - e.vx * k(i), _ = e.vy - j.cgToRear * e.yawRate, v = T(Math.abs(i) / j.iceLock, 0, 1), y = v > j.iceBand ? v : 0, b = T((Math.abs(g) - j.iceAcrossLow) / (j.iceAcrossHigh - j.iceAcrossLow), 0, 1), ee = T(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + j.iceBoost * b * y * Math.sqrt(y), x = s ? 1 : e.iceBoost, S = Math.min(x + j.iceRamp * j.dt, ee), te = Math.min(c < j.iceHold ? 1 : c < j.iceFull ? S : ee, ee), C = -p * te * T(g / j.iceSlipSpeed, -1, 1), ne = -m * T(_ / j.iceSlipSpeed, -1, 1), re = T(t.throttle, -1, 1), ie = Math.max(-re, 0), ae = T(e.vx / j.stopSpeed, -1, 1), oe = Math.max(tt(e.vx, e.vy), j.minSlipSpeed), w = e.vx / oe, se = e.vy / oe, E = T(oe / j.stopSpeed, 0, 1), ce = Math.min(ie * j.brakeForce * E, h), le = ie * j.reverseForce * (1 - E) * T(1 + e.vx / j.reverseSpeed, 0, 1), D = T(Math.max(re, 0) * j.driveForce - le - T(t.handbrake, 0, 1) * j.handbrakeForce * ae, -h, h), ue = re > 0 ? D : 0, de = ue * (j.iceSpin + (1 - j.iceSpin) * Math.abs(se)), fe = de - C * k(i), pe = C * A(i) + ne, O = Math.min(fe * w + pe * se, 0) * (1 - j.iceScrub), me = Math.max(j.iceGlide * de * Math.abs(se) - Math.max(de * w, 0), 0);
	fe += (me - O) * w, pe += (me - O) * se;
	let he = j.drag * oe * oe + (j.rolling + n.rolling) * oe, ge = fe + (D - ue) - (ce + he) * w, _e = pe - (ce + he) * se, ve = -We(e.vy, e.vx), ye = (e.vx * _e - e.vy * ge) / (j.mass * oe * oe), be = ct(T(i / j.iceLock, -1, 1), ve, c, l, re), xe = T(oe / j.iceSpeed, 0, 1), Se = e.vx * Le(i) / (j.cgToFront + j.cgToRear), Ce = (ye + be) * xe + Se * (1 - xe);
	return {
		steer: i,
		forceX: ge,
		forceY: _e,
		torque: j.yawInertia * (Ce - e.yawRate) / j.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: te
	};
}
function ut(e, t) {
	return t.plough * Math.abs(e.vy) / Math.max(tt(e.vx, e.vy), 1e-9);
}
function dt(e, t, n) {
	let r = ot(e, t), [i, a, o] = st(e, r, t, n), s = j.drag * e.vx * Math.abs(e.vx) + (j.rolling + n.rolling) * e.vx, c = ut(e, n), l = o - i * k(r) - s - c * e.vx, u = i * A(r) + a - c * e.vy, d = j.cgToFront * i * A(r) - j.cgToRear * a, f = 0, p = 0, m = 0, h = 1;
	if (n.ice > .5) {
		let i = lt(e, t, n);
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
function ft(e) {
	let t = A(e.heading), n = k(e.heading);
	return [
		e.x + j.cgToFront * t,
		e.y + j.cgToFront * n,
		e.x - j.cgToRear * t,
		e.y - j.cgToRear * n
	];
}
function pt(e) {
	return We(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var mt = class {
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
function ht(e, t) {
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
function gt(e, t, n) {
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
function _t(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(se(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [gt(u, o, i), gt(u, o, a)];
}
function vt(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = w(a - n, r), s = w(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function yt(e, t, n = [], r = 0, i = !1, a = "") {
	let [o, s] = _t(...ht(e, M.splineSamples), M.spacing), c = o.length, l = new Float64Array(c), u = new Float64Array(c), d = new Float64Array(c), f = new Float64Array(c), p = new Float64Array(c);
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
		curvature: vt(o, s, M.bendWindow),
		length: p[c - 1] + E(o[0] - o[c - 1], s[0] - s[c - 1])
	};
}
function bt(e, t) {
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
function xt(e, t, n, r) {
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
function St(e, t, n) {
	let r = A(t.heading), i = k(t.heading), a = M.carLength / 2, o = M.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = xt(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron || Ct(e, s.along);
	});
}
function Ct(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function wt(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function Tt(e, t, n) {
	return t === 0 ? [e * A(n), e * k(n)] : [(k(n + t * e) - k(n)) / t, (A(n) - A(n + t * e)) / t];
}
function Et(e, t, n, r, i) {
	let a = [e], o = [0];
	for (let [e, n, r] of t) a.push(Math.abs(e) * n, r), o.push(Math.sign(e) / n, 0);
	a.push(n + r), o.push(0);
	let s = [], c = [], l = [], u = [], d = 0, f = 0, p = 0, m = 0;
	for (let e = 0; e < a.length; e++) {
		s.push(d), c.push(f), l.push(p), u.push(m);
		let [t, n] = Tt(a[e], o[e], f);
		p += t, m += n, d += a[e], f += a[e] * o[e];
	}
	let h = s[s.length - 1] + n, g = Math.ceil(d / M.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), ee = new Float64Array(g), x = new Float64Array(g), S = new Float64Array(g), te = new Float64Array(g), C = 0;
	for (let e = 0; e < g; e++) {
		let t = e * M.spacing;
		for (; C + 1 < s.length && s[C + 1] <= t;) C++;
		let n = t - s[C], [r, i] = Tt(n, o[C], c[C]), a = c[C] + n * o[C];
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
var Dt = D.generate.levels;
function Ot(e, t) {
	let n = D.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * A(e), o[t] * k(e)]);
}
function kt(e, t, n) {
	let r = e, i = yt(r, t);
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
		}), i = yt(r, t);
	}
	return i;
}
function At(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function jt(e, t) {
	let n = Dt[t], r = new mt(e);
	for (let e = 0; e < D.generate.maxAttempts; e++) {
		let e = kt(Ot(r, n), n.width, n.minBendRadius);
		if (bt(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: At(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${D.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Mt() {
	return D.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: yt(e.control, Dt[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var Nt = [[0, 1]];
function Pt(e) {
	return e.kind === "dirt" ? Nt : e.kind === "road" ? e.dirt : [];
}
function Ft() {
	return D.circuits.map((e) => ({
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: yt(e.control, Dt[e.level].width, Pt(e), 0, !1, e.kind === "sand" ? "sand" : "")
	}));
}
// src/race/ice.ts
var It = D.ice;
function Lt() {
	return It.tracks.map((e) => ({
		name: e.name,
		track: yt(e.control, It.width, [], 0, !0)
	}));
}
function Rt() {
	return It.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: Et(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var N = D.cones;
function zt(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + E(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(se(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [gt(u, s, a), gt(u, s, o)];
}
function Bt(e, t) {
	let [n, r] = zt(e, 1, t), [i, a] = zt(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Vt(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = A(n.heading), o = k(n.heading);
	return Math.abs(r * a + i * o) <= M.carLength / 2 + N.coneRadius && Math.abs(-r * o + i * a) <= M.carWidth / 2 + N.coneRadius;
}
function Ht(e, t, n) {
	let r = [], i = M.carLength / 2 + M.carWidth / 2 + N.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Vt(e, a, n) && r.push(a));
	return r;
}
function Ut() {
	return N.lots.map(({ name: e, width: t, minBendRadius: n, control: r, floor: i }) => {
		let a = yt(r, t, [], N.apron, !1, i), [o, s] = Bt(a, N.coneGap);
		return {
			name: e,
			track: a,
			minBendRadius: n,
			conesX: o,
			conesY: s
		};
	});
}
function Wt(e, t) {
	let n = Math.sign(t);
	return [n * (k(e + t) - k(e)), n * (A(e) - A(e + t))];
}
function Gt(e, t, n, r, i) {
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
	return tt(l, u) < 1e-6 && d ? o : void 0;
}
function Kt(e, t) {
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
		let [n, r] = Wt(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(A(u[t] + e)), p.push(k(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = Gt(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Wt(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Wt(i, e);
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
	let te = g.length, C = .5 * We(2 * ee / te, x / te - S / te), ne = A(C), re = k(C), ie = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [ne * n + re * r, ne * r - re * n];
	}), ae = 0;
	return ie.forEach(([, e], t) => {
		e < ie[ae][1] && (ae = t);
	}), [...ie.slice(ae), ...ie.slice(0, ae)];
}
function qt(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function Jt(e, t, n, r) {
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
function Yt(e, t = N.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, Jt(n, r, s, c));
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
function Xt(e, t = N.bends) {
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
function Zt(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || qt(e, t.straightRadius) > t.mostStraight || Xt(e).length > 0 || bt(e, t.minBendRadius).length > 0 ? !1 : Yt(e) >= N.symmetry.leastGap;
}
function Qt(e) {
	let t = N.random, n = new mt(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = Kt(n, t);
		if (i === void 0) continue;
		let a = yt(i, r, [], N.apron);
		if (Zt(a, t)) {
			let [n, r] = Bt(a, N.coneGap);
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
var $t = D.surface, en = [
	$t.asphalt,
	$t.dirt,
	$t.grass,
	$t.ice,
	$t.snow,
	$t.sand,
	$t.softSand,
	$t.concrete
];
function tn(e, t) {
	let n = w(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function nn(e, t) {
	return e.ice ? $t.ice.grip : e.floor === "sand" ? $t.sand.grip : e.floor === "concrete" ? $t.concrete.grip : tn(e, t) ? $t.dirt.grip : $t.asphalt.grip;
}
function rn(e, t) {
	let n = Math.abs(t.offset) > e.width / 2 || Ct(e, t.along);
	return e.ice ? n ? 4 : 3 : e.floor === "sand" ? n ? 6 : 5 : e.apron > 0 ? e.floor === "concrete" ? 7 : 0 : n ? 2 : +!!tn(e, t.along);
}
function an(e, t, n, r) {
	let [i, a, o, s] = ft(t), c = en[rn(e, xt(e, i, a, n))], l = en[rn(e, xt(e, o, s, n))];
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
var on = D.driftScore;
function sn() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function cn(e) {
	return rt(e) > on.driftingShare && Math.abs(e.vx) > on.minSpeed;
}
function ln(e) {
	return Math.min(1 + Math.floor(e * j.dt / on.stepSeconds), on.most);
}
function un(e, t) {
	return !t && e.run > 0 && e.lapse < on.switchSeconds / j.dt;
}
function dn(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + on.rate * j.dt * ln(t)
		};
	}
	return un(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function fn(e, t) {
	return e - t;
}
// src/race/observe.ts
var pn = D.observe, mn = 7 + pn.rayAngles.length + pn.bendsAhead.length + 3;
function hn(e, t, n) {
	return w(t + se(n / e.distance[1]), e.centreX.length);
}
function gn(e, t, n, r) {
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
function _n(e, t, n) {
	let { car: r } = t, i = xt(e, r.x, r.y, t.sample), a = We(e.tangentY[i.sample], e.tangentX[i.sample]), o = w(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / pn.speedScale,
		r.vy / pn.sideSpeedScale,
		r.yawRate / pn.yawRateScale,
		pt(r),
		r.steer / j.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = gn(e, t, pn.rayAngles, pn.rayLength).map((e) => e / pn.rayLength), l = pn.bendsAhead.map((n) => e.curvature[hn(e, t.sample, n)] * pn.bendScale), u = an(e, r, t.sample, n), d = nn(e, e.distance[hn(e, t.sample, pn.gripAhead)]);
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
var vn = 3;
function yn(e, t) {
	let n = [
		mn,
		...t,
		vn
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
function bn(e, t) {
	let n = t;
	return e.layers.forEach((t, r) => {
		let i = new Float64Array(t.outputs);
		for (let a = 0; a < t.outputs; a++) {
			let o = 0, s = a * t.inputs;
			for (let e = 0; e < t.inputs; e++) o += t.weights[s + e] * n[e];
			o += t.biases[a], i[a] = r < e.layers.length - 1 ? et(o) : o;
		}
		n = i;
	}), n;
}
function xn(e) {
	return {
		steer: T(e[0], -1, 1),
		throttle: T(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Sn(e, t, n, r) {
	return xn(bn(e, _n(t, n, r)));
}
function Cn(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = Sn(e, r, i, a)), n);
}
// src/shell/trophies.ts
var wn = 2e4;
function Tn(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, wn)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function En(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var Dn = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = Tn(n);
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
}, On = "http://www.w3.org/2000/svg", kn = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function An(e) {
	let t = e.createElementNS(On, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(On, "path");
	return n.setAttribute("d", kn), t.append(n), t;
}
// src/race/control.ts
var jn = D.control, Mn = jn.ice;
function Nn(e) {
	return w(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Pn(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(jn.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = w(t + s, r), c = nn(e, e.distance[a]) * n * j.grip * j.gravity * jn.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * jn.brakeDecel * (s * i)));
	}
	return o;
}
function Fn(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(Mn.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = w(t + o, n), s = Math.sqrt(Mn.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * Mn.brakeDecel * (o * r)));
	}
	return a;
}
function In(e, t) {
	let n = t.car, r = e.centreX.length, i = tt(n.vx, n.vy), a = T(Mn.lookaheadTime * i, Mn.lookaheadMin, Mn.lookaheadMax), o = w(t.sample + se(a / e.distance[1]), r), s = n.heading + We(n.vy, n.vx), c = Nn(We(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = T(Mn.aimGain * c, -Mn.mostAngle, Mn.mostAngle), u = Nn(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < Mn.straight, p = Math.abs(d) > Mn.releaseBand || Math.abs(u) < Mn.straight;
	return {
		steer: f ? T(Mn.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: T(Mn.speedGain * (Fn(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function Ln(e, t, n) {
	if (e.ice) return In(e, t);
	let r = t.car, i = e.centreX.length, a = T(jn.lookaheadTime * Math.abs(r.vx), jn.lookaheadMin, jn.lookaheadMax), o = w(t.sample + se(a / e.distance[1]), i), s = r.heading + pt(r), c = Nn(We(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = Ve(2 * (j.cgToFront + j.cgToRear) * k(c) / a), u = xt(e, r.x, r.y, t.sample).offset, d = r.vx / j.steerSpeed, f = T(l / (j.maxSteer / (1 + d * d)) - jn.offsetGain * u, -1, 1), p = T(jn.speedGain * (Pn(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(pt(r)) > jn.slideSlip && (p = Math.min(p, jn.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Rn(e) {
	let t = We(e.tangentY[0], e.tangentX[0]);
	return {
		car: nt(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function zn(e) {
	return e.lapSteps >= 0;
}
function Bn(e) {
	return !zn(e) && !e.disqualified;
}
function Vn(e, t, n) {
	return w(n - t + e.length / 2, e.length) - e.length / 2;
}
function Hn(e, t, n, r, i = 1) {
	let a = dt(t.car, n, an(e, t.car, t.sample, r)), o = xt(e, a.x, a.y, t.sample), s = Bn(t), c = s ? t.progress + Vn(e, t.along, o.along) : t.progress, l = t.disqualified || s && St(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= wt(e, i);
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
var Un = Math.round(1 / D.car.dt), Wn = 127, Gn = Math.round(900 / D.car.dt);
function Kn(e) {
	let t = (e) => Math.max(-127, Math.min(Wn, Math.round(e * Wn))) / Wn;
	return {
		steer: t(e.steer),
		throttle: t(e.throttle),
		handbrake: +(e.handbrake >= .5)
	};
}
function qn() {
	return {
		inputs: [],
		checks: []
	};
}
function Jn(e, t = 0x811c9dc5) {
	let n = t;
	for (let t of e) n = Math.imul(n ^ t, 16777619) >>> 0;
	return n;
}
function Yn(e) {
	return Jn(new Uint8Array(Float64Array.from(e).buffer));
}
function Xn(e) {
	let t = e.car;
	return Yn([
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
var Zn = (e) => e.toString(16).padStart(8, "0"), Qn = Zn(Jn(new TextEncoder().encode(JSON.stringify(D))));
function $n(e) {
	return Zn(Yn([
		...e.centreX,
		...e.centreY,
		e.width,
		e.length,
		e.finish
	]));
}
function er(e, t, n, r) {
	e.inputs.push(Math.round(t.steer * Wn), Math.round(t.throttle * Wn), t.handbrake), (n.steps % Un === 0 || r) && e.checks.push(Xn(n));
}
function tr(e) {
	return Math.floor(e / Un) + (e % Un === 0 ? 0 : 1);
}
function nr(e, t) {
	return {
		steer: e.inputs[3 * t] / Wn,
		throttle: e.inputs[3 * t + 1] / Wn,
		handbrake: e.inputs[3 * t + 2]
	};
}
function rr(e) {
	return e.inputs.length / 3;
}
function ir(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = 1;
		for (; r < 65535 && n + 3 * r < e.length && e[n + 3 * r] === e[n] && e[n + 3 * r + 1] === e[n + 1] && e[n + 3 * r + 2] === e[n + 2];) r += 1;
		t.push(r >> 8, r & 255, e[n] & 255, e[n + 1] & 255, e[n + 2] & 255), n += 3 * r;
	}
	return Uint8Array.from(t);
}
function ar(e, t) {
	if (e.length % 5 != 0) return;
	let n = 0;
	for (let t = 0; t < e.length; t += 5) n += e[t] << 8 | e[t + 1];
	if (n > t) return;
	let r = new Int8Array(3 * n), i = new Int8Array(e.buffer, e.byteOffset, e.byteLength), a = 0;
	for (let t = 0; t < e.length; t += 5) {
		let n = e[t] << 8 | e[t + 1], o = i[t + 2], s = i[t + 3], c = i[t + 4];
		if (n === 0 || Math.abs(o) > Wn || Math.abs(s) > Wn || c !== 0 && c !== 1) return;
		for (let e = 0; e < n; e++, a += 3) r[a] = o, r[a + 1] = s, r[a + 2] = c;
	}
	return r;
}
function or(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function sr(e) {
	if (/^[A-Za-z0-9_-]*$/.test(e)) try {
		return Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0));
	} catch {
		return;
	}
}
var cr = "drift-racers run log", lr = 1;
function ur(e) {
	return JSON.stringify(dr(e));
}
function dr(e) {
	let t = new Uint8Array(4 * e.checks.length), n = new DataView(t.buffer);
	return e.checks.forEach((e, t) => n.setUint32(4 * t, e)), {
		kind: cr,
		version: lr,
		track: e.track,
		seed: e.seed,
		wet: e.wet,
		drift: e.drift,
		laps: e.laps,
		build: e.build,
		physics: e.physics,
		shape: e.shape,
		steps: rr(e),
		finish: e.finish ?? null,
		result: e.result ?? null,
		inputs: or(ir(e.inputs)),
		checks: or(t)
	};
}
var fr = 2e5, pr = (e) => typeof e == "object" && !!e && !Array.isArray(e), mr = (e, t, n) => typeof e == "number" && Number.isInteger(e) && e >= t && e <= n, hr = (e, t) => typeof e == "string" && e.length <= 80 && t.test(e);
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
	if (!pr(e) || e.kind !== cr) return "The file is not a run log.";
	if (e.version !== lr) return "The run log is from a version of the game this one cannot read.";
	let { track: t, seed: n, wet: r, drift: i, laps: a, build: o, physics: s, shape: c, steps: l, finish: u, result: d, inputs: f, checks: p } = e;
	if (!(hr(t, /^[a-z]+:[\p{L}\p{N} '’.,&()-]+$/u) && mr(n, 0, 0xffffffff) && typeof r == "boolean" && typeof i == "boolean" && mr(a, 1, 5) && hr(o, /^[\w.-]+$/) && hr(s, /^[0-9a-f]{8}$/) && hr(c, /^[0-9a-f]{8}$/) && mr(l, 1, Gn) && (u === null || mr(u, 1, l)) && (d === null || typeof d == "number" && Number.isFinite(d) && d > 0) && u === null == (d === null) && typeof f == "string" && typeof p == "string")) return "The run log is damaged.";
	let m = sr(f), h = m === void 0 ? void 0 : ar(m, Gn), g = sr(p);
	if (h === void 0 || h.length !== 3 * l || g === void 0 || g.length !== 4 * tr(l)) return "The run log is damaged.";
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
		checks: Uint32Array.from({ length: tr(l) }, (e, t) => _.getUint32(4 * t)),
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
function wr(e, t, n = Ln, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: Rn(e),
		ghost: Rn(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: Sr.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: sn(),
		ghostDrift: sn(),
		recorder: qn()
	};
}
function P(e, t = 1) {
	return zn(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * j.dt >= 180 * t ? "out of time" : "racing";
}
function Tr(e) {
	return P(e.you, e.laps) !== "racing" && P(e.ghost, e.laps) !== "racing";
}
function Er(e) {
	return cn(e.car) && Bn(e);
}
function Dr(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > on.minSpeed, i = Er(e.you), a = i || un(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), j.minSlipSpeed), s = Math.atan2(n.vy + j.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > Cr;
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
	e.yourDrift = dn(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = dn(e.ghostDrift, Er(e.ghost) && P(e.ghost, e.laps) === "racing");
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
		]]) if (P(n, e.laps) === "racing") for (let a of Ht(t, r, n.car)) r[a] = 1, i && e.flights.set(a, jr(n, t.conesX[a], t.conesY[a]));
	}
}
function Pr(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = Kn(t), s = P(e.you, i) === "racing", c = P(e.you, i) === "out of time" || zn(e.you) ? a : o;
	e.you = Hn(n, e.you, c, r, i), s && er(e.recorder, o, e.you, P(e.you, i) !== "racing");
	let l = Bn(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Hn(n, e.ghost, l, r, i), e.steps += 1, kr(e, c), Nr(e);
}
function Fr(e) {
	return e.steps * j.dt;
}
function Ir(e) {
	return zn(e) ? e.lapSteps * j.dt : void 0;
}
function Lr(e, t) {
	return Math.min(Math.max(t.progress / wt(e.track, e.laps), 0), 1);
}
function Rr(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function zr(e, t, n, r = 0) {
	let i = Ir(e);
	if (i !== void 0) return (n ? fn(i, t.bonus) : i) + r * N.penalty;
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
function Ur(e, t, n = !1, r = Ln, i = 1, a = void 0) {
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
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + (n > t ? n - t : w(n - t, 1)), 0));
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
		let r = Qr(c, n), l = r.length === 0 ? [Ln] : r.map((e) => i[e]), u = !1, d;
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
// src/drift/impact.ts
var vi = {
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
function yi(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function bi(e, t) {
	let n = (e - 1) / (on.most - 1);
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
	fullCharge: (on.most - 1) * on.stepSeconds,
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
function xi(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-F.settle * e) * Math.cos(2 * Math.PI * F.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var Si = class {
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
			this.winAge = Math.min(this.winAge + e, F.windup + 10), t && !this.winding() ? this.hit(vi.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, F.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > F.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < F.ringLife), this.shakeLeft *= Math.exp(-F.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * j.dt,
			level: n.driftMode && i.run > 0 ? ln(i.run) : 1,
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
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= F.leastBanked ? this.hit(yi(this.charge.level, this.charge.colour), n) : this.charge.fading = F.fizzle), t.level > e.level && this.hit(bi(t.level, F.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= F.coneGap && (this.lastCone = 0, this.hit(vi.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(vi.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(vi.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(vi.lose, n));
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
		return xi(this.squash.age, this.squash.strength);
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
		e.save(), e.strokeStyle = vi.win.colour, e.fillStyle = vi.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
function Ci(e, t) {
	let n = P(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (Hr(e, t)) return "win";
	if (Tr(e)) return Br(e, t) === Vr(e, t) ? "tie" : "lose";
}
var wi = {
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
}, Ti = .35;
function Ei(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function Di(e, t, n, r, i = !1) {
	let { text: a, colour: o } = wi[t], s = 1 - (1 - Math.min(n / Ti, 1)) ** 3, { y: c, fontSize: l } = Ei(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : xi(n, .3);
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
function Oi(e) {
	let { y: t, fontSize: n } = Ei(e);
	return t + n / 2 + I.gap;
}
function ki(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function Ai(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function ji(e, t, n, r, i, a, o = 1) {
	let s = I.looks[t.kind], c = t.kind === "gold" ? I.goldRadius : I.radius, l = a ? n - I.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / I.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / I.drop, 1) : a ? Math.min(n / (I.drop / 2), 1) : 1, e.translate(0, -I.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * I.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : xi(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = I.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, ki(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < I.glint) {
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
			Ai(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, I.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, I.goldRadius + 8), e.restore());
}
var Mi = class {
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
		if (e.save(), e.translate(t[0] / 2, Oi(t) + 2 * I.goldRadius), r === 0) ji(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) ji(e, this.medals[r], i, this.time, !0, !1);
		else if (i < I.flip) {
			let t = Math.cos(i / I.flip * (Math.PI / 2));
			ji(e, this.medals[r - 1], I.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - I.flip) / I.flip, 1);
			ji(e, this.medals[r], i - I.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
}, Ni = [
	"road",
	"lot",
	"ice",
	"sand",
	"concrete"
], Pi = {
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
}, Fi = 30, Ii = M.splineSamples, Li = .5, Ri = class extends Error {};
function zi(e) {
	throw new Ri(e);
}
function Bi(e, t) {
	return typeof e == "number" && Number.isFinite(e) || zi(`${t} is not a number`), e;
}
function Vi(e) {
	return typeof e == "string" ? [...e.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").replace(/\s+/g, " ").trim()].slice(0, Pi.name).join("") : "";
}
function Hi(e, t) {
	let n = 0, r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		n += E(i[0] - r[0], i[1] - r[1]);
	}
	return n;
}
function Ui(e) {
	(typeof e != "object" || !e || Array.isArray(e)) && zi("This is not a level");
	let t = e, n = t.shape === "course" ? "course" : t.shape === "loop" || t.shape === void 0 ? "loop" : zi("The shape is neither a loop nor a course"), r = t.ground ?? "road";
	Ni.includes(r) || zi(`Unknown ground "${String(t.ground).slice(0, 20)}"`);
	let i = Math.round(Bi(t.width, "The width") * 10) / 10;
	(i < Pi.width[0] || i > Pi.width[1]) && zi(`The width must be ${Pi.width[0]} to ${Pi.width[1]} m`), Array.isArray(t.points) || zi("The level has no points");
	let a = Pi.points[n];
	t.points.length < a && zi(`A ${n} needs at least ${a} points`), t.points.length > Pi.points.most && zi(`A level has at most ${Pi.points.most} points`);
	let o = t.points.map((e, t) => {
		Array.isArray(e) && e.length === 2 || zi(`Point ${t + 1} is not an x and a y`);
		let n = Math.round(Bi(e[0], `Point ${t + 1}`) * 10) / 10, r = Math.round(Bi(e[1], `Point ${t + 1}`) * 10) / 10;
		return (Math.abs(n) > Pi.reach || Math.abs(r) > Pi.reach) && zi(`Point ${t + 1} is more than ${Pi.reach} m out`), [n, r];
	}), s = n === "loop";
	for (let e = 0; e < (s ? o.length : o.length - 1); e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		E(n[0] - t[0], n[1] - t[1]) < Pi.pointGap && zi(`Points ${e + 1} and ${(e + 1) % o.length + 1} are on top of each other`);
	}
	let c = Hi(o, s);
	c < Pi.length[0] && zi(`The track must be at least ${Pi.length[0]} m long`), c > Pi.length[1] && zi(`The track must be at most ${Pi.length[1] / 1e3} km long`), r === "lot" && !s && zi("A cone lot has to be a loop");
	let l = t.dirt ?? [];
	Array.isArray(l) || zi("The dirt stretches are not a list"), l.length > Pi.dirt && zi(`A level has at most ${Pi.dirt} dirt stretches`);
	let u = r === "road" ? l.map((e, t) => {
		Array.isArray(e) && e.length === 2 || zi(`Dirt stretch ${t + 1} is not a start and an end`);
		let [n, r] = [Bi(e[0], "A dirt stretch"), Bi(e[1], "A dirt stretch")];
		return (n < 0 || n > 1 || r < 0 || r > 1) && zi(`Dirt stretch ${t + 1} is outside the lap`), [Math.round(n * 1e3) / 1e3, Math.round(r * 1e3) / 1e3];
	}) : [];
	return {
		name: Vi(t.name),
		shape: n,
		ground: r,
		width: i,
		points: o,
		dirt: u
	};
}
function Wi(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = Math.max(a - n, 0), s = Math.min(a + n, r - 1);
		if (o === a || s === a) continue;
		let c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = E(c, l) * E(u, d) * E(f, p);
		i[a] = 2 * (c * d - l * u) / Math.max(m, 1e-12);
	}
	return i;
}
function Gi(e, t) {
	let n = e.length, r = (t) => t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= n ? [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1]] : e[t], i = [], a = [];
	for (let e = 0; e < n - 1; e++) {
		let [t, n, o, s] = [
			r(e - 1),
			r(e),
			r(e + 1),
			r(e + 2)
		];
		for (let e = 0; e < Ii; e++) {
			let r = e / Ii, c = [0, 1].map((e) => .5 * (2 * n[e] + (o[e] - t[e]) * r + (2 * t[e] - 5 * n[e] + 4 * o[e] - s[e]) * r * r + (3 * n[e] - t[e] - 3 * o[e] + s[e]) * r * r * r));
			i.push(c[0]), a.push(c[1]);
		}
	}
	i.push(e[n - 1][0]), a.push(e[n - 1][1]);
	let o = i.length - 1, s = i[o] - i[o - 1], c = a[o] - a[o - 1], l = Math.max(E(s, c), 1e-9);
	i.push(i[o] + Fi * s / l), a.push(a[o] + Fi * c / l);
	let u = new Float64Array(i.length);
	for (let e = 1; e < i.length; e++) u[e] = u[e - 1] + E(i[e] - i[e - 1], a[e] - a[e - 1]);
	let d = u[o], f = u[i.length - 1], p = Math.max(Math.round(f / M.spacing), 8) + 1, m = new Float64Array(p);
	for (let e = 0; e < p; e++) m[e] = e * f / (p - 1);
	let h = gt(m, u, Float64Array.from(i)), g = gt(m, u, Float64Array.from(a)), _ = new Float64Array(p), v = new Float64Array(p), y = new Float64Array(p), b = new Float64Array(p), ee = new Float64Array(p);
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
		curvature: Wi(h, g, M.bendWindow),
		length: ee[p - 1] + ee[1]
	};
}
function Ki(e, t, n) {
	let r = [];
	for (let i = 0; i < t.length; i++) Math.abs(xt(e, t[i], n[i]).offset) >= e.width / 2 - Li && r.push(i);
	return [Float64Array.from(r, (e) => t[e]), Float64Array.from(r, (e) => n[e])];
}
function qi(e) {
	return e === "sand" ? "sand" : e === "concrete" ? "concrete" : "";
}
function Ji(e) {
	let t = e.ground === "ice", n = qi(e.ground), r = e.ground === "lot";
	if (e.shape === "course") return {
		track: {
			...Gi(e.points, e.width),
			ice: t,
			floor: n,
			dirt: e.dirt
		},
		lot: void 0
	};
	let i = yt(e.points, e.width, e.dirt, r ? N.apron : 0, t, n);
	if (!r) return {
		track: i,
		lot: void 0
	};
	let [a, o] = Ki(i, ...Bt(i, N.coneGap));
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
// src/drift/builder/share.ts
var Yi = "level=", Xi = "1", Zi = 12e3;
function Qi(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e of t) n += String.fromCharCode(e);
	return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function $i(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) throw new Ri("The link is damaged");
	let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = Uint8Array.from(t, (e) => e.charCodeAt(0));
	return new TextDecoder("utf-8", {
		fatal: !0,
		ignoreBOM: !1
	}).decode(n);
}
function ea(e) {
	let t = {
		n: e.name,
		s: e.shape === "loop" ? "l" : "c",
		g: e.ground,
		w: e.width,
		p: e.points.flatMap(([e, t]) => [Math.round(e * 10), Math.round(t * 10)])
	};
	return e.dirt.length > 0 && (t.d = e.dirt), `${Xi}.${Qi(JSON.stringify(t))}`;
}
function ta(e) {
	if (e.length > Zi) throw new Ri("The link is too long to be a level");
	let t = e.indexOf(".");
	if (t < 0 || e.slice(0, t) !== Xi) throw new Ri("This level was made by a newer version of the game");
	let n;
	try {
		n = JSON.parse($i(e.slice(t + 1)));
	} catch (e) {
		throw e instanceof Ri ? e : new Ri("The link is damaged");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) throw new Ri("This is not a level");
	let r = n, i = Array.isArray(r.p) ? r.p : [];
	if (i.length % 2 != 0) throw new Ri("The level's points are damaged");
	let a = [];
	for (let e = 0; e < i.length; e += 2) {
		let [t, n] = [i[e], i[e + 1]];
		a.push([typeof t == "number" ? t / 10 : t, typeof n == "number" ? n / 10 : n]);
	}
	return Ui({
		name: r.n,
		shape: r.s === "c" ? "course" : r.s === "l" ? "loop" : r.s,
		ground: r.g,
		width: r.w,
		points: a,
		dirt: r.d
	});
}
function na(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("level=")) return e.slice(6);
}
function ra(e, t) {
	return `${e.split("#")[0]}#${Yi}${ea(t)}`;
}
function ia(e, t) {
	let n = na(e);
	if (n === void 0) return {};
	try {
		return { id: t.add(ta(decodeURIComponent(n))) };
	} catch (e) {
		return { problem: e instanceof Ri ? e.message.toLowerCase() : "the link is damaged" };
	}
}
function aa(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return `built:${(t >>> 0).toString(36)}`;
}
// src/drift/builder/myLevels.ts
var oa = {
	id: "built",
	title: "Your levels"
}, sa = 100;
function ca(e, t) {
	let { track: n, lot: r } = Ji(e), i = {
		id: t,
		label: e.name === "" ? "Unnamed level" : e.name,
		track: n,
		built: !0,
		made: e
	};
	return r !== void 0 && (i.lot = r), e.ground === "ice" && (i.ice = !0), (e.ground === "sand" || e.ground === "concrete") && (i.floor = e.ground), e.shape === "course" && (i.course = !0), i;
}
var la = class {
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
				return ta(e), !0;
			} catch {
				return !1;
			}
		});
	}
	choices() {
		return this.texts.map((e) => ca(ta(e), aa(e)));
	}
	add(e, t) {
		let n = ea(e), r = t === void 0 ? n : ea(t);
		this.texts = [n, ...this.texts.filter((e) => e !== n && e !== r)].slice(0, sa);
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.texts));
		} catch {}
		return aa(n);
	}
};
// src/drift/ice/place.ts
function ua(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function L(e, t) {
	return new mt(ua(e, t));
}
function R(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function da(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function fa(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function pa(e, t, n) {
	if (e.finish === 0) return fa(e, n, fa(e, t));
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
function ma(e) {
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
function ha(e) {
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
function ga(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function _a(e) {
	let t = ma(e), n = new Path2D();
	for (let t of ha(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + z.out;
	return {
		ridge: fa(e, -r, fa(e, r)),
		body: ga(t, 1, 0),
		cap: ga(t, z.cap, z.capShift),
		drifts: n
	};
}
function va(e, t) {
	e.fillStyle = z.drift, e.fill(t.drifts);
}
function ya(e, t) {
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
function ba(e, t, n) {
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
function xa(e) {
	let t = L(e, 3), n = e.width / 2, r = Math.round(e.length / B.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = R(e, r, t.between(-n, n) * .9);
		return ba(t, i, da(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function Sa(e) {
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
function Ca(e) {
	let t = new Path2D();
	for (let n of e) n.forEach(([e, n], r) => r === 0 ? t.moveTo(e, n) : t.lineTo(e, n));
	return t;
}
function wa(e) {
	return {
		road: pa(e, -e.width / 2, e.width / 2),
		cracks: Ca(xa(e).flat()),
		scratches: Ca(Sa(e))
	};
}
function Ta(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = B.scratch, e.lineWidth = Math.max(B.scratchWidth, B.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(B.width, B.least * n);
	e.translate(r, -r), e.strokeStyle = B.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = B.colour, e.stroke(t.cracks), e.restore();
}
// src/drift/ice/glints.ts
var Ea = {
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
function Da(e, t, n, r, i) {
	let a = n.car;
	if (rn(t, xt(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - Ea.shift, a.y + Ea.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = Ea.alpha * i;
		for (let t of Ea.layers) {
			let [n, r] = [M.carLength * t, M.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function Oa(e) {
	let t = L(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = R(e, n, r);
		return {
			x: i,
			y: a,
			arm: t.between(Ea.arm[0], Ea.arm[1]),
			rate: t.between(Ea.rate[0], Ea.rate[1]),
			phase: t.between(0, 2 * Math.PI)
		};
	}, i = [];
	for (let a = 0; a < Math.round(e.length / Ea.every); a++) i.push(r(t.between(0, e.length), t.between(-n, n) * .9));
	for (let a of [-1, 1]) for (let o = 0; o < Math.round(e.length / Ea.bankEvery); o++) i.push(r(t.between(0, e.length), a * (n + .6)));
	return i;
}
function ka(e, t, n, r) {
	let i = 1 - Math.hypot(e.x - t, e.y - n) / Ea.reach;
	if (i <= 0) return 0;
	let a = Math.sin(e.phase + 2 * Math.PI * e.rate * r);
	return Math.sqrt(i) * Math.max(0, a);
}
var Aa = class {
	constructor() {
		_(this, "track", void 0), _(this, "all", []), _(this, "time", 0), _(this, "car", [0, 0]), _(this, "on", !1);
	}
	advance(e, t, n) {
		let { track: r, you: i } = n.session;
		this.on = r.ice && !n.calm, this.on && (r !== this.track && (this.track = r, this.all = Oa(r)), this.time += e, this.car = [i.car.x, i.car.y]);
	}
	drawWorld(e, t) {
		if (this.on) {
			e.save(), e.strokeStyle = Ea.colour, e.fillStyle = Ea.colour, e.lineCap = "round", e.lineWidth = Math.max(.07, 1.5 * t);
			for (let n of this.all) {
				let r = ka(n, this.car[0], this.car[1], this.time);
				if (r < .04) continue;
				let i = n.arm * (.5 + .5 * r), a = i * .45;
				e.globalAlpha = Ea.brightest * r, e.beginPath(), e.moveTo(n.x - i, n.y), e.lineTo(n.x + i, n.y), e.moveTo(n.x, n.y - i), e.lineTo(n.x, n.y + i), e.moveTo(n.x - a, n.y - a), e.lineTo(n.x + a, n.y + a), e.moveTo(n.x - a, n.y + a), e.lineTo(n.x + a, n.y - a), e.stroke(), e.beginPath(), e.arc(n.x, n.y, Math.max(.08, 1.5 * t), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {}
}, ja = {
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
function Ma(e) {
	let t = e.centreX.length, n = (n) => Math.abs(e.curvature[(n % t + t) % t]) > 1 / ja.radius, r = 0;
	for (; r < t && n(r);) r++;
	if (r === t) return [];
	let i = [], a = Math.ceil(ja.least / (e.length / t));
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
function Na(e) {
	let t = e.width / 2 + ja.out, n = (n, r, i) => ({
		x: e.centreX[n] + r * t * e.normalX[n],
		y: e.centreY[n] + r * t * e.normalY[n],
		apex: i,
		sample: n,
		side: r
	});
	return Ma(e).flatMap(([t, r, i]) => {
		let a = Math.sign(e.curvature[r]);
		return [
			n(t, -a, !1),
			n(r, a, !0),
			n(i, -a, !1)
		];
	});
}
function Pa(e) {
	return {
		poles: Na(e),
		wind: L(e, 12).between(0, 2 * Math.PI)
	};
}
function Fa(e, t, n) {
	let r = Math.max(ja.size, ja.leastPixels * n), i = Math.max(1, ja.flagPixels * n / ja.flag[0]), [a, o] = [ja.flag[0] * i, ja.flag[1] * i];
	e.save(), e.lineCap = "round", e.strokeStyle = ja.shade, e.lineWidth = r * 1.4, e.beginPath();
	for (let n of t.poles) e.moveTo(n.x, n.y), e.lineTo(n.x + ja.shadow * Math.SQRT1_2, n.y - ja.shadow * Math.SQRT1_2);
	e.stroke();
	let [s, c] = [Math.cos(t.wind), Math.sin(t.wind)];
	for (let n of t.poles) {
		if (!n.apex) continue;
		let t = n.x + a * s, r = n.y + a * c, [i, l] = [-c * (o / 2), o / 2 * s];
		e.fillStyle = ja.cloth, e.beginPath(), e.moveTo(n.x + i, n.y + l), e.lineTo(t, r), e.lineTo(n.x - i, n.y - l), e.closePath(), e.fill(), e.fillStyle = ja.stripe, e.beginPath(), e.moveTo(n.x + .45 * a * s + .55 * i, n.y + .45 * a * c + .55 * l), e.lineTo(n.x + .6 * a * s + .4 * i, n.y + .6 * a * c + .4 * l), e.lineTo(n.x + .6 * a * s - .4 * i, n.y + .6 * a * c - .4 * l), e.lineTo(n.x + .45 * a * s - .55 * i, n.y + .45 * a * c - .55 * l), e.closePath(), e.fill();
	}
	let l = new Path2D(), u = new Path2D();
	for (let e of t.poles) l.moveTo(e.x + r, e.y), l.arc(e.x, e.y, r, 0, 2 * Math.PI), u.moveTo(e.x + r * .45, e.y), u.arc(e.x, e.y, r * .45, 0, 2 * Math.PI);
	e.fillStyle = ja.pole, e.fill(l), e.strokeStyle = ja.edge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(l), e.fillStyle = ja.band, e.fill(u), e.restore();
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
function Ia(e) {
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
function La(e, t, n) {
	let r = !1, i = e.points;
	for (let e = 0, a = i.length - 1; e < i.length; a = e++) {
		let [o, s] = i[e], [c, l] = i[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function Ra(e, t, n) {
	let r = e.points, i = (t % 1 + 1) % 1 * r.length, [a, o] = r[Math.floor(i) % r.length], [s, c] = r[(Math.floor(i) + 1) % r.length], l = i - Math.floor(i), u = a + (s - a) * l, d = o + (c - o) * l, f = Math.hypot(u - e.cx, d - e.cy);
	return [u + (u - e.cx) / f * n, d + (d - e.cy) / f * n];
}
function za(e) {
	return e.points.reduce((t, [n, r], i) => {
		let [a, o] = e.points[(i + 1) % e.points.length];
		return t + Math.hypot(a - n, o - r);
	}, 0);
}
function Ba(e, t) {
	let n = L(e, 8), r = Math.round(za(t) / V.treeEvery), [i, a] = V.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = Ra(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(V.treeRadius[0], V.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function Va(e, t) {
	let n = L(e, 9), r = Math.round(za(t) / V.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = Ra(t, r + n.between(-.004, .004), n.between(-V.rockSpread, V.rockSpread));
			Math.abs(xt(e, a, o).offset) < e.width / 2 + V.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(V.rockRadius[0], V.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function Ha(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(xt(e, i, a).offset) - e.width / 2 - V.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(V.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function Ua(e, t) {
	let n = L(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < V.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		La(t, o, s) && (Math.abs(xt(e, o, s).offset) < e.width / 2 + V.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < V.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(V.hutSize[0], V.hutSize[1]),
			angle: n.between(0, Math.PI)
		}));
	}
	return a;
}
function Wa(e, t, n, r, i, a) {
	for (let o = 0; o <= 2 * a; o++) {
		let s = i + o * Math.PI / a, c = o % 2 == 0 ? r : r * .62;
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function Ga(e, t, n, r, i, a) {
	for (let o = 0; o <= a; o++) {
		let s = i + o * 2 * Math.PI / a, c = r * (.75 + .25 * Math.sin(3 * s + i * 5));
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function Ka(e) {
	let t = Ia(e), n = new Path2D();
	t.points.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t)), n.closePath();
	let r = new Path2D(), i = 5e3;
	r.rect(t.cx - i, t.cy - i, 2 * i, 2 * i), r.addPath(n);
	let a = new Path2D(), o = [new Path2D(), new Path2D()], s = new Path2D();
	for (let n of Ba(e, t).sort((e, t) => t.y - e.y)) {
		let e = V.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), Wa(o[0], n.x, n.y, n.r, n.angle, 9), Wa(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), Wa(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of Va(e, t)) {
		let e = V.fall * n.r * .6;
		a.moveTo(n.x + e + n.r, n.y - e), a.arc(n.x + e, n.y - e, n.r, 0, 2 * Math.PI), Ga(c, n.x, n.y, n.r, n.angle, 7), Ga(l, n.x - .22 * n.r, n.y + .22 * n.r, n.r * .55, n.angle, 6);
	}
	return {
		land: r,
		line: n,
		shadows: a,
		needles: o,
		treeSnow: s,
		rocks: c,
		rockSnow: l,
		jetty: Ha(e, t),
		huts: Ua(e, t)
	};
}
function qa(e, t, n) {
	let r = V.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = V.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = V.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function Ja(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = V.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = V.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = V.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = V.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function Ya(e, t, n) {
	e.fillStyle = V.land, e.fill(t.land, "evenodd"), e.strokeStyle = V.line, e.lineWidth = Math.max(V.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = V.shadow, e.fill(t.shadows), e.fillStyle = V.rock, e.fill(t.rocks), e.fillStyle = V.rockSnow, e.fill(t.rockSnow), e.fillStyle = V.needles[0], e.fill(t.needles[0]), e.fillStyle = V.needles[1], e.fill(t.needles[1]), e.fillStyle = V.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && qa(e, t.jetty, n);
	for (let n of t.huts) Ja(e, n);
}
// src/drift/ice/depth.ts
var Xa = {
	stops: [
		[0, "rgba(24, 76, 120, 0.45)"],
		[.55, "rgba(40, 96, 140, 0.22)"],
		[.82, "rgba(255, 255, 255, 0)"],
		[1, "rgba(255, 255, 255, 0.28)"]
	],
	margin: 10
};
function Za(e) {
	let t = e.centreX.length, n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e.centreX[i] / t, r += e.centreY[i] / t;
	let i = 0;
	for (let a = 0; a < t; a++) i = Math.max(i, Math.hypot(e.centreX[a] - n, e.centreY[a] - r));
	return {
		cx: n,
		cy: r,
		reach: i + e.width / 2 + Xa.margin
	};
}
function Qa(e) {
	return {
		...Za(e),
		road: pa(e, -e.width / 2, e.width / 2)
	};
}
function $a(e, t) {
	let n = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.reach);
	for (let [e, t] of Xa.stops) n.addColorStop(e, t);
	e.save(), e.fillStyle = n, e.fill(t.road, "evenodd"), e.restore();
}
// src/drift/ice/lake.ts
var eo = {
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
function to(e) {
	let t = L(e, 1), n = e.width / 2, r = Math.round(e.length / eo.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(eo.patchLength[0], eo.patchLength[1]), o = t.between(eo.patchWidth[0], eo.patchWidth[1]);
		return Array.from({ length: eo.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = R(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: da(e, r + n)
			};
		});
	}).flat();
}
function no(e) {
	let t = L(e, 2), n = e.width / 2, r = Math.round(e.length / eo.sheenEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(eo.sheenWidth[0], eo.sheenWidth[1]);
		return {
			from: r,
			to: r + t.between(eo.sheenLength[0], eo.sheenLength[1]),
			offset: t.between(-(n - i), n - i),
			width: i
		};
	});
}
function ro(e) {
	let t = pa(e, -e.width / 2, e.width / 2), n = to(e);
	return {
		road: t,
		rings: eo.rings.map((e) => {
			let t = new Path2D();
			for (let r of n) {
				let [n, i] = [r.rx * e, r.ry * e];
				t.moveTo(r.x + n * Math.cos(r.angle), r.y + n * Math.sin(r.angle)), t.ellipse(r.x, r.y, n, i, r.angle, 0, 2 * Math.PI);
			}
			return t;
		}),
		sheen: no(e).map((t) => {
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
function io(e, t) {
	e.save(), e.fillStyle = eo.colour, e.fill(t.road, "evenodd"), e.clip(t.road, "evenodd"), e.fillStyle = eo.patch;
	for (let n of t.rings) e.fill(n);
	e.strokeStyle = eo.sheen, e.lineCap = "round", e.lineJoin = "round";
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
function ao(e, t) {
	let n = e.length, r = Math.ceil(3 * t), i = Array.from({ length: 2 * r + 1 }, (e, n) => Math.exp(-((n - r) ** 2) / (2 * t * t))), a = i.reduce((e, t) => e + t, 0), o = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let s = 0;
		for (let a = -r; a <= r; a++) s += i[a + r] * e[((t + a) % n + n) % n];
		o[t] = s / a;
	}
	return o;
}
function oo(e) {
	let t = e.length / e.centreX.length, n = ao(e.curvature, H.smooth[0] / t), r = e.width / 2 - H.edge;
	return ao(n.map((e) => Math.max(-r, Math.min(r, H.gain * e))), H.smooth[1] / t);
}
function so(e, t, n, r, i) {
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
function co(e) {
	let t = L(e, 30), n = [];
	for (let r = t.between(0, H.patchEvery); r < e.length; r += H.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(H.patchLength[0], H.patchLength[1]), o = t.between(H.patchWidth[0], H.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(so(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function lo(e, t = !1) {
	let n = [];
	for (let r = 0; r < H.slots; r++) {
		let i = e.length - (r + 1) * H.slotGap;
		(t || !tn(e, i) && !tn(e, i - H.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
	}
	return n;
}
function uo(e) {
	let t = e.centreX.length, n = oo(e), r = new Path2D();
	for (let i = 0; i <= (e.finish > 0 ? t - 1 : t); i++) {
		let a = i % t, o = e.centreX[a] + n[a] * e.normalX[a], s = e.centreY[a] + n[a] * e.normalY[a];
		i === 0 ? r.moveTo(o, s) : r.lineTo(o, s);
	}
	let i = new Path2D();
	for (let t of co(e)) {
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
	for (let [t, n] of lo(e)) {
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
function fo(e, t, n) {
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
function po(e) {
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
function mo(e) {
	return po(e).some((e) => !e.open);
}
function ho(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function go(e) {
	let t = L(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of po(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / U.blotchArea; n++) {
			let r = t.between(U.blotchRadius[0], U.blotchRadius[1]), [a, o] = ho(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / U.stoneArea; n++) {
			let r = t.between(U.stoneRadius[0], U.stoneRadius[1]), [i, o] = ho(e, t, s, c, .3);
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
function _o(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function vo(e) {
	let t = e.centreX.length, n = e.length / t, r = oo(e), i = new Path2D(), a = Array.from({ length: U.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of po(e)) {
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
	let { blotches: s, stones: c, clods: l } = go(e);
	return {
		ruts: i,
		blotches: [_o(s[0]), _o(s[1])],
		stones: [_o(c[0]), _o(c[1])],
		clods: _o(l),
		fades: a
	};
}
function yo(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = U.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = U.light, e.fill(n.blotches[0]), e.fillStyle = U.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = U.rutColour, e.lineWidth = U.rut, e.stroke(n.ruts), e.fillStyle = U.stone, e.fill(n.stones[0]), e.fillStyle = U.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var bo = {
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
function xo(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - bo.margin,
		maxX: n + bo.margin,
		minY: r - bo.margin,
		maxY: i + bo.margin
	};
}
function So(e) {
	let t = L(e, 21), n = xo(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / bo.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(bo.patchRadius[0], bo.patchRadius[1])
	}));
}
function Co(e) {
	let t = e.centreX.length, n = e.length / t, r = L(e, 22);
	return Ma(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(bo.wearRun / n), u = r.between(bo.wear[0], bo.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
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
function wo(e) {
	let t = xo(e), n = new Path2D(), r = L(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !mo(e) && t < c; t += 2 * bo.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + bo.stripe) * -a + c * i, s + (t + bo.stripe) * i + c * a],
			[o + (t + bo.stripe) * -a - c * i, s + (t + bo.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of Co(e)) {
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
		patches: So(e),
		worn: l,
		box: t
	};
}
function To(e, t) {
	e.fillStyle = bo.light, e.fill(t.stripes), e.fillStyle = bo.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = bo.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var Eo = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function Do(e, t, n, r = !1) {
	e.fillStyle = Eo.colour;
	for (let [i, a] of Eo.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * Eo.dir[0], s + t * Eo.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function Oo(e, t, n) {
	e.fillStyle = Eo.colour;
	for (let [r, i] of Eo.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * Eo.dir[0], o + i * n * Eo.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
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
function ko(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(W.bendClear / n);
	for (let [n, , a] of Ma(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(W.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = Vo(e, n, a * (e.width / 2 + W.fenceOut));
		n < t && r[n % t] === 0 && Bo(e, i, W.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function Ao(e, t) {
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
		[...Go(o), [o.x, o.y]].every((t) => Bo(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: ko(e)
	};
}
function jo(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function Mo(e, t) {
	t.barn !== void 0 && Oo(e, [jo(t.barn)], W.shade.barn), t.tractor !== void 0 && Oo(e, [jo(t.tractor)], W.shade.tractor), Oo(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: W.post,
		width: W.post
	})), W.shade.fence);
}
function No(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Po(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = W.wood, e.lineWidth = Math.max(W.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = W.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - W.post / 2, r - W.post / 2, W.post, W.post);
	let r = t.barn;
	r !== void 0 && No(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = W.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = W.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = W.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = W.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && No(e, i, () => {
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
function Fo(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function Io(e, t, n = []) {
	let r = L(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += G.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = Fo(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(G.coats.length)
		});
	}
	let a = [], [o, s] = G.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + G.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = Fo(t, e, G.hedgeAt + G.hedge + .5 + o / 2);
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
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = Vo(e, a, i * (e.width / 2 + G.hutOut + G.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: G.hut[0],
			depth: G.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [...Go(u), [o, s]], f = d.every((t) => Bo(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => Wo(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function Lo(e, t) {
	let [n, r] = Fo(t.area, 0, G.hedgeAt + G.hedge / 2);
	Oo(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: G.hedge
	}], G.shade.hedge);
	let [i, a] = G.car;
	if (Oo(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), G.shade.car), Do(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: G.person
	})), G.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		Oo(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], G.shade.hut);
	}
}
function Ro(e, t, n) {
	e.save();
	let [r, i] = G.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = G.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = G.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + G.hedge / 2; e <= t.area.length / 2 - G.hedge / 2; e += G.hedge * .6) {
		let [n, r] = Fo(t.area, e, G.hedgeAt + G.hedge / 2);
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
function zo(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function Bo(e, [t, n], r) {
	return zo(e, t, n) >= e.width / 2 + r;
}
function Vo(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Ho(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of Ma(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / K.tight, f = e.width / 2 + (d ? K.wallOut : K.baleOut), p = d ? K.wallEvery : K.bale[0] + K.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = Vo(e, s, l * f);
			if (!Bo(e, [c, u], K.clear)) continue;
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
				let [t, n] = Vo(e, s, l * (f + K.bale[1] + K.baleGap));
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
			let [_, v] = Vo(e, s, l * (f + K.tyre * 1.75)), [y, b] = [e.tangentX[h] * K.wallEvery * .5, e.tangentY[h] * K.wallEvery * .5];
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
function Uo(e, t, n = K.treeArea) {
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
		Bo(e, [d, f], K.treeClear + u) && (t.some((e) => Wo(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function Wo(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function Go(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function Ko(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = Vo(e, c, s * (e.width / 2 + K.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [...Go(p), [u, d]].every((t) => Bo(e, t, K.clear)), h = o === void 0 || !Go(p).some(([e, t]) => Wo(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(K.stand, K.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(K.pits, -K.pits[0] / 2 - 4, a)
	};
}
function qo(e, t = !1) {
	let n = mo(e), { tyres: r, bales: i } = Ho(e, n), { stand: a, pits: o } = Ko(e), s = n ? Ao(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? Io(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: Uo(e, [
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
function Jo(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Yo(e, t) {
	Jo(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = K.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = K.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = K.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function Xo(e, t) {
	Jo(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = K.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = K.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Zo(e, t, n) {
	e.save();
	let [r, i] = K.bale;
	Do(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: K.tyre
	})), K.shade.tyre, !0), Oo(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), K.shade.bale);
	for (let [n, r] of [[t.stand, K.shade.stand], [t.pits, K.shade.pits]]) n !== void 0 && Oo(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && Mo(e, t.farm), t.crowd !== void 0 && Lo(e, t.crowd), Do(e, t.trees, K.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + K.tyre, n), a.arc(e, n, K.tyre, 0, 2 * Math.PI), o.moveTo(e + K.tyre * .45, n), o.arc(e, n, K.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = K.rubber, e.fill(a), e.fillStyle = K.tyreInner, e.fill(o);
	let [s, c] = K.bale;
	e.fillStyle = K.straw, e.strokeStyle = K.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && Yo(e, t.stand), t.pits !== void 0 && Xo(e, t.pits), t.farm !== void 0 && Po(e, t.farm, n), t.crowd !== void 0 && Ro(e, t.crowd, n), K.leaves.forEach((n, r) => {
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
var Qo = {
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
function $o(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of Ma(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < Qo.radius[0] || s > Qo.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Qo.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, Qo.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function es(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function ts(e) {
	if (mo(e)) return;
	let t = L(e, 60), n = e.width / 2 + Qo.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of $o(e)) {
		o.forEach(([t, i], o) => {
			let s = es(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...es(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / Qo.pebbleArea; o++) {
			let [o, l] = es(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between(Qo.pebble[0], Qo.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function ns(e, t, n) {
	e.fillStyle = Qo.gravel, e.fill(t.gravel), e.strokeStyle = Qo.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = Qo.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = Qo.pebbles[1], e.fill(t.pebbles[1]);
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
function rs(e) {
	let t = e.centreX.length, n = e.length / t, r = Ma(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / q.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < q.run) return;
		let l = -Math.sign(e.curvature[o]);
		q.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + q.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			zo(e, u, d) < e.width / 2 + q.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: q.at.length - o
			});
		});
	}), i;
}
function is(e) {
	let t = Math.round(q.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + q.post
	};
}
function as(e) {
	return {
		gantry: is(e),
		boards: rs(e),
		country: mo(e)
	};
}
function os(e, t, n) {
	let r = Math.max(1, q.leastPixels * n / q.board[0]), [i, a] = [q.board[0] * r, q.board[1] * r];
	e.save(), Oo(e, t.boards.map((e) => ({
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
	Oo(e, [{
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
function ss(e, t, n, r) {
	if (t.country) {
		cs(e, t.gantry, n);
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
function cs(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = q.cloth, e.fillRect(-q.beam / 2 - q.banner, -i * .75, q.banner, 1.5 * i), e.fillStyle = q.stripe, e.fillRect(-q.beam / 2 - q.banner * .65, -i * .75, q.banner * .3, 1.5 * i), e.fillStyle = q.timber, e.fillRect(-q.beam / 2, -i, q.beam, 2 * i), e.strokeStyle = q.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * q.beam, -i), e.lineTo(t * q.beam, i);
	e.stroke(), e.fillStyle = q.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, q.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var ls = {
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
function us(e, t = ls.every) {
	let n = L(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(ls.length[0], ls.length[1]) / 2, o = n.between(ls.width[0], ls.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = R(e, t, n.nextFloat() < ls.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: tn(e, t)
		});
	}
	return r;
}
function ds(e) {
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
function fs(e) {
	return mo(e) ? us(e, ls.countryEvery).filter((e, t) => t % ls.dryShare === 0) : [];
}
function ps(e) {
	let t = mo(e);
	return {
		wet: ds(us(e, t ? ls.countryEvery : ls.every)),
		dry: t ? ds(fs(e)) : void 0,
		gloss: t
	};
}
function ms(e, t, n) {
	e.fillStyle = ls.water, e.fill(t.water), e.fillStyle = ls.mud, e.fill(t.mud), e.fillStyle = ls.sheen, e.fill(t.sheen), e.strokeStyle = ls.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function hs(e, t, n, r, i, a) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = ls.damp, e.lineWidth = n, e.stroke(t), r.gloss && (e.strokeStyle = ls.gloss, e.lineWidth = n * .55, e.stroke(t)), ms(e, r.wet, i)) : r.dry !== void 0 && ms(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var gs = {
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
function _s(e) {
	let t = L(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += gs.clodEvery) {
		let a = t.between(gs.clodRadius[0], gs.clodRadius[1]), o = e.width / 2 + t.between(.25, gs.reach - .1), [s, c] = R(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function vs(e) {
	if (!mo(e)) return;
	let t = fa(e, e.width / 2, fa(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of _s(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function ys(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = gs.fringeColour, e.lineWidth = n + 2 * (gs.reach + gs.fringe), e.stroke(t), e.strokeStyle = gs.earth, e.lineWidth = n + 2 * gs.reach, e.stroke(t), e.fillStyle = gs.clod, e.fill(r.clods), e.restore();
}
function bs(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = gs.lipColour, e.lineWidth = Math.max(gs.lip, gs.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var xs = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function Ss(e) {
	let t = e.centreX.length, n = e.length / t;
	return Ma(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(xs.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, xs.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function Cs(e) {
	if (!mo(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + xs.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of Ss(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * xs.light[0] + e.normalY[c] * xs.light[1]);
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
function ws(e, t, n) {
	e.save(), e.fillStyle = xs.lit, e.fill(t.lit), e.fillStyle = xs.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = xs.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var Ts = {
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
function Es(e, t) {
	let n = [], r = [];
	for (let i of t) tn(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function Ds(e) {
	let t = e.centreX.length, n = e.length / t, r = oo(e), i = e.width / 2 - Ts.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of Ma(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(Ts.run / n);
		for (let n = 1; n <= Ts.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * Ts.apart + u * n * Ts.spread * Math.max(0, c))]);
			}
			o.push(...Es(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / Ts.tight) continue;
		let p = i - Math.round(Ts.brake / n);
		for (let n of Ts.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...Es(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function Os(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function ks(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = Ds(e);
	return {
		fans: Os(e, t),
		brakes: Os(e, n)
	};
}
function As(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = Ts.width, e.strokeStyle = Ts.fanColour, e.stroke(t.fans), e.strokeStyle = Ts.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var js = {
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
function Ms(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of lo(e, !0)) {
		let i = t - js.slotDepth, [a, o] = [r + js.slotWidth / 2, r - js.slotWidth / 2];
		n.push([
			R(e, i, a),
			R(e, t, a),
			R(e, t, o),
			R(e, i, o)
		]);
	}
	return n.push([R(e, 0, t), R(e, 0, -t)]), n;
}
function Ns(e) {
	if (!mo(e)) return;
	let t = L(e, 90), n = new Path2D(), r = new Path2D(), i = Ms(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * js.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * js.scatter, a + e * (s - a) + t.between(-1, 1) * js.scatter];
				r.moveTo(n + js.speck, c), r.arc(n, c, js.speck, 0, 2 * Math.PI);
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
function Ps(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = js.colour, e.lineWidth = js.line, e.stroke(t.line), e.lineWidth = Math.max(js.width, n), e.stroke(t.marks), e.fillStyle = js.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var Fs = {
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
function Is(e) {
	let t = L(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - Fs.margin,
		r + Fs.margin,
		i - Fs.margin,
		a + Fs.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / Fs.tuftArea) }, () => s(Fs.blade)), l = Array.from({ length: Math.round(o / Fs.longArea) }, () => s(Fs.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of Ma(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < Fs.specks; n++) {
			let n = Fs.spatter[0] + (Fs.spatter[1] - Fs.spatter[0]) * t.nextFloat() ** 2, [r, i] = R(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(Fs.speck[0], Fs.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function Ls(e) {
	if (!mo(e)) return;
	let { tufts: t, long: n, spatter: r } = Is(e), i = [new Path2D(), new Path2D()];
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
function Rs(e, t, n) {
	e.save(), e.fillStyle = Fs.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = Fs.tufts[n], e.stroke(t);
	}), e.fillStyle = Fs.dirt, e.fill(t.spatter), e.restore();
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
function zs(e) {
	let t = L(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += J.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + J.out[0] + (J.out[1] - J.out[0]) * t.nextFloat() ** 1.5, c = t.between(J.radius[0], J.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: J.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / J.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		zo(e, l, u) - c * 1.15 < e.width / 2 + J.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function Bs(e, t) {
	let n = L(e, 111);
	return t.flatMap((e) => Array.from({ length: J.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(J.reach[0], J.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function Vs(e, t) {
	if (!mo(e)) return;
	let n = zs(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of Bs(e, t)) a.moveTo(n, r), a.lineTo(i, o);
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
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = zo(e, u, d) > e.width / 2 + 3;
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
function Hs(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = J.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = J.rootColour, e.lineWidth = Math.max(J.root, .8 * n), e.stroke(t.roots), Do(e, t.rocks, J.shadow), e.fillStyle = J.stone, e.fill(t.stones), e.strokeStyle = J.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = J.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var Us = {
	width: .9,
	block: 2,
	exitRun: 6,
	red: "#c8332b",
	white: "#eef1f3"
};
function Ws(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !tn(e, e.distance[n % t]), i = [], a = (e, n, a) => {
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
	for (let [r, i, o] of Ma(e)) {
		let s = Math.sign(e.curvature[i]), c = o < r ? o + t : o, l = i < r ? i + t : i;
		a(r, c, s), a(l, c + Math.round(Us.exitRun / n), -s);
	}
	return i;
}
function Gs(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(Us.block / n)), i = e.width / 2, a = i - Us.width, o = new Path2D(), s = new Path2D(), c = (n, r) => [e.centreX[n % t] + r * e.normalX[n % t], e.centreY[n % t] + r * e.normalY[n % t]];
	for (let t of Ws(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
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
function Ks(e, t) {
	e.fillStyle = Us.red, e.fill(t.red), e.fillStyle = Us.white, e.fill(t.white);
}
// src/drift/concrete/floor.ts
var qs = {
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
function Js(e, t, n, r) {
	return Math.abs(xt(e, t, n).offset) > e.width / 2 + e.apron + r;
}
function Ys(e, t, n, r, i, a) {
	let [o, s] = [Math.max(1, Math.ceil(r / 1.5)), Math.max(1, Math.ceil(i / 1.5))];
	for (let c = 0; c <= o; c++) for (let l = 0; l <= s; l++) if (!Js(e, t + r * c / o, n + i * l / s, a)) return !1;
	return !0;
}
function Xs(e) {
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
function Zs(e, t) {
	let n = new mt(ua(e, 400)), { bayWidth: r, bayDepth: i } = Y, a = Xs(t), o = [], s = [], c = t.minX + Y.kerb + 1;
	a.rows.forEach((a, s) => {
		let l = String.fromCharCode(65 + s), u = 0, d = [], f = () => {
			d.length >= Y.run && o.push(...d), d = [];
		};
		for (let o = c; o + r <= t.maxX - Y.kerb - 1; o += r) u += 1, Ys(e, o, a.y, r, i, Y.bayClear) ? d.push({
			x: o,
			y: a.y,
			opens: a.opens,
			label: `${l}${u}`,
			oil: n.between(0, 1) < Y.oily
		}) : f();
		f();
	}), a.spines.forEach((n, i) => {
		let a = 0;
		for (let o = c + Y.pillarEvery * r; o < t.maxX - r; o += Y.pillarEvery * r) a += 1, Js(e, o, n, Y.pillarClear) && s.push({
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
		for (let r = t.minX + Y.arrowGap / 2; r < t.maxX - Y.arrow; r += Y.arrowGap) Ys(e, r - Y.arrow / 2, n - 1, Y.arrow, 2, Y.arrowClear) && u.push({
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
		ramp: Qs(e, t),
		signs: $s(t)
	};
}
function Qs(e, t) {
	let { rampWidth: n, rampLength: r } = Y, i = [];
	for (let e = t.minY + Y.bayDepth + 1; e + n <= t.maxY - Y.bayDepth - 1; e += 1) i.push(e);
	for (let a of [t.maxX - r, t.minX]) {
		let o = i.find((t) => Ys(e, a, t, r, n, Y.rampClear));
		if (o !== void 0) return {
			x: a,
			y: o,
			w: r,
			h: n,
			up: a === t.minX ? -1 : 1
		};
	}
}
function $s(e) {
	let t = Y.wall / 2;
	return [{
		x: e.minX - t,
		y: e.maxY - .3 * (e.maxY - e.minY)
	}, {
		x: e.maxX + t,
		y: e.minY + .3 * (e.maxY - e.minY)
	}];
}
function ec(e, t, n, r, i, a) {
	e.save(), e.translate(n, r), e.scale(i / 100, -i / 100), e.fillStyle = a, e.font = "bold 100px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, 0, 0), e.restore();
}
function tc(e, t, n, r, i, a) {
	e.save(), e.beginPath(), e.rect(t, n, r, i), e.clip(), e.fillStyle = Y.hazard, e.fillRect(t, n, r, i), e.fillStyle = Y.hazardDark;
	for (let o = -i; o < r; o += 2 * a) e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + o + a, n), e.lineTo(t + o + a + i, n + i), e.lineTo(t + o + i, n + i), e.fill();
	e.restore();
}
function nc(e, t, n) {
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
		ec(e, n.label, n.x + r / 2, t, Y.number, Y.numberColour);
	}
}
function rc(e, { x: t, y: n, dir: r }) {
	let i = Y.arrow;
	e.save(), e.translate(t, n), e.scale(r, 1), e.fillStyle = Y.paint, e.beginPath(), e.moveTo(-i / 2, -.25), e.lineTo(i / 2 - 1, -.25), e.lineTo(i / 2 - 1, -.8), e.lineTo(i / 2, 0), e.lineTo(i / 2 - 1, .8), e.lineTo(i / 2 - 1, .25), e.lineTo(-i / 2, .25), e.closePath(), e.fill(), e.restore();
}
function ic(e, t, n) {
	let { x: r, y: i, w: a, h: o, up: s } = t;
	e.fillStyle = Y.rampColour, e.fillRect(r, i, a, o);
	let c = new Path2D();
	for (let e = r + .4; e < r + a; e += .6) c.moveTo(e, i), c.lineTo(e, i + o);
	e.strokeStyle = Y.rampGroove, e.lineWidth = Math.max(.08, .5 * n), e.stroke(c), tc(e, r, i, a, .5, .5), tc(e, r, i + o - .5, a, .5, .5), e.strokeStyle = Y.paint, e.lineWidth = Math.max(.25, n), e.lineJoin = "miter";
	for (let t of [
		.3,
		.5,
		.7
	]) {
		let n = r + t * a;
		e.beginPath(), e.moveTo(n - s * .8, i + o / 2 - 1.6), e.lineTo(n + s * .8, i + o / 2), e.lineTo(n - s * .8, i + o / 2 + 1.6), e.stroke();
	}
	ec(e, s === 1 ? "P3" : "P1", r + (s === 1 ? .88 : .12) * a, i + o / 2, 1.4, Y.paint);
}
function ac(e, t, n) {
	let { box: r } = t, [i, a] = [r.maxX - r.minX, r.maxY - r.minY];
	e.fillStyle = qs.floor, e.fillRect(r.minX, r.minY, i, a), e.save(), e.beginPath(), e.rect(r.minX, r.minY, i, a), e.clip();
	for (let n of t.lamps) {
		let t = e.createRadialGradient(n.x, n.y, 0, n.x, n.y, Y.pool);
		t.addColorStop(0, Y.poolColour), t.addColorStop(.5, "rgba(255, 222, 160, 0.08)"), t.addColorStop(1, "rgba(255, 222, 160, 0)"), e.fillStyle = t, e.fillRect(n.x - Y.pool, n.y - Y.pool, 2 * Y.pool, 2 * Y.pool);
	}
	e.strokeStyle = Y.jointColour, e.lineWidth = Math.max(.04, .6 * n), e.stroke(t.joints), t.ramp !== void 0 && ic(e, t.ramp, n), nc(e, t.bays, n);
	for (let n of t.arrows) rc(e, n);
	e.restore();
	for (let r of t.pillars) {
		let [t, i] = [Y.bandSide, Y.pillarSide];
		tc(e, r.x - t / 2, r.y - t / 2, t, t, .3), e.fillStyle = Y.pillarColour, e.fillRect(r.x - i / 2, r.y - i / 2, i, i), .6 / n >= 3.5 && ec(e, r.label, r.x, r.y, .6, Y.hazardDark);
	}
	e.lineJoin = "miter", e.strokeStyle = Y.kerbColour, e.lineWidth = Y.kerb, e.strokeRect(r.minX + Y.kerb / 2, r.minY + Y.kerb / 2, i - Y.kerb, a - Y.kerb), e.strokeStyle = Y.kerbEdge, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX + Y.kerb, r.minY + Y.kerb, i - 2 * Y.kerb, a - 2 * Y.kerb), e.strokeStyle = Y.wallColour, e.lineWidth = Y.wall, e.strokeRect(r.minX - Y.wall / 2, r.minY - Y.wall / 2, i + Y.wall, a + Y.wall), e.strokeStyle = Y.wallTop, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX - Y.wall, r.minY - Y.wall, i + 2 * Y.wall, a + 2 * Y.wall);
	for (let r of t.signs) {
		let t = Y.sign;
		e.fillStyle = Y.signColour, e.fillRect(r.x - t / 2, r.y - t / 2, t, t), e.strokeStyle = "#ffffff", e.lineWidth = Math.max(.12, n), e.strokeRect(r.x - t / 2 + .25, r.y - t / 2 + .25, t - .5, t - .5), ec(e, Y.level, r.x, r.y, 1.8, "#ffffff");
	}
}
// src/drift/sand/beach.ts
var oc = {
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
function sc(e) {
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
function cc(e, t, n, r) {
	return Math.abs(xt(e, t, n).offset) > e.width / 2 + r;
}
function lc(e) {
	let t = L(e, 300), [n, r, i, a] = sc(e), o = new Path2D(), s = new Path2D(), c = Math.round((r - n) * (a - i) / X.rippleArea);
	for (let l = 0; l < c; l++) {
		let c = t.between(n, r), l = t.between(i, a), u = t.between(X.rippleLength[0], X.rippleLength[1]);
		if (!cc(e, c, l, X.rippleClear + u / 2)) continue;
		let d = X.wind + Math.PI / 2 + t.between(-X.windSpread, X.windSpread), [f, p] = [Math.cos(d), Math.sin(d)];
		for (let [e, t] of [[o, 0], [s, .18]]) for (let n = 0; n <= 6; n++) {
			let r = (n / 6 - .5) * u, i = X.rippleWave * Math.sin(n / 6 * Math.PI) + t, a = c + r * f - i * p, o = l + r * p + i * f;
			n === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
		}
	}
	return [o, s];
}
function uc(e) {
	let t = L(e, 301), [n, r, i, a] = sc(e), o = new Path2D(), s = 0;
	for (let c = 0; s < X.clumps && c < X.clumps * 20; c++) {
		let c = t.between(n, r), l = t.between(i, a);
		if (cc(e, c, l, X.clumpClear)) {
			s += 1;
			for (let e = 0; e < X.blades; e++) {
				let e = c + t.between(-X.clumpSpread, X.clumpSpread) * .4, n = l + t.between(-X.clumpSpread, X.clumpSpread) * .4, r = t.between(0, 2 * Math.PI), i = t.between(X.blade[0], X.blade[1]);
				o.moveTo(e, n), o.lineTo(e + i * Math.cos(r), n + i * Math.sin(r));
			}
		}
	}
	return o;
}
function dc(e) {
	let t = fa(e, X.lanes.offset);
	return fa(e, -X.lanes.offset, t);
}
function fc(e) {
	let t = new Path2D(), n = new Path2D(), r = e.centreX.length, i = e.length / r;
	for (let [a, o, s] of Ma(e)) {
		let c = -Math.sign(e.curvature[o]) * (e.width / 2 + X.postOut), l = (s - a + r) % r, u = !1;
		for (let r = a * i; r <= (a + l) * i; r += X.postGap) {
			let [i, a] = R(e, r, c);
			t.moveTo(i + X.postRadius, a), t.arc(i, a, X.postRadius, 0, 2 * Math.PI), u ? n.lineTo(i, a) : n.moveTo(i, a), u = !0;
		}
	}
	return [t, n];
}
function pc(e) {
	let t = L(e, 302), [n, r, i, a] = sc(e), o = [];
	for (let s = 0; o.length < X.logs && s < X.logs * 30; s++) {
		let s = t.between(n + X.margin / 2, r - X.margin / 2), c = t.between(i + X.margin / 2, a - X.margin / 2);
		cc(e, s, c, X.logClear) && o.push({
			x: s,
			y: c,
			angle: t.between(0, Math.PI),
			length: t.between(X.logLength[0], X.logLength[1]),
			width: t.between(X.logWidth[0], X.logWidth[1])
		});
	}
	return o;
}
function mc(e) {
	let [t, n] = lc(e), [r, i] = fc(e);
	return {
		verge: X.verge,
		ripples: t,
		ripplesLight: n,
		grass: uc(e),
		lanes: dc(e),
		posts: r,
		rope: i,
		logs: pc(e)
	};
}
function hc(e, t, n) {
	e.lineCap = "round", e.lineWidth = Math.max(.12, n), e.strokeStyle = X.rippleLight, e.stroke(t.ripplesLight), e.strokeStyle = X.ripple, e.stroke(t.ripples);
	for (let r of t.logs) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.roundRect(-r.length / 2, -r.width / 2, r.length, r.width, r.width / 2), e.fillStyle = X.log, e.fill(), e.strokeStyle = X.logEdge, e.lineWidth = Math.max(.06, n), e.stroke(), e.restore();
	e.strokeStyle = X.grass, e.lineWidth = Math.max(.12, n), e.stroke(t.grass);
}
function gc(e, t, n, r) {
	e.lineJoin = "round", e.strokeStyle = oc.verge, e.lineWidth = n + 2 * r.verge, e.stroke(t), e.strokeStyle = oc.road, e.lineWidth = n, e.stroke(t), e.strokeStyle = X.lanes.colour, e.lineWidth = X.lanes.width, e.stroke(r.lanes);
}
function _c(e, t, n) {
	e.strokeStyle = X.rope, e.lineWidth = Math.max(.08, n), e.stroke(t.rope), e.fillStyle = X.post, e.fill(t.posts);
}
// src/drift/garage/paint.ts
var vc = 9, yc = 2.6;
function bc(e, t, n, r, i) {
	if (t.glow === "") return;
	e.save(), e.globalCompositeOperation = "lighter", e.scale(1, r * 1.5 / n);
	let a = n * .78, o = e.createRadialGradient(0, 0, a * .2, 0, 0, a);
	o.addColorStop(0, `rgba(${t.glow}, ${.35 + .4 * i})`), o.addColorStop(1, `rgba(${t.glow}, 0)`), e.fillStyle = o, e.beginPath(), e.arc(0, 0, a, 0, 2 * Math.PI), e.fill(), e.restore();
}
function xc(e, t, n, r, i) {
	if (i <= 0) return;
	let a = n / 2, o = t.lamps === "bar" ? [0] : [r * .3, -r * .3];
	e.save(), e.globalCompositeOperation = "lighter";
	let s = e.createLinearGradient(a, 0, a + vc, 0);
	s.addColorStop(0, `rgba(${t.beam}, ${.24 * i})`), s.addColorStop(1, `rgba(${t.beam}, 0)`), e.fillStyle = s;
	for (let n of o) {
		let i = t.lamps === "bar" ? yc * 1.3 : yc;
		e.beginPath(), e.moveTo(a, n - r * .12), e.lineTo(a + vc, n - i), e.lineTo(a + vc, n + i), e.lineTo(a, n + r * .12), e.closePath(), e.fill();
	}
	e.restore();
}
function Sc(e, t, n, r, i) {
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
function Cc(e, t, n, r, i) {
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
}, wc = 110, Tc = 5, Ec = .5, Dc = 20, Oc = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, kc = /* @__PURE__ */ new Set(["Mudlark Woods"]), Ac = 8;
function jc(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function Mc(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function Nc(e, t, n) {
	return Math.abs(xt(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function Pc(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => Nc(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function Fc(e, t, n) {
	let r = new Path2D();
	r.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let i = Mc(e, e.width / 2 + e.apron);
	i.addPath(Mc(e, -(e.width / 2 + e.apron)));
	let a = new Path2D();
	if (!n) return {
		slab: r,
		apron: i,
		bays: a
	};
	Pc(e, a, t.minX, t.maxX, t.maxY, -1), Pc(e, a, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) Pc(e, a, t.minX, t.maxX, n, 1), Pc(e, a, t.minX, t.maxX, n, -1);
	return {
		slab: r,
		apron: i,
		bays: a
	};
}
function Ic(e, t = void 0, n = "") {
	let r = e.centreX.length, i = jc(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = e.dirt.map(([t, n]) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), jc(e, i, o);
	}), s = new Path2D(), c = !1;
	for (let t = 0; !e.ice && e.floor !== "sand" && t <= (e.finish > 0 ? r - 1 : r); t++) {
		let n = e.distance[t % r], i = ![
			-Oc.clear,
			0,
			Oc.clear
		].some((t) => tn(e, (n + t + e.length) % e.length));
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
		let t = e.floor === "concrete" ? Zs(e, v) : void 0;
		return {
			road: i,
			lot: Fc(e, v, t === void 0),
			concrete: t,
			sand: void 0,
			dirt: o,
			line: new Path2D(),
			start: u,
			finish: d,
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
	if (e.floor === "sand") return Lc(e, i, o, s, u, d, v);
	let y = e.ice ? void 0 : qo(e, kc.has(n));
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
		lake: e.ice ? ro(e) : void 0,
		cracks: e.ice ? wa(e) : void 0,
		banks: e.ice ? _a(e) : void 0,
		shore: e.ice ? Ka(e) : void 0,
		poles: e.ice ? Pa(e) : void 0,
		depth: e.ice ? Qa(e) : void 0,
		curbs: e.ice ? void 0 : Gs(e),
		grass: e.ice ? void 0 : wo(e),
		asphalt: e.ice ? void 0 : uo(e),
		dirtLook: e.ice ? void 0 : vo(e),
		scenery: y,
		runoff: e.ice ? void 0 : ts(e),
		gantry: e.ice ? void 0 : as(e),
		puddles: e.ice ? void 0 : ps(e),
		berm: e.ice ? void 0 : vs(e),
		banking: e.ice ? void 0 : Cs(e),
		ruts: e.ice ? void 0 : ks(e),
		chalk: e.ice ? void 0 : Ns(e),
		rough: e.ice ? void 0 : Ls(e),
		rocks: y === void 0 ? void 0 : Vs(e, y.trees)
	};
}
function Lc(e, t, n, r, i, a, o) {
	return {
		road: t,
		lot: void 0,
		concrete: void 0,
		sand: mc(e),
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
function Rc(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(Dc, e));
	return {
		x: n.x + a(Ec * (n.vx * r - n.vy * i)),
		y: n.y + a(Ec * (n.vx * i + n.vy * r)),
		scale: Math.max(t / wc, Tc)
	};
}
function zc(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Bc(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function Vc(e, t, n, r) {
	let i = n.lot;
	n.concrete === void 0 ? (e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab)) : ac(e, n.concrete, r), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = n.concrete === void 0 ? Z.rubber : qs.rubber, e.lineWidth = n.concrete === void 0 ? t.width : .6 * t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), Gc(e, n.start), n.finish !== void 0 && Gc(e, n.finish);
}
function Hc(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function Uc(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Wc(e, t, n, r, i) {
	if (n.lot !== void 0) Vc(e, t, n, r);
	else if (n.sand !== void 0) hc(e, n.sand, r), gc(e, n.road, t.width, n.sand), _c(e, n.sand, r), Gc(e, n.start), n.finish !== void 0 && Gc(e, n.finish);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && Ya(e, n.shore, r), n.grass !== void 0 && To(e, n.grass), n.rough !== void 0 && Rs(e, n.rough, r), n.rocks !== void 0 && Hs(e, n.rocks, r), n.runoff !== void 0 && ns(e, n.runoff, r), n.banking !== void 0 && ws(e, n.banking, r), n.scenery !== void 0 && Zo(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Z.iceEdge : Z.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road)) : ys(e, n.road, t.width, n.berm) : va(e, n.banks), n.lake === void 0 ? (e.strokeStyle = Z.asphalt, e.lineWidth = t.width, e.stroke(n.road)) : io(e, n.lake), n.depth !== void 0 && $a(e, n.depth), n.asphalt !== void 0 && fo(e, n.asphalt, r), n.curbs !== void 0 && Ks(e, n.curbs), n.cracks !== void 0 && Ta(e, n.cracks, r), n.banks !== void 0 && ya(e, n.banks), n.poles !== void 0 && Fa(e, n.poles, r), e.strokeStyle = Z.dirt;
		for (let t of n.dirt) e.stroke(t);
		n.dirtLook !== void 0 && yo(e, t, n.dirtLook), n.ruts !== void 0 && As(e, n.ruts), n.berm !== void 0 && bs(e, n.berm, r), n.puddles !== void 0 && hs(e, n.road, t.width, n.puddles, r, i), e.strokeStyle = Z.line, e.lineWidth = Math.max(Oc.width, r), e.setLineDash([Oc.dash, Oc.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? Gc(e, n.start) : Ps(e, n.chalk, r), n.finish !== void 0 && Gc(e, n.finish), n.gantry !== void 0 && os(e, n.gantry, r);
	}
}
function Gc(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / Ac;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < Ac; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Kc(e, t, n) {
	let r = n.ice;
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = r ? Z.carved : n.floor === "sand" ? oc.marks : n.floor === "concrete" ? qs.marks : Z.marks, e.lineWidth = qc.wheel[1] * 1.2, e.stroke(), r && (e.strokeStyle = Z.groove, e.lineWidth = qc.wheel[1] * .35, e.stroke());
}
var qc = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function Jc(e, t, n, r, i, a = [1, 1], o, s = 0) {
	let c = t.car, l = M.carLength, u = M.carWidth;
	e.save(), e.globalAlpha = r, Oo(e, [{
		x: c.x,
		y: c.y,
		angle: c.heading,
		length: l * a[0],
		width: u * a[1]
	}], qc.shadow), e.translate(c.x, c.y), e.rotate(c.heading), e.scale(a[0], a[1]), o !== void 0 && !t.disqualified && (bc(e, o, l, u, s), xc(e, o, l, u, s));
	let [d, f] = qc.wheel;
	e.fillStyle = qc.tyre;
	for (let [t, n] of Sr) e.save(), e.translate(t, n), t > 0 && e.rotate(c.steer), e.fillRect(-d / 2, -f / 2, d, f), e.restore();
	let p = Math.max(-qc.mostRoll, Math.min(qc.mostRoll, -qc.roll * c.vx * c.yawRate));
	e.translate(0, p);
	let m = u * .86;
	e.fillStyle = t.disqualified ? Z.out : n, e.fillRect(-l / 2, -m / 2, l, m), o !== void 0 && !t.disqualified && Sc(e, o.decal, o.trim, l, m), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-l / 2, -m / 2, l, m), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(l * .08, -m * .38, l * .2, m * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-l * .22, -m * .36, l * .3, m * .72), o !== void 0 && Cc(e, o, l, m, t.disqualified ? 0 : s), e.restore();
}
function Yc(e, t, n, r) {
	Jc(e, {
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
function Xc(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = zc(t.paths, i - 8, i - 8);
	Bc(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, t.look.paint]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Zc(e) {
	return e.ice ? Z.snow : e.floor === "sand" ? oc.dune : e.floor === "concrete" ? qs.outside : Z.grass;
}
function Qc(e, t, n, r, i, a, o) {
	e.setTransform(o, 0, 0, o, 0, 0), e.fillStyle = Zc(t), e.fillRect(0, 0, a[0], a[1]), Bc(e, i, o, [0, 0], a), Wc(e, t, n, 1 / i.scale, !1), r !== void 0 && Hc(e, r, new Uint8Array(r.conesX.length), 1 / i.scale), e.setTransform(1, 0, 0, 1, 0, 0);
}
function $c(e, t, n, r, i, a) {
	Qc(e, t, n, r, zc(n, i[0], i[1]), i, a);
}
function el(e, t, n, r) {
	let { daylight: i } = t;
}
function tl(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Zc(t.track), e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? zc(t.paths, n[0], n[1]) : Rc(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	Bc(e, a, r, t.shake, n), Wc(e, t.track, t.paths, 1 / a.scale, t.wet), Kc(e, t.marks, t.track), t.lot !== void 0 && (Uc(e, t.flights, 1 / a.scale), Hc(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (Da(e, t.track, t.ghost, Z.ghost, .6), Da(e, t.track, t.you, t.look.paint, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	Jc(e, t.ghost, Z.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-M.carLength / 2, -M.carWidth / 2, M.carLength, M.carWidth), e.restore()), Jc(e, t.you, t.look.paint, 1, 1 / a.scale, t.carScale, t.look, t.daylight.dark), t.paths.gantry !== void 0 && ss(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), el(e, t, 1 / a.scale, Math.hypot(n[0], n[1]) / a.scale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || Xc(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), Di(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/gamepad.ts
var nl = {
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
function rl(e, t) {
	let n = Math.abs(e);
	return n <= t ? 0 : Math.sign(e) * (n - t) / (1 - t);
}
function il(e, t) {
	return e.buttons[t]?.value ?? 0;
}
function al(e, t) {
	return e.buttons[t]?.pressed ?? !1;
}
function ol(e) {
	let { button: t } = nl, n = -rl(e.axes[0] ?? 0, nl.deadZone), r = +!!al(e, t.left) - !!al(e, t.right), i = Math.max(-1, Math.min(1, n + r)), a = rl(il(e, t.rightTrigger), nl.triggerDeadZone), o = rl(il(e, t.leftTrigger), nl.triggerDeadZone), s = al(e, t.a) || al(e, t.rightBumper) ? 1 : 0;
	if (i !== 0 || a !== 0 || o !== 0 || s !== 0) return {
		steer: i,
		throttle: o > 0 ? -o : a,
		handbrake: s
	};
}
function sl(e, t) {
	return [...e.navigator.getGamepads?.() ?? []].filter((e) => e !== null && e.connected && e.mapping === "standard")[t];
}
function cl(e, t) {
	let n = {
		pause: e !== void 0 && al(e, nl.button.start),
		reset: e !== void 0 && al(e, nl.button.select)
	};
	return {
		presses: {
			pause: n.pause && !t.pause,
			reset: n.reset && !t.reset
		},
		now: n
	};
}
// src/drift/together/replay.ts
function ll(e, t, n) {
	let { inputs: r, checks: i } = e.recorder, a = r.length / 3;
	if (a === 0) return;
	let o = i.length < tr(a) ? [...i, Xn(e.you)] : i;
	return {
		...t,
		build: n,
		physics: Qn,
		shape: $n(e.track),
		inputs: Int8Array.from(r),
		checks: Uint32Array.from(o),
		finish: e.you.lapSteps >= 0 ? e.you.lapSteps : void 0,
		result: Br(e, t.drift)
	};
}
function ul(e, t, n) {
	let r = wr(t, e.wet ? yr : 1, void 0, e.laps, n);
	return r.started = !0, r;
}
function dl(e, t, n, r) {
	let i = ul(e, t, n), a, o = rr(e);
	for (let t = 0; t < o; t++) {
		Pr(i, nr(e, t)), r?.(i);
		let n = t + 1 === o;
		if (a === void 0 && ((t + 1) % Un === 0 || n)) {
			let n = Math.ceil((t + 1) / Un) - 1;
			e.checks[n] !== Xn(i.you) && (a = t + 1);
		}
	}
	let s = [...e.physics === Qn ? [] : ["the handling has changed since the run was recorded"], ...e.shape === $n(t) ? [] : ["the track has changed since the run was recorded"]];
	return {
		session: i,
		differsAt: a,
		changed: s,
		result: Br(i, e.drift)
	};
}
// src/drift/together/bests.ts
function fl(e, t) {
	return `${e}:run:${t}`;
}
function pl(e, t) {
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
function ml(e, t, n) {
	if (e === void 0 || n?.result === void 0) return !1;
	let r = pl(e, t);
	if (r?.result !== void 0 && r.result <= n.result) return !1;
	try {
		return e.setItem(t, ur(n)), !0;
	} catch {
		return !1;
	}
}
function hl(e) {
	let t = rr(e), n = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	};
	return (r, i) => i.steps < t ? nr(e, i.steps) : n;
}
function gl(e, t, n) {
	let r = dl(e, t, n);
	if (r.differsAt === void 0 && r.result !== void 0 && r.result === e.result) return {
		driver: hl(e),
		lap: r.result
	};
}
// src/drift/garage/look.ts
var _l = [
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
], vl = [
	"plain",
	"stripes",
	"band",
	"chevrons",
	"checker",
	"split",
	"bolt",
	"dots"
], yl = [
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
], bl = [
	"twin",
	"quad",
	"bar"
], xl = [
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
], Sl = {
	paint: "ember",
	decal: "plain",
	trim: "night",
	glow: "off",
	lamps: "twin",
	beam: "warm"
};
function Cl(e) {
	let t = typeof e == "object" && e ? e : {}, n = (e, n) => e.find((e) => e === t[n]) ?? Sl[n];
	return {
		paint: n(_l.map((e) => e.id), "paint"),
		decal: n(vl, "decal"),
		trim: n(_l.map((e) => e.id), "trim"),
		glow: n(yl.map((e) => e.id), "glow"),
		lamps: n(bl, "lamps"),
		beam: n(xl.map((e) => e.id), "beam")
	};
}
var wl = (e, t) => e.find((e) => e.id === t) ?? e[0];
function Tl(e) {
	return {
		paint: wl(_l, e.paint).colour,
		decal: e.decal,
		trim: wl(_l, e.trim).colour,
		glow: wl(yl, e.glow).rgb,
		lamps: e.lamps,
		beam: wl(xl, e.beam).rgb
	};
}
// src/drift/light/daylight.ts
var El = [
	"day",
	"dawn",
	"golden",
	"dusk",
	"night"
], Dl = [
	"clear",
	"clouds",
	"fog"
], Ol = {
	day: {
		shade: 0,
		tint: "#000000",
		dark: 0,
		lamps: !1,
		sun: 0
	},
	dawn: {
		shade: .38,
		tint: "#3a3058",
		dark: .45,
		lamps: !1,
		sun: 0
	},
	golden: {
		shade: .1,
		tint: "#3c1838",
		dark: .2,
		lamps: !1,
		sun: .65
	},
	dusk: {
		shade: .5,
		tint: "#4a2038",
		dark: .6,
		lamps: !0,
		sun: 0
	},
	night: {
		shade: .84,
		tint: "#050a1c",
		dark: 1,
		lamps: !0,
		sun: 0
	}
}, kl = {
	day: "205, 213, 220",
	dawn: "168, 156, 184",
	golden: "222, 176, 140",
	dusk: "132, 104, 120",
	night: "38, 46, 66"
}, Al = {
	shade: .12,
	dark: .7
};
function jl(e, t, n, r = "clear") {
	if (n.floor === "concrete") return {
		shade: 0,
		tint: "#000000",
		dark: 1,
		lamps: !1,
		sun: 0,
		fog: "",
		clouds: 0
	};
	let i = Ol[e], a = r === "clouds" ? Math.max(0, 1 - 1.5 * i.shade) : 0, o = {
		...i,
		fog: r === "fog" ? kl[e] : "",
		clouds: a
	};
	return t ? {
		...o,
		shade: Math.max(o.shade, Al.shade),
		dark: Math.max(o.dark, Al.dark)
	} : o;
}
// src/drift/settings.ts
var Ml = {
	camera: "auto",
	car: Sl,
	time: "day",
	sky: "clear"
}, Nl = [
	"auto",
	"follow",
	"whole"
];
function Pl(e) {
	let t;
	try {
		t = e === null ? {} : JSON.parse(e);
	} catch {
		t = {};
	}
	let n = typeof t == "object" && t ? t : {}, r = Nl.find((e) => e === n.camera) ?? Ml.camera, i = El.find((e) => e === n.time) ?? Ml.time, a = Dl.find((e) => e === n.sky) ?? (n.fog === !0 ? "fog" : Ml.sky);
	return {
		camera: r,
		car: Cl(n.car),
		time: i,
		sky: a
	};
}
var Fl = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "current", void 0), this.storage = t, this.key = `${e}:settings`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.current = Pl(n);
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
function Il(e, t, n, r, i) {
	e.fillStyle = t.bg, e.fillRect(0, 0, r, i);
	let a = e.createRadialGradient(r / 2, i / 2, 0, r / 2, i / 2, Math.max(r, i) * .6);
	a.addColorStop(0, n === "" ? t.line : `rgba(${n}, 0.28)`), a.addColorStop(1, "rgba(16, 20, 28, 0)"), e.fillStyle = a, e.fillRect(0, 0, r, i);
}
var Ll = {
	angle: .6,
	reach: 10,
	dark: 1,
	back: .3,
	down: .4
};
function Rl(e, t, n, r = Ll) {
	let { angle: i, reach: a, dark: o, back: s } = r, c = e.ownerDocument.defaultView?.devicePixelRatio ?? 1, l = e.clientWidth || e.width, u = e.clientHeight || e.height;
	e.width = Math.round(l * c), e.height = Math.round(u * c);
	let d = e.getContext("2d");
	if (d === null) return;
	let f = Tl(t);
	d.setTransform(c, 0, 0, c, 0, 0), Il(d, n, f.glow, l, u);
	let p = Math.min(l, u) / a;
	d.translate(l / 2, u * r.down), d.scale(p, p), d.rotate(-Math.PI / 2 + i), d.translate(-M.carLength * s, 0), Yc(d, f, 1 / p, o);
}
// src/drift/tally.ts
function zl(e) {
	return `${e.won} / ${e.total}`;
}
var Bl = {
	el: x,
	drawTrackArt: $c,
	trackPaths: Ic,
	drawShowroom: Rl,
	padFor: sl,
	countText: zl,
	trophyRules: {
		conditionsFor: oi,
		ghostsFor: ri,
		offTrackFor: fi,
		ghostTrophy: li,
		silverTrophy: ui,
		goldTrophy: di,
		ghostLabels: Xr,
		ghostProse: Zr
	}
};
// src/drift/trophyBoard.ts
function Vl(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return x("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, An(e), x("span", { class: "ag-sr-only" }, i));
}
function Hl(e, t) {
	let n = x("p", { class: "dr-gold-line" }), r = x("table", { class: "dr-trophies" }), i = x("p", { class: "ag-muted" });
	return {
		element: ne("Trophies on this track", n, r, i, x("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps, and a win gives only the cup of the ghost that raced. When a ghost cannot finish a track and an easier one races in its place, it has no cup there, its square shows a dash and the silver does not need it. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Sand tracks and concrete lots are raced only in the dry, and only the rule driver races there, so each has one cup per condition and two silvers. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots, ice tracks, sand tracks and concrete lots. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = oi(a), c = t.has(di(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(Vl(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = ri(a), d = x("tr", {}, x("th", {}, ""), ...u.map((e) => x("th", {}, Xr[e])), x("th", {}, "Silver")), f = s.map((n) => x("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, x("th", { scope: "row" }, n.label), ...u.map((r) => fi(a, n).includes(r) ? x("td", {
				class: "dr-off",
				title: `The ${Xr[r].toLowerCase()} ghost goes off this track here, so it does not race and has no cup`
			}, "-") : x("td", {}, Vl(e, t.has(li(a, n, r)), "ghost", `${Xr[r]}, ${n.label.toLowerCase()}`))), x("td", {}, Vl(e, t.has(ui(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(x("thead", {}, d), x("tbody", {}, ...f));
			let p = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = p === 0 ? "" : `You hold gold trophies on ${p} ${p === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/snowfall.ts
var Ul = {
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
function Wl([e, t], n) {
	return e + (t - e) * n;
}
var Gl = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += Wl(Ul.speed, t.depth) * e, t.x += Ul.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / Ul.area), Ul.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: Wl(Ul.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = Ul.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + Wl(Ul.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = Wl(Ul.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = Wl(Ul.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, Kl = {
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
}, ql = {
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
}, Jl = {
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
function Yl(e, t) {
	return e === 1 ? t ? ql.mud : ql.dust : e === 2 ? ql.grass : e === 3 ? ql.frost : e === 4 ? ql.snow : e === 5 || e === 6 ? ql.sand : t ? ql.spray : ql.smoke;
}
var Xl = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-Kl.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-Jl.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, Kl.alpha], [r.ghost, Kl.ghostAlpha]].forEach(([e, i], a) => {
			if (!Er(e) || P(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = mu((pu(o) - Kl.narrow) / (Kl.broad - Kl.narrow)), c = o.x - j.cgToRear * Math.cos(o.heading), l = o.y - j.cgToRear * Math.sin(o.heading), u = Yl(rn(r.track, xt(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (Kl.wide[e] - 1) * s;
			for (this.owed[a] += Kl.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / Kl.alpha * Jl.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > Kl.most && this.puffs.splice(0, this.puffs.length - Kl.most), this.specks.length > Jl.most && this.specks.splice(0, this.specks.length - Jl.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - j.cgToRear * i + e * (M.carWidth / 2) * c, f = r.y - j.cgToRear * a + e * (M.carWidth / 2) * l;
			for (let e = 0; e < Jl.per; e++) {
				let e = hu(Jl.throw) * n, r = hu(Jl.back), p = (Math.random() - .5) * 2 * Jl.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: Jl.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: Jl.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: hu(Jl.life),
					r: hu(Jl.radius)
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
				vx: Kl.carry * s + l(),
				vy: Kl.carry * c + l(),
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
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, Jl.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (Kl.from + (t.kick.to - Kl.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, Zl = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, Ql = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * Zl.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * Zl.slant) - i * Zl.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * Zl.slant) - t * Zl.slant,
			y: Math.random() * t,
			speed: hu(Zl.speed),
			length: hu(Zl.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = Zl.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / Zl.area), Zl.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * Zl.slant, t.y - t.length);
			e.strokeStyle = Zl.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, $l = {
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
}, eu = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < $l.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < $l.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && P(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = ln(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - j.cgToRear * c, d = s.y - j.cgToRear * l, f = o < 2 ? $l.x1 : ru(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? $l.quiet : $l.bright,
			start: !this.was
		}), this.was = !0, this.points.length > $l.mostPoints && this.points.splice(0, this.points.length - $l.mostPoints), !(o < 2)) {
			for (this.owed += $l.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = hu($l.sparkSpeed);
				this.sparks.push({
					x: u - e * (M.carWidth / 2) * l,
					y: d + e * (M.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > $l.mostSparks && this.sparks.splice(0, this.sparks.length - $l.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max($l.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / $l.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / $l.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, tu = {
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
}, nu = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < tu.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? ln(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: ru(a),
			size: tu.font + tu.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= tu.leastEarned && this.pops.push({
				text: `-${Jr(e)}`,
				colour: tu.earned,
				size: tu.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		au(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (on.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * tu.pulse * this.time);
		iu(e, t, ru(this.level), tu.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function ru(e) {
	return tu.colours[Math.min(e - 2, tu.colours.length - 1)];
}
function iu(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - tu.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function au(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / tu.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : xi(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : tu.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var ou = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, su = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < tu.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!Er(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - j.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= ou.gap && (this.pops.push({
			text: "Switch!",
			colour: ou.colour,
			size: tu.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		au(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= ou.pulse || iu(e, t, ou.colour, ou.glow * (1 - this.since / ou.pulse));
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
}, cu = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = P(r.you, r.laps) === "racing" && r.started;
		this.slip = pu(i);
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
}, lu = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, uu = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && P(r.you, r.laps) === "racing", o = e / $.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = ln(i.run), this.share = i.run * j.dt % on.stepSeconds / on.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = on.most - 1, r = lu.from * Math.PI / 180, i = (lu.to - lu.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + lu.gap / 2, o = r + i * (t + 1) / n - lu.gap / 2, s = ru(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = $.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), e.lineWidth = $.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : lu.dim), e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = lu.glow, e.beginPath(), e.arc(0, 0, $.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, du = {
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
}, fu = class {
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
				for (let e = 0; e < du.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < du.last && this.untilLaunch <= 0 && (this.untilLaunch = hu(du.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += du.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > du.most && this.pieces.splice(0, this.pieces.length - du.most);
		}
	}
	colour() {
		return du.colours[Math.floor(Math.random() * du.colours.length)];
	}
	confetto(e, t) {
		let n = hu(du.fall);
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
		for (let r = 0; r < du.sparks; r++) {
			let i = 2 * Math.PI * r / du.sparks + Math.random() * .2, a = hu(du.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: du.sparkLife * (.7 + .3 * Math.random()),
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
function pu(e) {
	return Math.abs(Math.atan2(e.vy - j.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), j.minSlipSpeed)));
}
function mu(e) {
	return Math.min(Math.max(e, 0), 1);
}
function hu([e, t]) {
	return e + Math.random() * (t - e);
}
var gu = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, _u = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < gu.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || P(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > gu.look || Math.abs(r) > gu.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - M.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - M.carWidth / 2, 0), u = Math.hypot(c, l);
			u < gu.near ? this.close.add(e) : u > gu.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < gu.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: gu.colour,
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
				let r = n.age / gu.life, [i, a] = this.calm ? [1, 1] : xi(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, vu = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, yu = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${Jr(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? vu.ahead : vu.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= vu.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / vu.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : xi(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${vu.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, bu = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, xu = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - bu.from) / (bu.full - bu.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / bu.ease, 1);
		for (let t of this.streaks) t.along -= bu.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - bu.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - bu.linesFrom) / (1 - bu.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: bu.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = bu.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: hu(bu.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, Su = {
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
}, Cu = { count: 0 }, wu = class {
	constructor() {
		_(this, "wait", Tu()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= Su.life && (this.age = void 0)), !n.wet || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < Su.again ? hu(Su.soon) : Tu(), this.age = 0, this.bolts = Eu(), Cu.count += 1));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / Su.life, i = this.age < Su.flicker ? 1 : this.age < 2 * Su.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = Su.flash * i, e.fillStyle = Su.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = Su.colour, e.shadowColor = Su.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = Su.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = Tu();
	}
};
function Tu() {
	return Su.least + -Math.log(1 - Math.random()) * (Su.mean - Su.least);
}
function Eu() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= Su.steps; r++) e.push([t, n * r / Su.steps]), t += (Math.random() - .5) * 2 * Su.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * (Su.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * Su.swing, i += n / Su.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function Du() {
	return [
		new eu(),
		new Aa(),
		new Xl(),
		new Ql(),
		new wu(),
		new Gl(),
		new _u(),
		new cu(),
		new uu(),
		new nu(),
		new su(),
		new fu()
	];
}
// src/drift/countdown.ts
var Ou = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, ku = Ou.light * Ou.lights, Au = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? ku + Ou.after : 0 : Math.min(this.age + e, ku + Ou.after) : void 0;
	}
	lights() {
		return this.age === void 0 || this.age >= ku + Ou.after ? 0 : this.age >= ku ? Ou.lights + 1 : Math.floor(this.age / Ou.light) + 1;
	}
	holding() {
		return this.age === void 0 || this.age < ku;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= ku + Ou.after) return;
		let n = this.age, r = n >= ku, i = r ? 1 - (n - ku) / Ou.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = Ou.lights * 2 * 11 + (Ou.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = Ou.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < Ou.lights; t++) {
			let i = r || n >= t * Ou.light;
			e.fillStyle = r ? Ou.green : i ? Ou.red : Ou.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - ku : n % Ou.light, u = r ? "GO!" : String(Ou.lights - Math.floor(n / Ou.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : xi(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? Ou.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
};
// src/drift/audio/heard.ts
function ju(e, t) {
	return e.ice ? "ice" : e.floor === "sand" ? "sand" : e.floor === "concrete" ? "garage" : e.apron > 0 ? "harbour" : t.startsWith("circuit:") || t.startsWith("dirt:") ? "crowd" : "country";
}
var Mu = [
	"asphalt",
	"dirt",
	"grass",
	"ice",
	"snow",
	"sand",
	"softSand",
	"concrete"
];
function Nu(e, t, n, r) {
	let { session: i } = e, a = i.you, o = P(a, i.laps), s = i.started && o === "racing", [, , c, l] = ft(a.car), u = rn(i.track, xt(i.track, c, l, a.sample));
	return {
		racing: s,
		paused: n === 0,
		speed: Math.hypot(a.car.vx, a.car.vy),
		throttle: s ? Math.max(t.throttle, 0) : 0,
		slip: Math.atan2(a.car.vy, Math.max(Math.abs(a.car.vx), 1)),
		ground: Mu[u] ?? "asphalt",
		wet: e.wet,
		lights: r.lights,
		cones: Ar(i.yourCones),
		level: e.driftMode && i.yourDrift.run > 0 ? ln(i.yourDrift.run) : 0,
		finished: o === "finished",
		out: o === "disqualified",
		won: e.won,
		lost: e.lost,
		shown: e.shown,
		medals: r.medals,
		place: ju(i.track, r.track),
		strikes: Cu.count,
		menu: r.menu,
		music: r.music
	};
}
// src/drift/audio/sounds.ts
var Pu = class {
	constructor(e, t, n) {
		_(this, "speaker", void 0), _(this, "controls", void 0), _(this, "overlay", void 0), _(this, "player", void 0), _(this, "loading", !1), _(this, "stopped", !1), this.speaker = e, this.controls = t, this.overlay = n, e.onClick(() => {
			let t = e.live();
			t !== void 0 && this.player?.cue(t, { kind: "click" });
		});
	}
	advance(e, t, n) {
		let r = this.speaker.live();
		r !== void 0 && this.player === void 0 && this.load(), this.player?.play(r, Nu(n, this.controls(), e, this.overlay()));
	}
	clear() {}
	stop() {
		this.stopped = !0, this.player?.stop();
	}
	load() {
		this.loading || (this.loading = !0, import("./chunks/play-5_jhKeLy.js").then(({ createPlayer: e }) => {
			this.stopped || (this.player = e());
		}).catch(() => {
			this.loading = !1;
		}));
	}
}, Fu = "drift-racers:sound", Iu = "drift-racers:music", Lu = [
	"drift",
	"loop",
	"off"
], Ru = {
	master: .8,
	engine: .32,
	tyres: .5,
	cues: .6,
	place: .35,
	music: .3
}, zu = .15, Bu = 2, Vu = class {
	constructor(e, t) {
		_(this, "view", void 0), _(this, "storage", void 0), _(this, "graph", void 0), _(this, "wanted", void 0), _(this, "listeners", []), _(this, "clicker", void 0), _(this, "tune", void 0), this.view = e, this.storage = t, this.wanted = t?.getItem(Fu) === "on";
		let n = t?.getItem(Iu);
		this.tune = Lu.find((e) => e === n) ?? "drift";
	}
	get music() {
		return this.tune;
	}
	setMusic(e) {
		this.tune = e;
		try {
			this.storage?.setItem(Iu, e);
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
			e ? this.storage?.setItem(Fu, "on") : this.storage?.removeItem(Fu);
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
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(Ru.master, t, zu / 3), e.ctx.state === "suspended" && e.ctx.resume().catch(() => void 0);
	}
	close() {
		this.graph?.ctx.close().catch(() => void 0), this.graph = void 0;
	}
	sleep() {
		let e = this.graph;
		if (e === void 0) return;
		let t = e.ctx.currentTime;
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(0, t, zu / 3), this.view.setTimeout(() => {
			this.wanted || e.ctx.suspend().catch(() => void 0);
		}, zu * 1e3 * 2);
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
			return t.gain.value = Ru[e], t.connect(r), t;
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
			noise: Hu(n)
		}, this.graph;
	}
};
function Hu(e) {
	let t = e.createBuffer(1, Math.round(e.sampleRate * Bu), e.sampleRate), n = t.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return t;
}
// src/drift/view.ts
var Uu = "drift-racers", Wu = [
	.25,
	.5,
	1,
	2,
	4
], Gu = 40, Ku = 560, qu = 3, Ju = 4, Yu = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Every type of track starts with its practice schools, which teach one skill each and get a little narrower and tighter each time, and the skill shows above the track while one is picked.", Xu = `On a sand track the tyres hold about ${Math.round(100 * $t.sand.grip)}% of what they hold on asphalt and the sand drags at the car all the time, so lifting off slows you hard and a big slide digs the tyres in and costs speed, and the fast way round is to keep the gas on and take wide, round lines with small slides. Soft sand past the edge is far heavier still, sand tracks are always dry since rain only packs sand harder, and the rule driver is the only ghost here.`, Zu = `A concrete lot is the polished floor of a parking garage, where the tyres hold about ${Math.round(100 * $t.concrete.grip)}% of what they hold on asphalt but the car rolls just as freely, so the back steps out at lower speeds, slides go on for longer and a hard launch spins the wheels. Concrete lots are always dry, since a wet polished floor is close to ice, and the rule driver is the only ghost here.`, Qu = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${N.penalty} s to your result and going more than ${N.apron} m past them puts you out.`, $u = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n.ai-game--drift-racers .dr-lesson { padding: 8px 12px; border-left: 3px solid var(--ag-accent); background: var(--ag-raised); border-radius: 0 var(--ag-radius) var(--ag-radius) 0; }\n/* A picker's label stays on the same line as its drop-down when the row wraps on a phone. */\n.ai-game--drift-racers .dr-pick { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }\n";
function ed(e) {
	return !td(e) && e?.course !== !0 && e?.built !== !0 && e?.daily === void 0;
}
function td(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function nd(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
var rd = () => [];
function id(e = /* @__PURE__ */ new Date(), t = rd) {
	let n = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, r = Ft(), i = Ut(), a = (e) => r.filter((t) => t.kind === e).map(({ name: t, level: r, track: i }) => ({
		id: `${e}:${t}`,
		label: `${t} (${n[r].toLowerCase()})`,
		track: i
	}));
	return [
		{
			id: "roads",
			title: "Roads",
			tracks: [
				...t("road", "wet"),
				...Mt().map(({ name: e, level: t, track: r }) => ({
					id: `made:${e}`,
					label: `${e} (${n[t].toLowerCase()})`,
					track: r
				})),
				...a("road")
			]
		},
		{
			id: "circuits",
			title: "Race circuits",
			tracks: a("circuit")
		},
		{
			id: "dirt",
			title: "Dirt tracks",
			tracks: [...t("dirt"), ...a("dirt")]
		},
		{
			id: "lots",
			title: "Cone lots",
			tracks: [
				...t("lot"),
				{
					id: "lot:random",
					label: "Random lot",
					randomLot: !0
				},
				...i.filter((e) => e.track.floor === "").map((e) => ({
					id: `lot:${e.name}`,
					label: e.name,
					track: e.track,
					lot: e
				}))
			]
		},
		{
			id: "ice",
			title: "Ice tracks",
			tracks: [...Rt().map(({ name: e, track: t }) => ({
				id: `course:${e}`,
				label: `${e} (practice)`,
				track: t,
				ice: !0,
				course: !0
			})), ...Lt().map(({ name: e, track: t }) => ({
				id: `ice:${e}`,
				label: e,
				track: t,
				ice: !0
			}))]
		},
		{
			id: "sand",
			title: "Sand tracks",
			tracks: [...t("sand"), ...a("sand").map((e) => ({
				...e,
				floor: "sand"
			}))]
		},
		{
			id: "concrete",
			title: "Concrete lots",
			tracks: [...t("concrete"), ...i.filter((e) => e.track.floor === "concrete").map((e) => ({
				id: `concrete:${e.name}`,
				label: e.name,
				track: e.track,
				lot: e,
				floor: "concrete"
			}))]
		},
		{
			id: "seed",
			title: "Made from a seed",
			tracks: [...Object.keys(Dt).map((e) => ({
				id: `level:${e}`,
				label: n[e],
				level: e
			}))]
		}
	];
}
var ad = 3;
function od(e) {
	return e.map((e) => ({
		...e,
		tracks: e.tracks.filter((e) => e.course !== !0 && e.daily === void 0).slice(0, ad)
	}));
}
function sd() {
	return 1 + Math.floor(Math.random() * 99999);
}
function cd(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: jt(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function ld(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: Qt(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function ud(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, Uu, $u + re);
	let i = ae(e, Uu);
	e.dataset.version = "4e0e6bc";
	let a = od(id()), o = new la(Uu, En(r)), c = ia(r.location?.hash ?? "", o), l = o.choices();
	l.length > 0 && a.push({
		...oa,
		tracks: l
	});
	let u = a.flatMap((e) => e.tracks), d = (e) => a.find((t) => t.tracks.includes(e)), f = u.find((e) => e.id === c.id) ?? a[0].tracks.find((e) => e.course !== !0), m = 0, h, g = !1, _ = !1, v = 1, y = "ppo", b, ee = !1, te = !1, w = {}, T = !1, se = new Fl(Uu, En(r)), E = se.get().camera, ce = E === "auto" ? void 0 : E === "whole", le = Tl(Sl), D = !1, ue = 1, de = Gr(), fe = {
		pause: !1,
		reset: !1
	}, pe = () => {
		let e = sl(r, 0);
		return (e && ol(e)) ?? Kr(de);
	}, O = wr(f.track, 1), me = {
		track: f.id,
		seed: 0,
		wet: !1,
		drift: !1,
		laps: 1
	}, he, ge = "4e0e6bc", _e = () => {
		he = ll(O, me, ge) ?? he;
	}, ve = Ic(O.track), ye = new Si(), be = new Au(), xe = new xu(), Se = new yu(), Ce = new Mi(), we = [
		xe,
		...Du(),
		Se,
		ye,
		Ce,
		be
	], Te = {
		best: void 0,
		bestHalf: void 0,
		half: void 0,
		finished: !1
	}, Ee = r.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1, De, Oe = 0, ke = (() => {
		try {
			return r.localStorage;
		} catch {
			return;
		}
	})(), Ae = new Vu(r, ke), je = new Pu(Ae, pe, () => ({
		lights: be.lights(),
		medals: Ce.landed(),
		track: f.id,
		menu: jn?.visible() === !0,
		music: "off"
	}));
	we.push(je);
	let Me = (e, t = "best") => {
		let n = Number(ke?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, Ne = (e, t, n = "best") => {
		try {
			ke?.setItem(`${Uu}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, Pe = () => Number(ke?.getItem("drift-racers:runs") ?? 0) || 0, Fe = Pe(), Ie, k = () => {
		if (Ie !== O && O.started) {
			Ie = O, Fe = Pe();
			try {
				ke?.setItem(`${Uu}:runs`, String(Fe + 1));
			} catch {}
		}
	}, A = () => Fe >= qu ? 0 : Math.min(Math.max(Ju - Fr(O), 0), 1), Le = !1, Re = "", ze = y, Be = [], Ve = "", He = !1, Ue = !1, We = new Dn(Uu, En(r));
	We.forget(ai), We.forget(mi);
	let Ge = Hl(n, We), Ke = x("p", { class: "dr-trophy" }), qe = x("p", { class: "dr-trophy" }), Je = x("select", {
		id: C("dr-type"),
		class: "ag-select"
	});
	for (let e of a) Je.append(x("option", { value: e.id }, e.title));
	let Ye = x("select", {
		id: C("dr-track"),
		class: "ag-select"
	}), Xe = /* @__PURE__ */ new Map(), Ze = (e) => {
		Ye.replaceChildren(...e.tracks.map((e) => x("option", {
			value: e.id,
			"data-label": e.label
		}, e.label)));
	};
	Je.value = d(f).id, Ze(d(f)), Ye.value = f.id;
	let Qe = ie(Je, C("dr-type-pick")), $e = ie(Ye, C("dr-track-pick")), et = S("Medals", () => void Ln()), tt = S("New track", () => {
		m = sd(), Ht();
	}), nt = S("Build a level", async () => {});
	nt.hidden = !0;
	let rt = x("span", { class: "ag-muted ag-numbers" }), it = x("span", { class: "ag-muted ag-numbers" }), at = S("Wet track", () => {
		g = !g, Ht(!1);
	}, { "aria-pressed": "false" }), ot = S("Drift mode", () => {
		_ = !_, qt(), Ht(!1);
	}, { "aria-pressed": "false" }), st = S("Sound", () => Ae.setOn(!Ae.on), { "aria-pressed": String(Ae.on) });
	Ae.onChange(() => st.setAttribute("aria-pressed", String(Ae.on)));
	let ct = async (e) => e();
	S("Garage", () => void ct(Vt));
	let lt = S("Reset", () => Xt(), { class: "ag-button ag-primary" }), ut = C("dr-laps"), dt = x("select", {
		id: ut,
		class: "ag-select"
	});
	for (let e of vr) dt.append(x("option", { value: String(e) }, String(e)));
	dt.value = "1";
	let ft = C("dr-ghost"), pt = x("select", {
		id: ft,
		class: "ag-select"
	});
	for (let e of Yr) pt.append(x("option", {
		value: e,
		"data-label": Xr[e]
	}, Xr[e]));
	pt.value = y, i.top.append(x("div", { class: "ag-row" }, x("span", { class: "dr-pick" }, x("label", {
		for: Qe.id,
		class: "ag-muted"
	}, "Type"), Qe.element), x("span", { class: "dr-pick" }, x("label", {
		for: $e.id,
		class: "ag-muted"
	}, "Track"), $e.element), et, tt, nt, rt, it), x("div", { class: "ag-row" }, x("label", {
		for: ft,
		class: "ag-muted"
	}, "Ghost"), pt, x("label", {
		for: ut,
		class: "ag-muted"
	}, "Laps"), dt, at, ot, st, lt));
	let mt = x("strong", {}, "None yet"), M = x("span", {}, "Your best on this track"), ht = x("strong", {}, ""), gt = "", _t = x("span", {}, "The ghost's lap"), vt = x("div", { class: "ag-stats dr-times" }, x("div", { class: "ag-stat" }, mt, M), x("div", { class: "ag-stat" }, ht, _t)), yt = x("p", {
		class: "dr-lesson",
		"aria-live": "polite"
	});
	yt.hidden = !0;
	let bt = x("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), xt = bt.getContext("2d");
	if (xt === null) throw Error("This browser cannot draw on a canvas.");
	let St = S("Pause", () => Zt(!D), { "aria-pressed": "false" }), Ct = S("Step", () => {
		O.started = !0, Pr(O, pe()), On(0, j.dt);
	}), wt = C("dr-speed"), Tt = x("select", {
		id: wt,
		class: "ag-select"
	});
	for (let e of Wu) Tt.append(x("option", { value: String(e) }, `${e}x`));
	Tt.value = "1";
	let Et = S("Follow car", () => {
		ce = !(ce ?? kn()), se.set({ camera: ce ? "whole" : "follow" }), Et.setAttribute("aria-pressed", String(!ce)), Vt();
	}, { "aria-pressed": "false" }), Dt = (e, t, n) => {
		let r = x("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), de = {
				...de,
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
	}, Ot = x("div", { class: "dr-pads" }, x("div", { class: "ag-row" }, Dt("◀", "left", "Steer left"), Dt("▶", "right", "Steer right")), x("div", { class: "ag-row" }, Dt("Brake", "brake", "Brake"), Dt("Slide", "handbrake", "Handbrake"), Dt("Gas", "gas", "Gas"))), kt = x("p", { class: "ag-muted" }, x("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue see-through one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset, P to pause and M to turn the sound on or off. A game controller works too: steer with the left stick, the right trigger is the gas, the left trigger brakes, and A pulls the handbrake. Start pauses and Select resets.", " ", Qu, " ", Yu, " ", Xu, " ", Zu), x("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue see-through one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Qu, " ", Yu, " ", Xu, " ", Zu));
	i.stage.append(vt, yt, bt, Ot, x("div", { class: "ag-row" }, St, Ct, x("label", {
		for: wt,
		class: "ag-muted"
	}, "Speed"), Tt, Et), kt);
	let At = x("p", {
		class: "ag-status",
		role: "status"
	}), jt = {
		you: x("tr"),
		ghost: x("tr")
	}, Mt = x("tr"), Nt = x("table", { class: "dr-table" }, x("thead", {}, Mt), x("tbody", {}, jt.you, jt.ghost)), Pt = x("p", { class: "ag-muted ag-numbers" }), Ft = x("p", { class: "ag-muted ag-numbers" }), It = x("p", { class: "ag-muted" }), Lt = x("div"), Rt;
	import("./chunks/board-CKZa_oBR.js").then(({ attachSocial: e }) => {
		Rt = e({
			kit: {
				el: x,
				uniqueId: C
			},
			codec: {
				fromBase64Url: sr,
				logFrom: _r,
				logValue: dr,
				MOST_TEXT: fr,
				toBase64Url: or
			},
			doc: n,
			storage: ke,
			slug: Uu,
			key: Bt,
			best: () => pl(ke, fl(Uu, Bt())),
			levelPart: () => f.made === void 0 ? "" : ra("", f.made).split("#")[1] ?? "",
			href: () => r.location.href,
			racing: () => Ue ? b : void 0,
			race: (e) => {
				b = e, Ht(!1);
			},
			formatTime: Jr,
			clipboard: r.navigator.clipboard
		}), Lt.replaceChildren(Rt.element), !O.started && zt(Rt) ? Ht(!0, !1) : O.started ? Rt.refresh() : Ht(!1, !1);
	}, () => {});
	function zt(e) {
		let t = e.openLink(r.location?.hash ?? "", (e) => {
			let t = u.find((t) => t.id === e.log.track);
			if (t !== void 0) return f = t, m = e.log.seed, g = e.log.wet, _ = e.log.drift, v = e.log.laps, Bt();
		});
		return t === void 0 ? !1 : typeof t == "string" ? (qe.textContent = `The ghost in this link could not be raced: ${t}.`, !1) : (Je.value = d(f).id, Ze(d(f)), Ye.value = f.id, dt.value = String(v), b = `friend:${t.name}`, qt(), !0);
	}
	i.side.append(ne("Race", Nt, At, qe, Ke, Pt, Ft), Lt, ne("The ghosts", x("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), x("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), x("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), It, x("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), Ge.element);
	function Bt() {
		return `${f.id}:${m}:${g ? "wet" : "dry"}${_ ? ":drift" : ""}${v > 1 ? `:laps${v}` : ""}`;
	}
	function Vt() {
		bt.focus({ preventScroll: !0 });
	}
	function Ht(e = !0, t = !0) {
		let n = u.find((e) => e.id === Ye.value) ?? f, r = f;
		f = n, Nn(f);
		let i;
		if (f.randomLot === !0) {
			if (e || m === 0 || h === void 0) {
				let e = ld(m === 0 ? sd() : m);
				m = e.seed, h = e.lot;
			}
			i = h.track, rt.textContent = `Lot ${m}`;
		} else if (f.level !== void 0) {
			if (h = void 0, e || m === 0) {
				let e = cd(f.level, m === 0 ? sd() : m);
				m = e.seed, i = e.track;
			} else i = O.track;
			rt.textContent = `Track ${m}`;
		} else m = f.daily?.seed ?? 0, h = f.lot, i = f.track, rt.textContent = f.daily === void 0 ? "" : `Today, ${f.daily.day}`;
		tt.disabled = !td(f), nt.textContent = f.built === !0 ? "Edit this level" : "Build a level", f.ice === !0 && (g = !1, _ && (_ = !1, qt())), f.floor !== void 0 && (g = !1), f.rain === !0 ? g = !0 : r.rain === !0 && r !== f && (g = !1), at.disabled = f.ice === !0 || f.floor !== void 0 || f.rain === !0, ot.disabled = f.ice === !0, at.setAttribute("aria-pressed", String(g)), ot.setAttribute("aria-pressed", String(_)), dt.disabled = f.course === !0, f.course === !0 && (v = 1, dt.value = "1");
		let a = v > 1 ? ` over ${v} laps` : "";
		M.textContent = _ ? `Your best drift score${a}` : v > 1 ? `Your best${a}` : "Your best on this track", _t.textContent = _ ? `The ghost's drift score${a}` : v > 1 ? `The ghost's time${a}` : "The ghost's lap";
		let o = g ? yr : 1, s = f.floor !== void 0, c = Bt(), l = Rt?.friends() ?? [], d = b?.startsWith("friend:") ? b.slice(7) : void 0;
		d !== void 0 && !l.some((e) => e.name === d) && (b = void 0);
		let p = b === "best" ? pl(ke, fl(Uu, c)) : l.find((e) => e.name === d)?.log, S = p === void 0 ? void 0 : gl(p, i, h), C = S === void 0 ? $r(i, o, _, s ? "rule" : y, w, v, h) : {
			name: y,
			driver: S.driver,
			lap: S.lap,
			offTrack: []
		};
		_e(), O = wr(i, o, C.driver, v, h), me = {
			track: f.id,
			seed: m,
			wet: g,
			drift: _,
			laps: v
		}, ve = Ic(i, h, f.id.split(":")[1] ?? ""), Jt();
		let ne = Wr(i);
		it.textContent = h === void 0 ? i.ice ? "100% ice" : i.floor === "sand" ? "100% sand" : ne.dirt === 0 ? "100% road" : ne.road === 0 ? "100% dirt" : `${ne.road}% road, ${ne.dirt}% dirt` : `${h.conesX.length} cones on ${i.floor === "concrete" ? "polished concrete" : "asphalt"}`, gt = C.lap === void 0 ? "Does not finish" : Jr(C.lap), Ve = d !== void 0 && b !== void 0 ? S === void 0 ? `${d}'s ghost was driven with another version of the handling or the track, so it no longer replays and the ${Zr[C.name]} races instead.` : `${d}'s ghost races, driven by the same controls they gave it, so its result is worked out here and its time stays hidden until the race is decided. It earns no cup.` : b === "best" ? S === void 0 ? `${p === void 0 ? "You have no finished run here in these conditions yet" : "Your best run here was driven with an older version of the handling or the track, so it no longer replays"}, so the ${Zr[C.name]} races instead. Finish a race to make your best the ghost.` : "Your best run on this track in these conditions races as the ghost, driven by the same controls you gave it. Beating it sets a new best, which races next time. It earns no cup." : s ? `No learned ghost has been trained on ${f.floor === "sand" ? "sand" : "polished concrete"} yet, so the rule driver is the only ghost here and has the only cup in each condition.` : Kt(C.name), It.textContent = Ve, ze = C.name, Ue = S !== void 0 || !1, te = !1, ee = !1;
		let re = Wt();
		Be = s ? [] : re === void 0 ? C.offTrack : fi(re, si(g, _));
		for (let e of [...pt.options]) en(e.value) && e.remove();
		pt.append(x("option", {
			value: "best",
			"data-label": "Your best"
		}, "Your best"), ...l.map((e) => x("option", {
			value: `friend:${e.name}`,
			"data-label": `${e.name}'s ghost`
		}, `${e.name}'s ghost`)));
		let ie = ei(y, ze, Be, s);
		for (let e of pt.options) en(e.value) || (e.hidden = s && e.value !== "rule", e.disabled = !ie.offered.includes(e.value));
		pt.value = b ?? ie.shown, Rt?.refresh(), Gt(), Le = !1, Re = "", He = !1, Ke.textContent = on(Ve), Ut(), t && Vt();
	}
	function Ut() {
		if (yt.hidden = !0, f.course !== !0) return;
		let e = f.id;
		import("./chunks/lessons-BKLBtUrM.js").then(({ lessonFor: t }) => {
			f.id === e && (yt.textContent = t(e.slice(e.indexOf(":") + 1)), yt.hidden = yt.textContent === "");
		}).catch(() => {});
	}
	function Wt() {
		return ci(f.id, !ed(f));
	}
	function Gt() {
		let e = Wt(), t = si(g, _);
		Ge.element.hidden = e === void 0, e !== void 0 && Ge.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of pt.options) {
			let i = e !== void 0 && We.has(li(e, t, r.value)), a = Be.includes(r.value) ? " (goes off here)" : "";
			r.textContent = r.dataset.label + a + n(i);
		}
		for (let e of Ye.options) ed(u.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(We.has(di(e.value))));
		Qe.sync(), $e.sync();
	}
	function Kt(e) {
		if (e === y) return "";
		let t = `so the ${Zr[e]} races instead`;
		return T ? `The learned ghosts could not be loaded, ${t}.` : Qr(y, _).every((e) => w[e] === void 0) ? `The ${Zr[y]} is still loading, ${t} for now.` : `The ${Zr[y]} goes off on this track, ${t}.`;
	}
	function qt() {
		let e = f.made === void 0 ? y : Yr[0];
		for (let n of Yr.slice(Yr.indexOf(e)).flatMap((e) => Qr(e, _))) w[n] === void 0 && t.entry(n).then((e) => {
			let r = e.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(n, (e) => Cn(yn(e, i), r.hold ?? 1));
		}).then((e) => {
			w[n] = e, O.started || Ht(!1, !1);
		}).catch(() => {
			T = !0, O.started || Ht(!1, !1);
		});
	}
	function Jt() {
		for (let e of we) e.clear();
		De = void 0;
		let e = Bt();
		Te = {
			best: Me(e),
			bestHalf: Me(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function Yt() {
		Te.half === void 0 && Lr(O, O.you) >= .5 && P(O.you, O.laps) === "racing" && (Te.half = O.you.steps * j.dt, Te.bestHalf !== void 0 && Se.show("Halfway", Te.half - Te.bestHalf));
		let e = Br(O, _);
		e === void 0 || Te.finished || (Te.finished = !0, Te.best !== void 0 && Se.show(_ ? "Drift score" : "Finish", e - Te.best), Te.half !== void 0 && e < (Te.best ?? 1e400) && Ne(Bt(), Te.half, "split"));
	}
	function Xt() {
		b === void 0 ? (_e(), O = wr(O.track, O.grip, O.ghostDriver, O.laps, O.lot), Jt(), Le = !1, Re = "", He = !1, Ke.textContent = on(Ve), Vt()) : Ht(!1);
	}
	function Zt(e) {
		D = e, St.textContent = D ? "Resume" : "Pause", St.setAttribute("aria-pressed", String(D)), Ct.disabled = !D;
	}
	function Qt() {
		m = 0;
		let e = nd(f);
		nd(u.find((e) => e.id === Ye.value)) && !e && !_ && (_ = !0), Ht(), qt(), Xe.set(d(f).id, f.id);
	}
	Ye.addEventListener("change", Qt), Je.addEventListener("change", () => {
		let e = a.find((e) => e.id === Je.value);
		Ze(e), Ye.value = Xe.get(e.id) ?? e.tracks[0].id, Qt();
	}), dt.addEventListener("change", () => {
		v = Number(dt.value), Ht(!1);
	}), pt.addEventListener("change", () => {
		let e = pt.value;
		b = en(e) ? e : void 0, b === void 0 && (y = e), qt(), Ht(!1);
	}), Tt.addEventListener("change", () => {
		ue = Number(Tt.value), Vt();
	});
	function $t(e, t, n, r, i, a) {
		let o = P(r, O.laps), s = zr(r, i, _, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : O.laps > 1 ? `Lap ${Rr(O, r)} of ${O.laps}` : `${Math.floor(100 * Lr(O, r))}%`, l = Jr(s === void 0 ? Math.min(r.steps * j.dt, 180 * O.laps) : s);
		e.replaceChildren(x("td", {}, x("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), x("td", o === "disqualified" ? { class: "dr-out" } : {}, c), x("td", {}, l), ...O.lot === void 0 ? [] : [x("td", {}, String(a))]);
	}
	function en(e) {
		return e === "best" || e.startsWith("friend:");
	}
	function tn() {
		if (!Ue || b === void 0) return;
		if (b === "best") return {
			label: "Your best",
			prose: "your best",
			Prose: "Your best"
		};
		let e = b.slice(7);
		return {
			label: e,
			prose: `${e}'s ghost`,
			Prose: `${e}'s ghost`
		};
	}
	function nn() {
		let e = P(O.you, O.laps), t = P(O.ghost, O.laps), n = Br(O, _), r = Vr(O, _), i = tn(), a = i === void 0 ? `the ${Zr[ze]}` : i.prose, o = i === void 0 ? `The ${Zr[ze]}` : i.Prose;
		if (e === "disqualified" && O.lot !== void 0) return `You are out because all four wheels went more than ${N.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat ${a} by ${Jr(e)}.` : n > r ? `${o} beat you by ${Jr(e)}.` : `You tied with ${a}.`;
		}
		return n !== void 0 && t === "disqualified" ? `You finished and ${a} went off the track.` : n !== void 0 && Hr(O, _) ? `You crossed the line first, so you beat ${a}.` : n === void 0 ? r === void 0 ? "" : `${o} has finished, so the clock is now yours to beat.` : `You finished, and ${a} is still racing.`;
	}
	function rn() {
		ht.textContent = Tr(O) ? gt : "Hidden", Et.setAttribute("aria-pressed", String(!(ce ?? kn()))), Mt.replaceChildren(x("th", {}, "Car"), x("th", {}, "Lap"), x("th", {}, "Time"), ...O.lot === void 0 ? [] : [x("th", {}, "Cones")]), $t(jt.you, "You", "#e0a43a", O.you, O.yourDrift, Ar(O.yourCones)), $t(jt.ghost, tn()?.label ?? Xr[ze], "#8fb5e4", O.ghost, O.ghostDrift, Ar(O.ghostCones));
		let e = nn();
		At.textContent = e;
		let t = P(O.you, O.laps);
		At.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Br(O, _), r = Bt();
		if (n !== void 0 && !te) {
			te = !0;
			let e = ll(O, me, ge);
			ml(ke, fl("drift-racers", r), e) && Rt?.refresh();
		}
		b?.startsWith("friend:") && Ue && Tr(O) && !ee && (ee = !0, Rt?.raced(b.slice(7))), n !== void 0 && !Le && (Me(r) ?? 1e400) > n && (Ne(r, n), Le = !0, i.live.textContent = `New best ${_ ? "drift score" : "lap"} of ${Jr(n)}.`);
		let a = Jr(O.driftSteps * j.dt), o = Jr(O.longestRun * j.dt), s = Ar(O.yourCones);
		Ft.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${Jr(s * N.penalty)} to your ${_ ? "drift score" : "time"}.`, Pt.textContent = O.driftSteps === 0 ? "" : _ ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${Jr(O.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${O.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = Me(r);
		mt.textContent = c === void 0 ? "None yet" : Jr(c), mt.classList.toggle("dr-new", Le), e !== Re && (Re = e, e !== "" && (i.live.textContent = e)), an(e);
	}
	function an(e) {
		if (He) return;
		let t = Wt();
		if (Ue) return;
		let n = si(g, _), r = _i(We, t, n, ze, O);
		if (r.text === "") return;
		He = !0;
		let a = Ve === "" ? r.text : `${r.text} ${Ve}`;
		Ke.textContent = a, r.won !== void 0 && t !== void 0 && (i.live.textContent = `${e} ${a}`, Ce.show(sn(t, n, r.won)), Gt());
	}
	function on(e) {
		return e;
	}
	function sn(e, t, n) {
		let r = pi(e, t), i = r.filter((n) => We.has(li(e, t, n))).length, a = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${i} of ${r.length} ${r.length === 1 ? "cup" : "cups"}`
		}];
		if (n.silver) {
			let t = oi(e), n = t.filter((t) => We.has(ui(e, t))).length;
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
	function cn() {
		let e = O.yourDrift, t = e.run > 0 ? [`Drift ${Jr(e.run * j.dt)}${_ ? ` x${ln(e.run)}` : ""}`] : [];
		return _ && e.bonus >= .05 ? [...t, `-${Jr(e.bonus)}`] : t;
	}
	function un() {
		let e = Ar(O.yourCones);
		return O.lot !== void 0 && e > 0 ? [`Cones ${e} +${Jr(e * N.penalty)}`] : [];
	}
	function dn() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return O.started ? D ? "Paused" : O.you.disqualified ? "You are out, so press Reset to race again" : Tr(O) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function fn() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let pn = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !fn()) return;
		if (Ae.wake(), e.code === "KeyM" && !e.repeat) {
			e.preventDefault(), Ae.setOn(!Ae.on);
			return;
		}
		if (jn?.visible() === !0) return;
		let t = qr(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Xt()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Zt(!D)) : (e.preventDefault(), de = {
			...de,
			[t]: !0
		}, t !== "handbrake" && (O.started = !0));
	}, mn = (e) => {
		let t = qr(e.code);
		t !== void 0 && (fn() && e.preventDefault(), de = {
			...de,
			[t]: !1
		});
	}, hn = () => {
		de = Gr();
	};
	function gn() {
		if (jn?.visible() === !0) return;
		let e = sl(r, 0), t = e && ol(e);
		t !== void 0 && (t.steer !== 0 || t.throttle !== 0) && (O.started = !0);
		let { presses: n, now: i } = cl(e, fe);
		fe = i, n.pause && Zt(!D), n.reset && Xt();
	}
	let _n = () => Ae.wake();
	e.addEventListener("pointerdown", _n);
	let vn = (e) => {
		e.target instanceof Element && e.target.closest("button") !== null && Ae.click();
	};
	e.addEventListener("click", vn), r.addEventListener("keydown", pn), r.addEventListener("keyup", mn), r.addEventListener("blur", hn);
	let bn = 0, xn, Sn = 0, wn = 0, Tn = (e) => {
		let t = xn === void 0 ? 0 : Math.min((e - xn) / 1e3, .25);
		xn = e, Oe = e / 1e3, k(), gn();
		let n = 0;
		if (!D && O.started && !ye.holding() && !be.holding()) {
			for (bn += t * ue; bn >= j.dt && n < Gu;) Pr(O, pe()), bn -= j.dt, n += 1;
			n === Gu && (bn = 0);
		} else bn = 0;
		On(D ? 0 : t, n * j.dt), An(), wn += 1, wn % 4 == 0 && rn(), Sn = r.requestAnimationFrame(Tn);
	};
	function On(e, t) {
		let n = Ci(O, _), r = n === "win" && !ye.revealed() ? void 0 : n, i = {
			session: O,
			wet: g,
			calm: Ee,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: _,
			follow: !(ce ?? kn())
		};
		Yt();
		for (let n of we) n.advance(e, t, i);
		r === void 0 ? De = void 0 : De?.result !== r && (De = {
			result: r,
			at: Oe
		});
	}
	function kn() {
		return bt.getBoundingClientRect().width >= Ku;
	}
	function An() {
		let e = bt.getBoundingClientRect();
		if (e.width < 2 || e.height < 2) return;
		let t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(bt.width !== Math.round(n * t) || bt.height !== Math.round(i * t)) && (bt.width = Math.round(n * t), bt.height = Math.round(i * t));
		let a = Math.round(Math.hypot(O.you.car.vx, O.you.car.vy) * 3.6);
		tl(xt, {
			track: O.track,
			paths: ve,
			lot: O.lot,
			knocked: O.yourCones,
			flights: O.flights,
			you: O.you,
			ghost: O.ghost,
			look: le,
			marks: O.marks,
			whole: ce ?? kn(),
			readout: [
				`${Jr(Fr(O))}`,
				`${a} km/h`,
				...cn(),
				...un()
			],
			banner: dn(),
			glow: A(),
			effects: we,
			verdict: De === void 0 ? void 0 : {
				result: De.result,
				age: Oe - De.at
			},
			shake: ye.shake(),
			carScale: ye.carScale(),
			zoom: ye.zoom() * xe.zoom(),
			wet: g,
			calm: Ee,
			daylight: jl("day", g, O.track, "clear"),
			clock: O.you.steps * j.dt
		}, [n, i], t);
	}
	Zt(!1), Ht(!0, !1), c.problem !== void 0 && (qe.textContent = `The level in this link could not be opened: ${c.problem}.`), qt(), rn(), Sn = r.requestAnimationFrame(Tn);
	let jn, Mn = (e) => e;
	/(^#|&)ghost=/.test(r.location?.hash ?? "");
	function Nn(e) {
		if (e.track !== void 0 && e.level === void 0 && e.randomLot !== !0 && e.course !== !0 && e.daily === void 0) try {
			ke?.setItem(`${Uu}:last`, e.id);
		} catch {}
	}
	function Pn(e) {
		return {
			key: e.id,
			name: Mn(e.id),
			track: e.track,
			lot: e.lot
		};
	}
	function Fn(e) {
		let t = u.find((t) => t.id === e);
		if (t === void 0) return;
		let n = d(t);
		Je.value = n.id, Ze(n), Ye.value = e, Qt();
	}
	function In() {
		Zt(!1), Vt();
	}
	async function Ln() {
		Zt(!0);
		try {
			let { openTrophyRoom: e } = await import("./chunks/screen-DxPOj_n2.js"), t = a.map((e) => {
				let t = e.tracks.filter(ed), n = t.find((e) => e.track !== void 0);
				return {
					id: e.id,
					title: e.title,
					tracks: t.map((e) => ({
						id: e.id,
						name: Mn(e.id)
					})),
					art: n && Pn(n)
				};
			});
			e(n, Bl, t, (e) => We.has(e), {
				race: (e) => {
					Zt(!1), f.id !== e && Fn(e), Vt();
				},
				close: In
			});
		} catch {
			qe.textContent = "The trophy room could not be loaded, so check the connection and try again.", In();
		}
	}
	return { destroy() {
		r.cancelAnimationFrame(Sn), je.stop(), Ae.close(), e.removeEventListener("pointerdown", _n), e.removeEventListener("click", vn), r.removeEventListener("keydown", pn), r.removeEventListener("keyup", mn), r.removeEventListener("blur", hn), oe(e, Uu);
	} };
}
// src/games/drift-racers.ts
var dd = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), fd = new URL(
	/* @vite-ignore */
	"./fonts/",
	import.meta.url
), pd = u(Uu, (e) => (ee(e.ownerDocument, fd), ud(e, dd)));
export { pd as mount };
