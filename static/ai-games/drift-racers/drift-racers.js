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
function x(e, t) {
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
function S(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function C(e, t, n = {}) {
	let r = S("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var ee = 0;
function w(e) {
	return ee += 1, `${e}-${ee}`;
}
function te(e, ...t) {
	return S("section", { class: "ag-panel" }, S("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/drift/picker.ts
var ne = "\n.ai-game--drift-racers .dr-picker { position: relative; display: inline-block; min-width: 0; max-width: 16em; }\n.ai-game--drift-racers .dr-picker > select { display: none; }\n.ai-game--drift-racers .dr-picker-button {\n  font: inherit; color: var(--ag-ink); background: var(--ag-bg); border: 1px solid var(--ag-line); border-radius: 6px;\n  padding: 6px 28px 6px 8px; margin: 0; max-width: 100%; min-height: 36px; cursor: pointer; text-align: left;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; position: relative; touch-action: manipulation;\n}\n.ai-game--drift-racers .dr-picker-button::after {\n  content: \"\"; position: absolute; right: 10px; top: 50%; width: 7px; height: 7px; margin-top: -5px;\n  border-right: 2px solid var(--ag-muted); border-bottom: 2px solid var(--ag-muted); transform: rotate(45deg);\n}\n.ai-game--drift-racers .dr-picker-button:disabled { opacity: 0.45; cursor: default; }\n.ai-game--drift-racers .dr-picker-list {\n  position: absolute; left: 0; top: calc(100% + 4px); z-index: 20; min-width: 100%; max-width: min(22em, 90vw);\n  max-height: min(60vh, 22em); overflow-y: auto; margin: 0; padding: 4px; list-style: none;\n  background: var(--ag-raised); border: 1px solid var(--ag-line); border-radius: 6px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);\n}\n.ai-game--drift-racers .dr-picker-list[hidden] { display: none; }\n.ai-game--drift-racers .dr-picker-item {\n  padding: 8px 10px; border-radius: 4px; cursor: pointer; white-space: nowrap; color: var(--ag-ink);\n}\n.ai-game--drift-racers .dr-picker-item.dr-active { background: var(--ag-bg); }\n.ai-game--drift-racers .dr-picker-item[aria-selected=\"true\"] { background: var(--ag-accent); color: #fff; font-weight: 600; }\n";
function re(e, t) {
	let n = e.ownerDocument, r = `${t}-list`, i = S("button", {
		type: "button",
		id: t,
		class: "dr-picker-button",
		"aria-haspopup": "listbox",
		"aria-expanded": "false",
		"aria-controls": r
	}), a = S("ul", {
		id: r,
		class: "dr-picker-list",
		role: "listbox",
		tabindex: "-1",
		hidden: ""
	}), o = S("span", { class: "dr-picker" }, i, a, e), s = -1, c = () => {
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
			let i = S("li", {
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
function ie(e, t) {
	e.classList.add("ai-game", `ai-game--${t}`);
	let n = {
		top: S("div", { class: "ag-top" }),
		stage: S("div", { class: "ag-stage" }),
		side: S("div", { class: "ag-side" }),
		wide: S("div", { class: "ag-wide" }),
		live: S("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, S("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function ae(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function T(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function E(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function oe(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function D(e, t) {
	return Math.sqrt(e * e + t * t);
}
var se = {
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [[.3, .45]],
			patches: []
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
			dirt: [[.12, .25], [.55, .67]],
			patches: []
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
			],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
			dirt: [],
			patches: []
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
function ce(e) {
	return Array.isArray(e) ? e.map(ce) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), ce(t)]));
}
var O = ce(se), le = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
function ue(e) {
	return le.setFloat64(0, e), le.getInt32(0);
}
function de(e, t) {
	return le.setInt32(0, e), le.setInt32(4, t), le.getFloat64(0);
}
var fe = 7.450580596923828e-9, pe = 1.862645149230957e-9, k = 7378697629483821e4, me = .6366197723675814, he = 1.5707963267341256, ge = 6077100506506192e-26, _e = 6077100506303966e-26, ve = 20222662487959506e-37, ye = 20222662487111665e-37, be = 84784276603689e-45;
function xe(e) {
	let t = Math.abs(e), n = Math.floor(t * me + .5), r = t - n * he, i = n * ge, a = ue(t) >> 20 & 2047, o = r - i, s = a - (ue(o) >> 20 & 2047);
	if (s > 16) {
		let e = r;
		i = n * _e, r = e - i, i = n * ve - (e - r - i), o = r - i, s = a - (ue(o) >> 20 & 2047), s > 49 && (e = r, i = n * ye, r = e - i, i = n * be - (e - r - i), o = r - i);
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
var Se = -.16666666666666632, Ce = .00833333333332249, we = -.0001984126982985795, Te = 27557313707070068e-22, Ee = -2.5050760253406863e-8, De = 158969099521155e-24;
function Oe(e, t) {
	let n = e * e, r = n * e, i = Ce + n * (we + n * (Te + n * (Ee + n * De)));
	return e - (n * (.5 * t - r * i) - t - r * Se);
}
var ke = .0416666666666666, Ae = -.001388888888887411, je = 2480158728947673e-20, Me = -2.7557314351390663e-7, Ne = 2.087572321298175e-9, Pe = -11359647557788195e-27;
function Fe(e, t) {
	let n = ue(e) & 0x7fffffff, r = e * e, i = r * (ke + r * (Ae + r * (je + r * (Me + r * (Ne + r * Pe)))));
	if (n < 0x3fd33333) return 1 - (.5 * r - (r * i - e * t));
	let a = n > 0x3fe90000 ? .28125 : de(n - 2097152, 0), o = .5 * r - a;
	return 1 - a - (o - (r * i - e * t));
}
function A(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Math.abs(e) < fe ? e : Oe(e, 0);
	let [t, n, r] = xe(e);
	switch (t & 3) {
		case 0: return Oe(n, r);
		case 1: return Fe(n, r);
		case 2: return -Oe(n, r);
		default: return -Fe(n, r);
	}
}
function j(e) {
	if (!Number.isFinite(e)) return NaN;
	if (Math.abs(e) <= Math.PI / 4) return Fe(e, 0);
	let [t, n, r] = xe(e);
	switch (t & 3) {
		case 0: return Fe(n, r);
		case 1: return -Oe(n, r);
		case 2: return -Fe(n, r);
		default: return Oe(n, r);
	}
}
function Ie(e) {
	return A(e) / j(e);
}
var Le = [
	.4636476090008061,
	.7853981633974483,
	.982793723247329,
	1.5707963267948966
], Re = [
	22698777452961687e-33,
	3061616997868383e-32,
	13903311031230998e-33,
	6123233995736766e-32
], ze = [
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
function Be(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t >= k) return e > 0 ? Le[3] + Re[3] : -Le[3] - Re[3];
	let n = -1, r = e;
	if (t < .4375) {
		if (t < pe) return e;
	} else t < .6875 ? (n = 0, r = (2 * t - 1) / (2 + t)) : t < 1.1875 ? (n = 1, r = (t - 1) / (t + 1)) : t < 2.4375 ? (n = 2, r = (t - 1.5) / (1 + 1.5 * t)) : (n = 3, r = -1 / t);
	let i = r * r, a = i * i, o = i * (ze[0] + a * (ze[2] + a * (ze[4] + a * (ze[6] + a * (ze[8] + a * ze[10]))))), s = a * (ze[1] + a * (ze[3] + a * (ze[5] + a * (ze[7] + a * ze[9]))));
	if (n < 0) return r - r * (o + s);
	let c = Le[n] - (r * (o + s) - Re[n] - r);
	return e < 0 ? -c : c;
}
var Ve = 12246467991473532e-32, He = (e) => e < 0 || Object.is(e, -0);
function Ue(e, t) {
	if (Number.isNaN(t) || Number.isNaN(e)) return NaN;
	if (t === 1) return Be(e);
	let n = +!!He(e) | (He(t) ? 2 : 0);
	if (e === 0) return n === 0 || n === 1 ? e : n === 2 ? Math.PI : -Math.PI;
	if (t === 0) return He(e) ? -Math.PI / 2 : Math.PI / 2;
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
	if (!Number.isFinite(e)) return He(e) ? -Math.PI / 2 : Math.PI / 2;
	let r = (ue(e) & 0x7fffffff) - (ue(t) & 0x7fffffff) >> 20, i;
	switch (i = r > 60 ? Math.PI / 2 + .5 * Ve : He(t) && r < -60 ? 0 : Be(Math.abs(e / t)), n) {
		case 0: return i;
		case 1: return -i;
		case 2: return Math.PI - (i - Ve);
		default: return i - Ve - Math.PI;
	}
}
var We = .6931471803691238, Ge = 19082149292705877e-26, Ke = 1.4426950408889634, qe = .16666666666666602, Je = -.0027777777777015593, Ye = 6613756321437934e-20, Xe = -16533902205465252e-22, Ze = 4.1381367970572385e-8;
function Qe(e) {
	if (Number.isNaN(e)) return e;
	if (e > 709.782712893384) return 1e400;
	if (e < -745.1332191019411) return 0;
	let t = ue(e) & 0x7fffffff, n = 0, r = 0, i = 0, a = e;
	if (t > 0x3fd62e42) t < 0x3ff0a2b2 ? (n = e < 0 ? e + We : e - We, r = e < 0 ? -19082149292705877e-26 : Ge, i = e < 0 ? -1 : 1) : (i = Math.trunc(Ke * e + (e < 0 ? -.5 : .5)), n = e - i * We, r = i * Ge), a = n - r;
	else if (t < 0x3e300000) return 1 + e;
	let o = a * a, s = a - o * (qe + o * (Je + o * (Ye + o * (Xe + o * Ze))));
	if (i === 0) return 1 - (a * s / (s - 2) - a);
	let c = 1 - (r - a * s / (2 - s) - n);
	return i >= -1021 ? c * de(i + 1023 << 20, 0) : c * de(i + 1e3 + 1023 << 20, 0) * de(24117248, 0);
}
function $e(e) {
	if (Number.isNaN(e)) return e;
	let t = Math.abs(e);
	if (t > 22) return e > 0 ? 1 : -1;
	let n = Qe(-2 * t), r = (1 - n) / (1 + n);
	return e < 0 ? -r : r;
}
function et(e, t) {
	return Math.sqrt(e * e + t * t);
}
// src/race/car.ts
var M = O.car;
function tt(e, t, n) {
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
function nt(e) {
	let t = Math.max(Math.abs(e.vx), M.minSlipSpeed), n = Math.abs(Ue(e.vy - M.cgToRear * e.yawRate, t));
	return E((n - M.driftStart) / (M.driftFull - M.driftStart), 0, 1) * E((M.driftSpin - n) / (M.driftSpin - M.driftHold), 0, 1);
}
function rt(e, t) {
	return -t * A(M.tyreShape * Be(M.tyreStiffness * e));
}
function it(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return E(e, -r, r);
}
function at(e, t) {
	let n = Ue(e.vy, Math.max(Math.abs(e.vx), M.minSlipSpeed)), r = E(t.steer, -1, 1), i = E(Math.abs(r) / M.releaseBand, 0, 1), a = M.releaseCountersteer + (M.countersteer - M.releaseCountersteer) * i, o = E(r * M.maxSteer / (1 + e.vx / M.steerSpeed * (e.vx / M.steerSpeed)) + a * nt(e) * n, -2 * M.maxSteer, 2 * M.maxSteer), s = M.steerRate * M.dt;
	return e.steer + E(o - e.steer, -s, s);
}
function ot(e, t, n, r) {
	let i = M.cgToFront + M.cgToRear, a = M.mass * M.gravity, o = nt(e), s = 1 + M.driftGrip * o, c = E(n.throttle, -1, 1), l = Math.max(-c, 0), u = M.liftShift * (1 - Math.max(c, 0)) + M.brakeShift * l, d = (1 + u) * s * r.frontGrip * M.grip * a * M.cgToRear / i, f = (1 - u) * s * r.rearGrip * M.grip * M.rearGrip * a * M.cgToFront / i, p = (1 - u) * s * r.traction * M.grip * M.rearGrip * a * M.cgToFront / i, m = Math.max(Math.abs(e.vx), M.minSlipSpeed), h = Ue(e.vy + M.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Ue(e.vy - M.cgToRear * e.yawRate, m), _ = E(e.vx / M.stopSpeed, -1, 1), v = E(n.handbrake, 0, 1), y = E(e.vx / M.stopSpeed, 0, 1), b = l * M.brakeForce * y, x = l * M.reverseForce * (1 - y) * E(1 + e.vx / M.reverseSpeed, 0, 1), S = -b * (M.cgToRear / i), C = Math.max(c, 0) * M.driveForce, ee = -b * (M.cgToFront / i) - x - v * M.handbrakeForce * _, w = E(C + ee, -p, p), te = E(M.driftCoupling + M.driftHoldGain * (M.driftAngle - Math.abs(g)), 0, 1), ne = M.gripCoupling + (te - M.gripCoupling) * o, re = Math.min(ne * C + Math.abs(ee), f);
	return [
		it(rt(h, d), S, d),
		it(rt(g, f), re, f),
		w + S * j(t)
	];
}
function st(e, t, n, r, i) {
	if (Math.abs(e) > M.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > M.iceStraight)) return M.iceSwing * E(n / M.iceTurnIn, 0, 1) * e;
		let r = M.iceHoldAngle - M.iceStraight;
		return i === 0 ? M.iceSettle * e : (M.iceCatch + (M.iceSettle - M.iceCatch) * E((M.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > M.iceGrace ? E(-M.iceRelease * t, -M.iceReleaseMost, M.iceReleaseMost) : 0;
}
function ct(e, t, n) {
	let r = M.iceSteerRate * M.dt, i = e.steer + E(E(t.steer, -1, 1) * M.iceLock - e.steer, -r, r), a = i / M.iceLock, o = Math.abs(a) > M.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + M.dt, l = o === 0 ? e.iceIdle + M.dt : 0, u = o === 0 ? l > M.iceForget ? 0 : e.iceSide : o, d = M.cgToFront + M.cgToRear, f = M.mass * M.gravity, p = n.frontGrip * M.grip * f * M.cgToRear / d, m = n.rearGrip * M.grip * M.rearGrip * f * M.cgToFront / d, h = n.traction * M.grip * M.rearGrip * f * M.cgToFront / d, g = (e.vy + M.cgToFront * e.yawRate) * j(i) - e.vx * A(i), _ = e.vy - M.cgToRear * e.yawRate, v = E(Math.abs(i) / M.iceLock, 0, 1), y = v > M.iceBand ? v : 0, b = E((Math.abs(g) - M.iceAcrossLow) / (M.iceAcrossHigh - M.iceAcrossLow), 0, 1), x = E(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + M.iceBoost * b * y * Math.sqrt(y), S = s ? 1 : e.iceBoost, C = Math.min(S + M.iceRamp * M.dt, x), ee = Math.min(c < M.iceHold ? 1 : c < M.iceFull ? C : x, x), w = -p * ee * E(g / M.iceSlipSpeed, -1, 1), te = -m * E(_ / M.iceSlipSpeed, -1, 1), ne = E(t.throttle, -1, 1), re = Math.max(-ne, 0), ie = E(e.vx / M.stopSpeed, -1, 1), ae = Math.max(et(e.vx, e.vy), M.minSlipSpeed), T = e.vx / ae, oe = e.vy / ae, D = E(ae / M.stopSpeed, 0, 1), se = Math.min(re * M.brakeForce * D, h), ce = re * M.reverseForce * (1 - D) * E(1 + e.vx / M.reverseSpeed, 0, 1), O = E(Math.max(ne, 0) * M.driveForce - ce - E(t.handbrake, 0, 1) * M.handbrakeForce * ie, -h, h), le = ne > 0 ? O : 0, ue = le * (M.iceSpin + (1 - M.iceSpin) * Math.abs(oe)), de = ue - w * A(i), fe = w * j(i) + te, pe = Math.min(de * T + fe * oe, 0) * (1 - M.iceScrub), k = Math.max(M.iceGlide * ue * Math.abs(oe) - Math.max(ue * T, 0), 0);
	de += (k - pe) * T, fe += (k - pe) * oe;
	let me = M.drag * ae * ae + (M.rolling + n.rolling) * ae, he = de + (O - le) - (se + me) * T, ge = fe - (se + me) * oe, _e = -Ue(e.vy, e.vx), ve = (e.vx * ge - e.vy * he) / (M.mass * ae * ae), ye = st(E(i / M.iceLock, -1, 1), _e, c, l, ne), be = E(ae / M.iceSpeed, 0, 1), xe = e.vx * Ie(i) / (M.cgToFront + M.cgToRear), Se = (ve + ye) * be + xe * (1 - be);
	return {
		steer: i,
		forceX: he,
		forceY: ge,
		torque: M.yawInertia * (Se - e.yawRate) / M.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: ee
	};
}
function lt(e, t) {
	return t.plough * Math.abs(e.vy) / Math.max(et(e.vx, e.vy), 1e-9);
}
function ut(e, t, n) {
	let r = at(e, t), [i, a, o] = ot(e, r, t, n), s = M.drag * e.vx * Math.abs(e.vx) + (M.rolling + n.rolling) * e.vx, c = lt(e, n), l = o - i * A(r) - s - c * e.vx, u = i * j(r) + a - c * e.vy, d = M.cgToFront * i * j(r) - M.cgToRear * a, f = 0, p = 0, m = 0, h = 1;
	if (n.ice > .5) {
		let i = ct(e, t, n);
		({steer: r, forceX: l, forceY: u, torque: d} = i), f = i.side, p = i.clock, m = i.idle, h = i.boost;
	}
	let g = e.vx + M.dt * (l / M.mass + e.vy * e.yawRate), _ = e.vy + M.dt * (u / M.mass - e.vx * e.yawRate), v = e.yawRate + M.dt * d / M.yawInertia, y = e.heading + M.dt * v, b = j(y), x = A(y);
	return {
		x: e.x + M.dt * (g * b - _ * x),
		y: e.y + M.dt * (g * x + _ * b),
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
function dt(e) {
	let t = j(e.heading), n = A(e.heading);
	return [
		e.x + M.cgToFront * t,
		e.y + M.cgToFront * n,
		e.x - M.cgToRear * t,
		e.y - M.cgToRear * n
	];
}
function ft(e) {
	return Ue(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var pt = class {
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
}, N = O.layout;
function mt(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[T(t, n)];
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
function ht(e, t, n) {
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
function gt(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + D(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(oe(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [ht(u, o, i), ht(u, o, a)];
}
function _t(e) {
	let t = N.splineSamples, [n, r] = mt(e, t), i = n.length, a = new Float64Array(i + 1);
	for (let e = 1; e <= i; e++) a[e] = a[e - 1] + D(n[e % i] - n[e - 1], r[e % i] - r[e - 1]);
	return Float64Array.from(e, (e, n) => a[n * t] / a[i]);
}
function vt(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = T(a - n, r), s = T(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = D(c, l) * D(u, d) * D(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function yt(e, t, n = [], r = 0, i = !1, a = "", o = []) {
	let [s, c] = gt(...mt(e, N.splineSamples), N.spacing), l = s.length, u = new Float64Array(l), d = new Float64Array(l), f = new Float64Array(l), p = new Float64Array(l), m = new Float64Array(l);
	for (let e = 0; e < l; e++) {
		let t = s[T(e + 1, l)] - s[T(e - 1, l)], n = c[T(e + 1, l)] - c[T(e - 1, l)], r = D(t, n);
		u[e] = t / r, d[e] = n / r, f[e] = -d[e], p[e] = u[e], e > 0 && (m[e] = m[e - 1] + D(s[e] - s[e - 1], c[e] - c[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: n.map(([e, t]) => [e, t]),
		apron: r,
		ice: i,
		floor: a,
		finish: 0,
		...o.length > 0 ? { patches: o.map(([e, t, n]) => [
			e,
			t,
			n
		]) } : {},
		centreX: s,
		centreY: c,
		tangentX: u,
		tangentY: d,
		normalX: f,
		normalY: p,
		distance: m,
		curvature: vt(s, c, N.bendWindow),
		length: m[l - 1] + D(s[0] - s[l - 1], c[0] - c[l - 1])
	};
}
function bt(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = N.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / N.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && D(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function P(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -N.searchWindow; e <= N.searchWindow; e++) c(T(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function xt(e, t) {
	return e.halves === void 0 ? e.width / 2 : e.halves[t];
}
function St(e, t, n) {
	let r = j(t.heading), i = A(t.heading), a = N.carLength / 2, o = N.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = P(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > xt(e, s.sample) + e.apron || Ct(e, s.along);
	});
}
function Ct(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function wt(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function Tt(e, t, n) {
	return t === 0 ? [e * j(n), e * A(n)] : [(A(n + t * e) - A(n)) / t, (j(n) - j(n + t * e)) / t];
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
	let h = s[s.length - 1] + n, g = Math.ceil(d / N.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), x = new Float64Array(g), S = new Float64Array(g), C = new Float64Array(g), ee = new Float64Array(g), w = 0;
	for (let e = 0; e < g; e++) {
		let t = e * N.spacing;
		for (; w + 1 < s.length && s[w + 1] <= t;) w++;
		let n = t - s[w], [r, i] = Tt(n, o[w], c[w]), a = c[w] + n * o[w];
		_[e] = l[w] + r, v[e] = u[w] + i, y[e] = j(a), b[e] = A(a), x[e] = -b[e], S[e] = y[e], C[e] = t, ee[e] = o[w];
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
		normalX: x,
		normalY: S,
		distance: C,
		curvature: ee,
		length: C[g - 1] + C[1]
	};
}
// src/race/generate.ts
var Dt = O.generate.levels;
function Ot(e, t) {
	let n = O.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * j(e), o[t] * A(e)]);
}
function kt(e, t, n) {
	let r = e, i = yt(r, t);
	for (let e = 0; e < O.generate.easeRounds; e++) {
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
			let r = o[(n - 1 + a) % a], i = o[(n + 1) % a], s = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2, l = O.generate.easeShare;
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
	let n = Dt[t], r = new pt(e);
	for (let e = 0; e < O.generate.maxAttempts; e++) {
		let e = kt(Ot(r, n), n.width, n.minBendRadius);
		if (bt(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: At(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${O.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Mt() {
	return O.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: yt(e.control, Dt[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var Nt = [[0, 1]];
function Pt(e) {
	return e.kind === "dirt" ? Nt : e.kind === "road" || e.kind === "mixed" ? e.dirt : [];
}
function Ft(e) {
	return {
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: yt(e.control, Dt[e.level].width, Pt(e), 0, !1, e.kind === "sand" ? "sand" : "", e.patches)
	};
}
function It() {
	return O.circuits.map(Ft);
}
// src/race/ice.ts
var Lt = O.ice;
function Rt() {
	return Lt.tracks.map((e) => ({
		name: e.name,
		track: yt(e.control, Lt.width, [], 0, !0)
	}));
}
function zt() {
	return Lt.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: Et(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var F = O.cones;
function Bt(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + D(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(oe(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [ht(u, s, a), ht(u, s, o)];
}
function Vt(e, t) {
	let [n, r] = Bt(e, 1, t), [i, a] = Bt(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function Ht(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = j(n.heading), o = A(n.heading);
	return Math.abs(r * a + i * o) <= N.carLength / 2 + F.coneRadius && Math.abs(-r * o + i * a) <= N.carWidth / 2 + F.coneRadius;
}
function Ut(e, t, n) {
	let r = [], i = N.carLength / 2 + N.carWidth / 2 + F.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || Ht(e, a, n) && r.push(a));
	return r;
}
function Wt() {
	return F.lots.map(({ name: e, width: t, minBendRadius: n, control: r, floor: i }) => {
		let a = yt(r, t, [], F.apron, !1, i), [o, s] = Vt(a, F.coneGap);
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
	return [n * (A(e + t) - A(e)), n * (j(e) - j(e + t))];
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
	return et(l, u) < 1e-6 && d ? o : void 0;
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
		f.push(j(u[t] + e)), p.push(A(u[t] + e));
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
		let d = j(i + e), f = A(i + e);
		s = Math.floor(o / t.step);
		for (let e = 0; e < s; e++) g.push([_ + d * o * e / s, v + f * o * e / s]);
		_ += d * o, v += f * o;
	});
	let y = 0, b = 0;
	for (let [e, t] of g) y += e, b += t;
	y /= g.length, b /= g.length;
	let x = 0, S = 0, C = 0;
	for (let [e, t] of g) {
		let n = e - y, r = t - b;
		x += n * r, S += n * n, C += r * r;
	}
	let ee = g.length, w = .5 * Ue(2 * x / ee, S / ee - C / ee), te = j(w), ne = A(w), re = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [te * n + ne * r, te * r - ne * n];
	}), ie = 0;
	return re.forEach(([, e], t) => {
		e < re[ie][1] && (ie = t);
	}), [...re.slice(ie), ...re.slice(0, ie)];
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
function Xt(e, t = F.symmetry) {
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
		s(j(t), -A(t), A(t), j(t));
	}
	for (let e = 0; e < 180; e += t.step) {
		let t = 2 * e * Math.PI / 180;
		s(j(t), A(t), A(t), -j(t));
	}
	return o;
}
function Zt(e, t = F.bends) {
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
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || Jt(e, t.straightRadius) > t.mostStraight || Zt(e).length > 0 || bt(e, t.minBendRadius).length > 0 ? !1 : Xt(e) >= F.symmetry.leastGap;
}
function $t(e) {
	let t = F.random, n = new pt(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = qt(n, t);
		if (i === void 0) continue;
		let a = yt(i, r, [], F.apron);
		if (Qt(a, t)) {
			let [n, r] = Vt(a, F.coneGap);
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
var en = O.surface, tn = [
	en.asphalt,
	en.dirt,
	en.grass,
	en.ice,
	en.snow,
	en.sand,
	en.softSand,
	en.concrete
];
function nn(e, t, n) {
	return t <= n ? e >= t && e < n : e >= t || e < n;
}
function rn(e, t) {
	let n = T(t / e.length, 1);
	return e.dirt.some(([e, t]) => nn(n, e, t));
}
function an(e, t) {
	let n = T(t / e.length, 1), r = +!!rn(e, t);
	for (let [t, i, a] of e.patches ?? []) nn(n, t, i) && (r = a === "sand" ? 5 : 7);
	return r;
}
function on(e, t) {
	return e.ice ? en.ice.grip : e.floor === "sand" ? en.sand.grip : e.floor === "concrete" ? en.concrete.grip : tn[an(e, t)].grip;
}
function sn(e, t) {
	let n = Math.abs(t.offset) > xt(e, t.sample) || Ct(e, t.along);
	return e.ice ? n ? 4 : 3 : e.floor === "sand" ? n ? 6 : 5 : e.apron > 0 ? e.floor === "concrete" ? 7 : 0 : n ? 2 : an(e, t.along);
}
function cn(e, t, n, r) {
	let [i, a, o, s] = dt(t), c = tn[sn(e, P(e, i, a, n))], l = tn[sn(e, P(e, o, s, n))];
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
var ln = O.driftScore;
function un() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function dn(e) {
	return nt(e) > ln.driftingShare && Math.abs(e.vx) > ln.minSpeed;
}
function fn(e) {
	return Math.min(1 + Math.floor(e * M.dt / ln.stepSeconds), ln.most);
}
function pn(e, t) {
	return !t && e.run > 0 && e.lapse < ln.switchSeconds / M.dt;
}
function mn(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + ln.rate * M.dt * fn(t)
		};
	}
	return pn(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function hn(e, t) {
	return e - t;
}
// src/race/observe.ts
var gn = O.observe, _n = 7 + gn.rayAngles.length + gn.bendsAhead.length + 3;
function vn(e, t, n) {
	return T(t + oe(n / e.distance[1]), e.centreX.length);
}
function yn(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = [[], []], c = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = T(t.sample + n, a), i = xt(e, r);
		for (let [t, n] of [[0, 1], [1, -1]]) s[t].push(e.centreX[r] + n * i * e.normalX[r]), c[t].push(e.centreY[r] + n * i * e.normalY[r]);
	}
	return n.map((e) => {
		let t = j(i.heading + e), n = A(i.heading + e), a = 1e400;
		for (let e = 0; e < 2; e++) {
			let r = s[e], o = c[e];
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
function bn(e, t, n) {
	let { car: r } = t, i = P(e, r.x, r.y, t.sample), a = Ue(e.tangentY[i.sample], e.tangentX[i.sample]), o = T(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / gn.speedScale,
		r.vy / gn.sideSpeedScale,
		r.yawRate / gn.yawRateScale,
		ft(r),
		r.steer / M.maxSteer,
		i.offset / xt(e, i.sample),
		o
	], c = yn(e, t, gn.rayAngles, gn.rayLength).map((e) => e / gn.rayLength), l = gn.bendsAhead.map((n) => e.curvature[vn(e, t.sample, n)] * gn.bendScale), u = cn(e, r, t.sample, n), d = on(e, e.distance[vn(e, t.sample, gn.gripAhead)]);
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
var xn = 3;
function Sn(e, t) {
	let n = [
		_n,
		...t,
		xn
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
function Cn(e, t) {
	let n = t;
	return e.layers.forEach((t, r) => {
		let i = new Float64Array(t.outputs);
		for (let a = 0; a < t.outputs; a++) {
			let o = 0, s = a * t.inputs;
			for (let e = 0; e < t.inputs; e++) o += t.weights[s + e] * n[e];
			o += t.biases[a], i[a] = r < e.layers.length - 1 ? $e(o) : o;
		}
		n = i;
	}), n;
}
function wn(e) {
	return {
		steer: E(e[0], -1, 1),
		throttle: E(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Tn(e, t, n, r) {
	return wn(Cn(e, bn(t, n, r)));
}
function En(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = Tn(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Dn = 2e4;
function On(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Dn)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function kn(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var An = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = On(n);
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
}, jn = "http://www.w3.org/2000/svg", Mn = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Nn(e) {
	let t = e.createElementNS(jn, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(jn, "path");
	return n.setAttribute("d", Mn), t.append(n), t;
}
// src/race/control.ts
var Pn = O.control, Fn = Pn.ice;
function In(e) {
	return T(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Ln(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(Pn.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = T(t + s, r), c = on(e, e.distance[a]) * n * M.grip * M.gravity * Pn.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * Pn.brakeDecel * (s * i)));
	}
	return o;
}
function Rn(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(Fn.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = T(t + o, n), s = Math.sqrt(Fn.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * Fn.brakeDecel * (o * r)));
	}
	return a;
}
function zn(e, t) {
	let n = t.car, r = e.centreX.length, i = et(n.vx, n.vy), a = E(Fn.lookaheadTime * i, Fn.lookaheadMin, Fn.lookaheadMax), o = T(t.sample + oe(a / e.distance[1]), r), s = n.heading + Ue(n.vy, n.vx), c = In(Ue(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = E(Fn.aimGain * c, -Fn.mostAngle, Fn.mostAngle), u = In(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < Fn.straight, p = Math.abs(d) > Fn.releaseBand || Math.abs(u) < Fn.straight;
	return {
		steer: f ? E(Fn.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: E(Fn.speedGain * (Rn(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function Bn(e, t, n) {
	if (e.ice) return zn(e, t);
	let r = t.car, i = e.centreX.length, a = E(Pn.lookaheadTime * Math.abs(r.vx), Pn.lookaheadMin, Pn.lookaheadMax), o = T(t.sample + oe(a / e.distance[1]), i), s = r.heading + ft(r), c = In(Ue(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = Be(2 * (M.cgToFront + M.cgToRear) * A(c) / a), u = P(e, r.x, r.y, t.sample).offset, d = r.vx / M.steerSpeed, f = E(l / (M.maxSteer / (1 + d * d)) - Pn.offsetGain * u, -1, 1), p = E(Pn.speedGain * (Ln(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(ft(r)) > Pn.slideSlip && (p = Math.min(p, Pn.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Vn(e) {
	let t = Ue(e.tangentY[0], e.tangentX[0]);
	return {
		car: tt(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Hn(e) {
	return e.lapSteps >= 0;
}
function Un(e) {
	return !Hn(e) && !e.disqualified;
}
function Wn(e, t, n) {
	return T(n - t + e.length / 2, e.length) - e.length / 2;
}
function Gn(e, t, n, r, i = 1) {
	let a = ut(t.car, n, cn(e, t.car, t.sample, r)), o = P(e, a.x, a.y, t.sample), s = Un(t), c = s ? t.progress + Wn(e, t.along, o.along) : t.progress, l = t.disqualified || s && St(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= wt(e, i);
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
var Kn = Math.round(1 / O.car.dt), qn = 127, Jn = Math.round(900 / O.car.dt);
function Yn(e) {
	let t = (e) => Math.max(-127, Math.min(qn, Math.round(e * qn))) / qn;
	return {
		steer: t(e.steer),
		throttle: t(e.throttle),
		handbrake: +(e.handbrake >= .5)
	};
}
function Xn() {
	return {
		inputs: [],
		checks: []
	};
}
function Zn(e, t = 0x811c9dc5) {
	let n = t;
	for (let t of e) n = Math.imul(n ^ t, 16777619) >>> 0;
	return n;
}
function Qn(e) {
	return Zn(new Uint8Array(Float64Array.from(e).buffer));
}
function $n(e) {
	let t = e.car;
	return Qn([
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
var er = (e) => e.toString(16).padStart(8, "0"), tr = er(Zn(new TextEncoder().encode(JSON.stringify(O))));
function nr(e) {
	let t = e.halves === void 0 ? [] : [...e.halves];
	return er(Qn([
		...e.centreX,
		...e.centreY,
		e.width,
		e.length,
		e.finish,
		...t
	]));
}
function rr(e, t, n, r) {
	e.inputs.push(Math.round(t.steer * qn), Math.round(t.throttle * qn), t.handbrake), (n.steps % Kn === 0 || r) && e.checks.push($n(n));
}
function ir(e) {
	return Math.floor(e / Kn) + (e % Kn === 0 ? 0 : 1);
}
function ar(e, t) {
	return {
		steer: e.inputs[3 * t] / qn,
		throttle: e.inputs[3 * t + 1] / qn,
		handbrake: e.inputs[3 * t + 2]
	};
}
function or(e) {
	return e.inputs.length / 3;
}
function sr(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = 1;
		for (; r < 65535 && n + 3 * r < e.length && e[n + 3 * r] === e[n] && e[n + 3 * r + 1] === e[n + 1] && e[n + 3 * r + 2] === e[n + 2];) r += 1;
		t.push(r >> 8, r & 255, e[n] & 255, e[n + 1] & 255, e[n + 2] & 255), n += 3 * r;
	}
	return Uint8Array.from(t);
}
function cr(e, t) {
	if (e.length % 5 != 0) return;
	let n = 0;
	for (let t = 0; t < e.length; t += 5) n += e[t] << 8 | e[t + 1];
	if (n > t) return;
	let r = new Int8Array(3 * n), i = new Int8Array(e.buffer, e.byteOffset, e.byteLength), a = 0;
	for (let t = 0; t < e.length; t += 5) {
		let n = e[t] << 8 | e[t + 1], o = i[t + 2], s = i[t + 3], c = i[t + 4];
		if (n === 0 || Math.abs(o) > qn || Math.abs(s) > qn || c !== 0 && c !== 1) return;
		for (let e = 0; e < n; e++, a += 3) r[a] = o, r[a + 1] = s, r[a + 2] = c;
	}
	return r;
}
function lr(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function ur(e) {
	if (/^[A-Za-z0-9_-]*$/.test(e)) try {
		return Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0));
	} catch {
		return;
	}
}
var dr = "drift-racers run log", fr = 1;
function pr(e) {
	return JSON.stringify(mr(e));
}
function mr(e) {
	let t = new Uint8Array(4 * e.checks.length), n = new DataView(t.buffer);
	return e.checks.forEach((e, t) => n.setUint32(4 * t, e)), {
		kind: dr,
		version: fr,
		track: e.track,
		seed: e.seed,
		wet: e.wet,
		...e.drizzle === !0 ? { drizzle: !0 } : {},
		drift: e.drift,
		laps: e.laps,
		build: e.build,
		physics: e.physics,
		shape: e.shape,
		steps: or(e),
		finish: e.finish ?? null,
		result: e.result ?? null,
		inputs: lr(sr(e.inputs)),
		checks: lr(t)
	};
}
var hr = 2e5, gr = (e) => typeof e == "object" && !!e && !Array.isArray(e), _r = (e, t, n) => typeof e == "number" && Number.isInteger(e) && e >= t && e <= n, vr = (e, t) => typeof e == "string" && e.length <= 80 && t.test(e);
function yr(e) {
	if (e.length > 2e5) return "The file is too large to be a run log.";
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "The file is not a run log.";
	}
	return br(t);
}
function br(e) {
	if (!gr(e) || e.kind !== dr) return "The file is not a run log.";
	if (e.version !== fr) return "The run log is from a version of the game this one cannot read.";
	let { track: t, seed: n, wet: r, drizzle: i, drift: a, laps: o, build: s, physics: c, shape: l, steps: u, finish: d, result: f, inputs: p, checks: m } = e;
	if (!(vr(t, /^[a-z]+:[\p{L}\p{N} '’.,&()-]+$/u) && _r(n, 0, 0xffffffff) && typeof r == "boolean" && (i === void 0 || i === !0 && r) && typeof a == "boolean" && _r(o, 1, 5) && vr(s, /^[\w.-]+$/) && vr(c, /^[0-9a-f]{8}$/) && vr(l, /^[0-9a-f]{8}$/) && _r(u, 1, Jn) && (d === null || _r(d, 1, u)) && (f === null || typeof f == "number" && Number.isFinite(f) && f > 0) && d === null == (f === null) && typeof p == "string" && typeof m == "string")) return "The run log is damaged.";
	let h = ur(p), g = h === void 0 ? void 0 : cr(h, Jn), _ = ur(m);
	if (g === void 0 || g.length !== 3 * u || _ === void 0 || _.length !== 4 * ir(u)) return "The run log is damaged.";
	let v = new DataView(_.buffer, _.byteOffset, _.byteLength), y = Uint32Array.from({ length: ir(u) }, (e, t) => v.getUint32(4 * t));
	return {
		track: t,
		seed: n,
		wet: r,
		...i === !0 ? { drizzle: !0 } : {},
		drift: a,
		laps: o,
		build: s,
		physics: c,
		shape: l,
		inputs: g,
		checks: y,
		finish: d ?? void 0,
		result: f ?? void 0
	};
}
var xr = [
	1,
	2,
	3,
	5
], Sr = .7, Cr = .85;
function wr(e) {
	return e.wet ? e.drizzle === !0 ? Cr : Sr : 1;
}
var Tr = .5, Er = 8e3, Dr = (() => {
	let e = N.carLength * .3, t = N.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), Or = Math.tan(Math.PI / (2 * M.tyreShape)) / M.tyreStiffness;
function kr(e, t, n = Bn, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: Vn(e),
		ghost: Vn(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: Dr.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: un(),
		ghostDrift: un(),
		recorder: Xn()
	};
}
function I(e, t = 1) {
	return Hn(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * M.dt >= 180 * t ? "out of time" : "racing";
}
function Ar(e) {
	return I(e.you, e.laps) !== "racing" && I(e.ghost, e.laps) !== "racing";
}
function jr(e) {
	return dn(e.car) && Un(e);
}
function Mr(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > ln.minSpeed, i = jr(e.you), a = i || pn(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), M.minSlipSpeed), s = Math.atan2(n.vy + M.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > Or;
	return [
		c,
		c,
		a,
		a
	];
}
function Nr(e, t) {
	let n = I(e.you, e.laps) === "racing" ? Mr(e, t) : Dr.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = Dr[t], s = r.x + n * i - o * a, c = r.y + n * a + o * i, l = e[e.length - 1];
			if (l !== void 0 && !l.gap && Math.hypot(s - l.x, c - l.y) < Tr) return;
			e.push({
				x: s,
				y: c,
				gap: !1
			}), e.length > Er && e.splice(0, e.length - Er);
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
function Pr(e, t) {
	Nr(e, t);
	let n = jr(e.you) && I(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = mn(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = mn(e.ghostDrift, jr(e.ghost) && I(e.ghost, e.laps) === "racing");
}
function Fr(e) {
	return e.reduce((e, t) => e + t, 0);
}
function Ir(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = F.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = F.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * F.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function Lr(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - F.knock.friction * M.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * M.dt, t.y += t.vy * M.dt, t.angle += t.launch > 0 ? t.spin * n * M.dt / t.launch : 0;
	}
}
function Rr(e) {
	let t = e.lot;
	if (t !== void 0) {
		Lr(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (I(n, e.laps) === "racing") for (let a of Ut(t, r, n.car)) r[a] = 1, i && e.flights.set(a, Ir(n, t.conesX[a], t.conesY[a]));
	}
}
function zr(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = Yn(t), s = I(e.you, i) === "racing", c = I(e.you, i) === "out of time" || Hn(e.you) ? a : o;
	e.you = Gn(n, e.you, c, r, i), s && rr(e.recorder, o, e.you, I(e.you, i) !== "racing");
	let l = Un(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Gn(n, e.ghost, l, r, i), e.steps += 1, Pr(e, c), Rr(e);
}
function Br(e) {
	return e.steps * M.dt;
}
function Vr(e) {
	return Hn(e) ? e.lapSteps * M.dt : void 0;
}
function Hr(e, t) {
	return Math.min(Math.max(t.progress / wt(e.track, e.laps), 0), 1);
}
function Ur(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function Wr(e, t, n, r = 0) {
	let i = Vr(e);
	if (i !== void 0) return (n ? hn(i, t.bonus) : i) + r * F.penalty;
}
function Gr(e, t) {
	return Wr(e.you, e.yourDrift, t, Fr(e.yourCones));
}
function Kr(e, t) {
	return Wr(e.ghost, e.ghostDrift, t, Fr(e.ghostCones));
}
function qr(e, t) {
	let n = Gr(e, t);
	if (n === void 0) return !1;
	if (I(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * M.dt + Fr(e.ghostCones) * F.penalty;
		return !t && n < r;
	}
	let r = Kr(e, t);
	return r === void 0 || n < r;
}
function Jr(e, t, n = !1, r = Bn, i = 1, a = void 0) {
	let o = kr(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; I(o.ghost, i) === "racing";) zr(o, s);
	return Kr(o, n);
}
function Yr(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + (n > t ? n - t : T(n - t, 1)), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Xr() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function Zr(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Qr(e) {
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
function $r(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var ei = [
	"ppo",
	"imitation",
	"rule"
], ti = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
}, ni = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
};
function ri(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo-race", "ppo-all"] : [e];
}
function ii(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of ei.slice(ei.indexOf(r))) {
		let r = ri(c, n), l = r.length === 0 ? [Bn] : r.map((e) => i[e]), u = !1, d;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = Jr(e, t, n, r, a, o);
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
function ai(e, t, n, r) {
	return r ? {
		shown: "rule",
		offered: ["rule"]
	} : {
		shown: n.includes(e) ? t : e,
		offered: ei.filter((e) => !n.includes(e))
	};
}
// src/drift/trophies.ts
var oi = {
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
}, si = [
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
function ci(e) {
	return li(e) ? ["rule"] : ei;
}
function li(e) {
	return e.startsWith("sand:") || e.startsWith("concrete:");
}
function ui(e) {
	let [t, , n] = e.split("|");
	return t !== void 0 && li(t) && n !== void 0 && n !== "rule" && n !== "all";
}
function di(e) {
	return e.startsWith("ice:") ? si.slice(0, 1) : li(e) ? si.filter((e) => !e.wet) : si;
}
function fi(e, t) {
	return si.find((n) => n.wet === e && n.drift === t);
}
function pi(e, t) {
	return t ? void 0 : e;
}
function mi(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function hi(e, t) {
	return `${e}|${t.id}|all`;
}
function gi(e) {
	return `${e}|gold`;
}
function _i(e, t) {
	return oi[`${e}|${t.id}`] ?? [];
}
function vi(e, t) {
	let n = _i(e, t);
	return ci(e).filter((e) => !n.includes(e));
}
function yi(e) {
	let [t, n, r] = e.split("|");
	return r !== void 0 && (oi[`${t}|${n}`] ?? []).includes(r);
}
function bi(e, t, n, r) {
	let i = vi(t, n);
	return {
		ghosts: r.filter((r) => i.includes(r) && e.award(mi(t, n, r))),
		silver: i.every((r) => e.has(mi(t, n, r))) && e.award(hi(t, n)),
		gold: di(t).every((n) => e.has(hi(t, n))) && e.award(gi(t))
	};
}
// src/drift/award.ts
var xi = {
	won: void 0,
	text: ""
};
function Si(e, t, n, r, i) {
	if (t === void 0 || !qr(i, n.drift)) return xi;
	let a = n.label.toLowerCase(), o = bi(e, t, n, [r]);
	if (o.ghosts.length === 0) return {
		won: void 0,
		text: `You already hold the ${ni[r]}'s cup on this track (${a}).`
	};
	let s = `New cup for beating the ${ni[r]} on this track (${a}).`;
	return o.silver && (s += " Every ghost that can finish this track in this condition is beaten, so the silver trophy is yours."), o.gold && (s += " That was the last silver on this track, so you win its gold trophy."), {
		won: o,
		text: s
	};
}
// src/drift/impact.ts
var Ci = {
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
function wi(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function Ti(e, t) {
	let n = (e - 1) / (ln.most - 1);
	return {
		hold: 0,
		flash: .15 + .2 * n,
		colour: t,
		shake: 1.5 + 2.5 * n,
		ring: 70 + 70 * n,
		squash: -(.2 + .15 * n)
	};
}
var L = {
	flashLife: .09,
	ringLife: .4,
	shakeDecay: 9,
	wobble: 1.4,
	settle: 2.2,
	coneGap: .4,
	fullCharge: (ln.most - 1) * ln.stepSeconds,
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
function Ei(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-L.settle * e) * Math.cos(2 * Math.PI * L.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var Di = class {
	constructor() {
		_(this, "hold", 0), _(this, "flash", void 0), _(this, "shakeLeft", 0), _(this, "offset", [0, 0]), _(this, "squash", {
			strength: 0,
			age: 0
		}), _(this, "rings", []), _(this, "lastCone", 1e400), _(this, "seen", void 0), _(this, "charge", {
			level: 0,
			colour: L.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		}), _(this, "time", 0), _(this, "winAge", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		if (this.hold = Math.max(0, this.hold - e), this.calm = n.calm, this.winAge !== void 0) {
			let t = this.winding();
			this.winAge = Math.min(this.winAge + e, L.windup + 10), t && !this.winding() ? this.hit(Ci.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, L.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > L.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < L.ringLife), this.shakeLeft *= Math.exp(-L.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * M.dt,
			level: n.driftMode && i.run > 0 ? fn(i.run) : 1,
			cones: Fr(r.yourCones),
			state: I(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = L.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= L.leastBanked ? this.hit(wi(this.charge.level, this.charge.colour), n) : this.charge.fading = L.fizzle), t.level > e.level && this.hit(Ti(t.level, L.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= L.coneGap && (this.lastCone = 0, this.hit(Ci.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(Ci.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(Ci.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(Ci.lose, n));
	}
	build(e, t) {
		let n = t.session.you.car;
		this.charge.x = n.x, this.charge.y = n.y, e.run ? t.driftMode && !t.calm && (this.charge.level = Math.min(e.seconds / L.fullCharge, 1), this.charge.colour = L.multiplierColours[Math.max(0, Math.min(e.level - 2, 3))], this.charge.fading = 0) : (this.charge.cones = e.cones, this.charge.fading === 0 && (this.charge.level = 0));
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
		return this.winAge === void 0 ? 0 : Math.min(this.winAge / L.windup, 1);
	}
	winding() {
		return this.winAge !== void 0 && this.winAge < L.windup;
	}
	holding() {
		return this.hold > 0 || this.winding();
	}
	zoom() {
		if (this.calm || this.winAge === void 0) return 1;
		if (this.winding()) {
			let e = this.windup(), t = e * e * (3 - 2 * e);
			return 1 - (1 - L.pullOut) * t;
		}
		let e = this.winAge - L.windup;
		if (e < L.punchIn) {
			let t = 1 - (1 - e / L.punchIn) ** 3;
			return L.pullOut + (1 + L.punch - L.pullOut) * t;
		}
		let t = e - L.punchIn;
		return 1 + L.punch * Math.exp(-L.punchSettle * t) * Math.cos(2 * Math.PI * L.punchWobble * t);
	}
	revealed() {
		return !this.winding();
	}
	shake() {
		return this.offset;
	}
	carScale() {
		if (this.winding()) {
			let e = 1 - L.crouch * this.windup() ** 1.5;
			return [e, 1 / e];
		}
		return Ei(this.squash.age, this.squash.strength);
	}
	drawCharge(e, t) {
		let { level: n, colour: r, x: i, y: a, fading: o } = this.charge;
		if (n === 0) return;
		let s = o > 0 ? o / L.fizzle : 1, [c, l] = L.chargeRadius, [u, d] = L.chargePulse, f = .5 + .5 * Math.sin(2 * Math.PI * (u + (d - u) * n) * this.time), p = (c + (l - c) * n) * (1 + .08 * f) * t;
		e.save(), e.strokeStyle = r, e.fillStyle = r, e.globalAlpha = (.2 + .6 * n) * (.7 + .3 * f) * s, e.lineWidth = (1.5 + 3.5 * n) * t, e.beginPath(), e.arc(i, a, p, 0, 2 * Math.PI), e.stroke();
		let m = Math.ceil(L.chargeSparks * n), h = this.time * (3 + 9 * n);
		for (let r = 0; r < m; r++) {
			let o = h + 2 * Math.PI * r / m;
			e.beginPath(), e.arc(i + p * Math.cos(o), a + p * Math.sin(o), (1.5 + 1.5 * n) * t, 0, 2 * Math.PI), e.fill();
		}
		e.restore();
	}
	drawGather(e, t) {
		if (!this.winding()) return;
		let n = this.windup(), { x: r, y: i } = this.charge, a = (14 + L.gather * (1 - n) ** 2) * t;
		e.save(), e.strokeStyle = Ci.win.colour, e.fillStyle = Ci.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
				let r = n.age / L.ringLife, i = 1 - (1 - r) ** 3;
				e.globalAlpha = (1 - r) * .9, e.strokeStyle = n.colour, e.lineWidth = (2 + 8 * (1 - r)) * t, e.beginPath(), e.arc(n.x, n.y, (6 + n.radius * i) * t, 0, 2 * Math.PI), e.stroke();
			}
			e.restore();
		}
	}
	drawScreen(e, t) {
		this.winding() && (e.save(), e.globalAlpha = L.dim * this.windup(), e.fillStyle = "#05080c", e.fillRect(0, 0, t[0], t[1]), e.restore()), this.flash !== void 0 && (e.save(), e.globalAlpha = this.flash.strength * (1 - this.flash.age / L.flashLife), e.fillStyle = this.flash.colour, e.fillRect(0, 0, t[0], t[1]), e.restore());
	}
	clear() {
		this.hold = 0, this.flash = void 0, this.shakeLeft = 0, this.offset = [0, 0], this.squash = {
			strength: 0,
			age: 0
		}, this.rings = [], this.lastCone = 1e400, this.seen = void 0, this.winAge = void 0, this.charge = {
			level: 0,
			colour: L.multiplierColours[0],
			cones: 0,
			x: 0,
			y: 0,
			fading: 0
		};
	}
};
// src/drift/verdict.ts
function Oi(e, t) {
	let n = I(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (qr(e, t)) return "win";
	if (Ar(e)) return Gr(e, t) === Kr(e, t) ? "tie" : "lose";
}
var ki = {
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
}, Ai = .35;
function ji(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function Mi(e, t, n, r, i = !1) {
	let { text: a, colour: o } = ki[t], s = 1 - (1 - Math.min(n / Ai, 1)) ** 3, { y: c, fontSize: l } = ji(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : Ei(n, .3);
	e.scale(d, f), e.lineJoin = "round", e.lineWidth = Math.max(4, u / 8), e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(a, 0, 0, r[0] - 24), e.fillStyle = o, e.fillText(a, 0, 0, r[0] - 24), e.restore();
}
// src/drift/medals.ts
var R = {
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
function Ni(e) {
	let { y: t, fontSize: n } = ji(e);
	return t + n / 2 + R.gap;
}
function Pi(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function Fi(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function Ii(e, t, n, r, i, a, o = 1) {
	let s = t.look ?? R.looks[t.kind], c = t.kind === "gold" ? R.goldRadius : R.radius, l = a ? n - R.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / R.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / R.drop, 1) : a ? Math.min(n / (R.drop / 2), 1) : 1, e.translate(0, -R.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * R.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : Ei(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = R.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, Pi(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < R.glint) {
		e.save(), e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.clip();
		let t = -c * 1.6 + c * 3.2 * l / R.glint;
		e.globalAlpha *= .7, e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(t - c * .25, -c), e.lineTo(t + c * .05, -c), e.lineTo(t - c * .35, c), e.lineTo(t - c * .65, c), e.closePath(), e.fill(), e.restore();
	}
	if (e.restore(), !i && !a && l < R.sparkle) {
		let t = l / R.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.strokeStyle = s.light, e.lineWidth = 4 * (1 - t) + 1, e.beginPath(), e.arc(0, 0, c * (1 + 1.6 * t), 0, 2 * Math.PI), e.stroke(), e.restore();
	}
	if (!i && l > 0 && l < R.sparkle) {
		let t = l / R.sparkle;
		e.save(), e.globalAlpha = 1 - t, e.fillStyle = s.light;
		for (let n = 0; n < 8; n++) {
			let r = n * Math.PI / 4 + .3, i = c * (1.1 + .9 * t);
			Fi(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, R.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, R.goldRadius + 8), e.restore());
}
var Li = class {
	constructor() {
		_(this, "medals", []), _(this, "age", void 0), _(this, "time", 0), _(this, "calm", !1);
	}
	show(e) {
		this.medals = [...e];
	}
	landed() {
		if (this.age === void 0 || this.medals.length === 0) return [];
		let e = this.age - R.delay;
		if (e <= 0) return [];
		let t = Math.min(Math.floor(e / R.swap), this.medals.length - 1), n = t === 0 || e - t * R.swap >= R.flip ? t + 1 : t;
		return this.medals.slice(0, n).map((e) => e.kind);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e, this.age = n.shown ? (this.age ?? 0) + e : void 0;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.medals.length === 0) return;
		let n = this.age - R.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / R.swap), this.medals.length - 1), i = n - r * R.swap;
		if (e.save(), e.translate(t[0] / 2, Ni(t) + 2 * R.goldRadius), r === 0) Ii(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) Ii(e, this.medals[r], i, this.time, !0, !1);
		else if (i < R.flip) {
			let t = Math.cos(i / R.flip * (Math.PI / 2));
			Ii(e, this.medals[r - 1], R.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - R.flip) / R.flip, 1);
			Ii(e, this.medals[r], i - R.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
}, Ri = [
	"road",
	"lot",
	"ice",
	"sand",
	"concrete"
], zi = 36e3, Bi = {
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
}, Vi = 30, Hi = N.splineSamples, Ui = .45, Wi = .6, Gi = 1, Ki = Math.PI / 8, qi = .05, Ji = 2, Yi = 3, Xi = 1.6, Zi = -.5, Qi = 2, $i = 4, ea = .5, ta = class extends Error {};
function na(e) {
	throw new ta(e);
}
function ra(e, t) {
	return typeof e == "number" && Number.isFinite(e) || na(`${t} is not a number`), e;
}
function ia(e) {
	return typeof e == "string" ? [...e.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").replace(/\s+/g, " ").trim()].slice(0, Bi.name).join("") : "";
}
function aa(e, t) {
	let n = 0, r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		n += D(i[0] - r[0], i[1] - r[1]);
	}
	return n;
}
function oa(e) {
	(typeof e != "object" || !e || Array.isArray(e)) && na("This is not a level");
	let t = e, n = t.shape === "course" ? "course" : t.shape === "loop" || t.shape === void 0 ? "loop" : na("The shape is neither a loop nor a course"), r = t.ground ?? "road";
	Ri.includes(r) || na(`Unknown ground "${String(t.ground).slice(0, 20)}"`);
	let i = Math.round(ra(t.width, "The width") * 10) / 10;
	(i < Bi.width[0] || i > Bi.width[1]) && na(`The width must be ${Bi.width[0]} to ${Bi.width[1]} m`), Array.isArray(t.points) || na("The level has no points");
	let a = Bi.points[n];
	t.points.length < a && na(`A ${n} needs at least ${a} points`), t.points.length > Bi.points.most && na(`A level has at most ${Bi.points.most} points`);
	let o = t.points.map((e, t) => {
		Array.isArray(e) && e.length === 2 || na(`Point ${t + 1} is not an x and a y`);
		let n = Math.round(ra(e[0], `Point ${t + 1}`) * 10) / 10, r = Math.round(ra(e[1], `Point ${t + 1}`) * 10) / 10;
		return (Math.abs(n) > Bi.reach || Math.abs(r) > Bi.reach) && na(`Point ${t + 1} is more than ${Bi.reach} m out`), [n, r];
	}), s = n === "loop";
	for (let e = 0; e < (s ? o.length : o.length - 1); e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		D(n[0] - t[0], n[1] - t[1]) < Bi.pointGap && na(`Points ${e + 1} and ${(e + 1) % o.length + 1} are on top of each other`);
	}
	let c = aa(o, s);
	c < Bi.length[0] && na(`The track must be at least ${Bi.length[0]} m long`), c > Bi.length[1] && na(`The track must be at most ${Bi.length[1] / 1e3} km long`), r === "lot" && !s && na("A cone lot has to be a loop");
	let l = t.dirt ?? [];
	Array.isArray(l) || na("The dirt stretches are not a list"), l.length > Bi.dirt && na(`A level has at most ${Bi.dirt} dirt stretches`);
	let u = r === "road" ? l.map((e, t) => {
		Array.isArray(e) && e.length === 2 || na(`Dirt stretch ${t + 1} is not a start and an end`);
		let [n, r] = [ra(e[0], "A dirt stretch"), ra(e[1], "A dirt stretch")];
		return (n < 0 || n > 1 || r < 0 || r > 1) && na(`Dirt stretch ${t + 1} is outside the lap`), [Math.round(n * 1e3) / 1e3, Math.round(r * 1e3) / 1e3];
	}) : [], d = {
		name: ia(t.name),
		shape: n,
		ground: r,
		width: i,
		points: o,
		dirt: u
	}, f = t.signature;
	typeof f == "object" && f && typeof f.condition == "string" && /^[a-z-]{1,12}$/.test(f.condition) && typeof f.inputs == "string" && f.inputs.length <= zi && /^[A-Za-z0-9_-]+$/.test(f.inputs) && (d.signature = {
		condition: f.condition,
		inputs: f.inputs
	});
	let p = t.round;
	if (p != null) {
		Array.isArray(p) && p.length === o.length || na("The corners do not match the points");
		let e = p.map((e, t) => Math.round(Math.min(Math.max(ra(e, `Corner ${t + 1}`), 0), 1) * 100) / 100);
		e.some((e) => e > 0) && (d.round = e);
	}
	let m = t.widths;
	if (m != null && r === "road") {
		Array.isArray(m) && m.length === o.length || na("The widths do not match the points");
		let e = m.map((e, t) => {
			let n = Math.round(ra(e, `The width at point ${t + 1}`) * 10) / 10;
			return (n < Bi.width[0] || n > Bi.width[1]) && na(`The width at point ${t + 1} must be ${Bi.width[0]} to ${Bi.width[1]} m`), n;
		});
		e.some((e) => e !== i) && (d.widths = e);
	}
	return d;
}
function sa(e, t, n, r) {
	let i = D(t[0] - e[0], t[1] - e[1]), a = D(n[0] - e[0], n[1] - e[1]), o = [(t[0] - e[0]) / i, (t[1] - e[1]) / i], s = [(n[0] - e[0]) / a, (n[1] - e[1]) / a], c = Math.acos(Math.max(-1, Math.min(1, o[0] * s[0] + o[1] * s[1]))), l = Math.PI - c;
	if (c < qi) return;
	let u = [e[0] + o[0] * r, e[1] + o[1] * r], d = [e[0] + s[0] * r, e[1] + s[1] * r];
	if (l < Ki / 4) return [e];
	let f = D(o[0] + s[0], o[1] + s[1]), p = r / Math.cos(c / 2), m = [e[0] + (o[0] + s[0]) / f * p, e[1] + (o[1] + s[1]) / f * p], h = Math.atan2(u[1] - m[1], u[0] - m[0]), g = Math.atan2(d[1] - m[1], d[0] - m[0]), _ = Math.atan2(Math.sin(g - h), Math.cos(g - h)), v = r * Math.tan(c / 2), y = 2 * Math.max(1, Math.ceil(l / (2 * Ki))), b = [u];
	for (let e = 1; e < y; e++) {
		let t = h + _ * e / y;
		b.push([m[0] + v * Math.cos(t), m[1] + v * Math.sin(t)]);
	}
	return b.push(d), b;
}
function ca(e, t, n) {
	let r = e.length;
	if (t === void 0) return {
		points: [...e],
		params: e.map((e, t) => t)
	};
	let i = [], a = [], o = [];
	for (let s = 0; s < r; s++) {
		let c = e[s], l = t[s] ?? 0, u = !n && (s === 0 || s === r - 1);
		if (l <= 0 || u) {
			i.push(c), a.push(s);
			continue;
		}
		let d = e[T(s - 1, r)], f = e[(s + 1) % r], p = D(d[0] - c[0], d[1] - c[1]), m = D(f[0] - c[0], f[1] - c[1]), h = (Wi + .4 * l) * Ui * Math.min(p, m);
		if (h < Gi) {
			i.push(c), a.push(s);
			continue;
		}
		let g = sa(c, d, f, h);
		if (g === void 0) i.push(c), a.push(s);
		else {
			if (s === 0 && n) {
				let e = (g.length - 1) / 2;
				i.push(...g.slice(e)), o = g.slice(0, e);
			} else i.push(...g);
			a.push(...Array.from({ length: i.length - a.length }, () => s));
		}
	}
	return {
		points: [...i, ...o],
		params: [...a, ...o.map(() => r)]
	};
}
function la(e, t, n, r) {
	let i = e.length, a = (t) => n ? e[T(t, i)] : t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= i ? [2 * e[i - 1][0] - e[i - 2][0], 2 * e[i - 1][1] - e[i - 2][1]] : e[t], o = (e, t) => Math.max(D(t[0] - e[0], t[1] - e[1]), 1e-6), s = (e, t, n, r, i) => {
		let a = (i - n) / (r - n);
		return [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a];
	}, c = [], l = [];
	for (let e = 0; e < (n ? i : i - 1); e++) {
		let n = t[e], u = e + 1 < i ? t[e + 1] : t[0] + r, [d, f, p, m] = [
			a(e - 1),
			a(e),
			a(e + 1),
			a(e + 2)
		], h = o(d, f), g = h + o(f, p), _ = g + o(p, m), v = Math.max(Math.ceil(D(p[0] - f[0], p[1] - f[1]) / Ji), 1);
		for (let e = 0; e < v; e++) {
			let t = h + (g - h) * e / v, r = s(d, f, 0, h, t), i = s(f, p, h, g, t), a = s(p, m, g, _, t);
			c.push(s(s(r, i, 0, g, t), s(i, a, h, _, t), h, g, t)), l.push(n + (u - n) * e / v);
		}
	}
	return n || (c.push(e[i - 1]), l.push(t[i - 1])), {
		points: c,
		params: l
	};
}
function ua(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = Math.max(a - n, 0), s = Math.min(a + n, r - 1);
		if (o === a || s === a) continue;
		let c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = D(c, l) * D(u, d) * D(f, p);
		i[a] = 2 * (c * d - l * u) / Math.max(m, 1e-12);
	}
	return i;
}
function da(e, t, n) {
	let r = e.length, i = (t) => t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= r ? [2 * e[r - 1][0] - e[r - 2][0], 2 * e[r - 1][1] - e[r - 2][1]] : e[t], a = [], o = [];
	for (let e = 0; e < r - 1; e++) {
		let [t, n, r, s] = [
			i(e - 1),
			i(e),
			i(e + 1),
			i(e + 2)
		];
		for (let e = 0; e < Hi; e++) {
			let i = e / Hi, c = [0, 1].map((e) => .5 * (2 * n[e] + (r[e] - t[e]) * i + (2 * t[e] - 5 * n[e] + 4 * r[e] - s[e]) * i * i + (3 * n[e] - t[e] - 3 * r[e] + s[e]) * i * i * i));
			a.push(c[0]), o.push(c[1]);
		}
	}
	a.push(e[r - 1][0]), o.push(e[r - 1][1]);
	let s = a.length - 1, c = a[s] - a[s - 1], l = o[s] - o[s - 1], u = Math.max(D(c, l), 1e-9);
	a.push(a[s] + Vi * c / u), o.push(o[s] + Vi * l / u);
	let d = new Float64Array(a.length);
	for (let e = 1; e < a.length; e++) d[e] = d[e - 1] + D(a[e] - a[e - 1], o[e] - o[e - 1]);
	let f = d[s], p = d[a.length - 1], m = Math.max(Math.round(p / N.spacing), 8) + 1, h = new Float64Array(m);
	for (let e = 0; e < m; e++) h[e] = e * p / (m - 1);
	let g = ht(h, d, Float64Array.from(a)), _ = ht(h, d, Float64Array.from(o)), v;
	if (n !== void 0) {
		let { params: e, halfAt: t } = n;
		v = ht(h, d, Float64Array.from(a, (t, n) => {
			let i = Math.floor(n / Hi);
			return i >= r - 1 ? e[r - 1] : e[i] + (e[i + 1] - e[i]) * (n % Hi) / Hi;
		})).map(t);
	}
	let y = new Float64Array(m), b = new Float64Array(m), x = new Float64Array(m), S = new Float64Array(m), C = new Float64Array(m);
	for (let e = 0; e < m; e++) {
		let t = Math.max(e - 1, 0), n = Math.min(e + 1, m - 1), r = g[n] - g[t], i = _[n] - _[t], a = Math.max(D(r, i), 1e-12);
		y[e] = r / a, b[e] = i / a, x[e] = -b[e], S[e] = y[e], e > 0 && (C[e] = C[e - 1] + D(g[e] - g[e - 1], _[e] - _[e - 1]));
	}
	return {
		control: e.map(([e, t]) => [e, t]),
		width: t,
		dirt: [],
		apron: 0,
		ice: !1,
		floor: "",
		finish: f,
		centreX: g,
		centreY: _,
		tangentX: y,
		tangentY: b,
		normalX: x,
		normalY: S,
		distance: C,
		curvature: ua(g, _, N.bendWindow),
		length: C[m - 1] + C[1],
		...v === void 0 ? {} : { halves: v }
	};
}
function fa(e, t, n) {
	let r = [];
	for (let i = 0; i < t.length; i++) Math.abs(P(e, t[i], n[i]).offset) >= e.width / 2 - ea && r.push(i);
	return [Float64Array.from(r, (e) => t[e]), Float64Array.from(r, (e) => n[e])];
}
function pa(e) {
	return e === "sand" ? "sand" : e === "concrete" ? "concrete" : "";
}
function ma(e, t) {
	let { centreX: n, centreY: r, tangentX: i, tangentY: a, distance: o, width: s } = e, c = n.length, l = t ? e.length : 1e400, u = /* @__PURE__ */ new Map(), d = (e) => [Math.floor(n[e] / s), Math.floor(r[e] / s)];
	for (let e = 0; e < c; e++) {
		let t = d(e).join(","), n = u.get(t);
		n === void 0 ? u.set(t, [e]) : n.push(e);
	}
	let f = (t, c) => {
		let [f, p] = d(t), m = (c ? Xi : Yi) * s;
		for (let s = -1; s <= 1; s++) for (let d = -1; d <= 1; d++) for (let h of u.get(`${f + s},${p + d}`) ?? []) {
			let s = Math.abs(o[t] - o[h]);
			if (!(Math.min(s, l - s) < m) && !(c && i[t] * i[h] + a[t] * a[h] > Zi) && D(n[t] - n[h], r[t] - r[h]) < xt(e, t) + xt(e, h)) return !0;
		}
		return !1;
	}, p = (e, t) => {
		let n, r = -1;
		for (let i = 0; i <= c; i++) if (i < c && f(i, e)) r < 0 && (r = i);
		else if (r >= 0) {
			let e = o[i - 1] - o[r];
			e > t * s && (n === void 0 || e > n[1]) && (n = [Math.round((r + i - 1) / 2), e]), r = -1;
		}
		return n?.[0];
	};
	return p(!0, Qi) ?? p(!1, $i);
}
function ha(e, t, n) {
	let r = 0;
	for (let i = 1; i < e.length; i++) {
		let a = (e) => D(e[0] - t.centreX[n], e[1] - t.centreY[n]);
		a(e[i]) < a(e[r]) && (r = i);
	}
	return r + 1;
}
function ga(e, t, n) {
	let r = e.length, i = n ? t : Math.min(Math.max(t, 0), r - 1), a = Math.floor(i), o = i - a, s = o * o * (3 - 2 * o), c = e[T(a, r)];
	return (c + (e[n ? T(a + 1, r) : Math.min(a + 1, r - 1)] - c) * s) / 2;
}
function _a(e, t, n, r, i) {
	let a = e.centreX.length, o = t.length, s = new Float64Array(a), c = 0;
	for (let e = 0; e < a; e++) {
		let l = e / a;
		for (; c + 1 < o && t[c + 1] <= l;) c++;
		let u = t[c], d = c + 1 < o ? t[c + 1] : 1, f = c + 1 < o ? n[c + 1] : n[0] + r, p = d > u ? (l - u) / (d - u) : 0;
		s[e] = i(n[c] + (f - n[c]) * p);
	}
	return s;
}
function va(e) {
	let t = e.ground === "ice", n = pa(e.ground), r = e.ground === "lot", i = e.shape === "loop", a = e.points.length, o = ca(e.points, e.round, i), { points: s, params: c } = e.round === void 0 ? o : la(o.points, o.params, i, a), l = e.widths, u = l === void 0 ? e.width : Math.max(...l), d = l === void 0 ? void 0 : (e) => ga(l, e, i), f = (t) => {
		let n = ma(t, i);
		n !== void 0 && na(`The road runs back over itself near point ${ha(e.points, t, n)}`);
	};
	if (e.shape === "course") {
		let r = da(s, u, d === void 0 ? void 0 : {
			params: c,
			halfAt: d
		});
		return f(r), {
			track: {
				...r,
				ice: t,
				floor: n,
				dirt: e.dirt
			},
			lot: void 0
		};
	}
	let p = yt(s, u, e.dirt, r ? F.apron : 0, t, n);
	if (d !== void 0 && (p.halves = _a(p, _t(s), c, a, d)), f(p), !r) return {
		track: p,
		lot: void 0
	};
	let [m, h] = fa(p, ...Vt(p, F.coneGap));
	return {
		track: p,
		lot: {
			name: e.name,
			track: p,
			minBendRadius: 0,
			conesX: m,
			conesY: h
		}
	};
}
// src/drift/builder/share.ts
var ya = "level=", ba = "1", xa = 48e3;
function Sa(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e of t) n += String.fromCharCode(e);
	return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Ca(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) throw new ta("The link is damaged");
	let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = Uint8Array.from(t, (e) => e.charCodeAt(0));
	return new TextDecoder("utf-8", {
		fatal: !0,
		ignoreBOM: !1
	}).decode(n);
}
function wa(e) {
	let t = {
		n: e.name,
		s: e.shape === "loop" ? "l" : "c",
		g: e.ground,
		w: e.width,
		p: e.points.flatMap(([e, t]) => [Math.round(e * 10), Math.round(t * 10)])
	};
	return e.dirt.length > 0 && (t.d = e.dirt), e.signature !== void 0 && (t.sig = {
		c: e.signature.condition,
		i: e.signature.inputs
	}), e.round !== void 0 && (t.r = e.round.map((e) => Math.round(e * 100))), e.widths !== void 0 && (t.v = e.widths.map((e) => Math.round(e * 10))), `${ba}.${Sa(JSON.stringify(t))}`;
}
function Ta(e) {
	if (e.length > xa) throw new ta("The link is too long to be a level");
	let t = e.indexOf(".");
	if (t < 0 || e.slice(0, t) !== ba) throw new ta("This level was made by a newer version of the game");
	let n;
	try {
		n = JSON.parse(Ca(e.slice(t + 1)));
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
		dirt: r.d,
		signature: typeof r.sig == "object" && r.sig !== null ? {
			condition: r.sig.c,
			inputs: r.sig.i
		} : void 0,
		round: Array.isArray(r.r) ? r.r.map((e) => typeof e == "number" ? e / 100 : e) : r.r,
		widths: Array.isArray(r.v) ? r.v.map((e) => typeof e == "number" ? e / 10 : e) : r.v
	});
}
function Ea(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("level=")) return e.slice(6);
}
function Da(e, t) {
	return `${e.split("#")[0]}#${ya}${wa(t)}`;
}
function Oa(e, t) {
	let n = Ea(e);
	if (n === void 0) return {};
	try {
		return { id: t.add(Ta(decodeURIComponent(n))) };
	} catch (e) {
		return { problem: e instanceof ta ? e.message.toLowerCase() : "the link is damaged" };
	}
}
function ka(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return `built:${(t >>> 0).toString(36)}`;
}
// src/drift/builder/myLevels.ts
var Aa = {
	id: "built",
	title: "Your levels"
}, ja = 100;
function Ma(e, t) {
	let { track: n, lot: r } = va(e), i = {
		id: t,
		label: e.name === "" ? "Unnamed level" : e.name,
		track: n,
		built: !0,
		made: e
	};
	return r !== void 0 && (i.lot = r), e.ground === "ice" && (i.ice = !0), (e.ground === "sand" || e.ground === "concrete") && (i.floor = e.ground), e.shape === "course" && (i.course = !0), i;
}
var Na = class {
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
				return va(Ta(e)), !0;
			} catch {
				return !1;
			}
		});
	}
	choices() {
		return this.texts.map((e) => Ma(Ta(e), ka(e)));
	}
	add(e, t) {
		va(e);
		let n = wa(e), r = t === void 0 ? n : wa(t);
		this.texts = [n, ...this.texts.filter((e) => e !== n && e !== r)].slice(0, ja);
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.texts));
		} catch {}
		return ka(n);
	}
};
// src/drift/ice/place.ts
function Pa(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function z(e, t) {
	return new pt(Pa(e, t));
}
function B(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Fa(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function Ia(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function La(e, t, n) {
	if (e.finish === 0) return Ia(e, n, Ia(e, t));
	let r = e.centreX.length, i = new Path2D();
	for (let a = 0; a < 2 * r; a++) {
		let o = a < r ? a : 2 * r - 1 - a, s = a < r ? t : n, c = e.centreX[o] + s * e.normalX[o], l = e.centreY[o] + s * e.normalY[o];
		a === 0 ? i.moveTo(c, l) : i.lineTo(c, l);
	}
	return i.closePath(), i;
}
// src/drift/ice/banks.ts
var V = {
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
function Ra(e) {
	let t = z(e, 5), n = e.width / 2 + V.out, r = [];
	for (let i of [-1, 1]) for (let a = 0; a < e.length; a += V.spacing) {
		let [o, s] = B(e, a + t.between(-.3, .3), i * (n + t.between(-.15, .25)));
		r.push({
			x: o,
			y: s,
			r: t.between(V.radius[0], V.radius[1])
		});
	}
	return r;
}
function za(e) {
	let t = z(e, 6), n = t.between(0, Math.PI), r = Math.round(e.length / V.driftEvery);
	return Array.from({ length: r }, () => {
		let r = t.nextFloat() < .5 ? -1 : 1, i = e.width / 2 + t.between(V.driftOut[0], V.driftOut[1]), [a, o] = B(e, t.between(0, e.length), r * i);
		return {
			x: a,
			y: o,
			rx: t.between(V.driftLength[0], V.driftLength[1]),
			ry: t.between(V.driftWidth[0], V.driftWidth[1]),
			angle: n + t.between(-.2, .2)
		};
	});
}
function Ba(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function Va(e) {
	let t = Ra(e), n = new Path2D();
	for (let t of za(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + V.out;
	return {
		ridge: Ia(e, -r, Ia(e, r)),
		body: Ba(t, 1, 0),
		cap: Ba(t, V.cap, V.capShift),
		drifts: n
	};
}
function Ha(e, t) {
	e.fillStyle = V.drift, e.fill(t.drifts);
}
function Ua(e, t) {
	e.save(), e.translate(V.shadow, -V.shadow), e.fillStyle = V.shade, e.strokeStyle = V.shade, e.lineWidth = V.ridge, e.stroke(t.ridge), e.fill(t.body), e.restore(), e.fillStyle = V.body, e.strokeStyle = V.body, e.lineWidth = V.ridge, e.stroke(t.ridge), e.fill(t.body), e.fillStyle = V.capColour, e.fill(t.cap);
}
// src/drift/ice/cracks.ts
var Wa = {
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
	let r = [t], i = [r], a = Math.round(e.between(Wa.legs[0], Wa.legs[1])), [o, s] = t;
	for (let t = 0; t < a; t++) {
		n += e.between(-Wa.turn, Wa.turn);
		let t = e.between(Wa.leg[0], Wa.leg[1]);
		if (o += t * Math.cos(n), s += t * Math.sin(n), r.push([o, s]), e.nextFloat() < Wa.branch) {
			let t = e.nextFloat() < .5 ? -1 : 1, r = [[o, s]], a = n + t * e.between(.5, 1.2), c = e.between(Wa.leg[0], Wa.leg[1]);
			r.push([o + c * Math.cos(a), s + c * Math.sin(a)]), i.push(r);
		}
	}
	return i;
}
function Ka(e) {
	let t = z(e, 3), n = e.width / 2, r = Math.round(e.length / Wa.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = B(e, r, t.between(-n, n) * .9);
		return Ga(t, i, Fa(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function qa(e) {
	let t = z(e, 4), n = e.width / 2, r = Math.round(e.length / Wa.scratchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(Wa.scratchLength[0], Wa.scratchLength[1]), a = t.between(-n, n) * .8, o = t.between(-Wa.wander, Wa.wander), s = [];
		for (let t = 0; t <= i; t += 1) {
			let n = t / i;
			s.push(B(e, r + t, a + o * n * n));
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
		road: La(e, -e.width / 2, e.width / 2),
		cracks: Ja(Ka(e).flat()),
		scratches: Ja(qa(e))
	};
}
function Xa(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = Wa.scratch, e.lineWidth = Math.max(Wa.scratchWidth, Wa.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(Wa.width, Wa.least * n);
	e.translate(r, -r), e.strokeStyle = Wa.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = Wa.colour, e.stroke(t.cracks), e.restore();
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
	if (sn(t, P(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - Za.shift, a.y + Za.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = Za.alpha * i;
		for (let t of Za.layers) {
			let [n, r] = [N.carLength * t, N.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function $a(e) {
	let t = z(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = B(e, n, r);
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
		wind: z(e, 12).between(0, 2 * Math.PI)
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
var H = {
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
	let t = z(e, 7), n = e.centreX.length, r = 0, i = 0;
	for (let t = 0; t < n; t++) r += e.centreX[t] / n, i += e.centreY[t] / n;
	let a = H.bins, o = Array(a).fill(0), s = e.width / 2 + H.margin;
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
	let c = o.map((e) => e + H.past), l = c.map((e) => e + t.between(0, H.extra));
	for (let e = 0; e < H.smooth; e++) l = l.map((e, t) => {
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
	let n = z(e, 8), r = Math.round(uo(t) / H.treeEvery), [i, a] = H.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = lo(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(H.treeRadius[0], H.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function po(e, t) {
	let n = z(e, 9), r = Math.round(uo(t) / H.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = lo(t, r + n.between(-.004, .004), n.between(-H.rockSpread, H.rockSpread));
			Math.abs(P(e, a, o).offset) < e.width / 2 + H.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(H.rockRadius[0], H.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function mo(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(P(e, i, a).offset) - e.width / 2 - H.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(H.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function ho(e, t) {
	let n = z(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < H.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		co(t, o, s) && (Math.abs(P(e, o, s).offset) < e.width / 2 + H.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < H.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(H.hutSize[0], H.hutSize[1]),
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
		let e = H.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), go(o[0], n.x, n.y, n.r, n.angle, 9), go(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), go(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of po(e, t)) {
		let e = H.fall * n.r * .6;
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
	let r = H.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = H.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = H.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = H.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function bo(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = H.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = H.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = H.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = H.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = H.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function xo(e, t, n) {
	e.fillStyle = H.land, e.fill(t.land, "evenodd"), e.strokeStyle = H.line, e.lineWidth = Math.max(H.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = H.shadow, e.fill(t.shadows), e.fillStyle = H.rock, e.fill(t.rocks), e.fillStyle = H.rockSnow, e.fill(t.rockSnow), e.fillStyle = H.needles[0], e.fill(t.needles[0]), e.fillStyle = H.needles[1], e.fill(t.needles[1]), e.fillStyle = H.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && yo(e, t.jetty, n);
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
		road: La(e, -e.width / 2, e.width / 2)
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
	let t = z(e, 1), n = e.width / 2, r = Math.round(e.length / Eo.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(Eo.patchLength[0], Eo.patchLength[1]), o = t.between(Eo.patchWidth[0], Eo.patchWidth[1]);
		return Array.from({ length: Eo.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = B(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: Fa(e, r + n)
			};
		});
	}).flat();
}
function Oo(e) {
	let t = z(e, 2), n = e.width / 2, r = Math.round(e.length / Eo.sheenEvery);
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
	let t = La(e, -e.width / 2, e.width / 2), n = Do(e);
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
				let [i, a] = B(e, r, t.offset);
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
var U = {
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
	let t = e.length / e.centreX.length, n = jo(e.curvature, U.smooth[0] / t), r = e.width / 2 - U.edge;
	return jo(n.map((e) => Math.max(-r, Math.min(r, U.gain * e))), U.smooth[1] / t);
}
function No(e, t, n, r, i) {
	let [a, o] = B(e, t, n), s = e.centreX.length, c = (Math.round(t / e.length * s) % s + s) % s, [l, u, d, f] = [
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
	let t = z(e, 30), n = [];
	for (let r = t.between(0, U.patchEvery); r < e.length; r += U.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(U.patchLength[0], U.patchLength[1]), o = t.between(U.patchWidth[0], U.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(No(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function Fo(e, t = !1) {
	let n = [];
	for (let r = 0; r < U.slots; r++) {
		let i = e.length - (r + 1) * U.slotGap;
		(t || !rn(e, i) && !rn(e, i - U.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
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
	let a = new Path2D(), o = e.width / 2, s = z(e, 31);
	for (let t = s.between(0, U.seamEvery); t < e.length; t += U.seamEvery) {
		let n = t + s.between(-6, 6);
		a.moveTo(...B(e, n, o)), a.lineTo(...B(e, n, -o));
	}
	let c = new Path2D();
	for (let [t, n] of Fo(e)) {
		let r = t - U.slotDepth, [i, a] = [n + U.slotWidth / 2, n - U.slotWidth / 2];
		c.moveTo(...B(e, r, i)), c.lineTo(...B(e, t, i)), c.lineTo(...B(e, t, a)), c.lineTo(...B(e, r, a));
	}
	return {
		line: r,
		patches: i,
		seams: a,
		grid: c
	};
}
function Lo(e, t, n) {
	e.save(), e.fillStyle = U.patch, e.fill(t.patches), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = U.rubber, e.lineWidth = U.width, e.stroke(t.line), e.lineCap = "butt", e.strokeStyle = U.seamColour, e.lineWidth = Math.max(U.seam, .6 * n), e.stroke(t.seams), e.lineJoin = "miter", e.strokeStyle = U.paintColour, e.lineWidth = Math.max(U.paint, n), e.stroke(t.grid), e.restore();
}
// src/drift/road/dirt.ts
var Ro = {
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
function zo(e) {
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
function Bo(e) {
	return zo(e).some((e) => !e.open);
}
function Vo(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function Ho(e) {
	let t = z(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of zo(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / Ro.blotchArea; n++) {
			let r = t.between(Ro.blotchRadius[0], Ro.blotchRadius[1]), [a, o] = Vo(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / Ro.stoneArea; n++) {
			let r = t.between(Ro.stoneRadius[0], Ro.stoneRadius[1]), [i, o] = Vo(e, t, s, c, .3);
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
		]]) for (let s = 0; s < Ro.clods * l; s++) {
			let s = Ro.clodReach * t.nextFloat() ** 2, c = ((i + a * Math.round(s / n)) % r + r) % r, l = t.between(-(e.width / 2 - .4), e.width / 2 - .4);
			o.push({
				x: e.centreX[c] + l * e.normalX[c],
				y: e.centreY[c] + l * e.normalY[c],
				r: t.between(Ro.clodRadius[0], Ro.clodRadius[1])
			});
		}
	}
	return {
		blotches: i,
		stones: a,
		clods: o
	};
}
function Uo(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function Wo(e) {
	let t = e.centreX.length, n = e.length / t, r = Mo(e), i = new Path2D(), a = Array.from({ length: Ro.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of zo(e)) {
		for (let n of [-1, 1]) for (let a = 0; a <= c; a++) {
			let o = (s + a) % t, c = r[o] + n * Ro.rutApart, l = [e.centreX[o] + c * e.normalX[o], e.centreY[o] + c * e.normalY[o]];
			a === 0 ? i.moveTo(...l) : i.lineTo(...l);
		}
		if (!l) continue;
		let u = Math.max(1, Math.round(Ro.fade / Ro.fadeSteps / n));
		for (let e = 0; e < Ro.fadeSteps; e++) for (let [n, r] of [[s + c, 1], [s + t, -1]]) {
			a[e].moveTo(...o(n - r));
			for (let t = 0; t <= (e + 1) * u; t++) a[e].lineTo(...o(n + r * t));
		}
	}
	let { blotches: s, stones: c, clods: l } = Ho(e);
	return {
		ruts: i,
		blotches: [Uo(s[0]), Uo(s[1])],
		stones: [Uo(c[0]), Uo(c[1])],
		clods: Uo(l),
		fades: a
	};
}
function Go(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = Ro.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = Ro.light, e.fill(n.blotches[0]), e.fillStyle = Ro.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = Ro.rutColour, e.lineWidth = Ro.rut, e.stroke(n.ruts), e.fillStyle = Ro.stone, e.fill(n.stones[0]), e.fillStyle = Ro.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var Ko = {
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
function qo(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - Ko.margin,
		maxX: n + Ko.margin,
		minY: r - Ko.margin,
		maxY: i + Ko.margin
	};
}
function Jo(e) {
	let t = z(e, 21), n = qo(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / Ko.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(Ko.patchRadius[0], Ko.patchRadius[1])
	}));
}
function Yo(e) {
	let t = e.centreX.length, n = e.length / t, r = z(e, 22);
	return ro(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Ko.wearRun / n), u = r.between(Ko.wear[0], Ko.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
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
function Xo(e) {
	let t = qo(e), n = new Path2D(), r = z(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !Bo(e) && t < c; t += 2 * Ko.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + Ko.stripe) * -a + c * i, s + (t + Ko.stripe) * i + c * a],
			[o + (t + Ko.stripe) * -a - c * i, s + (t + Ko.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of Yo(e)) {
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
		patches: Jo(e),
		worn: l,
		box: t
	};
}
function Zo(e, t) {
	e.fillStyle = Ko.light, e.fill(t.stripes), e.fillStyle = Ko.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = Ko.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var Qo = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function $o(e, t, n, r = !1) {
	e.fillStyle = Qo.colour;
	for (let [i, a] of Qo.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * Qo.dir[0], s + t * Qo.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function es(e, t, n) {
	e.fillStyle = Qo.colour;
	for (let [r, i] of Qo.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * Qo.dir[0], o + i * n * Qo.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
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
function ts(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(W.bendClear / n);
	for (let [n, , a] of ro(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(W.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = ps(e, n, a * (e.width / 2 + W.fenceOut));
		n < t && r[n % t] === 0 && fs(e, i, W.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function ns(e, t) {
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
		[..._s(o), [o.x, o.y]].every((t) => fs(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: ts(e)
	};
}
function rs(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function is(e, t) {
	t.barn !== void 0 && es(e, [rs(t.barn)], W.shade.barn), t.tractor !== void 0 && es(e, [rs(t.tractor)], W.shade.tractor), es(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: W.post,
		width: W.post
	})), W.shade.fence);
}
function as(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function os(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = W.wood, e.lineWidth = Math.max(W.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = W.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - W.post / 2, r - W.post / 2, W.post, W.post);
	let r = t.barn;
	r !== void 0 && as(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = W.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = W.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = W.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = W.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && as(e, i, () => {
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
function ss(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function cs(e, t, n = []) {
	let r = z(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += G.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = ss(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(G.coats.length)
		});
	}
	let a = [], [o, s] = G.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + G.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = ss(t, e, G.hedgeAt + G.hedge + .5 + o / 2);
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
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = ps(e, a, i * (e.width / 2 + G.hutOut + G.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: G.hut[0],
			depth: G.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [..._s(u), [o, s]], f = d.every((t) => fs(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => gs(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function ls(e, t) {
	let [n, r] = ss(t.area, 0, G.hedgeAt + G.hedge / 2);
	es(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: G.hedge
	}], G.shade.hedge);
	let [i, a] = G.car;
	if (es(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), G.shade.car), $o(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: G.person
	})), G.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		es(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], G.shade.hut);
	}
}
function us(e, t, n) {
	e.save();
	let [r, i] = G.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = G.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = G.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + G.hedge / 2; e <= t.area.length / 2 - G.hedge / 2; e += G.hedge * .6) {
		let [n, r] = ss(t.area, e, G.hedgeAt + G.hedge / 2);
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
function ds(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function fs(e, [t, n], r) {
	return ds(e, t, n) >= e.width / 2 + r;
}
function ps(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function ms(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of ro(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / K.tight, f = e.width / 2 + (d ? K.wallOut : K.baleOut), p = d ? K.wallEvery : K.bale[0] + K.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = ps(e, s, l * f);
			if (!fs(e, [c, u], K.clear)) continue;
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
				let [t, n] = ps(e, s, l * (f + K.bale[1] + K.baleGap));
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
			let [_, v] = ps(e, s, l * (f + K.tyre * 1.75)), [y, b] = [e.tangentX[h] * K.wallEvery * .5, e.tangentY[h] * K.wallEvery * .5];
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
function hs(e, t, n = K.treeArea) {
	let r = z(e, 50), [i, a, o, s] = [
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
		fs(e, [d, f], K.treeClear + u) && (t.some((e) => gs(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function gs(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function _s(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function vs(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = ps(e, c, s * (e.width / 2 + K.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [..._s(p), [u, d]].every((t) => fs(e, t, K.clear)), h = o === void 0 || !_s(p).some(([e, t]) => gs(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(K.stand, K.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(K.pits, -K.pits[0] / 2 - 4, a)
	};
}
function ys(e, t = !1) {
	let n = Bo(e), { tyres: r, bales: i } = ms(e, n), { stand: a, pits: o } = vs(e), s = n ? ns(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? cs(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: hs(e, [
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
function bs(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function xs(e, t) {
	bs(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = K.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = K.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = K.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function Ss(e, t) {
	bs(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = K.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = K.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Cs(e, t, n) {
	e.save();
	let [r, i] = K.bale;
	$o(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: K.tyre
	})), K.shade.tyre, !0), es(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), K.shade.bale);
	for (let [n, r] of [[t.stand, K.shade.stand], [t.pits, K.shade.pits]]) n !== void 0 && es(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && is(e, t.farm), t.crowd !== void 0 && ls(e, t.crowd), $o(e, t.trees, K.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + K.tyre, n), a.arc(e, n, K.tyre, 0, 2 * Math.PI), o.moveTo(e + K.tyre * .45, n), o.arc(e, n, K.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = K.rubber, e.fill(a), e.fillStyle = K.tyreInner, e.fill(o);
	let [s, c] = K.bale;
	e.fillStyle = K.straw, e.strokeStyle = K.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && xs(e, t.stand), t.pits !== void 0 && Ss(e, t.pits), t.farm !== void 0 && os(e, t.farm, n), t.crowd !== void 0 && us(e, t.crowd, n), K.leaves.forEach((n, r) => {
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
var ws = {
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
function Ts(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of ro(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < ws.radius[0] || s > ws.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(ws.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, ws.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function Es(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function Ds(e) {
	if (Bo(e)) return;
	let t = z(e, 60), n = e.width / 2 + ws.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of Ts(e)) {
		o.forEach(([t, i], o) => {
			let s = Es(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...Es(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / ws.pebbleArea; o++) {
			let [o, l] = Es(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between(ws.pebble[0], ws.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function Os(e, t, n) {
	e.fillStyle = ws.gravel, e.fill(t.gravel), e.strokeStyle = ws.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = ws.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = ws.pebbles[1], e.fill(t.pebbles[1]);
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
function ks(e) {
	let t = e.centreX.length, n = e.length / t, r = ro(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / q.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < q.run) return;
		let l = -Math.sign(e.curvature[o]);
		q.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + q.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			ds(e, u, d) < e.width / 2 + q.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: q.at.length - o
			});
		});
	}), i;
}
function As(e) {
	let t = Math.round(q.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + q.post
	};
}
function js(e) {
	return {
		gantry: As(e),
		boards: ks(e),
		country: Bo(e)
	};
}
function Ms(e, t, n) {
	let r = Math.max(1, q.leastPixels * n / q.board[0]), [i, a] = [q.board[0] * r, q.board[1] * r];
	e.save(), es(e, t.boards.map((e) => ({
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
	es(e, [{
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
function Ns(e, t, n, r) {
	if (t.country) {
		Ps(e, t.gantry, n);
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
function Ps(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = q.cloth, e.fillRect(-q.beam / 2 - q.banner, -i * .75, q.banner, 1.5 * i), e.fillStyle = q.stripe, e.fillRect(-q.beam / 2 - q.banner * .65, -i * .75, q.banner * .3, 1.5 * i), e.fillStyle = q.timber, e.fillRect(-q.beam / 2, -i, q.beam, 2 * i), e.strokeStyle = q.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * q.beam, -i), e.lineTo(t * q.beam, i);
	e.stroke(), e.fillStyle = q.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, q.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var Fs = {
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
function Is(e, t = Fs.every) {
	let n = z(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(Fs.length[0], Fs.length[1]) / 2, o = n.between(Fs.width[0], Fs.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = B(e, t, n.nextFloat() < Fs.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: rn(e, t)
		});
	}
	return r;
}
function Ls(e) {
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
function Rs(e) {
	return Bo(e) ? Is(e, Fs.countryEvery).filter((e, t) => t % Fs.dryShare === 0) : [];
}
function zs(e) {
	let t = Bo(e);
	return {
		wet: Ls(Is(e, t ? Fs.countryEvery : Fs.every)),
		dry: t ? Ls(Rs(e)) : void 0,
		gloss: t
	};
}
function Bs(e, t, n) {
	e.fillStyle = Fs.water, e.fill(t.water), e.fillStyle = Fs.mud, e.fill(t.mud), e.fillStyle = Fs.sheen, e.fill(t.sheen), e.strokeStyle = Fs.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function Vs(e, t, n, r, i, a, o = !1) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = Fs.damp, e.lineWidth = n, e.stroke(t), r.gloss && !o && (e.strokeStyle = Fs.gloss, e.lineWidth = n * .55, e.stroke(t)), o ? r.dry !== void 0 && Bs(e, r.dry, i) : Bs(e, r.wet, i)) : r.dry !== void 0 && Bs(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var Hs = {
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
function Us(e) {
	let t = z(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += Hs.clodEvery) {
		let a = t.between(Hs.clodRadius[0], Hs.clodRadius[1]), o = e.width / 2 + t.between(.25, Hs.reach - .1), [s, c] = B(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function Ws(e) {
	if (!Bo(e)) return;
	let t = Ia(e, e.width / 2, Ia(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of Us(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function Gs(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = Hs.fringeColour, e.lineWidth = n + 2 * (Hs.reach + Hs.fringe), e.stroke(t), e.strokeStyle = Hs.earth, e.lineWidth = n + 2 * Hs.reach, e.stroke(t), e.fillStyle = Hs.clod, e.fill(r.clods), e.restore();
}
function Ks(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = Hs.lipColour, e.lineWidth = Math.max(Hs.lip, Hs.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var qs = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function Js(e) {
	let t = e.centreX.length, n = e.length / t;
	return ro(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(qs.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, qs.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function Ys(e) {
	if (!Bo(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + qs.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of Js(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * qs.light[0] + e.normalY[c] * qs.light[1]);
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
function Xs(e, t, n) {
	e.save(), e.fillStyle = qs.lit, e.fill(t.lit), e.fillStyle = qs.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = qs.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var Zs = {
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
function Qs(e, t) {
	let n = [], r = [];
	for (let i of t) rn(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function $s(e) {
	let t = e.centreX.length, n = e.length / t, r = Mo(e), i = e.width / 2 - Zs.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of ro(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(Zs.run / n);
		for (let n = 1; n <= Zs.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * Zs.apart + u * n * Zs.spread * Math.max(0, c))]);
			}
			o.push(...Qs(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / Zs.tight) continue;
		let p = i - Math.round(Zs.brake / n);
		for (let n of Zs.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...Qs(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function ec(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function tc(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = $s(e);
	return {
		fans: ec(e, t),
		brakes: ec(e, n)
	};
}
function nc(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = Zs.width, e.strokeStyle = Zs.fanColour, e.stroke(t.fans), e.strokeStyle = Zs.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var rc = {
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
function ic(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of Fo(e, !0)) {
		let i = t - rc.slotDepth, [a, o] = [r + rc.slotWidth / 2, r - rc.slotWidth / 2];
		n.push([
			B(e, i, a),
			B(e, t, a),
			B(e, t, o),
			B(e, i, o)
		]);
	}
	return n.push([B(e, 0, t), B(e, 0, -t)]), n;
}
function ac(e) {
	if (!Bo(e)) return;
	let t = z(e, 90), n = new Path2D(), r = new Path2D(), i = ic(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * rc.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * rc.scatter, a + e * (s - a) + t.between(-1, 1) * rc.scatter];
				r.moveTo(n + rc.speck, c), r.arc(n, c, rc.speck, 0, 2 * Math.PI);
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
function oc(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = rc.colour, e.lineWidth = rc.line, e.stroke(t.line), e.lineWidth = Math.max(rc.width, n), e.stroke(t.marks), e.fillStyle = rc.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var sc = {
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
function cc(e) {
	let t = z(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - sc.margin,
		r + sc.margin,
		i - sc.margin,
		a + sc.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / sc.tuftArea) }, () => s(sc.blade)), l = Array.from({ length: Math.round(o / sc.longArea) }, () => s(sc.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of ro(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < sc.specks; n++) {
			let n = sc.spatter[0] + (sc.spatter[1] - sc.spatter[0]) * t.nextFloat() ** 2, [r, i] = B(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(sc.speck[0], sc.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function lc(e) {
	if (!Bo(e)) return;
	let { tufts: t, long: n, spatter: r } = cc(e), i = [new Path2D(), new Path2D()];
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
function uc(e, t, n) {
	e.save(), e.fillStyle = sc.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = sc.tufts[n], e.stroke(t);
	}), e.fillStyle = sc.dirt, e.fill(t.spatter), e.restore();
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
function dc(e) {
	let t = z(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += J.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + J.out[0] + (J.out[1] - J.out[0]) * t.nextFloat() ** 1.5, c = t.between(J.radius[0], J.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: J.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / J.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		ds(e, l, u) - c * 1.15 < e.width / 2 + J.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function fc(e, t) {
	let n = z(e, 111);
	return t.flatMap((e) => Array.from({ length: J.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(J.reach[0], J.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function pc(e, t) {
	if (!Bo(e)) return;
	let n = dc(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of fc(e, t)) a.moveTo(n, r), a.lineTo(i, o);
	let o = z(e, 112), s = new Path2D(), [c, l, u, d] = [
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
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = ds(e, u, d) > e.width / 2 + 3;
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
function mc(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = J.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = J.rootColour, e.lineWidth = Math.max(J.root, .8 * n), e.stroke(t.roots), $o(e, t.rocks, J.shadow), e.fillStyle = J.stone, e.fill(t.stones), e.strokeStyle = J.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = J.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var hc = {
	width: .9,
	block: 2,
	exitRun: 6,
	foldShare: .25,
	red: "#c8332b",
	white: "#eef1f3"
};
function gc(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !rn(e, e.distance[n % t]), i = [], a = (e, n, a) => {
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
		a(r, c, s), a(l, c + Math.round(hc.exitRun / n), -s);
	}
	return i;
}
function _c(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(hc.block / n)), i = new Path2D(), a = new Path2D(), o = (n, r, i) => {
		let a = r * (xt(e, n % t) - i);
		return [e.centreX[n % t] + a * e.normalX[n % t], e.centreY[n % t] + a * e.normalY[n % t]];
	}, s = (r, i, a) => {
		for (let s = r; s < i; s++) {
			let [r, i] = o(s, a, 0), [c, l] = o(s + 1, a, 0);
			if ((c - r) * e.tangentX[s % t] + (l - i) * e.tangentY[s % t] < hc.foldShare * n) return !0;
		}
		return !1;
	};
	for (let t of gc(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
		let c = Math.min(e + r, t.count - 1), l = n % 2 == 0 ? i : a;
		if (s(t.first + e, t.first + c, t.side)) continue;
		let u = [];
		for (let n = e; n <= c; n++) u.push(o(t.first + n, t.side, 0));
		for (let n = c; n >= e; n--) u.push(o(t.first + n, t.side, hc.width));
		l.moveTo(u[0][0], u[0][1]);
		for (let [e, t] of u.slice(1)) l.lineTo(e, t);
		l.closePath();
	}
	return {
		red: i,
		white: a
	};
}
function vc(e, t) {
	e.fillStyle = hc.red, e.fill(t.red), e.fillStyle = hc.white, e.fill(t.white);
}
// src/drift/concrete/floor.ts
var yc = {
	floor: "#4f5250",
	outside: "#121315",
	rubber: "rgba(10, 10, 12, 0.16)",
	marks: "rgba(8, 8, 10, 0.75)"
}, Y = {
	bayWidth: N.carWidth + 1.4,
	bayDepth: N.carLength + 1.6,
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
function bc(e, t, n, r) {
	return Math.abs(P(e, t, n).offset) > e.width / 2 + e.apron + r;
}
function xc(e, t, n, r, i, a) {
	let [o, s] = [Math.max(1, Math.ceil(r / 1.5)), Math.max(1, Math.ceil(i / 1.5))];
	for (let c = 0; c <= o; c++) for (let l = 0; l <= s; l++) if (!bc(e, t + r * c / o, n + i * l / s, a)) return !1;
	return !0;
}
function Sc(e) {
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
function Cc(e, t) {
	let n = new pt(Pa(e, 400)), { bayWidth: r, bayDepth: i } = Y, a = Sc(t), o = [], s = [], c = t.minX + Y.kerb + 1;
	a.rows.forEach((a, s) => {
		let l = String.fromCharCode(65 + s), u = 0, d = [], f = () => {
			d.length >= Y.run && o.push(...d), d = [];
		};
		for (let o = c; o + r <= t.maxX - Y.kerb - 1; o += r) u += 1, xc(e, o, a.y, r, i, Y.bayClear) ? d.push({
			x: o,
			y: a.y,
			opens: a.opens,
			label: `${l}${u}`,
			oil: n.between(0, 1) < Y.oily
		}) : f();
		f();
	}), a.spines.forEach((n, i) => {
		let a = 0;
		for (let o = c + Y.pillarEvery * r; o < t.maxX - r; o += Y.pillarEvery * r) a += 1, bc(e, o, n, Y.pillarClear) && s.push({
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
		for (let r = t.minX + Y.arrowGap / 2; r < t.maxX - Y.arrow; r += Y.arrowGap) xc(e, r - Y.arrow / 2, n - 1, Y.arrow, 2, Y.arrowClear) && u.push({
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
		ramp: wc(e, t),
		signs: Tc(t)
	};
}
function wc(e, t) {
	let { rampWidth: n, rampLength: r } = Y, i = [];
	for (let e = t.minY + Y.bayDepth + 1; e + n <= t.maxY - Y.bayDepth - 1; e += 1) i.push(e);
	for (let a of [t.maxX - r, t.minX]) {
		let o = i.find((t) => xc(e, a, t, r, n, Y.rampClear));
		if (o !== void 0) return {
			x: a,
			y: o,
			w: r,
			h: n,
			up: a === t.minX ? -1 : 1
		};
	}
}
function Tc(e) {
	let t = Y.wall / 2;
	return [{
		x: e.minX - t,
		y: e.maxY - .3 * (e.maxY - e.minY)
	}, {
		x: e.maxX + t,
		y: e.minY + .3 * (e.maxY - e.minY)
	}];
}
function Ec(e, t, n, r, i, a) {
	e.save(), e.translate(n, r), e.scale(i / 100, -i / 100), e.fillStyle = a, e.font = "bold 100px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, 0, 0), e.restore();
}
function Dc(e, t, n, r, i, a) {
	e.save(), e.beginPath(), e.rect(t, n, r, i), e.clip(), e.fillStyle = Y.hazard, e.fillRect(t, n, r, i), e.fillStyle = Y.hazardDark;
	for (let o = -i; o < r; o += 2 * a) e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + o + a, n), e.lineTo(t + o + a + i, n + i), e.lineTo(t + o + i, n + i), e.fill();
	e.restore();
}
function Oc(e, t, n) {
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
		Ec(e, n.label, n.x + r / 2, t, Y.number, Y.numberColour);
	}
}
function kc(e, { x: t, y: n, dir: r }) {
	let i = Y.arrow;
	e.save(), e.translate(t, n), e.scale(r, 1), e.fillStyle = Y.paint, e.beginPath(), e.moveTo(-i / 2, -.25), e.lineTo(i / 2 - 1, -.25), e.lineTo(i / 2 - 1, -.8), e.lineTo(i / 2, 0), e.lineTo(i / 2 - 1, .8), e.lineTo(i / 2 - 1, .25), e.lineTo(-i / 2, .25), e.closePath(), e.fill(), e.restore();
}
function Ac(e, t, n) {
	let { x: r, y: i, w: a, h: o, up: s } = t;
	e.fillStyle = Y.rampColour, e.fillRect(r, i, a, o);
	let c = new Path2D();
	for (let e = r + .4; e < r + a; e += .6) c.moveTo(e, i), c.lineTo(e, i + o);
	e.strokeStyle = Y.rampGroove, e.lineWidth = Math.max(.08, .5 * n), e.stroke(c), Dc(e, r, i, a, .5, .5), Dc(e, r, i + o - .5, a, .5, .5), e.strokeStyle = Y.paint, e.lineWidth = Math.max(.25, n), e.lineJoin = "miter";
	for (let t of [
		.3,
		.5,
		.7
	]) {
		let n = r + t * a;
		e.beginPath(), e.moveTo(n - s * .8, i + o / 2 - 1.6), e.lineTo(n + s * .8, i + o / 2), e.lineTo(n - s * .8, i + o / 2 + 1.6), e.stroke();
	}
	Ec(e, s === 1 ? "P3" : "P1", r + (s === 1 ? .88 : .12) * a, i + o / 2, 1.4, Y.paint);
}
function jc(e, t, n) {
	let { box: r } = t, [i, a] = [r.maxX - r.minX, r.maxY - r.minY];
	e.fillStyle = yc.floor, e.fillRect(r.minX, r.minY, i, a), e.save(), e.beginPath(), e.rect(r.minX, r.minY, i, a), e.clip();
	for (let n of t.lamps) {
		let t = e.createRadialGradient(n.x, n.y, 0, n.x, n.y, Y.pool);
		t.addColorStop(0, Y.poolColour), t.addColorStop(.5, "rgba(255, 222, 160, 0.08)"), t.addColorStop(1, "rgba(255, 222, 160, 0)"), e.fillStyle = t, e.fillRect(n.x - Y.pool, n.y - Y.pool, 2 * Y.pool, 2 * Y.pool);
	}
	e.strokeStyle = Y.jointColour, e.lineWidth = Math.max(.04, .6 * n), e.stroke(t.joints), t.ramp !== void 0 && Ac(e, t.ramp, n), Oc(e, t.bays, n);
	for (let n of t.arrows) kc(e, n);
	e.restore();
	for (let r of t.pillars) {
		let [t, i] = [Y.bandSide, Y.pillarSide];
		Dc(e, r.x - t / 2, r.y - t / 2, t, t, .3), e.fillStyle = Y.pillarColour, e.fillRect(r.x - i / 2, r.y - i / 2, i, i), .6 / n >= 3.5 && Ec(e, r.label, r.x, r.y, .6, Y.hazardDark);
	}
	e.lineJoin = "miter", e.strokeStyle = Y.kerbColour, e.lineWidth = Y.kerb, e.strokeRect(r.minX + Y.kerb / 2, r.minY + Y.kerb / 2, i - Y.kerb, a - Y.kerb), e.strokeStyle = Y.kerbEdge, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX + Y.kerb, r.minY + Y.kerb, i - 2 * Y.kerb, a - 2 * Y.kerb), e.strokeStyle = Y.wallColour, e.lineWidth = Y.wall, e.strokeRect(r.minX - Y.wall / 2, r.minY - Y.wall / 2, i + Y.wall, a + Y.wall), e.strokeStyle = Y.wallTop, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX - Y.wall, r.minY - Y.wall, i + 2 * Y.wall, a + 2 * Y.wall);
	for (let r of t.signs) {
		let t = Y.sign;
		e.fillStyle = Y.signColour, e.fillRect(r.x - t / 2, r.y - t / 2, t, t), e.strokeStyle = "#ffffff", e.lineWidth = Math.max(.12, n), e.strokeRect(r.x - t / 2 + .25, r.y - t / 2 + .25, t - .5, t - .5), Ec(e, Y.level, r.x, r.y, 1.8, "#ffffff");
	}
}
// src/drift/sand/beach.ts
var Mc = {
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
function Nc(e) {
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
function Pc(e, t, n, r) {
	return Math.abs(P(e, t, n).offset) > e.width / 2 + r;
}
function Fc(e) {
	let t = z(e, 300), [n, r, i, a] = Nc(e), o = new Path2D(), s = new Path2D(), c = Math.round((r - n) * (a - i) / X.rippleArea);
	for (let l = 0; l < c; l++) {
		let c = t.between(n, r), l = t.between(i, a), u = t.between(X.rippleLength[0], X.rippleLength[1]);
		if (!Pc(e, c, l, X.rippleClear + u / 2)) continue;
		let d = X.wind + Math.PI / 2 + t.between(-X.windSpread, X.windSpread), [f, p] = [Math.cos(d), Math.sin(d)];
		for (let [e, t] of [[o, 0], [s, .18]]) for (let n = 0; n <= 6; n++) {
			let r = (n / 6 - .5) * u, i = X.rippleWave * Math.sin(n / 6 * Math.PI) + t, a = c + r * f - i * p, o = l + r * p + i * f;
			n === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
		}
	}
	return [o, s];
}
function Ic(e) {
	let t = z(e, 301), [n, r, i, a] = Nc(e), o = new Path2D(), s = 0;
	for (let c = 0; s < X.clumps && c < X.clumps * 20; c++) {
		let c = t.between(n, r), l = t.between(i, a);
		if (Pc(e, c, l, X.clumpClear)) {
			s += 1;
			for (let e = 0; e < X.blades; e++) {
				let e = c + t.between(-X.clumpSpread, X.clumpSpread) * .4, n = l + t.between(-X.clumpSpread, X.clumpSpread) * .4, r = t.between(0, 2 * Math.PI), i = t.between(X.blade[0], X.blade[1]);
				o.moveTo(e, n), o.lineTo(e + i * Math.cos(r), n + i * Math.sin(r));
			}
		}
	}
	return o;
}
function Lc(e) {
	let t = Ia(e, X.lanes.offset);
	return Ia(e, -X.lanes.offset, t);
}
function Rc(e) {
	let t = new Path2D(), n = new Path2D(), r = e.centreX.length, i = e.length / r;
	for (let [a, o, s] of ro(e)) {
		let c = -Math.sign(e.curvature[o]) * (e.width / 2 + X.postOut), l = (s - a + r) % r, u = !1;
		for (let r = a * i; r <= (a + l) * i; r += X.postGap) {
			let [i, a] = B(e, r, c);
			t.moveTo(i + X.postRadius, a), t.arc(i, a, X.postRadius, 0, 2 * Math.PI), u ? n.lineTo(i, a) : n.moveTo(i, a), u = !0;
		}
	}
	return [t, n];
}
function zc(e) {
	let t = z(e, 302), [n, r, i, a] = Nc(e), o = [];
	for (let s = 0; o.length < X.logs && s < X.logs * 30; s++) {
		let s = t.between(n + X.margin / 2, r - X.margin / 2), c = t.between(i + X.margin / 2, a - X.margin / 2);
		Pc(e, s, c, X.logClear) && o.push({
			x: s,
			y: c,
			angle: t.between(0, Math.PI),
			length: t.between(X.logLength[0], X.logLength[1]),
			width: t.between(X.logWidth[0], X.logWidth[1])
		});
	}
	return o;
}
function Bc(e) {
	let [t, n] = Fc(e), [r, i] = Rc(e);
	return {
		verge: X.verge,
		ripples: t,
		ripplesLight: n,
		grass: Ic(e),
		lanes: Lc(e),
		posts: r,
		rope: i,
		logs: zc(e)
	};
}
function Vc(e, t, n) {
	e.lineCap = "round", e.lineWidth = Math.max(.12, n), e.strokeStyle = X.rippleLight, e.stroke(t.ripplesLight), e.strokeStyle = X.ripple, e.stroke(t.ripples);
	for (let r of t.logs) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.roundRect(-r.length / 2, -r.width / 2, r.length, r.width, r.width / 2), e.fillStyle = X.log, e.fill(), e.strokeStyle = X.logEdge, e.lineWidth = Math.max(.06, n), e.stroke(), e.restore();
	e.strokeStyle = X.grass, e.lineWidth = Math.max(.12, n), e.stroke(t.grass);
}
function Hc(e, t, n, r) {
	e.lineJoin = "round", e.strokeStyle = Mc.verge, e.lineWidth = n + 2 * r.verge, e.stroke(t), e.strokeStyle = Mc.road, e.lineWidth = n, e.stroke(t), e.strokeStyle = X.lanes.colour, e.lineWidth = X.lanes.width, e.stroke(r.lanes);
}
function Uc(e, t, n) {
	e.strokeStyle = X.rope, e.lineWidth = Math.max(.08, n), e.stroke(t.rope), e.fillStyle = X.post, e.fill(t.posts);
}
// src/drift/garage/paint.ts
var Wc = 9, Gc = 2.6;
function Kc(e, t, n, r, i) {
	if (t.glow === "") return;
	e.save(), e.globalCompositeOperation = "lighter", e.scale(1, r * 1.5 / n);
	let a = n * .78, o = e.createRadialGradient(0, 0, a * .2, 0, 0, a);
	o.addColorStop(0, `rgba(${t.glow}, ${.35 + .4 * i})`), o.addColorStop(1, `rgba(${t.glow}, 0)`), e.fillStyle = o, e.beginPath(), e.arc(0, 0, a, 0, 2 * Math.PI), e.fill(), e.restore();
}
function qc(e, t, n, r, i) {
	if (i <= 0) return;
	let a = n / 2, o = t.lamps === "bar" ? [0] : [r * .3, -r * .3];
	e.save(), e.globalCompositeOperation = "lighter";
	let s = e.createLinearGradient(a, 0, a + Wc, 0);
	s.addColorStop(0, `rgba(${t.beam}, ${.24 * i})`), s.addColorStop(1, `rgba(${t.beam}, 0)`), e.fillStyle = s;
	for (let n of o) {
		let i = t.lamps === "bar" ? Gc * 1.3 : Gc;
		e.beginPath(), e.moveTo(a, n - r * .12), e.lineTo(a + Wc, n - i), e.lineTo(a + Wc, n + i), e.lineTo(a, n + r * .12), e.closePath(), e.fill();
	}
	e.restore();
}
function Jc(e, t, n, r, i) {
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
function Yc(e, t, n, r, i) {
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
	concrete: "#8a8c87",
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
}, tl = /* @__PURE__ */ new Set(["Mudlark Woods"]), nl = 8, rl = .2, il = 40;
function al(e) {
	let t = e.centreX.length, n = e.finish > 0 ? t - 1 : t, r = (n) => Math.round(2 * xt(e, n % t) / rl) * rl, i = [], a = 0;
	for (let e = 1; e <= n; e++) e < n && r(e) === r(a) || (i.push({
		from: a,
		to: e,
		width: r(a)
	}), a = e);
	return i;
}
function ol(e) {
	let t = e.centreX.length, n = e.finish > 0 ? t - 1 : t, r = new Path2D(), i = (n, r) => {
		let i = n % t, a = r * xt(e, i);
		return [e.centreX[i] + a * e.normalX[i], e.centreY[i] + a * e.normalY[i]];
	};
	for (let e = 0; e < n; e += il) {
		let t = Math.min(e + il, n);
		r.moveTo(...i(e, 1));
		for (let n = e + 1; n <= t; n++) r.lineTo(...i(n, 1));
		for (let n = t; n >= e; n--) r.lineTo(...i(n, -1));
		r.closePath();
	}
	return {
		band: r,
		runs: al(e).map(({ from: t, to: n, width: r }) => ({
			path: cl(e, t, n),
			width: r
		}))
	};
}
function sl(e, t, n, r) {
	if (n.widths === void 0) e.lineWidth = t.width + r, e.stroke(n.road);
	else {
		e.lineCap = "round";
		for (let t of n.widths.runs) e.lineWidth = t.width + r, e.stroke(t.path);
		e.lineCap = "butt";
	}
}
function cl(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function ll(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function ul(e, t, n) {
	return Math.abs(P(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function dl(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => ul(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function fl(e, t, n) {
	let r = new Path2D();
	r.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let i = ll(e, e.width / 2 + e.apron);
	i.addPath(ll(e, -(e.width / 2 + e.apron)));
	let a = new Path2D();
	if (!n) return {
		slab: r,
		apron: i,
		bays: a
	};
	dl(e, a, t.minX, t.maxX, t.maxY, -1), dl(e, a, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) dl(e, a, t.minX, t.maxX, n, 1), dl(e, a, t.minX, t.maxX, n, -1);
	return {
		slab: r,
		apron: i,
		bays: a
	};
}
function pl(e, t = void 0, n = "") {
	let r = e.centreX.length, i = cl(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = (t, n) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), cl(e, i, o);
	}, s = e.dirt.map(([e, t]) => o(e, t)), c = e.patches?.map(([e, t, n]) => ({
		path: o(e, t),
		patch: n
	})), l = new Path2D(), u = !1;
	for (let t = 0; !e.ice && e.floor !== "sand" && t <= (e.finish > 0 ? r - 1 : r); t++) {
		let n = e.distance[t % r], i = [
			-el.clear,
			0,
			el.clear
		].every((t) => an(e, (n + t + e.length) % e.length) === 0);
		i && u ? l.lineTo(e.centreX[t % r], e.centreY[t % r]) : i && l.moveTo(e.centreX[t % r], e.centreY[t % r]), u = i;
	}
	let d = (t) => {
		let n = xt(e, t);
		return [
			e.centreX[t] + n * e.normalX[t],
			e.centreY[t] + n * e.normalY[t],
			e.centreX[t] - n * e.normalX[t],
			e.centreY[t] - n * e.normalY[t]
		];
	}, f = d(0), p = e.finish > 0 ? d(Math.round(e.finish / a)) : void 0, m = 1e400, h = -1e400, g = 1e400, _ = -1e400;
	for (let t = 0; t < r; t++) m = Math.min(m, e.centreX[t]), h = Math.max(h, e.centreX[t]), g = Math.min(g, e.centreY[t]), _ = Math.max(_, e.centreY[t]);
	let v = e.floor === "concrete" ? Q.indoorMargin : Q.margin, y = t === void 0 ? e.width : e.width / 2 + e.apron + v, b = {
		minX: m - y,
		maxX: h + y,
		minY: g - y,
		maxY: _ + y
	};
	if (t !== void 0) {
		let t = e.floor === "concrete" ? Cc(e, b) : void 0;
		return {
			road: i,
			lot: fl(e, b, t === void 0),
			concrete: t,
			sand: void 0,
			dirt: s,
			line: new Path2D(),
			start: f,
			finish: p,
			bounds: b,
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
	if (e.floor === "sand") return ml(e, i, s, l, f, p, b);
	let x = e.ice ? void 0 : ys(e, tl.has(n));
	return {
		road: i,
		...c === void 0 ? {} : { patches: c },
		lot: void 0,
		concrete: void 0,
		sand: void 0,
		dirt: s,
		line: l,
		start: f,
		finish: p,
		bounds: b,
		lake: e.ice ? ko(e) : void 0,
		cracks: e.ice ? Ya(e) : void 0,
		banks: e.ice ? Va(e) : void 0,
		shore: e.ice ? vo(e) : void 0,
		poles: e.ice ? ao(e) : void 0,
		depth: e.ice ? wo(e) : void 0,
		curbs: e.ice ? void 0 : _c(e),
		grass: e.ice ? void 0 : Xo(e),
		asphalt: e.ice ? void 0 : Io(e),
		dirtLook: e.ice ? void 0 : Wo(e),
		scenery: x,
		runoff: e.ice ? void 0 : Ds(e),
		gantry: e.ice ? void 0 : js(e),
		puddles: e.ice ? void 0 : zs(e),
		berm: e.ice ? void 0 : Ws(e),
		banking: e.ice ? void 0 : Ys(e),
		ruts: e.ice ? void 0 : tc(e),
		chalk: e.ice ? void 0 : ac(e),
		rough: e.ice ? void 0 : lc(e),
		rocks: x === void 0 ? void 0 : pc(e, x.trees),
		...e.halves === void 0 ? {} : { widths: ol(e) }
	};
}
function ml(e, t, n, r, i, a, o) {
	return {
		road: t,
		lot: void 0,
		concrete: void 0,
		sand: Bc(e),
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
function hl(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min($c, e));
	return {
		x: n.x + a(Qc * (n.vx * r - n.vy * i)),
		y: n.y + a(Qc * (n.vx * i + n.vy * r)),
		scale: Math.max(t / Xc, Zc)
	};
}
function gl(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function _l(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function vl(e, t, n, r) {
	let i = n.lot;
	n.concrete === void 0 ? (e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab)) : jc(e, n.concrete, r), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = n.concrete === void 0 ? Z.rubber : yc.rubber, e.lineWidth = n.concrete === void 0 ? t.width : .6 * t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), Sl(e, n.start), n.finish !== void 0 && Sl(e, n.finish);
}
function yl(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function bl(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function xl(e, t, n, r, i, a = !1) {
	if (n.lot !== void 0) vl(e, t, n, r);
	else if (n.sand !== void 0) Vc(e, n.sand, r), Hc(e, n.road, t.width, n.sand), Uc(e, n.sand, r), Sl(e, n.start), n.finish !== void 0 && Sl(e, n.finish);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && xo(e, n.shore, r), n.grass !== void 0 && Zo(e, n.grass), n.rough !== void 0 && uc(e, n.rough, r), n.rocks !== void 0 && mc(e, n.rocks, r), n.runoff !== void 0 && Os(e, n.runoff, r), n.banking !== void 0 && Xs(e, n.banking, r), n.scenery !== void 0 && Cs(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Z.iceEdge : Z.edge, sl(e, t, n, Math.max(.5, 2 * r))) : Gs(e, n.road, t.width, n.berm) : Ha(e, n.banks), n.widths !== void 0 && (e.save(), e.clip(n.widths.band)), n.lake === void 0 ? (e.strokeStyle = Z.asphalt, sl(e, t, n, 0)) : Ao(e, n.lake), n.depth !== void 0 && To(e, n.depth), n.asphalt !== void 0 && Lo(e, n.asphalt, r), n.curbs !== void 0 && vc(e, n.curbs), n.cracks !== void 0 && Xa(e, n.cracks, r), n.banks !== void 0 && Ua(e, n.banks), n.poles !== void 0 && oo(e, n.poles, r), e.strokeStyle = Z.dirt, e.lineWidth = t.width;
		for (let t of n.dirt) e.stroke(t);
		for (let { path: t, patch: r } of n.patches ?? []) e.strokeStyle = r === "sand" ? Mc.road : Z.concrete, e.stroke(t);
		n.dirtLook !== void 0 && Go(e, t, n.dirtLook), n.ruts !== void 0 && nc(e, n.ruts), n.berm !== void 0 && Ks(e, n.berm, r), n.puddles !== void 0 && Vs(e, n.road, t.width, n.puddles, r, i, a), n.widths !== void 0 && e.restore(), e.strokeStyle = Z.line, e.lineWidth = Math.max(el.width, r), e.setLineDash([el.dash, el.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? Sl(e, n.start) : oc(e, n.chalk, r), n.finish !== void 0 && Sl(e, n.finish), n.gantry !== void 0 && Ms(e, n.gantry, r);
	}
}
function Sl(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / nl;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < nl; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Cl(e, t, n) {
	let r = n.ice;
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = r ? Z.carved : n.floor === "sand" ? Mc.marks : n.floor === "concrete" ? yc.marks : Z.marks, e.lineWidth = wl.wheel[1] * 1.2, e.stroke(), r && (e.strokeStyle = Z.groove, e.lineWidth = wl.wheel[1] * .35, e.stroke());
}
var wl = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function Tl(e, t, n, r, i, a = [1, 1], o, s = 0) {
	let c = t.car, l = N.carLength, u = N.carWidth;
	e.save(), e.globalAlpha = r, es(e, [{
		x: c.x,
		y: c.y,
		angle: c.heading,
		length: l * a[0],
		width: u * a[1]
	}], wl.shadow), e.translate(c.x, c.y), e.rotate(c.heading), e.scale(a[0], a[1]), o !== void 0 && !t.disqualified && (Kc(e, o, l, u, s), qc(e, o, l, u, s));
	let [d, f] = wl.wheel;
	e.fillStyle = wl.tyre;
	for (let [t, n] of Dr) e.save(), e.translate(t, n), t > 0 && e.rotate(c.steer), e.fillRect(-d / 2, -f / 2, d, f), e.restore();
	let p = Math.max(-wl.mostRoll, Math.min(wl.mostRoll, -wl.roll * c.vx * c.yawRate));
	e.translate(0, p);
	let m = u * .86;
	e.fillStyle = t.disqualified ? Z.out : n, e.fillRect(-l / 2, -m / 2, l, m), o !== void 0 && !t.disqualified && Jc(e, o.decal, o.trim, l, m), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-l / 2, -m / 2, l, m), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(l * .08, -m * .38, l * .2, m * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-l * .22, -m * .36, l * .3, m * .72), o !== void 0 && Yc(e, o, l, m, t.disqualified ? 0 : s), e.restore();
}
function El(e, t, n, r) {
	Tl(e, {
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
function Dl(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = gl(t.paths, i - 8, i - 8);
	_l(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, t.look.paint]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Ol(e) {
	return e.ice ? Z.snow : e.floor === "sand" ? Mc.dune : e.floor === "concrete" ? yc.outside : Z.grass;
}
function kl(e, t, n, r, i, a, o) {
	e.setTransform(o, 0, 0, o, 0, 0), e.fillStyle = Ol(t), e.fillRect(0, 0, a[0], a[1]), _l(e, i, o, [0, 0], a), xl(e, t, n, 1 / i.scale, !1), r !== void 0 && yl(e, r, new Uint8Array(r.conesX.length), 1 / i.scale), e.setTransform(1, 0, 0, 1, 0, 0);
}
function Al(e, t, n, r, i, a) {
	kl(e, t, n, r, gl(n, i[0], i[1]), i, a);
}
function jl(e, t, n, r) {
	let { daylight: i } = t;
}
function Ml(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = Ol(t.track), e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? gl(t.paths, n[0], n[1]) : hl(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	_l(e, a, r, t.shake, n), xl(e, t.track, t.paths, 1 / a.scale, t.wet, t.drizzle), Cl(e, t.marks, t.track), t.lot !== void 0 && (bl(e, t.flights, 1 / a.scale), yl(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (Qa(e, t.track, t.ghost, Z.ghost, .6), Qa(e, t.track, t.you, t.look.paint, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	Tl(e, t.ghost, Z.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-N.carLength / 2, -N.carWidth / 2, N.carLength, N.carWidth), e.restore()), Tl(e, t.you, t.look.paint, 1, 1 / a.scale, t.carScale, t.look, t.daylight.dark), t.paths.gantry !== void 0 && Ns(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), jl(e, t, 1 / a.scale, Math.hypot(n[0], n[1]) / a.scale), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || Dl(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), Mi(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/gamepad.ts
var Nl = {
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
function Pl(e, t) {
	let n = Math.abs(e);
	return n <= t ? 0 : Math.sign(e) * (n - t) / (1 - t);
}
function Fl(e, t) {
	return e.buttons[t]?.value ?? 0;
}
function Il(e, t) {
	return e.buttons[t]?.pressed ?? !1;
}
function Ll(e) {
	let { button: t } = Nl, n = -Pl(e.axes[0] ?? 0, Nl.deadZone), r = +!!Il(e, t.left) - !!Il(e, t.right), i = Math.max(-1, Math.min(1, n + r)), a = Pl(Fl(e, t.rightTrigger), Nl.triggerDeadZone), o = Pl(Fl(e, t.leftTrigger), Nl.triggerDeadZone), s = Il(e, t.a) || Il(e, t.rightBumper) ? 1 : 0;
	if (i !== 0 || a !== 0 || o !== 0 || s !== 0) return {
		steer: i,
		throttle: o > 0 ? -o : a,
		handbrake: s
	};
}
function Rl(e, t) {
	return [...e.navigator.getGamepads?.() ?? []].filter((e) => e !== null && e.connected && e.mapping === "standard")[t];
}
function zl(e, t) {
	let n = {
		pause: e !== void 0 && Il(e, Nl.button.start),
		reset: e !== void 0 && Il(e, Nl.button.select)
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
function Bl(e, t, n) {
	let { inputs: r, checks: i } = e.recorder, a = r.length / 3;
	if (a === 0) return;
	let o = i.length < ir(a) ? [...i, $n(e.you)] : i;
	return {
		...t,
		build: n,
		physics: tr,
		shape: nr(e.track),
		inputs: Int8Array.from(r),
		checks: Uint32Array.from(o),
		finish: e.you.lapSteps >= 0 ? e.you.lapSteps : void 0,
		result: Gr(e, t.drift)
	};
}
function Vl(e, t, n) {
	let r = kr(t, wr(e), void 0, e.laps, n);
	return r.started = !0, r;
}
function Hl(e, t, n, r) {
	let i = Vl(e, t, n), a, o = or(e);
	for (let t = 0; t < o; t++) {
		zr(i, ar(e, t)), r?.(i);
		let n = t + 1 === o;
		if (a === void 0 && ((t + 1) % Kn === 0 || n)) {
			let n = Math.ceil((t + 1) / Kn) - 1;
			e.checks[n] !== $n(i.you) && (a = t + 1);
		}
	}
	let s = [...e.physics === tr ? [] : ["the handling has changed since the run was recorded"], ...e.shape === nr(t) ? [] : ["the track has changed since the run was recorded"]];
	return {
		session: i,
		differsAt: a,
		changed: s,
		result: Gr(i, e.drift)
	};
}
// src/drift/together/bests.ts
function Ul(e, t) {
	return `${e}:run:${t}`;
}
function Wl(e, t) {
	let n = null;
	try {
		n = e?.getItem(t) ?? null;
	} catch {
		return;
	}
	if (n === null) return;
	let r = yr(n);
	return typeof r == "string" || r.result === void 0 ? void 0 : r;
}
function Gl(e, t, n) {
	if (e === void 0 || n?.result === void 0) return !1;
	let r = Wl(e, t);
	if (r?.result !== void 0 && r.result <= n.result) return !1;
	try {
		return e.setItem(t, pr(n)), !0;
	} catch {
		return !1;
	}
}
function Kl(e) {
	let t = or(e), n = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	};
	return (r, i) => i.steps < t ? ar(e, i.steps) : n;
}
function ql(e, t, n) {
	let r = Hl(e, t, n);
	if (r.differsAt === void 0 && r.result !== void 0 && r.result === e.result) return {
		driver: Kl(e),
		lap: r.result
	};
}
// src/drift/garage/look.ts
var Jl = [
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
], Yl = [
	"plain",
	"stripes",
	"band",
	"chevrons",
	"checker",
	"split",
	"bolt",
	"dots"
], Xl = [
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
], Zl = [
	"twin",
	"quad",
	"bar"
], Ql = [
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
], $l = {
	paint: "ember",
	decal: "plain",
	trim: "night",
	glow: "off",
	lamps: "twin",
	beam: "warm"
};
function eu(e) {
	let t = typeof e == "object" && e ? e : {}, n = (e, n) => e.find((e) => e === t[n]) ?? $l[n];
	return {
		paint: n(Jl.map((e) => e.id), "paint"),
		decal: n(Yl, "decal"),
		trim: n(Jl.map((e) => e.id), "trim"),
		glow: n(Xl.map((e) => e.id), "glow"),
		lamps: n(Zl, "lamps"),
		beam: n(Ql.map((e) => e.id), "beam")
	};
}
var tu = (e, t) => e.find((e) => e.id === t) ?? e[0];
function nu(e) {
	return {
		paint: tu(Jl, e.paint).colour,
		decal: e.decal,
		trim: tu(Jl, e.trim).colour,
		glow: tu(Xl, e.glow).rgb,
		lamps: e.lamps,
		beam: tu(Ql, e.beam).rgb
	};
}
// src/drift/light/daylight.ts
var ru = [
	"day",
	"dawn",
	"golden",
	"dusk",
	"night"
], iu = [
	"clear",
	"clouds",
	"fog"
], au = {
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
}, ou = {
	day: "205, 213, 220",
	dawn: "168, 156, 184",
	golden: "222, 176, 140",
	dusk: "132, 104, 120",
	night: "38, 46, 66"
}, su = {
	wet: {
		shade: .12,
		dark: .7
	},
	drizzle: {
		shade: .06,
		dark: .45
	}
};
function cu(e, t, n, r = "clear") {
	if (n.floor === "concrete") return {
		shade: 0,
		tint: "#000000",
		dark: 1,
		lamps: !1,
		sun: 0,
		fog: "",
		clouds: 0
	};
	let i = au[e], a = r === "clouds" ? Math.max(0, 1 - 1.5 * i.shade) : 0, o = {
		...i,
		fog: r === "fog" ? ou[e] : "",
		clouds: a
	};
	if (t === "dry") return o;
	let s = su[t];
	return {
		...o,
		shade: Math.max(o.shade, s.shade),
		dark: Math.max(o.dark, s.dark)
	};
}
// src/drift/settings.ts
var lu = {
	camera: "auto",
	car: $l,
	time: "day",
	sky: "clear"
}, uu = [
	"auto",
	"follow",
	"whole"
];
function du(e) {
	let t;
	try {
		t = e === null ? {} : JSON.parse(e);
	} catch {
		t = {};
	}
	let n = typeof t == "object" && t ? t : {}, r = uu.find((e) => e === n.camera) ?? lu.camera, i = ru.find((e) => e === n.time) ?? lu.time, a = iu.find((e) => e === n.sky) ?? (n.fog === !0 ? "fog" : lu.sky);
	return {
		camera: r,
		car: eu(n.car),
		time: i,
		sky: a
	};
}
var fu = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "current", void 0), this.storage = t, this.key = `${e}:settings`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.current = du(n);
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
function pu(e, t, n, r, i) {
	e.fillStyle = t.bg, e.fillRect(0, 0, r, i);
	let a = e.createRadialGradient(r / 2, i / 2, 0, r / 2, i / 2, Math.max(r, i) * .6);
	a.addColorStop(0, n === "" ? t.line : `rgba(${n}, 0.28)`), a.addColorStop(1, "rgba(16, 20, 28, 0)"), e.fillStyle = a, e.fillRect(0, 0, r, i);
}
var mu = {
	angle: .6,
	reach: 10,
	dark: 1,
	back: .3,
	down: .4
};
function hu(e, t, n, r = mu) {
	let { angle: i, reach: a, dark: o, back: s } = r, c = e.ownerDocument.defaultView?.devicePixelRatio ?? 1, l = e.clientWidth || e.width, u = e.clientHeight || e.height;
	e.width = Math.round(l * c), e.height = Math.round(u * c);
	let d = e.getContext("2d");
	if (d === null) return;
	let f = nu(t);
	d.setTransform(c, 0, 0, c, 0, 0), pu(d, n, f.glow, l, u);
	let p = Math.min(l, u) / a;
	d.translate(l / 2, u * r.down), d.scale(p, p), d.rotate(-Math.PI / 2 + i), d.translate(-N.carLength * s, 0), El(d, f, 1 / p, o);
}
// src/drift/tally.ts
function gu(e) {
	return `${e.won} / ${e.total}`;
}
var _u = {
	el: S,
	drawTrackArt: Al,
	trackPaths: pl,
	drawShowroom: hu,
	padFor: Rl,
	countText: gu,
	trophyRules: {
		conditionsFor: di,
		ghostsFor: ci,
		offTrackFor: _i,
		ghostTrophy: mi,
		silverTrophy: hi,
		goldTrophy: gi,
		ghostLabels: ti,
		ghostProse: ni
	}
};
// src/drift/trophyBoard.ts
function vu(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return S("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, Nn(e), S("span", { class: "ag-sr-only" }, i));
}
function yu(e, t) {
	let n = S("p", { class: "dr-gold-line" }), r = S("table", { class: "dr-trophies" }), i = S("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, S("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps, and a win gives only the cup of the ghost that raced. When a ghost cannot finish a track and an easier one races in its place, it has no cup there, its square shows a dash and the silver does not need it. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Sand tracks and concrete lots are raced only in the dry, and only the rule driver races there, so each has one cup per condition and two silvers. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots, ice tracks, sand tracks and concrete lots. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = di(a), c = t.has(gi(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(vu(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = ci(a), d = S("tr", {}, S("th", {}, ""), ...u.map((e) => S("th", {}, ti[e])), S("th", {}, "Silver")), f = s.map((n) => S("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, S("th", { scope: "row" }, n.label), ...u.map((r) => _i(a, n).includes(r) ? S("td", {
				class: "dr-off",
				title: `The ${ti[r].toLowerCase()} ghost goes off this track here, so it does not race and has no cup`
			}, "-") : S("td", {}, vu(e, t.has(mi(a, n, r)), "ghost", `${ti[r]}, ${n.label.toLowerCase()}`))), S("td", {}, vu(e, t.has(hi(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(S("thead", {}, d), S("tbody", {}, ...f));
			let p = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = p === 0 ? "" : `You hold gold trophies on ${p} ${p === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/snowfall.ts
var bu = {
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
function xu([e, t], n) {
	return e + (t - e) * n;
}
var Su = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += xu(bu.speed, t.depth) * e, t.x += bu.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / bu.area), bu.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: xu(bu.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = bu.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + xu(bu.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = xu(bu.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = xu(bu.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, Cu = {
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
}, wu = {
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
}, Tu = {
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
function Eu(e, t) {
	return e === 1 ? t ? wu.mud : wu.dust : e === 2 ? wu.grass : e === 3 ? wu.frost : e === 4 ? wu.snow : e === 5 || e === 6 ? wu.sand : t ? wu.spray : wu.smoke;
}
var Du = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-Cu.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-Tu.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, Cu.alpha], [r.ghost, Cu.ghostAlpha]].forEach(([e, i], a) => {
			if (!jr(e) || I(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = Gu((Wu(o) - Cu.narrow) / (Cu.broad - Cu.narrow)), c = o.x - M.cgToRear * Math.cos(o.heading), l = o.y - M.cgToRear * Math.sin(o.heading), u = Eu(sn(r.track, P(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (Cu.wide[e] - 1) * s;
			for (this.owed[a] += Cu.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / Cu.alpha * Tu.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > Cu.most && this.puffs.splice(0, this.puffs.length - Cu.most), this.specks.length > Tu.most && this.specks.splice(0, this.specks.length - Tu.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - M.cgToRear * i + e * (N.carWidth / 2) * c, f = r.y - M.cgToRear * a + e * (N.carWidth / 2) * l;
			for (let e = 0; e < Tu.per; e++) {
				let e = Ku(Tu.throw) * n, r = Ku(Tu.back), p = (Math.random() - .5) * 2 * Tu.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: Tu.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: Tu.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: Ku(Tu.life),
					r: Ku(Tu.radius)
				});
			}
		}
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - M.cgToRear * a - e * (N.carWidth / 2) * o + l(),
				y: i.y - M.cgToRear * o + e * (N.carWidth / 2) * a + l(),
				vx: Cu.carry * s + l(),
				vy: Cu.carry * c + l(),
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
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, Tu.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (Cu.from + (t.kick.to - Cu.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, Ou = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)",
	drizzle: {
		share: .35,
		length: .6,
		wash: "rgba(24, 34, 48, 0.07)"
	}
}, ku = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "light", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.light = n.drizzle === !0, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * Ou.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * Ou.slant) - i * Ou.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * Ou.slant) - t * Ou.slant,
			y: Math.random() * t,
			speed: Ku(Ou.speed),
			length: Ku(Ou.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = this.light ? Ou.drizzle.wash : Ou.wash, e.fillRect(0, 0, n, r), this.calm) return;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / Ou.area), Ou.most);
			this.drops = Array.from({ length: e }, () => this.drop(n, r));
		}
		e.beginPath();
		let i = this.light ? Math.round(this.drops.length * Ou.drizzle.share) : this.drops.length, a = this.light ? Ou.drizzle.length : 1;
		for (let t of this.drops.slice(0, i)) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * a * Ou.slant, t.y - t.length * a);
		e.strokeStyle = Ou.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
	}
	clear() {}
}, Au = {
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
}, ju = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < Au.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < Au.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && I(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = fn(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - M.cgToRear * c, d = s.y - M.cgToRear * l, f = o < 2 ? Au.x1 : Pu(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? Au.quiet : Au.bright,
			start: !this.was
		}), this.was = !0, this.points.length > Au.mostPoints && this.points.splice(0, this.points.length - Au.mostPoints), !(o < 2)) {
			for (this.owed += Au.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = Ku(Au.sparkSpeed);
				this.sparks.push({
					x: u - e * (N.carWidth / 2) * l,
					y: d + e * (N.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > Au.mostSparks && this.sparks.splice(0, this.sparks.length - Au.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(Au.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / Au.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / Au.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, Mu = {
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
}, Nu = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Mu.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? fn(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: Pu(a),
			size: Mu.font + Mu.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Mu.leastEarned && this.pops.push({
				text: `-${$r(e)}`,
				colour: Mu.earned,
				size: Mu.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		Iu(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (ln.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Mu.pulse * this.time);
		Fu(e, t, Pu(this.level), Mu.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function Pu(e) {
	return Mu.colours[Math.min(e - 2, Mu.colours.length - 1)];
}
function Fu(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - Mu.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function Iu(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / Mu.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : Ei(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : Mu.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var Lu = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, Ru = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Mu.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!jr(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - M.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= Lu.gap && (this.pops.push({
			text: "Switch!",
			colour: Lu.colour,
			size: Mu.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		Iu(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= Lu.pulse || Fu(e, t, Lu.colour, Lu.glow * (1 - this.since / Lu.pulse));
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
}, zu = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = I(r.you, r.laps) === "racing" && r.started;
		this.slip = Wu(i);
		let o = n.driftMode && a && this.slip > $.shows ? 1 : 0, s = e / $.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				M.driftStart,
				$.colours.grip
			],
			[
				M.driftStart,
				M.driftFull,
				$.colours.building
			],
			[
				M.driftFull,
				M.driftHold,
				$.colours.sweet
			],
			[
				M.driftHold,
				M.driftSpin,
				$.colours.building
			],
			[
				M.driftSpin,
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
}, Bu = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, Vu = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && I(r.you, r.laps) === "racing", o = e / $.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = fn(i.run), this.share = i.run * M.dt % ln.stepSeconds / ln.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = ln.most - 1, r = Bu.from * Math.PI / 180, i = (Bu.to - Bu.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + Bu.gap / 2, o = r + i * (t + 1) / n - Bu.gap / 2, s = Pu(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = $.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), e.lineWidth = $.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : Bu.dim), e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = Bu.glow, e.beginPath(), e.arc(0, 0, $.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, Hu = {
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
}, Uu = class {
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
				for (let e = 0; e < Hu.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < Hu.last && this.untilLaunch <= 0 && (this.untilLaunch = Ku(Hu.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += Hu.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > Hu.most && this.pieces.splice(0, this.pieces.length - Hu.most);
		}
	}
	colour() {
		return Hu.colours[Math.floor(Math.random() * Hu.colours.length)];
	}
	confetto(e, t) {
		let n = Ku(Hu.fall);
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
		for (let r = 0; r < Hu.sparks; r++) {
			let i = 2 * Math.PI * r / Hu.sparks + Math.random() * .2, a = Ku(Hu.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: Hu.sparkLife * (.7 + .3 * Math.random()),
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
function Wu(e) {
	return Math.abs(Math.atan2(e.vy - M.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), M.minSlipSpeed)));
}
function Gu(e) {
	return Math.min(Math.max(e, 0), 1);
}
function Ku([e, t]) {
	return e + Math.random() * (t - e);
}
var qu = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, Ju = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < qu.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || I(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > qu.look || Math.abs(r) > qu.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - N.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - N.carWidth / 2, 0), u = Math.hypot(c, l);
			u < qu.near ? this.close.add(e) : u > qu.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < qu.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: qu.colour,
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
				let r = n.age / qu.life, [i, a] = this.calm ? [1, 1] : Ei(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, Yu = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, Xu = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${$r(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? Yu.ahead : Yu.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= Yu.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / Yu.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : Ei(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${Yu.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, Zu = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, Qu = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - Zu.from) / (Zu.full - Zu.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / Zu.ease, 1);
		for (let t of this.streaks) t.along -= Zu.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - Zu.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - Zu.linesFrom) / (1 - Zu.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: Zu.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = Zu.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: Ku(Zu.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, $u = {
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
}, ed = { count: 0 }, td = class {
	constructor() {
		_(this, "wait", nd()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= $u.life && (this.age = void 0)), !n.wet || n.drizzle === !0 || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < $u.again ? Ku($u.soon) : nd(), this.age = 0, this.bolts = rd(), ed.count += 1));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / $u.life, i = this.age < $u.flicker ? 1 : this.age < 2 * $u.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = $u.flash * i, e.fillStyle = $u.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = $u.colour, e.shadowColor = $u.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = $u.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = nd();
	}
};
function nd() {
	return $u.least + -Math.log(1 - Math.random()) * ($u.mean - $u.least);
}
function rd() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= $u.steps; r++) e.push([t, n * r / $u.steps]), t += (Math.random() - .5) * 2 * $u.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * ($u.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * $u.swing, i += n / $u.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function id() {
	return [
		new ju(),
		new to(),
		new Du(),
		new ku(),
		new td(),
		new Su(),
		new Ju(),
		new zu(),
		new Vu(),
		new Nu(),
		new Ru(),
		new Uu()
	];
}
// src/drift/countdown.ts
var ad = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, od = ad.light * ad.lights, sd = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? od + ad.after : 0 : Math.min(this.age + e, od + ad.after) : void 0;
	}
	lights() {
		return this.age === void 0 || this.age >= od + ad.after ? 0 : this.age >= od ? ad.lights + 1 : Math.floor(this.age / ad.light) + 1;
	}
	holding() {
		return this.age === void 0 || this.age < od;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= od + ad.after) return;
		let n = this.age, r = n >= od, i = r ? 1 - (n - od) / ad.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = ad.lights * 2 * 11 + (ad.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = ad.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < ad.lights; t++) {
			let i = r || n >= t * ad.light;
			e.fillStyle = r ? ad.green : i ? ad.red : ad.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - od : n % ad.light, u = r ? "GO!" : String(ad.lights - Math.floor(n / ad.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : Ei(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? ad.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
};
// src/drift/audio/heard.ts
function cd(e, t) {
	return e.ice ? "ice" : e.floor === "sand" ? "sand" : e.floor === "concrete" ? "garage" : e.apron > 0 ? "harbour" : t.startsWith("circuit:") || t.startsWith("dirt:") ? "crowd" : "country";
}
var ld = [
	"asphalt",
	"dirt",
	"grass",
	"ice",
	"snow",
	"sand",
	"softSand",
	"concrete"
];
function ud(e, t, n, r) {
	let { session: i } = e, a = i.you, o = I(a, i.laps), s = i.started && o === "racing", [, , c, l] = dt(a.car), u = sn(i.track, P(i.track, c, l, a.sample));
	return {
		racing: s,
		paused: n === 0,
		speed: Math.hypot(a.car.vx, a.car.vy),
		throttle: s ? Math.max(t.throttle, 0) : 0,
		slip: Math.atan2(a.car.vy, Math.max(Math.abs(a.car.vx), 1)),
		ground: ld[u] ?? "asphalt",
		wet: e.wet,
		drizzle: e.drizzle === !0,
		lights: r.lights,
		cones: Fr(i.yourCones),
		level: e.driftMode && i.yourDrift.run > 0 ? fn(i.yourDrift.run) : 0,
		finished: o === "finished",
		out: o === "disqualified",
		won: e.won,
		lost: e.lost,
		shown: e.shown,
		medals: r.medals,
		place: cd(i.track, r.track),
		strikes: ed.count,
		menu: r.menu,
		music: r.music
	};
}
// src/drift/audio/sounds.ts
var dd = class {
	constructor(e, t, n) {
		_(this, "speaker", void 0), _(this, "controls", void 0), _(this, "overlay", void 0), _(this, "player", void 0), _(this, "loading", !1), _(this, "stopped", !1), this.speaker = e, this.controls = t, this.overlay = n, e.onClick(() => {
			let t = e.live();
			t !== void 0 && this.player?.cue(t, { kind: "click" });
		});
	}
	advance(e, t, n) {
		let r = this.speaker.live();
		r !== void 0 && this.player === void 0 && this.load(), this.player?.play(r, ud(n, this.controls(), e, this.overlay()));
	}
	clear() {}
	stop() {
		this.stopped = !0, this.player?.stop();
	}
	load() {
		this.loading || (this.loading = !0, import("./chunks/play-Cyadt-yT.js").then(({ createPlayer: e }) => {
			this.stopped || (this.player = e());
		}).catch(() => {
			this.loading = !1;
		}));
	}
}, fd = "drift-racers:sound", pd = "drift-racers:music", md = [
	"drift",
	"loop",
	"off"
], hd = {
	master: .8,
	engine: .32,
	tyres: .5,
	cues: .6,
	place: .35,
	music: .3
}, gd = .15, _d = 2, vd = class {
	constructor(e, t) {
		_(this, "view", void 0), _(this, "storage", void 0), _(this, "graph", void 0), _(this, "wanted", void 0), _(this, "listeners", []), _(this, "clicker", void 0), _(this, "tune", void 0), this.view = e, this.storage = t, this.wanted = t?.getItem(fd) === "on";
		let n = t?.getItem(pd);
		this.tune = md.find((e) => e === n) ?? "drift";
	}
	get music() {
		return this.tune;
	}
	setMusic(e) {
		this.tune = e;
		try {
			this.storage?.setItem(pd, e);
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
			e ? this.storage?.setItem(fd, "on") : this.storage?.removeItem(fd);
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
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(hd.master, t, gd / 3), e.ctx.state === "suspended" && e.ctx.resume().catch(() => void 0);
	}
	close() {
		this.graph?.ctx.close().catch(() => void 0), this.graph = void 0;
	}
	sleep() {
		let e = this.graph;
		if (e === void 0) return;
		let t = e.ctx.currentTime;
		e.master.gain.cancelScheduledValues(t), e.master.gain.setTargetAtTime(0, t, gd / 3), this.view.setTimeout(() => {
			this.wanted || e.ctx.suspend().catch(() => void 0);
		}, gd * 1e3 * 2);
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
			return t.gain.value = hd[e], t.connect(r), t;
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
			noise: yd(n)
		}, this.graph;
	}
};
function yd(e) {
	let t = e.createBuffer(1, Math.round(e.sampleRate * _d), e.sampleRate), n = t.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return t;
}
// src/drift/view.ts
var bd = "drift-racers", xd = [
	.25,
	.5,
	1,
	2,
	4
], Sd = 40, Cd = 560, wd = 3, Td = 4, Ed = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Every type of track starts with its practice schools, which teach one skill each and get a little narrower and tighter each time, and the skill shows above the track while one is picked.", Dd = `On a sand track the tyres hold about ${Math.round(100 * en.sand.grip)}% of what they hold on asphalt and the sand drags at the car all the time, so lifting off slows you hard and a big slide digs the tyres in and costs speed, and the fast way round is to keep the gas on and take wide, round lines with small slides. Soft sand past the edge is far heavier still, sand tracks are always dry since rain only packs sand harder, and the rule driver is the only ghost here.`, Od = `A concrete lot is the polished floor of a parking garage, where the tyres hold about ${Math.round(100 * en.concrete.grip)}% of what they hold on asphalt but the car rolls just as freely, so the back steps out at lower speeds, slides go on for longer and a hard launch spins the wheels. Concrete lots are always dry, since a wet polished floor is close to ice, and the rule driver is the only ghost here.`, kd = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${F.penalty} s to your result and going more than ${F.apron} m past them puts you out.`, Ad = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n.ai-game--drift-racers .dr-lesson { padding: 8px 12px; border-left: 3px solid var(--ag-accent); background: var(--ag-raised); border-radius: 0 var(--ag-radius) var(--ag-radius) 0; }\n/* A picker's label stays on the same line as its drop-down when the row wraps on a phone. */\n.ai-game--drift-racers .dr-pick { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }\n";
function jd(e) {
	return !Md(e) && e?.course !== !0 && e?.built !== !0 && e?.daily === void 0;
}
function Md(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function Nd(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
var Pd = () => [];
function Fd(e = /* @__PURE__ */ new Date(), t = Pd) {
	let n = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, r = It(), i = Wt(), a = (e) => r.filter((t) => t.kind === e).map(({ name: t, level: r, track: i }) => ({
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
var Id = 3;
function Ld(e) {
	return e.map((e) => ({
		...e,
		tracks: e.tracks.filter((e) => e.course !== !0 && e.daily === void 0).slice(0, Id)
	}));
}
function Rd() {
	return 1 + Math.floor(Math.random() * 99999);
}
function zd(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: jt(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Bd(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: $t(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function Vd(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, bd, Ad + ne);
	let i = ie(e, bd);
	e.dataset.version = "354e31c";
	let a = Ld(Fd()), o = new Na(bd, kn(r)), c = Oa(r.location?.hash ?? "", o), l = o.choices();
	l.length > 0 && a.push({
		...Aa,
		tracks: l
	});
	let u = a.flatMap((e) => e.tracks), d = (e) => a.find((t) => t.tracks.includes(e)), f = u.find((e) => e.id === c.id) ?? a[0].tracks.find((e) => e.course !== !0), m = 0, h, g = !1, _ = !1, v = !1, y = 1, b = "ppo", x, ee = !1, T = !1, E = {}, oe = !1, D = new fu(bd, kn(r)), se = D.get().camera, ce = se === "auto" ? void 0 : se === "whole", O = nu($l), le = !1, ue = 1, de = Xr(), fe = {
		pause: !1,
		reset: !1
	}, pe = () => {
		let e = Rl(r, 0);
		return (e && Ll(e)) ?? Zr(de);
	}, k = kr(f.track, 1), me = {
		track: f.id,
		seed: 0,
		wet: !1,
		drift: !1,
		laps: 1
	}, he, ge = "354e31c", _e = () => {
		he = Bl(k, me, ge) ?? he;
	}, ve = pl(k.track), ye = new Di(), be = new sd(), xe = new Qu(), Se = new Xu(), Ce = new Li(), we = [
		xe,
		...id(),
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
	})(), Ae = new vd(r, ke), je = new dd(Ae, pe, () => ({
		lights: be.lights(),
		medals: Ce.landed(),
		track: f.id,
		menu: Mn?.visible() === !0,
		music: "off"
	}));
	we.push(je);
	let Me = (e, t = "best") => {
		let n = Number(ke?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, Ne = (e, t, n = "best") => {
		try {
			ke?.setItem(`${bd}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, Pe = () => Number(ke?.getItem("drift-racers:runs") ?? 0) || 0, Fe = Pe(), A, j = () => {
		if (A !== k && k.started) {
			A = k, Fe = Pe();
			try {
				ke?.setItem(`${bd}:runs`, String(Fe + 1));
			} catch {}
		}
	}, Ie = () => Fe >= wd ? 0 : Math.min(Math.max(Td - Br(k), 0), 1), Le = !1, Re = "", ze = b, Be = [], Ve = "", He = !1, Ue = !1, We = new An(bd, kn(r));
	We.forget(ui), We.forget(yi);
	let Ge = yu(n, We), Ke = S("p", { class: "dr-trophy" }), qe = S("p", { class: "dr-trophy" }), Je = S("select", {
		id: w("dr-type"),
		class: "ag-select"
	});
	for (let e of a) Je.append(S("option", { value: e.id }, e.title));
	let Ye = S("select", {
		id: w("dr-track"),
		class: "ag-select"
	}), Xe = /* @__PURE__ */ new Map(), Ze = (e) => {
		Ye.replaceChildren(...e.tracks.map((e) => S("option", {
			value: e.id,
			"data-label": e.label
		}, e.label)));
	};
	Je.value = d(f).id, Ze(d(f)), Ye.value = f.id;
	let Qe = re(Je, w("dr-type-pick")), $e = re(Ye, w("dr-track-pick")), et = C("Medals", () => void Rn()), tt = C("New track", () => {
		m = Rd(), Ut();
	}), nt = C("Build a level", async () => {});
	nt.hidden = !0;
	let rt = S("span", { class: "ag-muted ag-numbers" }), it = S("span", { class: "ag-muted ag-numbers" }), at = C("Wet track", () => {
		g = !g, Ut(!1);
	}, { "aria-pressed": "false" }), ot = C("Drizzle", () => {
		_ = !_, Ut(!1);
	}, { "aria-pressed": "false" });
	ot.hidden = !0;
	let st = C("Drift mode", () => {
		v = !v, Jt(), Ut(!1);
	}, { "aria-pressed": "false" }), ct = C("Sound", () => Ae.setOn(!Ae.on), { "aria-pressed": String(Ae.on) });
	Ae.onChange(() => ct.setAttribute("aria-pressed", String(Ae.on)));
	let lt = async (e) => e();
	C("Garage", () => void lt(Ht));
	let ut = C("Reset", () => Zt(), { class: "ag-button ag-primary" }), dt = w("dr-laps"), ft = S("select", {
		id: dt,
		class: "ag-select"
	});
	for (let e of xr) ft.append(S("option", { value: String(e) }, String(e)));
	ft.value = "1";
	let pt = w("dr-ghost"), N = S("select", {
		id: pt,
		class: "ag-select"
	});
	for (let e of ei) N.append(S("option", {
		value: e,
		"data-label": ti[e]
	}, ti[e]));
	N.value = b, i.top.append(S("div", { class: "ag-row" }, S("span", { class: "dr-pick" }, S("label", {
		for: Qe.id,
		class: "ag-muted"
	}, "Type"), Qe.element), S("span", { class: "dr-pick" }, S("label", {
		for: $e.id,
		class: "ag-muted"
	}, "Track"), $e.element), et, tt, nt, rt, it), S("div", { class: "ag-row" }, S("label", {
		for: pt,
		class: "ag-muted"
	}, "Ghost"), N, S("label", {
		for: dt,
		class: "ag-muted"
	}, "Laps"), ft, at, ot, st, ct, ut));
	let mt = S("strong", {}, "None yet"), ht = S("span", {}, "Your best on this track"), gt = S("strong", {}, ""), _t = "", vt = S("span", {}, "The ghost's lap"), yt = S("div", { class: "ag-stats dr-times" }, S("div", { class: "ag-stat" }, mt, ht), S("div", { class: "ag-stat" }, gt, vt)), bt = S("p", {
		class: "dr-lesson",
		"aria-live": "polite"
	});
	bt.hidden = !0;
	let P = S("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), xt = P.getContext("2d");
	if (xt === null) throw Error("This browser cannot draw on a canvas.");
	let St = C("Pause", () => Qt(!le), { "aria-pressed": "false" }), Ct = C("Step", () => {
		k.started = !0, zr(k, pe()), Dn(0, M.dt);
	}), wt = w("dr-speed"), Tt = S("select", {
		id: wt,
		class: "ag-select"
	});
	for (let e of xd) Tt.append(S("option", { value: String(e) }, `${e}x`));
	Tt.value = "1";
	let Et = C("Follow car", () => {
		ce = !(ce ?? On()), D.set({ camera: ce ? "whole" : "follow" }), Et.setAttribute("aria-pressed", String(!ce)), Ht();
	}, { "aria-pressed": "false" }), Dt = (e, t, n) => {
		let r = S("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), de = {
				...de,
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
	}, Ot = S("div", { class: "dr-pads" }, S("div", { class: "ag-row" }, Dt("◀", "left", "Steer left"), Dt("▶", "right", "Steer right")), S("div", { class: "ag-row" }, Dt("Brake", "brake", "Brake"), Dt("Slide", "handbrake", "Handbrake"), Dt("Gas", "gas", "Gas"))), kt = S("p", { class: "ag-muted" }, S("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue see-through one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset, P to pause and M to turn the sound on or off. A game controller works too: steer with the left stick, the right trigger is the gas, the left trigger brakes, and A pulls the handbrake. Start pauses and Select resets.", " ", kd, " ", Ed, " ", Dd, " ", Od), S("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue see-through one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", kd, " ", Ed, " ", Dd, " ", Od));
	i.stage.append(yt, bt, P, Ot, S("div", { class: "ag-row" }, St, Ct, S("label", {
		for: wt,
		class: "ag-muted"
	}, "Speed"), Tt, Et), kt);
	let At = S("p", {
		class: "ag-status",
		role: "status"
	}), jt = {
		you: S("tr"),
		ghost: S("tr")
	}, Mt = S("tr"), Nt = S("table", { class: "dr-table" }, S("thead", {}, Mt), S("tbody", {}, jt.you, jt.ghost)), Pt = S("p", { class: "ag-muted ag-numbers" }), Ft = S("p", { class: "ag-muted ag-numbers" }), It = S("p", { class: "ag-muted" }), Lt = S("div"), Rt;
	import("./chunks/board-CKZa_oBR.js").then(({ attachSocial: e }) => {
		Rt = e({
			kit: {
				el: S,
				uniqueId: w
			},
			codec: {
				fromBase64Url: ur,
				logFrom: br,
				logValue: mr,
				MOST_TEXT: hr,
				toBase64Url: lr
			},
			doc: n,
			storage: ke,
			slug: bd,
			key: Bt,
			best: () => Wl(ke, Ul(bd, Bt())),
			levelPart: () => f.made === void 0 ? "" : Da("", f.made).split("#")[1] ?? "",
			href: () => r.location.href,
			racing: () => Ue ? x : void 0,
			race: (e) => {
				x = e, Ut(!1);
			},
			formatTime: $r,
			clipboard: r.navigator.clipboard
		}), Lt.replaceChildren(Rt.element), !k.started && zt(Rt) ? Ut(!0, !1) : k.started ? Rt.refresh() : Ut(!1, !1);
	}, () => {});
	function zt(e) {
		let t = e.openLink(r.location?.hash ?? "", (e) => {
			let t = u.find((t) => t.id === e.log.track);
			if (t !== void 0) return f = t, m = e.log.seed, g = e.log.wet, _ = e.log.drizzle === !0, v = e.log.drift, y = e.log.laps, Bt();
		});
		return t === void 0 ? !1 : typeof t == "string" ? (qe.textContent = `The ghost in this link could not be raced: ${t}.`, !1) : (Je.value = d(f).id, Ze(d(f)), Ye.value = f.id, ft.value = String(y), x = `friend:${t.name}`, Jt(), !0);
	}
	i.side.append(te("Race", Nt, At, qe, Ke, Pt, Ft), Lt, te("The ghosts", S("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), S("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), S("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), It, S("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), Ge.element);
	function Bt() {
		return `${f.id}:${m}:${Vt()}${v ? ":drift" : ""}${y > 1 ? `:laps${y}` : ""}`;
	}
	function Vt() {
		return g ? "wet" : "dry";
	}
	function Ht() {
		P.focus({ preventScroll: !0 });
	}
	function Ut(e = !0, t = !0) {
		let n = u.find((e) => e.id === Ye.value) ?? f, r = f;
		f = n, Pn(f);
		let i;
		if (f.randomLot === !0) {
			if (e || m === 0 || h === void 0) {
				let e = Bd(m === 0 ? Rd() : m);
				m = e.seed, h = e.lot;
			}
			i = h.track, rt.textContent = `Lot ${m}`;
		} else if (f.level !== void 0) {
			if (h = void 0, e || m === 0) {
				let e = zd(f.level, m === 0 ? Rd() : m);
				m = e.seed, i = e.track;
			} else i = k.track;
			rt.textContent = `Track ${m}`;
		} else m = f.daily?.seed ?? 0, h = f.lot, i = f.track, rt.textContent = f.daily === void 0 ? "" : `Today, ${f.daily.day}`;
		tt.disabled = !Md(f), nt.textContent = f.built === !0 ? "Edit this level" : "Build a level", f.ice === !0 && (g = !1, v && (v = !1, Jt())), f.floor !== void 0 && (g = !1), f.rain === !0 ? g = !0 : r.rain === !0 && r !== f && (g = !1), at.disabled = f.ice === !0 || f.floor !== void 0 || f.rain === !0, st.disabled = f.ice === !0, at.setAttribute("aria-pressed", String(g)), ot.disabled = !g, ot.setAttribute("aria-pressed", String(_)), st.setAttribute("aria-pressed", String(v)), ft.disabled = f.course === !0, f.course === !0 && (y = 1, ft.value = "1");
		let a = y > 1 ? ` over ${y} laps` : "";
		ht.textContent = v ? `Your best drift score${a}` : y > 1 ? `Your best${a}` : "Your best on this track", vt.textContent = v ? `The ghost's drift score${a}` : y > 1 ? `The ghost's time${a}` : "The ghost's lap";
		let o = wr({
			wet: g,
			drizzle: !1
		}), s = f.floor !== void 0, c = Bt(), l = Rt?.friends() ?? [], d = x?.startsWith("friend:") ? x.slice(7) : void 0;
		d !== void 0 && !l.some((e) => e.name === d) && (x = void 0);
		let p = x === "best" ? Wl(ke, Ul(bd, c)) : l.find((e) => e.name === d)?.log, C = p === void 0 ? void 0 : ql(p, i, h), w = C === void 0 ? ii(i, o, v, s ? "rule" : b, E, y, h) : {
			name: b,
			driver: C.driver,
			lap: C.lap,
			offTrack: []
		};
		_e(), k = kr(i, o, w.driver, y, h), me = {
			track: f.id,
			seed: m,
			wet: g,
			...Vt() === "drizzle" ? { drizzle: !0 } : {},
			drift: v,
			laps: y
		}, ve = pl(i, h, f.id.split(":")[1] ?? ""), Yt();
		let te = Yr(i);
		it.textContent = h === void 0 ? i.ice ? "100% ice" : i.floor === "sand" ? "100% sand" : te.dirt === 0 ? "100% road" : te.road === 0 ? "100% dirt" : `${te.road}% road, ${te.dirt}% dirt` : `${h.conesX.length} cones on ${i.floor === "concrete" ? "polished concrete" : "asphalt"}`, _t = w.lap === void 0 ? "Does not finish" : $r(w.lap), Ve = d !== void 0 && x !== void 0 ? C === void 0 ? `${d}'s ghost was driven with another version of the handling or the track, so it no longer replays and the ${ni[w.name]} races instead.` : `${d}'s ghost races, driven by the same controls they gave it, so its result is worked out here and its time stays hidden until the race is decided. It earns no cup.` : x === "best" ? C === void 0 ? `${p === void 0 ? "You have no finished run here in these conditions yet" : "Your best run here was driven with an older version of the handling or the track, so it no longer replays"}, so the ${ni[w.name]} races instead. Finish a race to make your best the ghost.` : "Your best run on this track in these conditions races as the ghost, driven by the same controls you gave it. Beating it sets a new best, which races next time. It earns no cup." : s ? `No learned ghost has been trained on ${f.floor === "sand" ? "sand" : "polished concrete"} yet, so the rule driver is the only ghost here and has the only cup in each condition.` : qt(w.name), It.textContent = Ve, ze = w.name, Ue = C !== void 0 || !1, T = !1, ee = !1;
		let ne = Gt();
		Be = s ? [] : ne === void 0 ? w.offTrack : _i(ne, fi(g, v));
		for (let e of [...N.options]) tn(e.value) && e.remove();
		N.append(S("option", {
			value: "best",
			"data-label": "Your best"
		}, "Your best"), ...l.map((e) => S("option", {
			value: `friend:${e.name}`,
			"data-label": `${e.name}'s ghost`
		}, `${e.name}'s ghost`)));
		let re = ai(b, ze, Be, s);
		for (let e of N.options) tn(e.value) || (e.hidden = s && e.value !== "rule", e.disabled = !re.offered.includes(e.value));
		N.value = x ?? re.shown, Rt?.refresh(), Kt(), Le = !1, Re = "", He = !1, Ke.textContent = sn(Ve), Wt(), t && Ht();
	}
	function Wt() {
		if (bt.hidden = !0, f.course !== !0) return;
		let e = f.id;
		import("./chunks/lessons-BKLBtUrM.js").then(({ lessonFor: t }) => {
			f.id === e && (bt.textContent = t(e.slice(e.indexOf(":") + 1)), bt.hidden = bt.textContent === "");
		}).catch(() => {});
	}
	function Gt() {
		return pi(f.id, !jd(f));
	}
	function Kt() {
		let e = Gt(), t = fi(g, v);
		Ge.element.hidden = e === void 0 || Vt() === "drizzle", e !== void 0 && Ge.show(e, t);
		let n = (e) => e ? " 🏆" : "";
		for (let r of N.options) {
			let i = e !== void 0 && We.has(mi(e, t, r.value)), a = Be.includes(r.value) ? " (goes off here)" : "";
			r.textContent = r.dataset.label + a + n(i);
		}
		for (let e of Ye.options) jd(u.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(We.has(gi(e.value))));
		Qe.sync(), $e.sync();
	}
	function qt(e) {
		if (e === b) return "";
		let t = `so the ${ni[e]} races instead`;
		return oe ? `The learned ghosts could not be loaded, ${t}.` : ri(b, v).every((e) => E[e] === void 0) ? `The ${ni[b]} is still loading, ${t} for now.` : `The ${ni[b]} goes off on this track, ${t}.`;
	}
	function Jt() {
		let e = f.made === void 0 ? b : ei[0];
		for (let n of ei.slice(ei.indexOf(e)).flatMap((e) => ri(e, v))) E[n] === void 0 && t.entry(n).then((e) => {
			let r = e.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(n, (e) => En(Sn(e, i), r.hold ?? 1));
		}).then((e) => {
			E[n] = e, k.started || Ut(!1, !1);
		}).catch(() => {
			oe = !0, k.started || Ut(!1, !1);
		});
	}
	function Yt() {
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
	function Xt() {
		Te.half === void 0 && Hr(k, k.you) >= .5 && I(k.you, k.laps) === "racing" && (Te.half = k.you.steps * M.dt, Te.bestHalf !== void 0 && Se.show("Halfway", Te.half - Te.bestHalf));
		let e = Gr(k, v);
		e === void 0 || Te.finished || (Te.finished = !0, Te.best !== void 0 && Se.show(v ? "Drift score" : "Finish", e - Te.best), Te.half !== void 0 && e < (Te.best ?? 1e400) && Ne(Bt(), Te.half, "split"));
	}
	function Zt() {
		x === void 0 ? (_e(), k = kr(k.track, k.grip, k.ghostDriver, k.laps, k.lot), Yt(), Le = !1, Re = "", He = !1, Ke.textContent = sn(Ve), Ht()) : Ut(!1);
	}
	function Qt(e) {
		le = e, St.textContent = le ? "Resume" : "Pause", St.setAttribute("aria-pressed", String(le)), Ct.disabled = !le;
	}
	function $t() {
		m = 0;
		let e = Nd(f);
		Nd(u.find((e) => e.id === Ye.value)) && !e && !v && (v = !0), Ut(), Jt(), Xe.set(d(f).id, f.id);
	}
	Ye.addEventListener("change", $t), Je.addEventListener("change", () => {
		let e = a.find((e) => e.id === Je.value);
		Ze(e), Ye.value = Xe.get(e.id) ?? e.tracks[0].id, $t();
	}), ft.addEventListener("change", () => {
		y = Number(ft.value), Ut(!1);
	}), N.addEventListener("change", () => {
		let e = N.value;
		x = tn(e) ? e : void 0, x === void 0 && (b = e), Jt(), Ut(!1);
	}), Tt.addEventListener("change", () => {
		ue = Number(Tt.value), Ht();
	});
	function en(e, t, n, r, i, a) {
		let o = I(r, k.laps), s = Wr(r, i, v, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : k.laps > 1 ? `Lap ${Ur(k, r)} of ${k.laps}` : `${Math.floor(100 * Hr(k, r))}%`, l = $r(s === void 0 ? Math.min(r.steps * M.dt, 180 * k.laps) : s);
		e.replaceChildren(S("td", {}, S("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), S("td", o === "disqualified" ? { class: "dr-out" } : {}, c), S("td", {}, l), ...k.lot === void 0 ? [] : [S("td", {}, String(a))]);
	}
	function tn(e) {
		return e === "best" || e.startsWith("friend:");
	}
	function nn() {
		if (!Ue || x === void 0) return;
		if (x === "best") return {
			label: "Your best",
			prose: "your best",
			Prose: "Your best"
		};
		let e = x.slice(7);
		return {
			label: e,
			prose: `${e}'s ghost`,
			Prose: `${e}'s ghost`
		};
	}
	function rn() {
		let e = I(k.you, k.laps), t = I(k.ghost, k.laps), n = Gr(k, v), r = Kr(k, v), i = nn(), a = i === void 0 ? `the ${ni[ze]}` : i.prose, o = i === void 0 ? `The ${ni[ze]}` : i.Prose;
		if (e === "disqualified" && k.lot !== void 0) return `You are out because all four wheels went more than ${F.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat ${a} by ${$r(e)}.` : n > r ? `${o} beat you by ${$r(e)}.` : `You tied with ${a}.`;
		}
		return n !== void 0 && t === "disqualified" ? `You finished and ${a} went off the track.` : n !== void 0 && qr(k, v) ? `You crossed the line first, so you beat ${a}.` : n === void 0 ? r === void 0 ? "" : `${o} has finished, so the clock is now yours to beat.` : `You finished, and ${a} is still racing.`;
	}
	function an() {
		gt.textContent = Ar(k) ? _t : "Hidden", Et.setAttribute("aria-pressed", String(!(ce ?? On()))), Mt.replaceChildren(S("th", {}, "Car"), S("th", {}, "Lap"), S("th", {}, "Time"), ...k.lot === void 0 ? [] : [S("th", {}, "Cones")]), en(jt.you, "You", "#e0a43a", k.you, k.yourDrift, Fr(k.yourCones)), en(jt.ghost, nn()?.label ?? ti[ze], "#8fb5e4", k.ghost, k.ghostDrift, Fr(k.ghostCones));
		let e = rn();
		At.textContent = e;
		let t = I(k.you, k.laps);
		At.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Gr(k, v), r = Bt();
		if (n !== void 0 && !T) {
			T = !0;
			let e = Bl(k, me, ge);
			Gl(ke, Ul("drift-racers", r), e) && Rt?.refresh();
		}
		x?.startsWith("friend:") && Ue && Ar(k) && !ee && (ee = !0, Rt?.raced(x.slice(7))), n !== void 0 && !Le && (Me(r) ?? 1e400) > n && (Ne(r, n), Le = !0, i.live.textContent = `New best ${v ? "drift score" : "lap"} of ${$r(n)}.`);
		let a = $r(k.driftSteps * M.dt), o = $r(k.longestRun * M.dt), s = Fr(k.yourCones);
		Ft.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${$r(s * F.penalty)} to your ${v ? "drift score" : "time"}.`, Pt.textContent = k.driftSteps === 0 ? "" : v ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${$r(k.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${k.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = Me(r);
		mt.textContent = c === void 0 ? "None yet" : $r(c), mt.classList.toggle("dr-new", Le), e !== Re && (Re = e, e !== "" && (i.live.textContent = e)), on(e);
	}
	function on(e) {
		if (He || Vt() === "drizzle") return;
		let t = Gt();
		if (Ue) return;
		let n = fi(g, v), r = Si(We, t, n, ze, k);
		if (r.text === "") return;
		He = !0;
		let a = Ve === "" ? r.text : `${r.text} ${Ve}`;
		Ke.textContent = a, r.won !== void 0 && t !== void 0 && (i.live.textContent = `${e} ${a}`, Ce.show(cn(t, n, r.won)), Kt());
	}
	function sn(e) {
		return e;
	}
	function cn(e, t, n) {
		let r = vi(e, t), i = r.filter((n) => We.has(mi(e, t, n))).length, a = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${i} of ${r.length} ${r.length === 1 ? "cup" : "cups"}`
		}];
		if (n.silver) {
			let t = di(e), n = t.filter((t) => We.has(hi(e, t))).length;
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
	function ln() {
		let e = k.yourDrift, t = e.run > 0 ? [`Drift ${$r(e.run * M.dt)}${v ? ` x${fn(e.run)}` : ""}`] : [];
		return v && e.bonus >= .05 ? [...t, `-${$r(e.bonus)}`] : t;
	}
	function un() {
		let e = Fr(k.yourCones);
		return k.lot !== void 0 && e > 0 ? [`Cones ${e} +${$r(e * F.penalty)}`] : [];
	}
	function dn() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return k.started ? le ? "Paused" : k.you.disqualified ? "You are out, so press Reset to race again" : Ar(k) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function pn() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let mn = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !pn()) return;
		if (Ae.wake(), e.code === "KeyM" && !e.repeat) {
			e.preventDefault(), Ae.setOn(!Ae.on);
			return;
		}
		if (Mn?.visible() === !0) return;
		let t = Qr(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Zt()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Qt(!le)) : (e.preventDefault(), de = {
			...de,
			[t]: !0
		}, t !== "handbrake" && (k.started = !0));
	}, hn = (e) => {
		let t = Qr(e.code);
		t !== void 0 && (pn() && e.preventDefault(), de = {
			...de,
			[t]: !1
		});
	}, gn = () => {
		de = Xr();
	};
	function _n() {
		if (Mn?.visible() === !0) return;
		let e = Rl(r, 0), t = e && Ll(e);
		t !== void 0 && (t.steer !== 0 || t.throttle !== 0) && (k.started = !0);
		let { presses: n, now: i } = zl(e, fe);
		fe = i, n.pause && Qt(!le), n.reset && Zt();
	}
	let vn = () => Ae.wake();
	e.addEventListener("pointerdown", vn);
	let yn = (e) => {
		e.target instanceof Element && e.target.closest("button") !== null && Ae.click();
	};
	e.addEventListener("click", yn), r.addEventListener("keydown", mn), r.addEventListener("keyup", hn), r.addEventListener("blur", gn);
	let bn = 0, xn, Cn = 0, wn = 0, Tn = (e) => {
		let t = xn === void 0 ? 0 : Math.min((e - xn) / 1e3, .25);
		xn = e, Oe = e / 1e3, j(), _n();
		let n = 0;
		if (!le && k.started && !ye.holding() && !be.holding()) {
			for (bn += t * ue; bn >= M.dt && n < Sd;) zr(k, pe()), bn -= M.dt, n += 1;
			n === Sd && (bn = 0);
		} else bn = 0;
		Dn(le ? 0 : t, n * M.dt), jn(), wn += 1, wn % 4 == 0 && an(), Cn = r.requestAnimationFrame(Tn);
	};
	function Dn(e, t) {
		let n = Oi(k, v), r = n === "win" && !ye.revealed() ? void 0 : n, i = {
			session: k,
			wet: g,
			drizzle: Vt() === "drizzle",
			calm: Ee,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: v,
			follow: !(ce ?? On())
		};
		Xt();
		for (let n of we) n.advance(e, t, i);
		r === void 0 ? De = void 0 : De?.result !== r && (De = {
			result: r,
			at: Oe
		});
	}
	function On() {
		return P.getBoundingClientRect().width >= Cd;
	}
	function jn() {
		let e = P.getBoundingClientRect();
		if (e.width < 2 || e.height < 2) return;
		let t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(P.width !== Math.round(n * t) || P.height !== Math.round(i * t)) && (P.width = Math.round(n * t), P.height = Math.round(i * t));
		let a = Math.round(Math.hypot(k.you.car.vx, k.you.car.vy) * 3.6);
		Ml(xt, {
			track: k.track,
			paths: ve,
			lot: k.lot,
			knocked: k.yourCones,
			flights: k.flights,
			you: k.you,
			ghost: k.ghost,
			look: O,
			marks: k.marks,
			whole: ce ?? On(),
			readout: [
				`${$r(Br(k))}`,
				`${a} km/h`,
				...ln(),
				...un()
			],
			banner: dn(),
			glow: Ie(),
			effects: we,
			verdict: De === void 0 ? void 0 : {
				result: De.result,
				age: Oe - De.at
			},
			shake: ye.shake(),
			carScale: ye.carScale(),
			zoom: ye.zoom() * xe.zoom(),
			wet: g,
			drizzle: Vt() === "drizzle",
			calm: Ee,
			daylight: cu("day", Vt(), k.track, "clear"),
			clock: k.you.steps * M.dt
		}, [n, i], t);
	}
	Qt(!1), Ut(!0, !1), c.problem !== void 0 && (qe.textContent = `The level in this link could not be opened: ${c.problem}.`), Jt(), an(), Cn = r.requestAnimationFrame(Tn);
	let Mn, Nn = (e) => e;
	/(^#|&)ghost=/.test(r.location?.hash ?? "");
	function Pn(e) {
		if (e.track !== void 0 && e.level === void 0 && e.randomLot !== !0 && e.course !== !0 && e.daily === void 0) try {
			ke?.setItem(`${bd}:last`, e.id);
		} catch {}
	}
	function Fn(e) {
		return {
			key: e.id,
			name: Nn(e.id),
			track: e.track,
			lot: e.lot
		};
	}
	function In(e) {
		let t = u.find((t) => t.id === e);
		if (t === void 0) return;
		let n = d(t);
		Je.value = n.id, Ze(n), Ye.value = e, $t();
	}
	function Ln() {
		Qt(!1), Ht();
	}
	async function Rn() {
		Qt(!0);
		try {
			let { openTrophyRoom: e } = await import("./chunks/screen-DxPOj_n2.js"), t = a.map((e) => {
				let t = e.tracks.filter(jd), n = t.find((e) => e.track !== void 0);
				return {
					id: e.id,
					title: e.title,
					tracks: t.map((e) => ({
						id: e.id,
						name: Nn(e.id)
					})),
					art: n && Fn(n)
				};
			});
			e(n, _u, t, (e) => We.has(e), {
				race: (e) => {
					Qt(!1), f.id !== e && In(e), Ht();
				},
				close: Ln
			});
		} catch {
			qe.textContent = "The trophy room could not be loaded, so check the connection and try again.", Ln();
		}
	}
	return { destroy() {
		r.cancelAnimationFrame(Cn), je.stop(), Ae.close(), e.removeEventListener("pointerdown", vn), e.removeEventListener("click", yn), r.removeEventListener("keydown", mn), r.removeEventListener("keyup", hn), r.removeEventListener("blur", gn), ae(e, bd);
	} };
}
// src/games/drift-racers.ts
var Hd = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Ud = new URL(
	/* @vite-ignore */
	"./fonts/",
	import.meta.url
), Wd = u(bd, (e) => (x(e.ownerDocument, Ud), Vd(e, Hd)));
export { Wd as mount };
