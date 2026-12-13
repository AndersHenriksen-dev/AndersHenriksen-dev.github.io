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
};
// src/shell/dom.ts
function y(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) r.setAttribute(e, n);
	return r.append(...n), r;
}
function b(e, t, n = {}) {
	let r = y("button", {
		type: "button",
		class: "ag-button",
		...n
	}, e);
	return r.addEventListener("click", t), r;
}
var x = 0;
function ee(e) {
	return x += 1, `${e}-${x}`;
}
function te(e, ...t) {
	return y("section", { class: "ag-panel" }, y("h3", { class: "ag-panel-title" }, e), ...t);
}
// src/drift/picker.ts
var ne = "\n.ai-game--drift-racers .dr-picker { position: relative; display: inline-block; min-width: 0; max-width: 16em; }\n.ai-game--drift-racers .dr-picker > select { display: none; }\n.ai-game--drift-racers .dr-picker-button {\n  font: inherit; color: var(--ag-ink); background: var(--ag-bg); border: 1px solid var(--ag-line); border-radius: 6px;\n  padding: 6px 28px 6px 8px; margin: 0; max-width: 100%; min-height: 36px; cursor: pointer; text-align: left;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; position: relative; touch-action: manipulation;\n}\n.ai-game--drift-racers .dr-picker-button::after {\n  content: \"\"; position: absolute; right: 10px; top: 50%; width: 7px; height: 7px; margin-top: -5px;\n  border-right: 2px solid var(--ag-muted); border-bottom: 2px solid var(--ag-muted); transform: rotate(45deg);\n}\n.ai-game--drift-racers .dr-picker-button:disabled { opacity: 0.45; cursor: default; }\n.ai-game--drift-racers .dr-picker-list {\n  position: absolute; left: 0; top: calc(100% + 4px); z-index: 20; min-width: 100%; max-width: min(22em, 90vw);\n  max-height: min(60vh, 22em); overflow-y: auto; margin: 0; padding: 4px; list-style: none;\n  background: var(--ag-raised); border: 1px solid var(--ag-line); border-radius: 6px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);\n}\n.ai-game--drift-racers .dr-picker-list[hidden] { display: none; }\n.ai-game--drift-racers .dr-picker-item {\n  padding: 8px 10px; border-radius: 4px; cursor: pointer; white-space: nowrap; color: var(--ag-ink);\n}\n.ai-game--drift-racers .dr-picker-item.dr-active { background: var(--ag-bg); }\n.ai-game--drift-racers .dr-picker-item[aria-selected=\"true\"] { background: var(--ag-accent); color: #fff; font-weight: 600; }\n";
function re(e, t) {
	let n = e.ownerDocument, r = `${t}-list`, i = y("button", {
		type: "button",
		id: t,
		class: "dr-picker-button",
		"aria-haspopup": "listbox",
		"aria-expanded": "false",
		"aria-controls": r
	}), a = y("ul", {
		id: r,
		class: "dr-picker-list",
		role: "listbox",
		tabindex: "-1",
		hidden: ""
	}), o = y("span", { class: "dr-picker" }, i, a, e), s = -1, c = () => {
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
			let i = y("li", {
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
		top: y("div", { class: "ag-top" }),
		stage: y("div", { class: "ag-stage" }),
		side: y("div", { class: "ag-side" }),
		wide: y("div", { class: "ag-wide" }),
		live: y("div", {
			class: "ag-sr-only",
			role: "status",
			"aria-live": "polite"
		})
	};
	return e.replaceChildren(n.top, y("div", { class: "ag-main" }, n.stage, n.side), n.wide, n.live), n;
}
function ae(e, t) {
	e.replaceChildren(), e.classList.remove("ai-game", `ai-game--${t}`);
}
// src/race/maths.ts
function S(e, t) {
	let n = e % t;
	return n !== 0 && n < 0 != t < 0 ? n + t : n;
}
function C(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function oe(e) {
	let t = Math.floor(e), n = e - t;
	return n < .5 ? t : n > .5 ? t + 1 : t % 2 == 0 ? t : t + 1;
}
function w(e, t) {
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
function ce(e) {
	return Array.isArray(e) ? e.map(ce) : typeof e != "object" || !e ? e : Object.fromEntries(Object.entries(e).map(([e, t]) => [e.replace(/_([a-z])/g, (e, t) => t.toUpperCase()), ce(t)]));
}
var T = ce(se), E = T.car;
function le(e, t, n) {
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
function ue(e) {
	let t = Math.max(Math.abs(e.vx), E.minSlipSpeed), n = Math.abs(Math.atan2(e.vy - E.cgToRear * e.yawRate, t));
	return C((n - E.driftStart) / (E.driftFull - E.driftStart), 0, 1) * C((E.driftSpin - n) / (E.driftSpin - E.driftHold), 0, 1);
}
function de(e, t) {
	return -t * Math.sin(E.tyreShape * Math.atan(E.tyreStiffness * e));
}
function D(e, t, n) {
	let r = Math.sqrt(Math.max(n * n - t * t, 0));
	return C(e, -r, r);
}
function fe(e, t) {
	let n = Math.atan2(e.vy, Math.max(Math.abs(e.vx), E.minSlipSpeed)), r = C(t.steer, -1, 1), i = C(Math.abs(r) / E.releaseBand, 0, 1), a = E.releaseCountersteer + (E.countersteer - E.releaseCountersteer) * i, o = C(r * E.maxSteer / (1 + (e.vx / E.steerSpeed) ** 2) + a * ue(e) * n, -2 * E.maxSteer, 2 * E.maxSteer), s = E.steerRate * E.dt;
	return e.steer + C(o - e.steer, -s, s);
}
function pe(e, t, n, r) {
	let i = E.cgToFront + E.cgToRear, a = E.mass * E.gravity, o = ue(e), s = 1 + E.driftGrip * o, c = C(n.throttle, -1, 1), l = Math.max(-c, 0), u = E.liftShift * (1 - Math.max(c, 0)) + E.brakeShift * l, d = (1 + u) * s * r.frontGrip * E.grip * a * E.cgToRear / i, f = (1 - u) * s * r.rearGrip * E.grip * E.rearGrip * a * E.cgToFront / i, p = (1 - u) * s * r.traction * E.grip * E.rearGrip * a * E.cgToFront / i, m = Math.max(Math.abs(e.vx), E.minSlipSpeed), h = Math.atan2(e.vy + E.cgToFront * e.yawRate, m) - t * Math.sign(e.vx + 1e-9), g = Math.atan2(e.vy - E.cgToRear * e.yawRate, m), _ = C(e.vx / E.stopSpeed, -1, 1), v = C(n.handbrake, 0, 1), y = C(e.vx / E.stopSpeed, 0, 1), b = l * E.brakeForce * y, x = l * E.reverseForce * (1 - y) * C(1 + e.vx / E.reverseSpeed, 0, 1), ee = -b * (E.cgToRear / i), te = Math.max(c, 0) * E.driveForce, ne = -b * (E.cgToFront / i) - x - v * E.handbrakeForce * _, re = C(te + ne, -p, p), ie = C(E.driftCoupling + E.driftHoldGain * (E.driftAngle - Math.abs(g)), 0, 1), ae = E.gripCoupling + (ie - E.gripCoupling) * o, S = Math.min(ae * te + Math.abs(ne), f);
	return [
		D(de(h, d), ee, d),
		D(de(g, f), S, f),
		re + ee * Math.cos(t)
	];
}
function me(e, t, n, r, i) {
	if (Math.abs(e) > E.iceBand) {
		if (!(Math.sign(e) !== Math.sign(t) && Math.abs(t) > E.iceStraight)) return E.iceSwing * C(n / E.iceTurnIn, 0, 1) * e;
		let r = E.iceHoldAngle - E.iceStraight;
		return i === 0 ? E.iceSettle * e : (E.iceCatch + (E.iceSettle - E.iceCatch) * C((E.iceHoldAngle - Math.abs(t)) / r, 0, 1)) * e;
	}
	return r > E.iceGrace ? C(-E.iceRelease * t, -E.iceReleaseMost, E.iceReleaseMost) : 0;
}
function he(e, t, n) {
	let r = E.iceSteerRate * E.dt, i = e.steer + C(C(t.steer, -1, 1) * E.iceLock - e.steer, -r, r), a = i / E.iceLock, o = Math.abs(a) > E.iceBand ? Math.sign(a) : 0, s = o !== 0 && e.iceSide !== 0 && o !== e.iceSide, c = s ? 0 : e.iceClock + E.dt, l = o === 0 ? e.iceIdle + E.dt : 0, u = o === 0 ? l > E.iceForget ? 0 : e.iceSide : o, d = E.cgToFront + E.cgToRear, f = E.mass * E.gravity, p = n.frontGrip * E.grip * f * E.cgToRear / d, m = n.rearGrip * E.grip * E.rearGrip * f * E.cgToFront / d, h = n.traction * E.grip * E.rearGrip * f * E.cgToFront / d, g = (e.vy + E.cgToFront * e.yawRate) * Math.cos(i) - e.vx * Math.sin(i), _ = e.vy - E.cgToRear * e.yawRate, v = C(Math.abs(i) / E.iceLock, 0, 1), y = v > E.iceBand ? v : 0, b = C((Math.abs(g) - E.iceAcrossLow) / (E.iceAcrossHigh - E.iceAcrossLow), 0, 1), x = C(t.throttle, -1, 1) === 0 && e.vx < 0 ? 1 : 1 + E.iceBoost * b * y ** 1.5, ee = s ? 1 : e.iceBoost, te = Math.min(ee + E.iceRamp * E.dt, x), ne = Math.min(c < E.iceHold ? 1 : c < E.iceFull ? te : x, x), re = -p * ne * C(g / E.iceSlipSpeed, -1, 1), ie = -m * C(_ / E.iceSlipSpeed, -1, 1), ae = C(t.throttle, -1, 1), S = Math.max(-ae, 0), oe = C(e.vx / E.stopSpeed, -1, 1), w = Math.max(Math.hypot(e.vx, e.vy), E.minSlipSpeed), se = e.vx / w, ce = e.vy / w, T = C(w / E.stopSpeed, 0, 1), le = Math.min(S * E.brakeForce * T, h), ue = S * E.reverseForce * (1 - T) * C(1 + e.vx / E.reverseSpeed, 0, 1), de = C(Math.max(ae, 0) * E.driveForce - ue - C(t.handbrake, 0, 1) * E.handbrakeForce * oe, -h, h), D = ae > 0 ? de : 0, fe = D * (E.iceSpin + (1 - E.iceSpin) * Math.abs(ce)), pe = fe - re * Math.sin(i), he = re * Math.cos(i) + ie, ge = Math.min(pe * se + he * ce, 0) * (1 - E.iceScrub), _e = Math.max(E.iceGlide * fe * Math.abs(ce) - Math.max(fe * se, 0), 0);
	pe += (_e - ge) * se, he += (_e - ge) * ce;
	let ve = E.drag * w * w + (E.rolling + n.rolling) * w, ye = pe + (de - D) - (le + ve) * se, be = he - (le + ve) * ce, O = -Math.atan2(e.vy, e.vx), xe = (e.vx * be - e.vy * ye) / (E.mass * w * w), Se = me(C(i / E.iceLock, -1, 1), O, c, l, ae), Ce = C(w / E.iceSpeed, 0, 1), we = e.vx * Math.tan(i) / (E.cgToFront + E.cgToRear), Te = (xe + Se) * Ce + we * (1 - Ce);
	return {
		steer: i,
		forceX: ye,
		forceY: be,
		torque: E.yawInertia * (Te - e.yawRate) / E.iceYawTime,
		side: u,
		clock: c,
		idle: l,
		boost: ne
	};
}
function ge(e, t) {
	return t.plough * Math.abs(e.vy) / Math.max(Math.hypot(e.vx, e.vy), 1e-9);
}
function _e(e, t, n) {
	let r = fe(e, t), [i, a, o] = pe(e, r, t, n), s = E.drag * e.vx * Math.abs(e.vx) + (E.rolling + n.rolling) * e.vx, c = ge(e, n), l = o - i * Math.sin(r) - s - c * e.vx, u = i * Math.cos(r) + a - c * e.vy, d = E.cgToFront * i * Math.cos(r) - E.cgToRear * a, f = 0, p = 0, m = 0, h = 1;
	if (n.ice > .5) {
		let i = he(e, t, n);
		({steer: r, forceX: l, forceY: u, torque: d} = i), f = i.side, p = i.clock, m = i.idle, h = i.boost;
	}
	let g = e.vx + E.dt * (l / E.mass + e.vy * e.yawRate), _ = e.vy + E.dt * (u / E.mass - e.vx * e.yawRate), v = e.yawRate + E.dt * d / E.yawInertia, y = e.heading + E.dt * v, b = Math.cos(y), x = Math.sin(y);
	return {
		x: e.x + E.dt * (g * b - _ * x),
		y: e.y + E.dt * (g * x + _ * b),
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
function ve(e) {
	let t = Math.cos(e.heading), n = Math.sin(e.heading);
	return [
		e.x + E.cgToFront * t,
		e.y + E.cgToFront * n,
		e.x - E.cgToRear * t,
		e.y - E.cgToRear * n
	];
}
function ye(e) {
	return Math.atan2(e.vy, Math.max(Math.abs(e.vx), 1e-9));
}
// src/race/rng.ts
var be = class {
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
}, O = T.layout;
function xe(e, t) {
	let n = e.length, r = new Float64Array(n * t), i = new Float64Array(n * t), a = (t) => e[S(t, n)];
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
function Se(e, t, n) {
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
function Ce(e, t, n) {
	let r = e.length, i = new Float64Array(r + 1), a = new Float64Array(r + 1);
	i.set(e), a.set(t), i[r] = e[0], a[r] = t[0];
	let o = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) o[e] = o[e - 1] + w(i[e] - i[e - 1], a[e] - a[e - 1]);
	let s = o[r], c = Math.max(oe(s / n), 8), l = s / c, u = new Float64Array(c);
	for (let e = 0; e < c; e++) u[e] = e * l;
	return [Se(u, o, i), Se(u, o, a)];
}
function we(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = S(a - n, r), s = S(a + n, r), c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = c * d - l * u, h = w(c, l) * w(u, d) * w(f, p);
		i[a] = 2 * m / Math.max(h, 1e-12);
	}
	return i;
}
function Te(e, t, n = [], r = 0, i = !1, a = "") {
	let [o, s] = Ce(...xe(e, O.splineSamples), O.spacing), c = o.length, l = new Float64Array(c), u = new Float64Array(c), d = new Float64Array(c), f = new Float64Array(c), p = new Float64Array(c);
	for (let e = 0; e < c; e++) {
		let t = o[S(e + 1, c)] - o[S(e - 1, c)], n = s[S(e + 1, c)] - s[S(e - 1, c)], r = w(t, n);
		l[e] = t / r, u[e] = n / r, d[e] = -u[e], f[e] = l[e], e > 0 && (p[e] = p[e - 1] + w(o[e] - o[e - 1], s[e] - s[e - 1]));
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
		curvature: we(o, s, O.bendWindow),
		length: p[c - 1] + w(o[0] - o[c - 1], s[0] - s[c - 1])
	};
}
function Ee(e, t) {
	let n = e.centreX.length, r = [];
	for (let i = 0; i < n; i++) Math.abs(e.curvature[i]) > 1 / t && r.push({
		kind: "bend too tight",
		sample: i
	});
	let i = O.minGapFactor * (e.width + 2 * e.apron), a = Math.ceil(Math.PI * Math.max(t, i) / O.spacing);
	for (let t = 0; t < n; t++) for (let o = 0; o < n; o++) {
		let s = Math.abs(t - o);
		if (!(Math.min(s, n - s) <= a) && w(e.centreX[t] - e.centreX[o], e.centreY[t] - e.centreY[o]) < i) {
			r.push({
				kind: "too close to another part",
				sample: t
			});
			break;
		}
	}
	return r;
}
function De(e, t, n, r) {
	let i = e.centreX.length, a = (r) => {
		let i = t - e.centreX[r], a = n - e.centreY[r];
		return i * i + a * a;
	}, o = -1, s = 1e400, c = (e) => {
		let t = a(e);
		(t < s || o < 0) && (s = t, o = e);
	};
	if (r === void 0) for (let e = 0; e < i; e++) c(e);
	else for (let e = -O.searchWindow; e <= O.searchWindow; e++) c(S(r + e, i));
	let l = t - e.centreX[o], u = n - e.centreY[o];
	return {
		sample: o,
		along: e.distance[o] + (l * e.tangentX[o] + u * e.tangentY[o]),
		offset: l * e.normalX[o] + u * e.normalY[o]
	};
}
function Oe(e, t, n) {
	let r = Math.cos(t.heading), i = Math.sin(t.heading), a = O.carLength / 2, o = O.carWidth / 2;
	return [
		[a, o],
		[a, -o],
		[-a, o],
		[-a, -o]
	].every(([a, o]) => {
		let s = De(e, t.x + a * r - o * i, t.y + a * i + o * r, n);
		return Math.abs(s.offset) > e.width / 2 + e.apron || ke(e, s.along);
	});
}
function ke(e, t) {
	return e.finish > 0 && (t < 0 || t > e.distance[e.distance.length - 1]);
}
function Ae(e, t = 1) {
	return e.finish > 0 ? e.finish : t * e.length;
}
function je(e, t, n) {
	return t === 0 ? [e * Math.cos(n), e * Math.sin(n)] : [(Math.sin(n + t * e) - Math.sin(n)) / t, (Math.cos(n) - Math.cos(n + t * e)) / t];
}
function Me(e, t, n, r, i) {
	let a = [e], o = [0];
	for (let [e, n, r] of t) a.push(Math.abs(e) * n, r), o.push(Math.sign(e) / n, 0);
	a.push(n + r), o.push(0);
	let s = [], c = [], l = [], u = [], d = 0, f = 0, p = 0, m = 0;
	for (let e = 0; e < a.length; e++) {
		s.push(d), c.push(f), l.push(p), u.push(m);
		let [t, n] = je(a[e], o[e], f);
		p += t, m += n, d += a[e], f += a[e] * o[e];
	}
	let h = s[s.length - 1] + n, g = Math.ceil(d / O.spacing), _ = new Float64Array(g), v = new Float64Array(g), y = new Float64Array(g), b = new Float64Array(g), x = new Float64Array(g), ee = new Float64Array(g), te = new Float64Array(g), ne = new Float64Array(g), re = 0;
	for (let e = 0; e < g; e++) {
		let t = e * O.spacing;
		for (; re + 1 < s.length && s[re + 1] <= t;) re++;
		let n = t - s[re], [r, i] = je(n, o[re], c[re]), a = c[re] + n * o[re];
		_[e] = l[re] + r, v[e] = u[re] + i, y[e] = Math.cos(a), b[e] = Math.sin(a), x[e] = -b[e], ee[e] = y[e], te[e] = t, ne[e] = o[re];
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
		normalY: ee,
		distance: te,
		curvature: ne,
		length: te[g - 1] + te[1]
	};
}
// src/race/generate.ts
var Ne = T.generate.levels;
function Pe(e, t) {
	let n = T.generate.stretch, r = t.points[0] + e.below(t.points[1] - t.points[0] + 1), i = 2 * Math.PI / r, a = Array.from({ length: r }, (n, r) => (r + e.between(-t.jitter, t.jitter) / 2) * i), o = Array.from({ length: r }, () => e.between(t.radius[0], t.radius[1]));
	return a.map((e, t) => [n * o[t] * Math.cos(e), o[t] * Math.sin(e)]);
}
function Fe(e, t, n) {
	let r = e, i = Te(r, t);
	for (let e = 0; e < T.generate.easeRounds; e++) {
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
			let r = o[(n - 1 + a) % a], i = o[(n + 1) % a], s = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2, l = T.generate.easeShare;
			return [t[0] + l * (s - t[0]), t[1] + l * (c - t[1])];
		}), i = Te(r, t);
	}
	return i;
}
function Ie(e, t) {
	let n = t.dirtStretches[0] + e.below(t.dirtStretches[1] - t.dirtStretches[0] + 1);
	if (n === 0) return [];
	let r = 1 / n, i = t.dirtShare / n;
	return Array.from({ length: n }, (t, n) => n * r + e.between(0, r - i)).map((e) => [e, e + i]);
}
function Le(e, t) {
	let n = Ne[t], r = new be(e);
	for (let e = 0; e < T.generate.maxAttempts; e++) {
		let e = Fe(Pe(r, n), n.width, n.minBendRadius);
		if (Ee(e, n.minBendRadius).length === 0) return {
			...e,
			dirt: Ie(r, n)
		};
	}
	throw Error(`No ${t} track from seed ${e} in ${T.generate.maxAttempts} attempts`);
}
// src/race/handmade.ts
function Re() {
	return T.handmade.map((e) => ({
		name: e.name,
		level: e.level,
		track: Te(e.control, Ne[e.level].width, e.dirt)
	}));
}
// src/race/circuits.ts
var ze = [[0, 1]];
function Be(e) {
	return e.kind === "dirt" ? ze : e.kind === "road" ? e.dirt : [];
}
function Ve() {
	return T.circuits.map((e) => ({
		name: e.name,
		level: e.level,
		kind: e.kind,
		track: Te(e.control, Ne[e.level].width, Be(e), 0, !1, e.kind === "sand" ? "sand" : "")
	}));
}
// src/race/ice.ts
var He = T.ice;
function Ue() {
	return He.tracks.map((e) => ({
		name: e.name,
		track: Te(e.control, He.width, [], 0, !0)
	}));
}
function We() {
	return He.courses.map(({ name: e, straight: t, bends: n, after: r, runOut: i, width: a }) => ({
		name: e,
		track: Me(t, n.map(({ turn: e, radius: t, then: n }) => [
			e * Math.PI / 180,
			t,
			n
		]), r, i, a)
	}));
}
// src/race/cones.ts
var k = T.cones;
function Ge(e, t, n) {
	let r = e.centreX.length, i = t * e.width / 2, a = new Float64Array(r + 1), o = new Float64Array(r + 1);
	for (let t = 0; t <= r; t++) {
		let n = t % r;
		a[t] = e.centreX[n] + i * e.normalX[n], o[t] = e.centreY[n] + i * e.normalY[n];
	}
	let s = new Float64Array(r + 1);
	for (let e = 1; e <= r; e++) s[e] = s[e - 1] + w(a[e] - a[e - 1], o[e] - o[e - 1]);
	let c = s[r], l = Math.max(oe(c / n), 1), u = new Float64Array(l);
	for (let e = 0; e < l; e++) u[e] = c / l * e;
	return [Se(u, s, a), Se(u, s, o)];
}
function Ke(e, t) {
	let [n, r] = Ge(e, 1, t), [i, a] = Ge(e, -1, t), o = new Float64Array(n.length + i.length), s = new Float64Array(o.length);
	return o.set(n), o.set(i, n.length), s.set(r), s.set(a, r.length), [o, s];
}
function qe(e, t, n) {
	let r = e.conesX[t] - n.x, i = e.conesY[t] - n.y, a = Math.cos(n.heading), o = Math.sin(n.heading);
	return Math.abs(r * a + i * o) <= O.carLength / 2 + k.coneRadius && Math.abs(-r * o + i * a) <= O.carWidth / 2 + k.coneRadius;
}
function Je(e, t, n) {
	let r = [], i = O.carLength / 2 + O.carWidth / 2 + k.coneRadius;
	for (let a = 0; a < e.conesX.length; a++) t[a] !== 1 && (Math.abs(e.conesX[a] - n.x) > i || Math.abs(e.conesY[a] - n.y) > i || qe(e, a, n) && r.push(a));
	return r;
}
function Ye() {
	return k.lots.map(({ name: e, width: t, minBendRadius: n, control: r, floor: i }) => {
		let a = Te(r, t, [], k.apron, !1, i), [o, s] = Ke(a, k.coneGap);
		return {
			name: e,
			track: a,
			minBendRadius: n,
			conesX: o,
			conesY: s
		};
	});
}
function Xe(e, t) {
	let n = Math.sign(t);
	return [n * (Math.sin(e + t) - Math.sin(e)), n * (Math.cos(e) - Math.cos(e + t))];
}
function Ze(e, t, n, r, i) {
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
function Qe(e, t) {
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
		let [n, r] = Xe(u[t], e);
		f.push(n), p.push(r);
	}), s.forEach((e, t) => {
		f.push(Math.cos(u[t] + e)), p.push(Math.sin(u[t] + e));
	});
	let m = s.map((e) => Math.max(t.minBendRadius, t.leastArc / Math.abs(e))), h = Ze(f, p, [...c, ...l], [...m, ...s.map(() => 0)], [...s.map(() => t.mostRadius), ...s.map(() => t.mostGap)]);
	if (h === void 0) return;
	let g = [], _ = 0, v = 0;
	s.forEach((e, r) => {
		let i = u[r], a = h[r], o = h[n + r], s = Math.max(3, Math.ceil(a * Math.abs(e) / t.step));
		for (let t = 0; t < s; t++) {
			let [n, r] = Xe(i, e * t / s);
			g.push([_ + a * n, v + a * r]);
		}
		let [c, l] = Xe(i, e);
		_ += a * c, v += a * l;
		let d = Math.cos(i + e), f = Math.sin(i + e);
		s = Math.floor(o / t.step);
		for (let e = 0; e < s; e++) g.push([_ + d * o * e / s, v + f * o * e / s]);
		_ += d * o, v += f * o;
	});
	let y = 0, b = 0;
	for (let [e, t] of g) y += e, b += t;
	y /= g.length, b /= g.length;
	let x = 0, ee = 0, te = 0;
	for (let [e, t] of g) {
		let n = e - y, r = t - b;
		x += n * r, ee += n * n, te += r * r;
	}
	let ne = g.length, re = .5 * Math.atan2(2 * x / ne, ee / ne - te / ne), ie = Math.cos(re), ae = Math.sin(re), S = g.map(([e, t]) => {
		let n = e - y, r = t - b;
		return [ie * n + ae * r, ie * r - ae * n];
	}), C = 0;
	return S.forEach(([, e], t) => {
		e < S[C][1] && (C = t);
	}), [...S.slice(C), ...S.slice(0, C)];
}
function $e(e, t) {
	let n = e.curvature.length, r = (r) => Math.abs(e.curvature[r % n]) < 1 / t, i = 0, a = 0;
	for (let e = 0; e < 2 * n; e++) a = r(e) ? a + 1 : 0, i = Math.max(i, a);
	return i >= 2 * n ? e.length : i * e.distance[1];
}
function et(e, t, n, r) {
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
function tt(e, t = k.symmetry) {
	let n = [], r = [];
	for (let i = 0; i < e.centreX.length; i += t.every) n.push(e.centreX[i]), r.push(e.centreY[i]);
	let i = n.reduce((e, t) => e + t, 0) / n.length, a = r.reduce((e, t) => e + t, 0) / r.length;
	for (let e = 0; e < n.length; e++) n[e] = n[e] - i, r[e] = r[e] - a;
	let o = 1e400, s = (e, t, i, a) => {
		let s = n.map((n, i) => e * n + t * r[i]), c = n.map((e, t) => i * e + a * r[t]);
		o = Math.min(o, et(n, r, s, c));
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
function nt(e, t = k.bends) {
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
function rt(e, t) {
	let n = 1e400, r = -1e400, i = 1e400, a = -1e400;
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	return r - n > t.mostSize[0] || a - i > t.mostSize[1] || r - n < t.leastSize[0] || a - i < t.leastSize[1] || $e(e, t.straightRadius) > t.mostStraight || nt(e).length > 0 || Ee(e, t.minBendRadius).length > 0 ? !1 : tt(e) >= k.symmetry.leastGap;
}
function it(e) {
	let t = k.random, n = new be(e), r = t.widths[n.below(t.widths.length)];
	for (let i = 0; i < t.maxAttempts; i++) {
		let i = Qe(n, t);
		if (i === void 0) continue;
		let a = Te(i, r, [], k.apron);
		if (rt(a, t)) {
			let [n, r] = Ke(a, k.coneGap);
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
var A = T.surface, at = [
	A.asphalt,
	A.dirt,
	A.grass,
	A.ice,
	A.snow,
	A.sand,
	A.softSand,
	A.concrete
];
function ot(e, t) {
	let n = S(t / e.length, 1);
	return e.dirt.some(([e, t]) => e <= t ? n >= e && n < t : n >= e || n < t);
}
function st(e, t) {
	return e.ice ? A.ice.grip : e.floor === "sand" ? A.sand.grip : e.floor === "concrete" ? A.concrete.grip : ot(e, t) ? A.dirt.grip : A.asphalt.grip;
}
function ct(e, t) {
	let n = Math.abs(t.offset) > e.width / 2 || ke(e, t.along);
	return e.ice ? n ? 4 : 3 : e.floor === "sand" ? n ? 6 : 5 : e.apron > 0 ? e.floor === "concrete" ? 7 : 0 : n ? 2 : +!!ot(e, t.along);
}
function lt(e, t, n, r) {
	let [i, a, o, s] = ve(t), c = at[ct(e, De(e, i, a, n))], l = at[ct(e, De(e, o, s, n))];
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
var ut = T.driftScore;
function dt() {
	return {
		run: 0,
		lapse: 0,
		bonus: 0
	};
}
function ft(e) {
	return ue(e) > ut.driftingShare && Math.abs(e.vx) > ut.minSpeed;
}
function pt(e) {
	return Math.min(1 + Math.floor(e * E.dt / ut.stepSeconds), ut.most);
}
function mt(e, t) {
	return !t && e.run > 0 && e.lapse < ut.switchSeconds / E.dt;
}
function ht(e, t) {
	if (t) {
		let t = e.run > 0 ? e.run + e.lapse + 1 : 1;
		return {
			run: t,
			lapse: 0,
			bonus: e.bonus + ut.rate * E.dt * pt(t)
		};
	}
	return mt(e, t) ? {
		...e,
		lapse: e.lapse + 1
	} : {
		run: 0,
		lapse: 0,
		bonus: e.bonus
	};
}
function gt(e, t) {
	return e - t;
}
// src/race/observe.ts
var _t = T.observe, vt = 7 + _t.rayAngles.length + _t.bendsAhead.length + 3;
function yt(e, t, n) {
	return S(t + oe(n / e.distance[1]), e.centreX.length);
}
function bt(e, t, n, r) {
	let { car: i } = t, a = e.centreX.length, o = Math.ceil(r / e.distance[1]) + 2, s = e.width / 2, c = [[], []], l = [[], []];
	for (let n = -o; n <= o; n++) {
		let r = S(t.sample + n, a);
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
function xt(e, t, n) {
	let { car: r } = t, i = De(e, r.x, r.y, t.sample), a = Math.atan2(e.tangentY[i.sample], e.tangentX[i.sample]), o = S(r.heading - a + Math.PI, 2 * Math.PI) - Math.PI, s = [
		r.vx / _t.speedScale,
		r.vy / _t.sideSpeedScale,
		r.yawRate / _t.yawRateScale,
		ye(r),
		r.steer / E.maxSteer,
		i.offset / (e.width / 2),
		o
	], c = bt(e, t, _t.rayAngles, _t.rayLength).map((e) => e / _t.rayLength), l = _t.bendsAhead.map((n) => e.curvature[yt(e, t.sample, n)] * _t.bendScale), u = lt(e, r, t.sample, n), d = st(e, e.distance[yt(e, t.sample, _t.gripAhead)]);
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
var St = 3;
function Ct(e, t) {
	let n = [
		vt,
		...t,
		St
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
function wt(e, t) {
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
function Tt(e) {
	return {
		steer: C(e[0], -1, 1),
		throttle: C(e[1], -1, 1),
		handbrake: +(e[2] > 0)
	};
}
function Et(e, t, n, r) {
	return Tt(wt(e, xt(t, n, r)));
}
function Dt(e, t) {
	let n;
	return (r, i, a) => ((n === void 0 || i.steps % t === 0) && (n = Et(e, r, i, a)), n);
}
// src/shell/trophies.ts
var Ot = 2e4;
function kt(e) {
	if (e === null) return /* @__PURE__ */ new Set();
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => typeof e == "string").slice(0, Ot)) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function At(e) {
	try {
		return e.localStorage;
	} catch {
		return;
	}
}
var jt = class {
	constructor(e, t) {
		_(this, "storage", void 0), _(this, "key", void 0), _(this, "won", void 0), this.storage = t, this.key = `${e}:trophies`;
		let n = null;
		try {
			n = t?.getItem(this.key) ?? null;
		} catch {}
		this.won = kt(n);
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
}, Mt = "http://www.w3.org/2000/svg", Nt = "M7 3h10v2h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.4 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z";
function Pt(e) {
	let t = e.createElementNS(Mt, "svg");
	t.setAttribute("viewBox", "0 0 24 24"), t.setAttribute("class", "ag-trophy-cup"), t.setAttribute("aria-hidden", "true");
	let n = e.createElementNS(Mt, "path");
	return n.setAttribute("d", Nt), t.append(n), t;
}
// src/race/control.ts
var j = T.control, Ft = j.ice;
function It(e) {
	return S(e + Math.PI, 2 * Math.PI) - Math.PI;
}
function Lt(e, t, n) {
	let r = e.centreX.length, i = e.distance[1], a = Math.trunc(j.preview / i), o = 1e400;
	for (let s = 0; s <= a; s++) {
		let a = S(t + s, r), c = st(e, e.distance[a]) * n * E.grip * E.gravity * j.cornerMargin, l = Math.sqrt(c / Math.max(Math.abs(e.curvature[a]), 1e-6));
		o = Math.min(o, Math.sqrt(l * l + 2 * j.brakeDecel * (s * i)));
	}
	return o;
}
function Rt(e, t) {
	let n = e.centreX.length, r = e.distance[1], i = Math.trunc(Ft.preview / r), a = 1e400;
	for (let o = 0; o <= i; o++) {
		let i = S(t + o, n), s = Math.sqrt(Ft.cornerAccel / Math.max(Math.abs(e.curvature[i]), 1e-6));
		a = Math.min(a, Math.sqrt(s * s + 2 * Ft.brakeDecel * (o * r)));
	}
	return a;
}
function zt(e, t) {
	let n = t.car, r = e.centreX.length, i = Math.hypot(n.vx, n.vy), a = C(Ft.lookaheadTime * i, Ft.lookaheadMin, Ft.lookaheadMax), o = S(t.sample + oe(a / e.distance[1]), r), s = n.heading + Math.atan2(n.vy, n.vx), c = It(Math.atan2(e.centreY[o] - n.y, e.centreX[o] - n.x) - s), l = C(Ft.aimGain * c, -Ft.mostAngle, Ft.mostAngle), u = It(n.heading - s), d = l - u, f = Math.sign(d) === Math.sign(u) || Math.abs(u) < Ft.straight, p = Math.abs(d) > Ft.releaseBand || Math.abs(u) < Ft.straight;
	return {
		steer: f ? C(Ft.headingGain * d, -1, 1) : p ? 0 : -Math.sign(u),
		throttle: C(Ft.speedGain * (Rt(e, t.sample) - i), -1, 1),
		handbrake: 0
	};
}
function Bt(e, t, n) {
	if (e.ice) return zt(e, t);
	let r = t.car, i = e.centreX.length, a = C(j.lookaheadTime * Math.abs(r.vx), j.lookaheadMin, j.lookaheadMax), o = S(t.sample + oe(a / e.distance[1]), i), s = r.heading + ye(r), c = It(Math.atan2(e.centreY[o] - r.y, e.centreX[o] - r.x) - s), l = E.cgToFront + E.cgToRear, u = Math.atan(2 * l * Math.sin(c) / a), d = De(e, r.x, r.y, t.sample).offset, f = C(u / (E.maxSteer / (1 + (r.vx / E.steerSpeed) ** 2)) - j.offsetGain * d, -1, 1), p = C(j.speedGain * (Lt(e, t.sample, n) - r.vx), -1, 1);
	return Math.abs(ye(r)) > j.slideSlip && (p = Math.min(p, j.slideThrottle)), {
		steer: f,
		throttle: p,
		handbrake: 0
	};
}
// src/race/race.ts
function Vt(e) {
	let t = Math.atan2(e.tangentY[0], e.tangentX[0]);
	return {
		car: le(e.centreX[0], e.centreY[0], t),
		sample: 0,
		along: 0,
		progress: 0,
		steps: 0,
		disqualified: !1,
		lapSteps: -1
	};
}
function Ht(e) {
	return e.lapSteps >= 0;
}
function Ut(e) {
	return !Ht(e) && !e.disqualified;
}
function Wt(e, t, n) {
	return S(n - t + e.length / 2, e.length) - e.length / 2;
}
function Gt(e, t, n, r, i = 1) {
	let a = _e(t.car, n, lt(e, t.car, t.sample, r)), o = De(e, a.x, a.y, t.sample), s = Ut(t), c = s ? t.progress + Wt(e, t.along, o.along) : t.progress, l = t.disqualified || s && Oe(e, a, o.sample), u = t.steps + 1, d = s && !l && c >= Ae(e, i);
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
var Kt = Math.round(1 / T.car.dt), qt = 127;
Math.round(900 / T.car.dt);
function Jt(e) {
	let t = (e) => Math.max(-127, Math.min(qt, Math.round(e * qt))) / qt;
	return {
		steer: t(e.steer),
		throttle: t(e.throttle),
		handbrake: +(e.handbrake >= .5)
	};
}
function Yt() {
	return {
		inputs: [],
		checks: []
	};
}
function Xt(e, t = 0x811c9dc5) {
	let n = t;
	for (let t of e) n = Math.imul(n ^ t, 16777619) >>> 0;
	return n;
}
function Zt(e) {
	return Xt(new Uint8Array(Float64Array.from(e).buffer));
}
function Qt(e) {
	let t = e.car;
	return Zt([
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
var $t = (e) => e.toString(16).padStart(8, "0"), en = $t(Xt(new TextEncoder().encode(JSON.stringify(T))));
function tn(e) {
	return $t(Zt([
		...e.centreX,
		...e.centreY,
		e.width,
		e.length,
		e.finish
	]));
}
function nn(e, t, n, r) {
	e.inputs.push(Math.round(t.steer * qt), Math.round(t.throttle * qt), t.handbrake), (n.steps % Kt === 0 || r) && e.checks.push(Qt(n));
}
function rn(e) {
	return Math.floor(e / Kt) + (e % Kt === 0 ? 0 : 1);
}
function an(e) {
	return e.inputs.length / 3;
}
function on(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		let r = 1;
		for (; r < 65535 && n + 3 * r < e.length && e[n + 3 * r] === e[n] && e[n + 3 * r + 1] === e[n + 1] && e[n + 3 * r + 2] === e[n + 2];) r += 1;
		t.push(r >> 8, r & 255, e[n] & 255, e[n + 1] & 255, e[n + 2] & 255), n += 3 * r;
	}
	return Uint8Array.from(t);
}
function sn(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var cn = "drift-racers run log", ln = 1;
function un(e) {
	let t = new Uint8Array(4 * e.checks.length), n = new DataView(t.buffer);
	return e.checks.forEach((e, t) => n.setUint32(4 * t, e)), JSON.stringify({
		kind: cn,
		version: ln,
		track: e.track,
		seed: e.seed,
		wet: e.wet,
		drift: e.drift,
		laps: e.laps,
		build: e.build,
		physics: e.physics,
		shape: e.shape,
		steps: an(e),
		finish: e.finish ?? null,
		result: e.result ?? null,
		inputs: sn(on(e.inputs)),
		checks: sn(t)
	});
}
var dn = [
	1,
	2,
	3,
	5
], fn = .7, pn = .5, mn = 8e3, hn = (() => {
	let e = O.carLength * .3, t = O.carWidth / 2 - .03;
	return [
		[e, t],
		[e, -t],
		[-e, t],
		[-e, -t]
	];
})(), gn = Math.tan(Math.PI / (2 * E.tyreShape)) / E.tyreStiffness;
function _n(e, t, n = Bt, r = 1, i = void 0) {
	let a = i?.conesX.length ?? 0;
	return {
		track: e,
		lot: i,
		yourCones: new Uint8Array(a),
		ghostCones: new Uint8Array(a),
		flights: /* @__PURE__ */ new Map(),
		grip: t,
		laps: r,
		you: Vt(e),
		ghost: Vt(e),
		ghostDriver: n,
		started: !1,
		steps: 0,
		marks: hn.map(() => []),
		driftSteps: 0,
		longestRun: 0,
		yourDrift: dt(),
		ghostDrift: dt(),
		recorder: Yt()
	};
}
function M(e, t = 1) {
	return Ht(e) ? "finished" : e.disqualified ? "disqualified" : e.steps * E.dt >= 180 * t ? "out of time" : "racing";
}
function vn(e) {
	return M(e.you, e.laps) !== "racing" && M(e.ghost, e.laps) !== "racing";
}
function yn(e) {
	return ft(e.car) && Ut(e);
}
function bn(e, t) {
	let n = e.you.car, r = Math.abs(n.vx) > ut.minSpeed, i = yn(e.you), a = i || mt(e.yourDrift, i) || t.handbrake > 0 && r, o = Math.max(Math.abs(n.vx), E.minSlipSpeed), s = Math.atan2(n.vy + E.cgToFront * n.yawRate, o) - n.steer * Math.sign(n.vx + 1e-9), c = r && Math.abs(s) > gn;
	return [
		c,
		c,
		a,
		a
	];
}
function xn(e, t) {
	let n = M(e.you, e.laps) === "racing" ? bn(e, t) : hn.map(() => !1), r = e.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading);
	e.marks.forEach((e, t) => {
		if (n[t]) {
			let [n, o] = hn[t], s = r.x + n * i - o * a, c = r.y + n * a + o * i, l = e[e.length - 1];
			if (l !== void 0 && !l.gap && Math.hypot(s - l.x, c - l.y) < pn) return;
			e.push({
				x: s,
				y: c,
				gap: !1
			}), e.length > mn && e.splice(0, e.length - mn);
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
function Sn(e, t) {
	xn(e, t);
	let n = yn(e.you) && M(e.you, e.laps) === "racing", r = e.yourDrift;
	e.yourDrift = ht(r, n), n && (e.driftSteps += r.lapse + 1, e.longestRun = Math.max(e.longestRun, e.yourDrift.run)), e.ghostDrift = ht(e.ghostDrift, yn(e.ghost) && M(e.ghost, e.laps) === "racing");
}
function Cn(e) {
	return e.reduce((e, t) => e + t, 0);
}
function wn(e, t, n) {
	let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = t - r.x, s = n - r.y, c = k.knock.speedShare * (r.vx * i - r.vy * a - r.yawRate * s), l = k.knock.speedShare * (r.vx * a + r.vy * i + r.yawRate * o);
	return {
		x: t,
		y: n,
		vx: c,
		vy: l,
		angle: 0,
		spin: (o * l - s * c >= 0 ? 1 : -1) * k.knock.spin,
		launch: Math.hypot(c, l)
	};
}
function Tn(e) {
	for (let t of e.flights.values()) {
		let e = Math.hypot(t.vx, t.vy);
		if (e === 0) continue;
		let n = Math.max(e - k.knock.friction * E.dt, 0);
		t.vx *= n / e, t.vy *= n / e, t.x += t.vx * E.dt, t.y += t.vy * E.dt, t.angle += t.launch > 0 ? t.spin * n * E.dt / t.launch : 0;
	}
}
function En(e) {
	let t = e.lot;
	if (t !== void 0) {
		Tn(e);
		for (let [n, r, i] of [[
			e.you,
			e.yourCones,
			!0
		], [
			e.ghost,
			e.ghostCones,
			!1
		]]) if (M(n, e.laps) === "racing") for (let a of Je(t, r, n.car)) r[a] = 1, i && e.flights.set(a, wn(n, t.conesX[a], t.conesY[a]));
	}
}
function Dn(e, t) {
	if (!e.started) return;
	let { track: n, grip: r, laps: i } = e, a = {
		steer: 0,
		throttle: 0,
		handbrake: 1
	}, o = Jt(t), s = M(e.you, i) === "racing", c = M(e.you, i) === "out of time" || Ht(e.you) ? a : o;
	e.you = Gt(n, e.you, c, r, i), s && nn(e.recorder, o, e.you, M(e.you, i) !== "racing");
	let l = Ut(e.ghost) ? e.ghostDriver(n, e.ghost, r) : a;
	e.ghost = Gt(n, e.ghost, l, r, i), e.steps += 1, Sn(e, c), En(e);
}
function On(e) {
	return e.steps * E.dt;
}
function kn(e) {
	return Ht(e) ? e.lapSteps * E.dt : void 0;
}
function An(e, t) {
	return Math.min(Math.max(t.progress / Ae(e.track, e.laps), 0), 1);
}
function jn(e, t) {
	return Math.min(Math.floor(Math.max(t.progress, 0) / e.track.length) + 1, e.laps);
}
function Mn(e, t, n, r = 0) {
	let i = kn(e);
	if (i !== void 0) return (n ? gt(i, t.bonus) : i) + r * k.penalty;
}
function Nn(e, t) {
	return Mn(e.you, e.yourDrift, t, Cn(e.yourCones));
}
function Pn(e, t) {
	return Mn(e.ghost, e.ghostDrift, t, Cn(e.ghostCones));
}
function Fn(e, t) {
	let n = Nn(e, t);
	if (n === void 0) return !1;
	if (M(e.ghost, e.laps) === "racing") {
		let r = (e.ghost.steps + 1) * E.dt + Cn(e.ghostCones) * k.penalty;
		return !t && n < r;
	}
	let r = Pn(e, t);
	return r === void 0 || n < r;
}
function In(e, t, n = !1, r = Bt, i = 1, a = void 0) {
	let o = _n(e, t, r, i, a);
	o.started = !0;
	let s = {
		steer: 0,
		throttle: 0,
		handbrake: 0
	};
	for (; M(o.ghost, i) === "racing";) Dn(o, s);
	return Pn(o, n);
}
function Ln(e) {
	let t = Math.round(100 * e.dirt.reduce((e, [t, n]) => e + S(n - t, 1), 0));
	return {
		road: 100 - t,
		dirt: t
	};
}
function Rn() {
	return {
		left: !1,
		right: !1,
		gas: !1,
		brake: !1,
		handbrake: !1
	};
}
function zn(e) {
	return {
		steer: +!!e.left - !!e.right,
		throttle: e.brake ? -1 : +!!e.gas,
		handbrake: +!!e.handbrake
	};
}
function Bn(e) {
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
function Vn(e) {
	return `${e.toFixed(1)} s`;
}
// src/drift/ghosts.ts
var Hn = [
	"ppo",
	"imitation",
	"rule"
], Un = {
	ppo: "Self-taught",
	imitation: "Copycat",
	rule: "Rule driver"
};
function Wn(e, t) {
	return e === "rule" ? [] : e === "ppo" ? t ? ["ppo-drift"] : ["ppo-race", "ppo-all"] : [e];
}
function Gn(e, t, n, r, i, a = 1, o = void 0) {
	let s = [];
	for (let c of Hn.slice(Hn.indexOf(r))) {
		let r = Wn(c, n), l = r.length === 0 ? [Bt] : r.map((e) => i[e]), u = !1, d;
		for (let r of l) {
			if (r === void 0) continue;
			u = !0;
			let i = In(e, t, n, r, a, o);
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
var Kn = {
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
}, qn = [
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
function Jn(e) {
	return Yn(e) ? ["rule"] : Hn;
}
function Yn(e) {
	return e.startsWith("sand:") || e.startsWith("concrete:");
}
function Xn(e) {
	let [t, , n] = e.split("|");
	return t !== void 0 && Yn(t) && n !== void 0 && n !== "rule" && n !== "all";
}
function Zn(e) {
	return e.startsWith("ice:") ? qn.slice(0, 1) : Yn(e) ? qn.filter((e) => !e.wet) : qn;
}
function Qn(e, t) {
	return qn.find((n) => n.wet === e && n.drift === t);
}
function $n(e, t) {
	return t ? void 0 : e;
}
function er(e, t, n) {
	return `${e}|${t.id}|${n}`;
}
function tr(e, t) {
	return `${e}|${t.id}|all`;
}
function nr(e) {
	return `${e}|gold`;
}
function rr(e, t) {
	return e ? [t] : [];
}
function ir(e, t) {
	return Kn[`${e}|${t.id}`] ?? [];
}
function ar(e, t) {
	let n = ir(e, t);
	return Jn(e).filter((e) => !n.includes(e));
}
function or(e) {
	let [t, n, r] = e.split("|");
	return r !== void 0 && (Kn[`${t}|${n}`] ?? []).includes(r);
}
function sr(e, t, n, r) {
	let i = ar(t, n);
	return {
		ghosts: r.filter((r) => i.includes(r) && e.award(er(t, n, r))),
		silver: i.every((r) => e.has(er(t, n, r))) && e.award(tr(t, n)),
		gold: Zn(t).every((n) => e.has(tr(t, n))) && e.award(nr(t))
	};
}
// src/drift/impact.ts
var cr = {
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
function lr(e, t) {
	return {
		hold: 0,
		flash: .15 + .3 * e,
		colour: t,
		shake: 2 + 4 * e,
		ring: 80 + 170 * e,
		squash: .2 + .2 * e
	};
}
function ur(e, t) {
	let n = (e - 1) / (ut.most - 1);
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
	fullCharge: (ut.most - 1) * ut.stepSeconds,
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
function dr(e, t) {
	if (t === 0 || e < 0) return [1, 1];
	let n = t * Math.exp(-N.settle * e) * Math.cos(2 * Math.PI * N.wobble * e);
	return [1 + n, 1 / (1 + n)];
}
var fr = class {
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
			this.winAge = Math.min(this.winAge + e, N.windup + 10), t && !this.winding() ? this.hit(cr.win, n) : this.winding() && (this.shakeLeft = Math.max(this.shakeLeft, N.rumble * this.windup() ** 2));
		}
		this.time += e, this.charge.fading = Math.max(0, this.charge.fading - e), this.lastCone += e, this.squash.age += e, this.flash !== void 0 && (this.flash.age += e, this.flash.age > N.flashLife && (this.flash = void 0));
		for (let t of this.rings) t.age += e;
		this.rings = this.rings.filter((e) => e.age < N.ringLife), this.shakeLeft *= Math.exp(-N.shakeDecay * e);
		let { session: r } = n, i = r.yourDrift, a = {
			run: i.run > 0,
			seconds: i.run * E.dt,
			level: n.driftMode && i.run > 0 ? pt(i.run) : 1,
			cones: Cn(r.yourCones),
			state: M(r.you, r.laps),
			won: n.won,
			lost: n.lost
		}, o = this.seen;
		this.seen = a, n.calm && a.won && this.winAge === void 0 && (this.winAge = N.windup), o !== void 0 && !n.calm && this.react(o, a, n), this.build(a, n), this.shakeLeft < .1 && (this.shakeLeft = 0);
		let s = Math.random() * 2 * Math.PI;
		this.offset = this.shakeLeft === 0 ? [0, 0] : [this.shakeLeft * Math.cos(s), this.shakeLeft * Math.sin(s)];
	}
	react(e, t, n) {
		n.driftMode && e.run && !t.run && (t.state !== "disqualified" && t.cones === this.charge.cones && e.seconds >= N.leastBanked ? this.hit(lr(this.charge.level, this.charge.colour), n) : this.charge.fading = N.fizzle), t.level > e.level && this.hit(ur(t.level, N.multiplierColours[Math.min(t.level - 2, 3)]), n), t.cones > e.cones && this.lastCone >= N.coneGap && (this.lastCone = 0, this.hit(cr.cone, n)), t.won && !e.won ? this.winAge = 0 : (t.state !== e.state && t.state === "finished" && this.hit(cr.finish, n), t.state !== e.state && t.state === "disqualified" && this.hit(cr.out, n), t.lost && !e.lost && t.state !== "disqualified" && this.hit(cr.lose, n));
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
		return dr(this.squash.age, this.squash.strength);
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
		e.save(), e.strokeStyle = cr.win.colour, e.fillStyle = cr.win.colour, e.globalAlpha = .25 + .65 * n, e.lineWidth = (2 + 6 * n) * t, e.beginPath(), e.arc(r, i, a, 0, 2 * Math.PI), e.stroke();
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
function pr(e, t) {
	let n = M(e.you, e.laps);
	if (n === "disqualified" || n === "out of time") return "lose";
	if (Fn(e, t)) return "win";
	if (vn(e)) return Nn(e, t) === Pn(e, t) ? "tie" : "lose";
}
var mr = {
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
}, hr = .35;
function gr(e) {
	return {
		y: e[1] * .34,
		fontSize: Math.round(Math.min(Math.max(e[0] / 9, 30), 72))
	};
}
function _r(e, t, n, r, i = !1) {
	let { text: a, colour: o } = mr[t], s = 1 - (1 - Math.min(n / hr, 1)) ** 3, { y: c, fontSize: l } = gr(r), u = Math.round(l * (.8 + .2 * s));
	e.save(), e.globalAlpha = s, e.font = `800 ${u}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.translate(r[0] / 2, c);
	let [d, f] = i ? [1, 1] : dr(n, .3);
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
function vr(e) {
	let { y: t, fontSize: n } = gr(e);
	return t + n / 2 + P.gap;
}
function yr(e, t) {
	e.beginPath();
	for (let n = 0; n < 10; n++) {
		let r = -Math.PI / 2 + n * Math.PI / 5, i = n % 2 == 0 ? t : t * .45;
		e.lineTo(i * Math.cos(r), i * Math.sin(r));
	}
	e.closePath();
}
function br(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 8; i++) {
		let a = i * Math.PI / 4, o = i % 2 == 0 ? r : r * .25;
		e.lineTo(t + o * Math.cos(a), n + o * Math.sin(a));
	}
	e.closePath(), e.fill();
}
function xr(e, t, n, r, i, a, o = 1) {
	let s = P.looks[t.kind], c = t.kind === "gold" ? P.goldRadius : P.radius, l = a ? n - P.drop : n, u = i || !a ? 0 : Math.max(0, 1 - n / P.drop);
	if (e.save(), e.globalAlpha = i ? Math.min(n / P.drop, 1) : a ? Math.min(n / (P.drop / 2), 1) : 1, e.translate(0, -P.fall * u * u), t.kind === "gold" && !i && l > 0) {
		e.save(), e.rotate(2 * Math.PI * P.spin * r), e.globalAlpha *= Math.min(l / .3, 1) * .35, e.fillStyle = s.light;
		for (let t = 0; t < 12; t++) e.rotate(Math.PI / 6), e.beginPath(), e.moveTo(0, 0), e.lineTo(c * 2.4, -c * .22), e.lineTo(c * 2.4, c * .22), e.closePath(), e.fill();
		e.restore();
	}
	let [d, f] = i || l < 0 ? [1, 1] : dr(l, .45);
	e.scale(d * o, f);
	for (let t of [-1, 1]) e.fillStyle = P.ribbon[t < 0 ? 0 : 1], e.beginPath(), e.moveTo(t * c * .9, -c * 2), e.lineTo(t * c * .1, -c * 2), e.lineTo(t * c * .45, -c * .4), e.lineTo(t * c * .95, -c * .6), e.closePath(), e.fill();
	let p = e.createRadialGradient(-c * .35, -c * .35, c * .1, 0, 0, c);
	if (p.addColorStop(0, s.light), p.addColorStop(.55, s.base), p.addColorStop(1, s.dark), e.fillStyle = p, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, c, 0, 2 * Math.PI), e.fill(), e.stroke(), e.strokeStyle = s.dark, e.lineWidth = 1.5, e.beginPath(), e.arc(0, 0, c * .74, 0, 2 * Math.PI), e.stroke(), e.fillStyle = s.light, yr(e, c * .45), e.fill(), e.strokeStyle = s.dark, e.lineWidth = 1, e.stroke(), !i && l > 0 && l < P.glint) {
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
			br(e, i * Math.cos(r), i * Math.sin(r), 5 * (1 - t * .5));
		}
		e.restore();
	}
	t.count > 1 && (e.save(), e.globalAlpha = Math.min(Math.max(l / .2, 0), 1), e.font = "800 13px system-ui, -apple-system, sans-serif", e.textAlign = "left", e.textBaseline = "middle", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(`x${t.count}`, c * .75, -c * .8), e.fillStyle = "#ffffff", e.fillText(`x${t.count}`, c * .75, -c * .8), e.restore()), t.caption !== "" && (e.save(), e.globalAlpha = Math.min(Math.max(l / .25, 0), 1), e.font = "700 13px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "top", e.lineJoin = "round", e.lineWidth = 3, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(t.caption, 0, P.goldRadius + 8), e.fillStyle = "#e4ebf3", e.fillText(t.caption, 0, P.goldRadius + 8), e.restore());
}
var Sr = class {
	constructor() {
		_(this, "medals", []), _(this, "age", void 0), _(this, "time", 0), _(this, "calm", !1);
	}
	show(e) {
		this.medals = [...e];
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e, this.age = n.shown ? (this.age ?? 0) + e : void 0;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.medals.length === 0) return;
		let n = this.age - P.delay;
		if (n <= 0) return;
		let r = Math.min(Math.floor(n / P.swap), this.medals.length - 1), i = n - r * P.swap;
		if (e.save(), e.translate(t[0] / 2, vr(t) + 2 * P.goldRadius), r === 0) xr(e, this.medals[0], i, this.time, this.calm, !0);
		else if (this.calm) xr(e, this.medals[r], i, this.time, !0, !1);
		else if (i < P.flip) {
			let t = Math.cos(i / P.flip * (Math.PI / 2));
			xr(e, this.medals[r - 1], P.swap, this.time, !1, !1, t);
		} else {
			let t = Math.min((i - P.flip) / P.flip, 1);
			xr(e, this.medals[r], i - P.flip, this.time, !1, !1, Math.sin(Math.PI / 2 * t));
		}
		e.restore();
	}
	clear() {
		this.medals = [], this.age = void 0;
	}
}, Cr = [
	5,
	10,
	20
], F = 400;
function wr() {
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
function Tr(e, t) {
	let n = t ?? .1, r = (e) => Math.round(Math.round(e / n) * n * 10) / 10;
	return [r(e[0]), r(e[1])];
}
function Er(e, t, n, r) {
	let i = -1, a = r;
	return e.points.forEach(([e, r], o) => {
		let s = w(e - t, r - n);
		s <= a && (i = o, a = s);
	}), i;
}
function Dr(e, t, n, r) {
	let [i, a] = [r[0] - n[0], r[1] - n[1]], o = i * i + a * a, s = o === 0 ? 0 : Math.min(Math.max(((e - n[0]) * i + (t - n[1]) * a) / o, 0), 1);
	return w(e - (n[0] + s * i), t - (n[1] + s * a));
}
function Or(e, t, n) {
	let r = e.points, i = e.shape === "loop", a = i ? r.length : r.length - 1, o = r.length, s = 1e400;
	for (let e = 0; e < a; e++) {
		let i = Dr(t, n, r[e], r[(e + 1) % r.length]);
		i < s && (s = i, o = e + 1);
	}
	if (!i) {
		let e = r[0], i = r[r.length - 1], a = (e, r) => (t - e[0]) * (e[0] - r[0]) + (n - e[1]) * (e[1] - r[1]) > 0;
		if (a(e, r[1]) && w(t - e[0], n - e[1]) <= s + 1e-9) return 0;
		if (a(i, r[r.length - 2]) && w(t - i[0], n - i[1]) <= s + 1e-9) return r.length;
	}
	return o;
}
function kr(e, t, n) {
	let r = [...e.points];
	return r.splice(t, 0, n), {
		...e,
		points: r
	};
}
function Ar(e, t, n) {
	return {
		...e,
		points: e.points.map((e, r) => r === t ? n : e)
	};
}
function jr(e, t) {
	return {
		...e,
		points: e.points.filter((e, n) => n !== t)
	};
}
function Mr(e) {
	let t = new Uint8Array(F);
	for (let [n, r] of e) {
		let e = Math.round(n * F), i = Math.round(r * F);
		i < e && (i += F);
		for (let n = e; n < i; n++) t[n % F] = 1;
	}
	return t;
}
function Nr(e) {
	if (e.every((e) => e === 1)) return [[0, 1]];
	let t = e.indexOf(0), n = [];
	for (let r = 0; r < F; r++) {
		let i = (t + r) % F;
		e[i] !== 0 && (e[(i + F - 1) % F] === 1 && n.length > 0 ? n[n.length - 1][1] = (i + 1) % F / F : n.push([i / F, (i + 1) % F / F]));
	}
	return n.map(([e, t]) => [e, t === 0 ? 1 : t]);
}
function Pr(e, t, n, r) {
	let i = Mr(e.dirt), a = Math.floor(t * F), o = Math.floor(n * F);
	(e.shape === "loop" && S(o - a, F) > F / 2 || e.shape === "course" && o < a) && ([a, o] = [o, a]);
	let s = e.shape === "loop" ? S(o - a, F) : o - a;
	for (let e = 0; e <= s; e++) i[(a + e) % F] = +!!r;
	return {
		...e,
		dirt: Nr(i)
	};
}
function Fr(e) {
	return Mr(e.dirt).reduce((e, t) => e + t, 0) / F;
}
// src/drift/builder/level.ts
var Ir = [
	"road",
	"lot",
	"ice",
	"sand",
	"concrete"
], I = {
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
}, Lr = 30, Rr = O.splineSamples, zr = .5, Br = class extends Error {};
function Vr(e) {
	throw new Br(e);
}
function Hr(e, t) {
	return typeof e == "number" && Number.isFinite(e) || Vr(`${t} is not a number`), e;
}
function Ur(e) {
	return typeof e == "string" ? [...e.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").replace(/\s+/g, " ").trim()].slice(0, I.name).join("") : "";
}
function Wr(e, t) {
	let n = 0, r = t ? e.length : e.length - 1;
	for (let t = 0; t < r; t++) {
		let r = e[t], i = e[(t + 1) % e.length];
		n += w(i[0] - r[0], i[1] - r[1]);
	}
	return n;
}
function Gr(e) {
	(typeof e != "object" || !e || Array.isArray(e)) && Vr("This is not a level");
	let t = e, n = t.shape === "course" ? "course" : t.shape === "loop" || t.shape === void 0 ? "loop" : Vr("The shape is neither a loop nor a course"), r = t.ground ?? "road";
	Ir.includes(r) || Vr(`Unknown ground "${String(t.ground).slice(0, 20)}"`);
	let i = Math.round(Hr(t.width, "The width") * 10) / 10;
	(i < I.width[0] || i > I.width[1]) && Vr(`The width must be ${I.width[0]} to ${I.width[1]} m`), Array.isArray(t.points) || Vr("The level has no points");
	let a = I.points[n];
	t.points.length < a && Vr(`A ${n} needs at least ${a} points`), t.points.length > I.points.most && Vr(`A level has at most ${I.points.most} points`);
	let o = t.points.map((e, t) => {
		Array.isArray(e) && e.length === 2 || Vr(`Point ${t + 1} is not an x and a y`);
		let n = Math.round(Hr(e[0], `Point ${t + 1}`) * 10) / 10, r = Math.round(Hr(e[1], `Point ${t + 1}`) * 10) / 10;
		return (Math.abs(n) > I.reach || Math.abs(r) > I.reach) && Vr(`Point ${t + 1} is more than ${I.reach} m out`), [n, r];
	}), s = n === "loop";
	for (let e = 0; e < (s ? o.length : o.length - 1); e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		w(n[0] - t[0], n[1] - t[1]) < I.pointGap && Vr(`Points ${e + 1} and ${(e + 1) % o.length + 1} are on top of each other`);
	}
	let c = Wr(o, s);
	c < I.length[0] && Vr(`The track must be at least ${I.length[0]} m long`), c > I.length[1] && Vr(`The track must be at most ${I.length[1] / 1e3} km long`), r === "lot" && !s && Vr("A cone lot has to be a loop");
	let l = t.dirt ?? [];
	Array.isArray(l) || Vr("The dirt stretches are not a list"), l.length > I.dirt && Vr(`A level has at most ${I.dirt} dirt stretches`);
	let u = r === "road" ? l.map((e, t) => {
		Array.isArray(e) && e.length === 2 || Vr(`Dirt stretch ${t + 1} is not a start and an end`);
		let [n, r] = [Hr(e[0], "A dirt stretch"), Hr(e[1], "A dirt stretch")];
		return (n < 0 || n > 1 || r < 0 || r > 1) && Vr(`Dirt stretch ${t + 1} is outside the lap`), [Math.round(n * 1e3) / 1e3, Math.round(r * 1e3) / 1e3];
	}) : [];
	return {
		name: Ur(t.name),
		shape: n,
		ground: r,
		width: i,
		points: o,
		dirt: u
	};
}
function Kr(e, t, n) {
	let r = e.length, i = new Float64Array(r);
	for (let a = 0; a < r; a++) {
		let o = Math.max(a - n, 0), s = Math.min(a + n, r - 1);
		if (o === a || s === a) continue;
		let c = e[a] - e[o], l = t[a] - t[o], u = e[s] - e[a], d = t[s] - t[a], f = e[o] - e[s], p = t[o] - t[s], m = w(c, l) * w(u, d) * w(f, p);
		i[a] = 2 * (c * d - l * u) / Math.max(m, 1e-12);
	}
	return i;
}
function qr(e, t) {
	let n = e.length, r = (t) => t < 0 ? [2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1]] : t >= n ? [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1]] : e[t], i = [], a = [];
	for (let e = 0; e < n - 1; e++) {
		let [t, n, o, s] = [
			r(e - 1),
			r(e),
			r(e + 1),
			r(e + 2)
		];
		for (let e = 0; e < Rr; e++) {
			let r = e / Rr, c = [0, 1].map((e) => .5 * (2 * n[e] + (o[e] - t[e]) * r + (2 * t[e] - 5 * n[e] + 4 * o[e] - s[e]) * r * r + (3 * n[e] - t[e] - 3 * o[e] + s[e]) * r * r * r));
			i.push(c[0]), a.push(c[1]);
		}
	}
	i.push(e[n - 1][0]), a.push(e[n - 1][1]);
	let o = i.length - 1, s = i[o] - i[o - 1], c = a[o] - a[o - 1], l = Math.max(w(s, c), 1e-9);
	i.push(i[o] + Lr * s / l), a.push(a[o] + Lr * c / l);
	let u = new Float64Array(i.length);
	for (let e = 1; e < i.length; e++) u[e] = u[e - 1] + w(i[e] - i[e - 1], a[e] - a[e - 1]);
	let d = u[o], f = u[i.length - 1], p = Math.max(Math.round(f / O.spacing), 8) + 1, m = new Float64Array(p);
	for (let e = 0; e < p; e++) m[e] = e * f / (p - 1);
	let h = Se(m, u, Float64Array.from(i)), g = Se(m, u, Float64Array.from(a)), _ = new Float64Array(p), v = new Float64Array(p), y = new Float64Array(p), b = new Float64Array(p), x = new Float64Array(p);
	for (let e = 0; e < p; e++) {
		let t = Math.max(e - 1, 0), n = Math.min(e + 1, p - 1), r = h[n] - h[t], i = g[n] - g[t], a = Math.max(w(r, i), 1e-12);
		_[e] = r / a, v[e] = i / a, y[e] = -v[e], b[e] = _[e], e > 0 && (x[e] = x[e - 1] + w(h[e] - h[e - 1], g[e] - g[e - 1]));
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
		distance: x,
		curvature: Kr(h, g, O.bendWindow),
		length: x[p - 1] + x[1]
	};
}
function Jr(e, t, n) {
	let r = [];
	for (let i = 0; i < t.length; i++) Math.abs(De(e, t[i], n[i]).offset) >= e.width / 2 - zr && r.push(i);
	return [Float64Array.from(r, (e) => t[e]), Float64Array.from(r, (e) => n[e])];
}
function Yr(e) {
	return e === "sand" ? "sand" : e === "concrete" ? "concrete" : "";
}
function Xr(e) {
	let t = e.ground === "ice", n = Yr(e.ground), r = e.ground === "lot";
	if (e.shape === "course") return {
		track: {
			...qr(e.points, e.width),
			ice: t,
			floor: n,
			dirt: e.dirt
		},
		lot: void 0
	};
	let i = Te(e.points, e.width, e.dirt, r ? k.apron : 0, t, n);
	if (!r) return {
		track: i,
		lot: void 0
	};
	let [a, o] = Jr(i, ...Ke(i, k.coneGap));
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
function Zr(e, t, n) {
	let r = 0, i = 1e400;
	for (let a = 0; a < e.centreX.length; a++) {
		let o = e.centreX[a] - t, s = e.centreY[a] - n, c = o * o + s * s;
		c < i && (i = c, r = a);
	}
	return S(e.distance[r] / e.length, 1);
}
// src/drift/builder/share.ts
var Qr = "level=", $r = "1", ei = 12e3;
function ti(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e of t) n += String.fromCharCode(e);
	return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function ni(e) {
	if (!/^[A-Za-z0-9_-]*$/.test(e)) throw new Br("The link is damaged");
	let t = atob(e.replace(/-/g, "+").replace(/_/g, "/")), n = Uint8Array.from(t, (e) => e.charCodeAt(0));
	return new TextDecoder("utf-8", { fatal: !0 }).decode(n);
}
function ri(e) {
	let t = {
		n: e.name,
		s: e.shape === "loop" ? "l" : "c",
		g: e.ground,
		w: e.width,
		p: e.points.flatMap(([e, t]) => [Math.round(e * 10), Math.round(t * 10)])
	};
	return e.dirt.length > 0 && (t.d = e.dirt), `${$r}.${ti(JSON.stringify(t))}`;
}
function ii(e) {
	if (e.length > ei) throw new Br("The link is too long to be a level");
	let t = e.indexOf(".");
	if (t < 0 || e.slice(0, t) !== $r) throw new Br("This level was made by a newer version of the game");
	let n;
	try {
		n = JSON.parse(ni(e.slice(t + 1)));
	} catch (e) {
		throw e instanceof Br ? e : new Br("The link is damaged");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) throw new Br("This is not a level");
	let r = n, i = Array.isArray(r.p) ? r.p : [];
	if (i.length % 2 != 0) throw new Br("The level's points are damaged");
	let a = [];
	for (let e = 0; e < i.length; e += 2) {
		let [t, n] = [i[e], i[e + 1]];
		a.push([typeof t == "number" ? t / 10 : t, typeof n == "number" ? n / 10 : n]);
	}
	return Gr({
		name: r.n,
		shape: r.s === "c" ? "course" : r.s === "l" ? "loop" : r.s,
		ground: r.g,
		width: r.w,
		points: a,
		dirt: r.d
	});
}
function ai(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("level=")) return e.slice(6);
}
function oi(e, t) {
	return `${e.split("#")[0]}#${Qr}${ri(t)}`;
}
function si(e) {
	return JSON.stringify({
		drift_racers_level: Number($r),
		...e
	}, null, 1);
}
function ci(e) {
	if (e.length > ei * 2) throw new Br("The file is too large to be a level");
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		throw new Br("The file is not a level");
	}
	return Gr(t);
}
function li(e, t) {
	let n = ai(e);
	if (n === void 0) return {};
	try {
		return { id: t.add(ii(decodeURIComponent(n))) };
	} catch (e) {
		return { problem: e instanceof Br ? e.message.toLowerCase() : "the link is damaged" };
	}
}
// src/drift/builder/editor.ts
var ui = {
	road: "Road",
	lot: "Cone lot",
	ice: "Ice",
	sand: "Sand",
	concrete: "Concrete"
}, di = {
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
}, fi = "#7d6141", pi = "#f2a33a", mi = 14, hi = 100, gi = "\n.dr-builder { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; background: var(--ag-frame, #0b1118); color: var(--ag-ink, #e6edf5); font: 14px/1.4 var(--ag-font, system-ui, sans-serif); }\n.dr-builder-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--ag-line, #223042); }\n.dr-builder-bar .dr-grow { flex: 1; }\n.dr-builder-bar label { display: inline-flex; gap: 6px; align-items: center; color: var(--ag-muted, #8fa1b6); }\n.dr-builder-bar input[type=\"text\"] { width: 12em; }\n.dr-builder-bar input[type=\"range\"] { width: 7em; }\n.dr-builder canvas { flex: 1; min-height: 0; width: 100%; display: block; touch-action: none; cursor: crosshair; }\n.dr-builder-status { padding: 6px 12px; border-top: 1px solid var(--ag-line, #223042); color: var(--ag-muted, #8fa1b6); min-height: 32px; }\n.dr-builder-status.dr-problem { color: #ff8b80; }\n.dr-builder .ag-button { min-height: 32px; padding: 6px 10px; }\n";
function _i(e, t, n) {
	let r = e.defaultView ?? window;
	s(e, "drift-racers-builder", gi);
	let i = n ?? wr(), a = [], o = "points", c = 10, l = !0, u, d = "", f = {
		x: 0,
		y: 0,
		scale: 3
	}, p, m, h = y("canvas", { "aria-label": "Level builder: click to add a point, drag a point to move it" }), g = h.getContext("2d"), _ = y("p", {
		class: "dr-builder-status",
		role: "status"
	}), v = y("input", {
		type: "text",
		maxlength: String(I.name),
		placeholder: "Name your level",
		"aria-label": "Level name"
	});
	v.value = i.name, v.addEventListener("input", () => D({
		...i,
		name: v.value
	}, !1));
	let x = (e, t, n, r) => {
		let i = ee("dr-builder"), a = y("select", {
			id: i,
			class: "ag-select"
		});
		for (let [e, n] of t) a.append(y("option", { value: e }, n));
		return a.value = n, a.addEventListener("change", () => r(a.value)), y("label", { for: i }, e, a);
	}, te = x("Shape", [["loop", "Loop"], ["course", "A to B"]], i.shape, (e) => D({
		...i,
		shape: e
	})), ne = x("Ground", Ir.map((e) => [e, ui[e]]), i.ground, (e) => D({
		...i,
		ground: e,
		dirt: e === "road" ? i.dirt : []
	})), re = x("Place", [["off", "Free"], ...Cr.map((e) => [String(e), `Grid ${e} m`])], "10", (e) => {
		c = e === "off" ? void 0 : Number(e), ye();
	}), ie = y("input", {
		type: "range",
		min: String(I.width[0]),
		max: String(I.width[1]),
		step: "1",
		"aria-label": "Width in metres"
	});
	ie.value = String(i.width);
	let ae = y("span", { class: "ag-numbers" }, `${i.width} m`);
	ie.addEventListener("input", () => D({
		...i,
		width: Number(ie.value)
	}, !1));
	let S = /* @__PURE__ */ new Map(), C = (e, t) => {
		let n = b(t, () => {
			o = e;
			for (let [e, t] of S) t.setAttribute("aria-pressed", String(e === o));
			ue();
		}, { "aria-pressed": String(e === o) });
		return S.set(e, n), n;
	}, oe = x("Paint", [["dirt", "Dirt"], ["asphalt", "Asphalt"]], "dirt", (e) => {
		l = e === "dirt";
	}), w = y("input", {
		type: "file",
		accept: ".json,application/json",
		hidden: ""
	});
	w.addEventListener("change", async () => {
		let e = w.files?.[0];
		if (w.value = "", e !== void 0) try {
			D(ci(await e.text())), v.value = i.name, he();
		} catch (e) {
			le(e instanceof Br ? `That file could not be opened: ${e.message.toLowerCase()}.` : "That file could not be opened.", !0);
		}
	});
	let se = b("Test drive", () => {
		let e = de();
		e !== void 0 && (Se(), t.testDrive(e));
	}, { class: "ag-button ag-primary" }), ce = b("Copy link", async () => {
		let e = de();
		if (e === void 0) return;
		let t = oi(r.location.href, e);
		try {
			await r.navigator.clipboard.writeText(t), le("Link copied. Anyone who opens it races this level.");
		} catch {
			le(`Copy this link: ${t}`);
		}
	}), T = b("Save file", () => {
		let e = de();
		if (e === void 0) return;
		let t = URL.createObjectURL(new Blob([si(e)], { type: "application/json" }));
		y("a", {
			href: t,
			download: `${(e.name || "level").replace(/[^\w -]+/g, "").trim() || "level"}.json`
		}).click(), setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}), E = y("div", {
		class: "ai-game dr-builder",
		role: "dialog",
		"aria-label": "Level builder"
	}, y("div", { class: "dr-builder-bar" }, v, C("points", "Points"), C("paint", "Paint dirt"), C("erase", "Erase points"), oe, te, ne, re, y("label", {}, "Width", ie, ae), b("Undo", () => fe()), y("span", { class: "dr-grow" }), b("Open file", () => w.click()), T, ce, se, b("Close", () => Se()), w), h, _);
	e.body.append(E);
	function le(e, t = !1) {
		_.textContent = e, _.classList.toggle("dr-problem", t);
	}
	function ue() {
		if (d !== "") return le(`${d}.`, !0);
		let e = u === void 0 ? 0 : u.track.finish > 0 ? u.track.finish : u.track.length, t = i.ground === "road" && i.dirt.length > 0 ? `, ${Math.round(100 * Fr(i))}% dirt` : "";
		le(`${(e / 1e3).toFixed(2)} km, ${i.points.length} points${t}. ` + {
			points: "Click to add a point between the two nearest points, drag a point to move it, right-click a point to delete it. Drag empty ground to move the view and use the wheel to zoom.",
			paint: i.ground === "road" ? "Drag along the road to paint it. Pick dirt or asphalt next to the tools." : "Only a road can have dirt on it. Pick Road as the ground first.",
			erase: "Click a point to delete it."
		}[o]);
	}
	function de() {
		try {
			return Gr(i);
		} catch (e) {
			le(e instanceof Br ? `${e.message}.` : "This level cannot be built.", !0);
			return;
		}
	}
	function D(e, t = !0) {
		t && (a.push(i), a.length > hi && a.shift()), i = e, ie.value = String(i.width), ae.textContent = `${i.width} m`, pe();
	}
	function fe() {
		let e = a.pop();
		e !== void 0 && (i = e, v.value = i.name, ie.value = String(i.width), ae.textContent = `${i.width} m`, pe());
	}
	function pe() {
		try {
			u = Xr(Gr(i)), d = "";
		} catch (e) {
			u = void 0, d = e instanceof Br ? e.message : "This level cannot be built";
		}
		for (let e of [
			se,
			ce,
			T
		]) e.disabled = d !== "";
		ue(), ye();
	}
	function me() {
		let e = h.getBoundingClientRect();
		return [Math.max(e.width, 1), Math.max(e.height, 1)];
	}
	function he() {
		let [e, t] = me(), n = i.points.map(([e]) => e), r = i.points.map(([, e]) => e), [a, o, s, c] = [
			Math.min(...n),
			Math.max(...n),
			Math.min(...r),
			Math.max(...r)
		], l = i.width * 2 + 20;
		f = {
			x: (a + o) / 2,
			y: (s + c) / 2,
			scale: Math.min(e / (o - a + 2 * l), t / (c - s + 2 * l), 8)
		};
	}
	let ge = (e, t) => {
		let [n, r] = me();
		return [n / 2 + (e - f.x) * f.scale, r / 2 - (t - f.y) * f.scale];
	}, _e = (e, t) => {
		let [n, r] = me();
		return [f.x + (e - n / 2) / f.scale, f.y - (t - r / 2) / f.scale];
	};
	function ve(e, t, n) {
		g.beginPath();
		let r = e.centreX.length;
		for (let i = t; i <= n; i++) {
			let [n, a] = ge(e.centreX[i % r], e.centreY[i % r]);
			i === t ? g.moveTo(n, a) : g.lineTo(n, a);
		}
		t === 0 && n === r - 1 && e.finish === 0 && g.closePath(), g.stroke();
	}
	function ye() {
		let e = r.devicePixelRatio || 1, [t, n] = me();
		(h.width !== Math.round(t * e) || h.height !== Math.round(n * e)) && (h.width = Math.round(t * e), h.height = Math.round(n * e)), g.setTransform(e, 0, 0, e, 0, 0);
		let a = di[i.ground];
		g.fillStyle = a.outside, g.fillRect(0, 0, t, n);
		let s = c ?? 10;
		if (s * f.scale >= 6) {
			let [e, r] = _e(0, 0), [i, a] = _e(t, n);
			g.lineWidth = 1;
			for (let t = Math.floor(e / s) * s; t <= i; t += s) {
				g.strokeStyle = Math.round(t / s) % 5 == 0 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)";
				let [e] = ge(t, 0);
				g.beginPath(), g.moveTo(e, 0), g.lineTo(e, n), g.stroke();
			}
			for (let e = Math.floor(a / s) * s; e <= r; e += s) {
				g.strokeStyle = Math.round(e / s) % 5 == 0 ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.07)";
				let [, n] = ge(0, e);
				g.beginPath(), g.moveTo(0, n), g.lineTo(t, n), g.stroke();
			}
		}
		if (g.lineJoin = "round", g.lineCap = "butt", u !== void 0) {
			let e = u.track, t = e.centreX.length, n = e.width * f.scale;
			g.strokeStyle = a.edge, g.lineWidth = n + 4, ve(e, 0, t - 1), g.strokeStyle = a.road, g.lineWidth = n, ve(e, 0, t - 1), g.strokeStyle = fi;
			for (let [n, r] of e.dirt) {
				let i = Math.floor(n * t), a = Math.ceil(r * t);
				a < i && (a += t), ve(e, i, Math.min(a, e.finish > 0 ? t - 1 : a));
			}
			let r = (t, n) => {
				let r = e.width / 2, i = ge(e.centreX[t] + r * e.normalX[t], e.centreY[t] + r * e.normalY[t]), a = ge(e.centreX[t] - r * e.normalX[t], e.centreY[t] - r * e.normalY[t]);
				g.strokeStyle = n, g.lineWidth = Math.max(3, 1.5 * f.scale), g.beginPath(), g.moveTo(...i), g.lineTo(...a), g.stroke();
			};
			r(0, "#ffffff"), e.finish > 0 && r(Math.round(e.finish / e.distance[1]), "#f5c842");
		}
		g.setLineDash([5, 6]), g.strokeStyle = "rgba(242, 163, 58, 0.6)", g.lineWidth = 1.5, g.beginPath(), i.points.forEach(([e, t], n) => {
			let [r, i] = ge(e, t);
			n === 0 ? g.moveTo(r, i) : g.lineTo(r, i);
		}), i.shape === "loop" && g.closePath(), g.stroke(), g.setLineDash([]);
		let l = p !== void 0 && "point" in p ? p.point : -1;
		if (g.font = "700 10px system-ui, sans-serif", g.textAlign = "center", g.textBaseline = "middle", i.points.forEach(([e, t], n) => {
			let [r, i] = ge(e, t);
			g.beginPath(), g.arc(r, i, n === l ? 11 : 9, 0, 2 * Math.PI), g.fillStyle = n === l ? pi : "#0e1621", g.fill(), g.lineWidth = 2.5, g.strokeStyle = n === 0 ? "#ffffff" : pi, g.stroke(), g.fillStyle = n === l ? "#1d1204" : "#ffd29a", g.fillText(String(n + 1), r, i + .5);
		}), m !== void 0 && o === "points" && p === void 0) {
			let [e, t] = ge(...Tr(m, c));
			g.setLineDash([3, 3]), g.strokeStyle = "rgba(255,255,255,0.7)", g.lineWidth = 1.5, g.beginPath(), g.arc(e, t, 8, 0, 2 * Math.PI), g.stroke(), g.setLineDash([]);
		}
	}
	let be = (e) => {
		let t = h.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	};
	h.addEventListener("contextmenu", (e) => e.preventDefault()), h.addEventListener("pointerdown", (e) => {
		let [t, n] = be(e), r = _e(t, n), s = Er(i, r[0], r[1], mi / f.scale);
		if (h.setPointerCapture(e.pointerId), s >= 0 && (e.button === 2 || o === "erase")) D(jr(i, s));
		else if (o === "paint" && u !== void 0 && i.ground === "road" && e.button === 0) {
			let e = Zr(u.track, r[0], r[1]);
			D(Pr(i, e, e, l)), p = { paintFrom: e };
		} else s >= 0 && o === "points" && e.button === 0 ? (a.push(i), p = { point: s }, ye()) : p = {
			pan: [f.x, f.y],
			from: [t, n],
			moved: !1
		};
	}), h.addEventListener("pointermove", (e) => {
		let [t, n] = be(e);
		if (m = _e(t, n), p === void 0) return ye();
		if ("point" in p) D(Ar(i, p.point, Tr(m, c)), !1);
		else if ("paintFrom" in p && u !== void 0) {
			let e = Zr(u.track, m[0], m[1]);
			i = Pr(a[a.length - 1] ?? i, p.paintFrom, e, l), pe();
		} else if ("pan" in p) {
			let [e, r] = [t - p.from[0], n - p.from[1]];
			Math.abs(e) + Math.abs(r) > 4 && (p.moved = !0), f = {
				...f,
				x: p.pan[0] - e / f.scale,
				y: p.pan[1] + r / f.scale
			}, ye();
		}
	}), h.addEventListener("pointerup", (e) => {
		let t = p;
		if (p = void 0, t !== void 0 && "pan" in t && !t.moved && o === "points" && e.button === 0) {
			let t = Tr(_e(...be(e)), c), n = Or(i, t[0], t[1]);
			D(kr(i, n, t));
		} else ye();
	}), h.addEventListener("pointerleave", () => {
		m = void 0, p === void 0 && ye();
	}), h.addEventListener("wheel", (e) => {
		e.preventDefault();
		let [t, n] = be(e), r = _e(t, n);
		f.scale = Math.min(Math.max(f.scale * Math.exp(-e.deltaY * .0015), .2), 20);
		let i = _e(t, n);
		f = {
			...f,
			x: f.x + r[0] - i[0],
			y: f.y + r[1] - i[1]
		}, ye();
	}, { passive: !1 });
	let O = (e) => {
		if (e.stopPropagation(), !(e.target instanceof HTMLInputElement)) {
			if (e.key === "Escape") Se();
			else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") e.preventDefault(), fe();
			else if (e.key.toLowerCase() === "g") {
				let e = re.querySelector("select");
				e.value = c === void 0 ? "10" : "off", e.dispatchEvent(new Event("change"));
			} else e.key.toLowerCase() === "t" && se.click();
		}
	};
	e.addEventListener("keydown", O, !0);
	let xe = () => ye();
	r.addEventListener("resize", xe);
	function Se() {
		e.removeEventListener("keydown", O, !0), r.removeEventListener("resize", xe), E.remove(), t.close();
	}
	return he(), pe(), Se;
}
// src/drift/builder/myLevels.ts
var vi = {
	id: "built",
	title: "Your levels"
}, yi = 100;
function bi(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return `built:${(t >>> 0).toString(36)}`;
}
function xi(e, t) {
	let { track: n, lot: r } = Xr(e), i = {
		id: t,
		label: e.name === "" ? "Unnamed level" : e.name,
		track: n,
		built: !0,
		made: e
	};
	return r !== void 0 && (i.lot = r), e.ground === "ice" && (i.ice = !0), (e.ground === "sand" || e.ground === "concrete") && (i.floor = e.ground), e.shape === "course" && (i.course = !0), i;
}
var Si = class {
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
				return ii(e), !0;
			} catch {
				return !1;
			}
		});
	}
	choices() {
		return this.texts.map((e) => xi(ii(e), bi(e)));
	}
	add(e, t) {
		let n = ri(e), r = t === void 0 ? n : ri(t);
		this.texts = [n, ...this.texts.filter((e) => e !== n && e !== r)].slice(0, yi);
		try {
			this.storage?.setItem(this.key, JSON.stringify(this.texts));
		} catch {}
		return bi(n);
	}
}, Ci = {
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
function wi(e, t) {
	let n = Math.abs(e);
	return n <= t ? 0 : Math.sign(e) * (n - t) / (1 - t);
}
function Ti(e, t) {
	return e.buttons[t]?.value ?? 0;
}
function Ei(e, t) {
	return e.buttons[t]?.pressed ?? !1;
}
function Di(e) {
	let { button: t } = Ci, n = -wi(e.axes[0] ?? 0, Ci.deadZone), r = +!!Ei(e, t.left) - !!Ei(e, t.right), i = Math.max(-1, Math.min(1, n + r)), a = wi(Ti(e, t.rightTrigger), Ci.triggerDeadZone), o = wi(Ti(e, t.leftTrigger), Ci.triggerDeadZone), s = Ei(e, t.a) || Ei(e, t.rightBumper) ? 1 : 0;
	if (i !== 0 || a !== 0 || o !== 0 || s !== 0) return {
		steer: i,
		throttle: o > 0 ? -o : a,
		handbrake: s
	};
}
function Oi(e, t) {
	return [...e.navigator.getGamepads?.() ?? []].filter((e) => e !== null && e.connected && e.mapping === "standard")[t];
}
function ki(e, t) {
	let n = {
		pause: e !== void 0 && Ei(e, Ci.button.start),
		reset: e !== void 0 && Ei(e, Ci.button.select)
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
function Ai(e, t) {
	return `drift-run-${e.track.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").toLowerCase()}-${t.toISOString().slice(0, 16).replace(/[-:T]/g, "")}.json`;
}
function ji(e, t) {
	let n = b("Save run log", () => {
		let n = t();
		if (n === void 0) return;
		let r = URL.createObjectURL(new Blob([un(n)], { type: "application/json" })), i = e.createElement("a");
		i.href = r, i.download = Ai(n, /* @__PURE__ */ new Date()), i.click(), setTimeout(() => URL.revokeObjectURL(r), 0);
	}, { title: "Download every control of this run, to replay it or send with a report about the handling" });
	return {
		element: n,
		refresh: (e) => {
			n.disabled = !e;
		}
	};
}
// src/drift/together/replay.ts
function Mi(e, t, n) {
	let { inputs: r, checks: i } = e.recorder, a = r.length / 3;
	if (a === 0) return;
	let o = i.length < rn(a) ? [...i, Qt(e.you)] : i;
	return {
		...t,
		build: n,
		physics: en,
		shape: tn(e.track),
		inputs: Int8Array.from(r),
		checks: Uint32Array.from(o),
		finish: e.you.lapSteps >= 0 ? e.you.lapSteps : void 0,
		result: Nn(e, t.drift)
	};
}
// src/drift/settings.ts
var Ni = { camera: "auto" }, Pi = [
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
	return { camera: Pi.find((e) => e === n.camera) ?? Ni.camera };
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
		for (let e of Zn(r)) {
			for (let i of ar(r, e)) n.bronze = Li(n.bronze, {
				won: Number(t(er(r, e, i))),
				total: 1
			});
			n.silver = Li(n.silver, {
				won: Number(t(tr(r, e))),
				total: 1
			});
		}
		n.gold = Li(n.gold, {
			won: Number(t(nr(r))),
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
	return y("div", {
		class: "dr-bar-row",
		title: `${Ki[e]}: ${Bi(t)}`
	}, y("span", { class: `dr-pip dr-pip-${e}` }), y("span", { class: "dr-bar" }, y("span", {
		class: `dr-bar-fill dr-fill-${e}`,
		style: `width: ${n.toFixed(1)}%`
	})), y("span", { class: "dr-bar-count" }, Bi(t)));
}
var $i = "\n.ai-game--drift-racers .dr-medals { position: relative; overflow: hidden; padding: 16px; border-radius: var(--ag-radius);\n  background: radial-gradient(120% 80% at 50% 0%, #22344a 0%, var(--ag-panel) 60%), var(--ag-panel); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-medals-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 4px; }\n.ai-game--drift-racers .dr-medals-title { margin: 0; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ag-muted); font-weight: 600; }\n.ai-game--drift-racers .dr-medals-done { font-size: 13px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-medals-done strong { color: var(--ag-ink); font-size: 15px; }\n.ai-game--drift-racers .dr-hero { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin: 6px 0 14px; }\n.ai-game--drift-racers .dr-hero-item { display: flex; flex-direction: column; align-items: center; text-align: center; }\n.ai-game--drift-racers .dr-medal-badge { width: 84px; height: 84px; filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.45)); }\n.ai-game--drift-racers .dr-medal-badge.dr-none g { opacity: 0.35; filter: grayscale(0.6); }\n.ai-game--drift-racers .dr-ring-track { stroke: rgba(255, 255, 255, 0.08); stroke-width: 5; }\n.ai-game--drift-racers .dr-hero-count { font-size: 26px; font-weight: 800; line-height: 1; color: var(--ag-ink); font-variant-numeric: tabular-nums; margin-top: 2px; }\n.ai-game--drift-racers .dr-hero-of { font-size: 12px; color: var(--ag-muted); font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-hero-kind { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700; margin-top: 3px; }\n.ai-game--drift-racers .dr-kind-gold { color: #f5c842; }\n.ai-game--drift-racers .dr-kind-silver { color: #c9d3de; }\n.ai-game--drift-racers .dr-kind-bronze { color: #d99561; }\n.ai-game--drift-racers .dr-cards { display: flex; flex-direction: column; gap: 8px; list-style: none; margin: 0; padding: 0; }\n.ai-game--drift-racers .dr-card { display: grid; grid-template-columns: 64px 1fr; gap: 12px; align-items: center; padding: 8px;\n  border-radius: 10px; background: rgba(13, 20, 29, 0.55); border: 1px solid var(--ag-line); }\n.ai-game--drift-racers .dr-card.dr-complete { border-color: #b8861b; box-shadow: inset 0 0 0 1px rgba(245, 200, 66, 0.25), 0 0 14px rgba(245, 200, 66, 0.15); }\n.ai-game--drift-racers .dr-type-badge { width: 64px; height: 64px; display: block; }\n.ai-game--drift-racers .dr-card-title { font-size: 14px; font-weight: 700; color: var(--ag-ink); margin: 0 0 5px; display: flex; justify-content: space-between; gap: 6px; }\n.ai-game--drift-racers .dr-card-tracks { font-size: 12px; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-bar-row { display: grid; grid-template-columns: 8px 1fr 52px; gap: 6px; align-items: center; height: 14px; }\n.ai-game--drift-racers .dr-pip { width: 8px; height: 8px; border-radius: 50%; }\n.ai-game--drift-racers .dr-bar { height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.07); overflow: hidden; }\n.ai-game--drift-racers .dr-bar-fill { display: block; height: 100%; border-radius: 3px; }\n.ai-game--drift-racers .dr-pip-gold, .ai-game--drift-racers .dr-fill-gold { background: linear-gradient(90deg, #b8861b, #f5c842); }\n.ai-game--drift-racers .dr-pip-silver, .ai-game--drift-racers .dr-fill-silver { background: linear-gradient(90deg, #7d8794, #e4ebf3); }\n.ai-game--drift-racers .dr-pip-bronze, .ai-game--drift-racers .dr-fill-bronze { background: linear-gradient(90deg, #7a4a24, #d99561); }\n.ai-game--drift-racers .dr-bar-count { font-size: 11px; color: var(--ag-muted); text-align: right; font-variant-numeric: tabular-nums; }\n";
function ea(e) {
	e.getElementById("dr-medals-css") || e.head.append(y("style", { id: "dr-medals-css" }, $i));
}
function ta(e, t, n) {
	ea(e);
	let r = n.filter((e) => e.tracks.length > 0), i = y("span", { class: "dr-medals-done" }), a = y("div", { class: "dr-hero" }), o = y("ul", { class: "dr-cards" }), s = y("section", {
		class: "dr-medals",
		"aria-label": "Your medals"
	}, y("div", { class: "dr-medals-head" }, y("h3", { class: "dr-medals-title" }, "Your medals"), i), a, o), c = () => {
		let n = zi(r, (e) => t.has(e)), s = n[n.length - 1], c = s.gold.won + s.silver.won + s.bronze.won, l = s.gold.total + s.silver.total + s.bronze.total;
		i.replaceChildren(y("strong", {}, `${l === 0 ? 0 : Math.floor(100 * c / l)}%`), " complete"), a.replaceChildren(...Gi.map((t) => y("div", { class: "dr-hero-item" }, Xi(e, t, s[t], `dr-medal-${t}`), y("span", { class: "dr-hero-count" }, String(s[t].won)), y("span", { class: "dr-hero-of" }, `of ${s[t].total}`), y("span", { class: `dr-hero-kind dr-kind-${t}` }, Ki[t])))), o.replaceChildren(...r.map((t, r) => {
			let i = n[r];
			return y("li", { class: `dr-card${i.gold.total > 0 && i.gold.won === i.gold.total ? " dr-complete" : ""}` }, Zi(e, t), y("div", {}, y("p", { class: "dr-card-title" }, t.title, y("span", { class: "dr-card-tracks" }, `${t.tracks.length} tracks`)), ...Gi.map((e) => Qi(e, i[e]))));
		}));
	};
	return c(), {
		element: s,
		refresh: c
	};
}
// src/drift/trophyBoard.ts
function na(e, t, n, r) {
	let i = `${r}, ${t ? "won" : "not won yet"}`;
	return y("span", {
		class: `dr-cup dr-cup-${n}${t ? " dr-won" : ""}`,
		title: i
	}, Pt(e), y("span", { class: "ag-sr-only" }, i));
}
function ra(e, t) {
	let n = y("p", { class: "dr-gold-line" }), r = y("table", { class: "dr-trophies" }), i = y("p", { class: "ag-muted" });
	return {
		element: te("Trophies on this track", n, r, i, y("p", { class: "ag-muted" }, "You win a ghost's cup by finishing ahead of it, or by finishing when it goes off the track, in any number of laps, and a win gives only the cup of the ghost that raced. When a ghost cannot finish a track and an easier one races in its place, it has no cup there, its square shows a dash and the silver does not need it. Each track has a cup for every ghost in the dry, in the wet, in drift mode and in drift mode in the wet, and beating all the ghosts in one of them wins its silver trophy. All four silvers win the track's gold trophy. Ice tracks are raced only in the dry and without drift mode, so their dry silver wins their gold. Sand tracks and concrete lots are raced only in the dry, and only the rule driver races there, so each has one cup per condition and two silvers. Only the named tracks have trophies: the hand-made ones, race circuits, dirt tracks, cone lots, ice tracks, sand tracks and concrete lots. A track made from a seed rarely comes round again. Your trophies are kept in this browser only, so they stay on this device and nothing is sent anywhere.")),
		show: (a, o) => {
			let s = Zn(a), c = t.has(nr(a)), l = s.length === 1 ? "Win the silver" : `Win all ${s.length} silvers`;
			n.replaceChildren(na(e, c, "gold", "Gold trophy for this track"), c ? "You hold the gold trophy for this track." : `${l} on this track for its gold trophy.`);
			let u = Jn(a), d = y("tr", {}, y("th", {}, ""), ...u.map((e) => y("th", {}, Un[e])), y("th", {}, "Silver")), f = s.map((n) => y("tr", n.id === o.id ? {
				class: "dr-now",
				"aria-current": "true"
			} : {}, y("th", { scope: "row" }, n.label), ...u.map((r) => ir(a, n).includes(r) ? y("td", {
				class: "dr-off",
				title: `The ${Un[r].toLowerCase()} ghost goes off this track here, so it does not race and has no cup`
			}, "-") : y("td", {}, na(e, t.has(er(a, n, r)), "ghost", `${Un[r]}, ${n.label.toLowerCase()}`))), y("td", {}, na(e, t.has(tr(a, n)), "silver", `Silver trophy, ${n.label.toLowerCase()}`))));
			r.replaceChildren(y("thead", {}, d), y("tbody", {}, ...f));
			let p = t.countWhere((e) => e.endsWith("|gold"));
			i.textContent = p === 0 ? "" : `You hold gold trophies on ${p} ${p === 1 ? "track" : "tracks"}.`;
		}
	};
}
// src/drift/ice/place.ts
function ia(e, t) {
	let n = 0x811c9dc5 ^ t;
	for (let [t, r] of e.control) n = Math.imul(n ^ Math.round(t * 10), 16777619), n = Math.imul(n ^ Math.round(r * 10), 16777619);
	return n >>> 0;
}
function L(e, t) {
	return new be(ia(e, t));
}
function R(e, t, n) {
	let r = e.centreX.length, i = (Math.round(t / e.length * r) % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function aa(e, t) {
	let n = e.centreX.length, r = (Math.round(t / e.length * n) % n + n) % n;
	return Math.atan2(e.tangentY[r], e.tangentX[r]);
}
function oa(e, t, n = new Path2D()) {
	let r = e.centreX.length;
	for (let i = 0; i < r; i++) {
		let r = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? n.moveTo(r, a) : n.lineTo(r, a);
	}
	return e.finish === 0 && n.closePath(), n;
}
function sa(e, t, n) {
	if (e.finish === 0) return oa(e, n, oa(e, t));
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
function ca(e) {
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
function la(e) {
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
function ua(e, t, n) {
	let r = new Path2D();
	for (let { x: i, y: a, r: o } of e) {
		let e = i - n, s = a + n;
		r.moveTo(e + o * t, s), r.arc(e, s, o * t, 0, 2 * Math.PI);
	}
	return r;
}
function da(e) {
	let t = ca(e), n = new Path2D();
	for (let t of la(e)) n.moveTo(t.x + t.rx * Math.cos(t.angle), t.y + t.rx * Math.sin(t.angle)), n.ellipse(t.x, t.y, t.rx, t.ry, t.angle, 0, 2 * Math.PI);
	let r = e.width / 2 + z.out;
	return {
		ridge: oa(e, -r, oa(e, r)),
		body: ua(t, 1, 0),
		cap: ua(t, z.cap, z.capShift),
		drifts: n
	};
}
function fa(e, t) {
	e.fillStyle = z.drift, e.fill(t.drifts);
}
function pa(e, t) {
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
function ma(e, t, n) {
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
function ha(e) {
	let t = L(e, 3), n = e.width / 2, r = Math.round(e.length / B.every);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = R(e, r, t.between(-n, n) * .9);
		return ma(t, i, aa(e, r) + t.between(-Math.PI, Math.PI));
	});
}
function ga(e) {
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
function _a(e) {
	let t = new Path2D();
	for (let n of e) n.forEach(([e, n], r) => r === 0 ? t.moveTo(e, n) : t.lineTo(e, n));
	return t;
}
function va(e) {
	return {
		road: sa(e, -e.width / 2, e.width / 2),
		cracks: _a(ha(e).flat()),
		scratches: _a(ga(e))
	};
}
function ya(e, t, n) {
	e.save(), e.clip(t.road, "evenodd"), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = B.scratch, e.lineWidth = Math.max(B.scratchWidth, B.least * n * .8), e.stroke(t.scratches);
	let r = Math.max(B.width, B.least * n);
	e.translate(r, -r), e.strokeStyle = B.shadow, e.lineWidth = r, e.stroke(t.cracks), e.translate(-r, r), e.strokeStyle = B.colour, e.stroke(t.cracks), e.restore();
}
// src/drift/ice/glints.ts
var ba = {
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
function xa(e, t, n, r, i) {
	let a = n.car;
	if (ct(t, De(t, a.x, a.y, n.sample)) === 3) {
		e.save(), e.translate(a.x - ba.shift, a.y + ba.shift), e.rotate(a.heading), e.fillStyle = r, e.globalAlpha = ba.alpha * i;
		for (let t of ba.layers) {
			let [n, r] = [O.carLength * t, O.carWidth * t];
			e.fillRect(-n / 2, -r / 2, n, r);
		}
		e.restore();
	}
}
function Sa(e) {
	let t = L(e, 11), n = e.width / 2, r = (n, r) => {
		let [i, a] = R(e, n, r);
		return {
			x: i,
			y: a,
			arm: t.between(ba.arm[0], ba.arm[1]),
			rate: t.between(ba.rate[0], ba.rate[1]),
			phase: t.between(0, 2 * Math.PI)
		};
	}, i = [];
	for (let a = 0; a < Math.round(e.length / ba.every); a++) i.push(r(t.between(0, e.length), t.between(-n, n) * .9));
	for (let a of [-1, 1]) for (let o = 0; o < Math.round(e.length / ba.bankEvery); o++) i.push(r(t.between(0, e.length), a * (n + .6)));
	return i;
}
function Ca(e, t, n, r) {
	let i = 1 - Math.hypot(e.x - t, e.y - n) / ba.reach;
	if (i <= 0) return 0;
	let a = Math.sin(e.phase + 2 * Math.PI * e.rate * r);
	return Math.sqrt(i) * Math.max(0, a);
}
var wa = class {
	constructor() {
		_(this, "track", void 0), _(this, "all", []), _(this, "time", 0), _(this, "car", [0, 0]), _(this, "on", !1);
	}
	advance(e, t, n) {
		let { track: r, you: i } = n.session;
		this.on = r.ice && !n.calm, this.on && (r !== this.track && (this.track = r, this.all = Sa(r)), this.time += e, this.car = [i.car.x, i.car.y]);
	}
	drawWorld(e, t) {
		if (this.on) {
			e.save(), e.strokeStyle = ba.colour, e.fillStyle = ba.colour, e.lineCap = "round", e.lineWidth = Math.max(.07, 1.5 * t);
			for (let n of this.all) {
				let r = Ca(n, this.car[0], this.car[1], this.time);
				if (r < .04) continue;
				let i = n.arm * (.5 + .5 * r), a = i * .45;
				e.globalAlpha = ba.brightest * r, e.beginPath(), e.moveTo(n.x - i, n.y), e.lineTo(n.x + i, n.y), e.moveTo(n.x, n.y - i), e.lineTo(n.x, n.y + i), e.moveTo(n.x - a, n.y - a), e.lineTo(n.x + a, n.y + a), e.moveTo(n.x - a, n.y + a), e.lineTo(n.x + a, n.y - a), e.stroke(), e.beginPath(), e.arc(n.x, n.y, Math.max(.08, 1.5 * t), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {}
}, Ta = {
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
function Ea(e) {
	let t = e.centreX.length, n = (n) => Math.abs(e.curvature[(n % t + t) % t]) > 1 / Ta.radius, r = 0;
	for (; r < t && n(r);) r++;
	if (r === t) return [];
	let i = [], a = Math.ceil(Ta.least / (e.length / t));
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
function Da(e) {
	let t = e.width / 2 + Ta.out, n = (n, r, i) => ({
		x: e.centreX[n] + r * t * e.normalX[n],
		y: e.centreY[n] + r * t * e.normalY[n],
		apex: i,
		sample: n,
		side: r
	});
	return Ea(e).flatMap(([t, r, i]) => {
		let a = Math.sign(e.curvature[r]);
		return [
			n(t, -a, !1),
			n(r, a, !0),
			n(i, -a, !1)
		];
	});
}
function Oa(e) {
	return {
		poles: Da(e),
		wind: L(e, 12).between(0, 2 * Math.PI)
	};
}
function ka(e, t, n) {
	let r = Math.max(Ta.size, Ta.leastPixels * n), i = Math.max(1, Ta.flagPixels * n / Ta.flag[0]), [a, o] = [Ta.flag[0] * i, Ta.flag[1] * i];
	e.save(), e.lineCap = "round", e.strokeStyle = Ta.shade, e.lineWidth = r * 1.4, e.beginPath();
	for (let n of t.poles) e.moveTo(n.x, n.y), e.lineTo(n.x + Ta.shadow * Math.SQRT1_2, n.y - Ta.shadow * Math.SQRT1_2);
	e.stroke();
	let [s, c] = [Math.cos(t.wind), Math.sin(t.wind)];
	for (let n of t.poles) {
		if (!n.apex) continue;
		let t = n.x + a * s, r = n.y + a * c, [i, l] = [-c * (o / 2), o / 2 * s];
		e.fillStyle = Ta.cloth, e.beginPath(), e.moveTo(n.x + i, n.y + l), e.lineTo(t, r), e.lineTo(n.x - i, n.y - l), e.closePath(), e.fill(), e.fillStyle = Ta.stripe, e.beginPath(), e.moveTo(n.x + .45 * a * s + .55 * i, n.y + .45 * a * c + .55 * l), e.lineTo(n.x + .6 * a * s + .4 * i, n.y + .6 * a * c + .4 * l), e.lineTo(n.x + .6 * a * s - .4 * i, n.y + .6 * a * c - .4 * l), e.lineTo(n.x + .45 * a * s - .55 * i, n.y + .45 * a * c - .55 * l), e.closePath(), e.fill();
	}
	let l = new Path2D(), u = new Path2D();
	for (let e of t.poles) l.moveTo(e.x + r, e.y), l.arc(e.x, e.y, r, 0, 2 * Math.PI), u.moveTo(e.x + r * .45, e.y), u.arc(e.x, e.y, r * .45, 0, 2 * Math.PI);
	e.fillStyle = Ta.pole, e.fill(l), e.strokeStyle = Ta.edge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(l), e.fillStyle = Ta.band, e.fill(u), e.restore();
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
function Aa(e) {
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
function ja(e, t, n) {
	let r = !1, i = e.points;
	for (let e = 0, a = i.length - 1; e < i.length; a = e++) {
		let [o, s] = i[e], [c, l] = i[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function Ma(e, t, n) {
	let r = e.points, i = (t % 1 + 1) % 1 * r.length, [a, o] = r[Math.floor(i) % r.length], [s, c] = r[(Math.floor(i) + 1) % r.length], l = i - Math.floor(i), u = a + (s - a) * l, d = o + (c - o) * l, f = Math.hypot(u - e.cx, d - e.cy);
	return [u + (u - e.cx) / f * n, d + (d - e.cy) / f * n];
}
function Na(e) {
	return e.points.reduce((t, [n, r], i) => {
		let [a, o] = e.points[(i + 1) % e.points.length];
		return t + Math.hypot(a - n, o - r);
	}, 0);
}
function Pa(e, t) {
	let n = L(e, 8), r = Math.round(Na(t) / V.treeEvery), [i, a] = V.treeOut;
	return Array.from({ length: r }, () => {
		let e = i + (a - i) * n.nextFloat() ** 1.6, [r, o] = Ma(t, n.nextFloat(), e);
		return {
			x: r,
			y: o,
			r: n.between(V.treeRadius[0], V.treeRadius[1]),
			angle: n.between(0, Math.PI)
		};
	});
}
function Fa(e, t) {
	let n = L(e, 9), r = Math.round(Na(t) / V.rockEvery), i = [];
	for (let a = 0; a < r; a++) {
		let r = n.nextFloat(), a = 1 + n.below(3);
		for (let o = 0; o < a; o++) {
			let [a, o] = Ma(t, r + n.between(-.004, .004), n.between(-V.rockSpread, V.rockSpread));
			Math.abs(De(e, a, o).offset) < e.width / 2 + V.hutClear || i.push({
				x: a,
				y: o,
				r: n.between(V.rockRadius[0], V.rockRadius[1]),
				angle: n.between(0, Math.PI)
			});
		}
	}
	return i;
}
function Ia(e, t) {
	let n, r = 0;
	return t.points.forEach(([i, a]) => {
		let o = Math.abs(De(e, i, a).offset) - e.width / 2 - V.hutClear;
		o <= r || (r = o, n = {
			x: i,
			y: a,
			angle: Math.atan2(t.cy - a, t.cx - i),
			length: Math.min(V.jettyReach, o)
		});
	}), n !== void 0 && n.length >= 4 ? n : void 0;
}
function La(e, t) {
	let n = L(e, 10), r = t.points.map(([e]) => e), i = t.points.map(([, e]) => e), a = [];
	for (let o = 0; o < 400 && a.length < V.huts; o++) {
		let o = n.between(Math.min(...r), Math.max(...r)), s = n.between(Math.min(...i), Math.max(...i));
		ja(t, o, s) && (Math.abs(De(e, o, s).offset) < e.width / 2 + V.hutClear || a.some((e) => Math.hypot(e.x - o, e.y - s) < V.hutApart) || a.push({
			x: o,
			y: s,
			r: n.between(V.hutSize[0], V.hutSize[1]),
			angle: n.between(0, Math.PI)
		}));
	}
	return a;
}
function Ra(e, t, n, r, i, a) {
	for (let o = 0; o <= 2 * a; o++) {
		let s = i + o * Math.PI / a, c = o % 2 == 0 ? r : r * .62;
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function za(e, t, n, r, i, a) {
	for (let o = 0; o <= a; o++) {
		let s = i + o * 2 * Math.PI / a, c = r * (.75 + .25 * Math.sin(3 * s + i * 5));
		o === 0 ? e.moveTo(t + c * Math.cos(s), n + c * Math.sin(s)) : e.lineTo(t + c * Math.cos(s), n + c * Math.sin(s));
	}
	e.closePath();
}
function Ba(e) {
	let t = Aa(e), n = new Path2D();
	t.points.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t)), n.closePath();
	let r = new Path2D(), i = 5e3;
	r.rect(t.cx - i, t.cy - i, 2 * i, 2 * i), r.addPath(n);
	let a = new Path2D(), o = [new Path2D(), new Path2D()], s = new Path2D();
	for (let n of Pa(e, t).sort((e, t) => t.y - e.y)) {
		let e = V.fall * n.r;
		a.moveTo(n.x + e + n.r, n.y - e), a.ellipse(n.x + e, n.y - e, n.r * 1.05, n.r * .85, -Math.PI / 4, 0, 2 * Math.PI), Ra(o[0], n.x, n.y, n.r, n.angle, 9), Ra(o[1], n.x - .12 * n.r, n.y + .12 * n.r, n.r * .62, n.angle + .3, 7), Ra(s, n.x - .28 * n.r, n.y + .28 * n.r, n.r * .34, n.angle, 5);
	}
	let c = new Path2D(), l = new Path2D();
	for (let n of Fa(e, t)) {
		let e = V.fall * n.r * .6;
		a.moveTo(n.x + e + n.r, n.y - e), a.arc(n.x + e, n.y - e, n.r, 0, 2 * Math.PI), za(c, n.x, n.y, n.r, n.angle, 7), za(l, n.x - .22 * n.r, n.y + .22 * n.r, n.r * .55, n.angle, 6);
	}
	return {
		land: r,
		line: n,
		shadows: a,
		needles: o,
		treeSnow: s,
		rocks: c,
		rockSnow: l,
		jetty: Ia(e, t),
		huts: La(e, t)
	};
}
function Va(e, t, n) {
	let r = V.jettyWidth;
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-1.6, -r / 2 - .4, t.length + 2, r), e.fillStyle = V.plank, e.fillRect(-2, -r / 2, t.length + 2, r), e.strokeStyle = V.plankLine, e.lineWidth = Math.max(.05, .7 * n), e.beginPath();
	for (let n = -1.5; n < t.length; n += .5) e.moveTo(n, -r / 2), e.lineTo(n, r / 2);
	e.stroke(), e.fillStyle = "#3d2c1d";
	for (let n of [t.length - .3, t.length / 2]) for (let t of [-1, 1]) e.fillRect(n - .18, r / 2 * t - .18, .36, .36);
	e.restore();
}
function Ha(e, t) {
	let [n, r] = [t.r, t.r * .75];
	e.save(), e.translate(t.x, t.y), e.fillStyle = V.hole, e.beginPath(), e.arc(Math.cos(t.angle) * n * .95, Math.sin(t.angle) * n * .95, .35, 0, 2 * Math.PI), e.fill(), e.rotate(t.angle), e.fillStyle = V.shadow, e.fillRect(-n / 2 + .5, -r / 2 - .5, n, r), e.fillStyle = V.roof[0], e.fillRect(-n / 2, 0, n, r / 2), e.fillStyle = V.roof[1], e.fillRect(-n / 2, -r / 2, n, r / 2), e.fillStyle = V.treeSnow, e.fillRect(-n / 2, -.12, n, .24), e.restore();
}
function Ua(e, t, n) {
	e.fillStyle = V.land, e.fill(t.land, "evenodd"), e.strokeStyle = V.line, e.lineWidth = Math.max(V.lineWidth, n), e.lineJoin = "round", e.stroke(t.line), e.fillStyle = V.shadow, e.fill(t.shadows), e.fillStyle = V.rock, e.fill(t.rocks), e.fillStyle = V.rockSnow, e.fill(t.rockSnow), e.fillStyle = V.needles[0], e.fill(t.needles[0]), e.fillStyle = V.needles[1], e.fill(t.needles[1]), e.fillStyle = V.treeSnow, e.fill(t.treeSnow), t.jetty !== void 0 && Va(e, t.jetty, n);
	for (let n of t.huts) Ha(e, n);
}
// src/drift/ice/depth.ts
var Wa = {
	stops: [
		[0, "rgba(24, 76, 120, 0.45)"],
		[.55, "rgba(40, 96, 140, 0.22)"],
		[.82, "rgba(255, 255, 255, 0)"],
		[1, "rgba(255, 255, 255, 0.28)"]
	],
	margin: 10
};
function Ga(e) {
	let t = e.centreX.length, n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e.centreX[i] / t, r += e.centreY[i] / t;
	let i = 0;
	for (let a = 0; a < t; a++) i = Math.max(i, Math.hypot(e.centreX[a] - n, e.centreY[a] - r));
	return {
		cx: n,
		cy: r,
		reach: i + e.width / 2 + Wa.margin
	};
}
function Ka(e) {
	return {
		...Ga(e),
		road: sa(e, -e.width / 2, e.width / 2)
	};
}
function qa(e, t) {
	let n = e.createRadialGradient(t.cx, t.cy, 0, t.cx, t.cy, t.reach);
	for (let [e, t] of Wa.stops) n.addColorStop(e, t);
	e.save(), e.fillStyle = n, e.fill(t.road, "evenodd"), e.restore();
}
// src/drift/ice/lake.ts
var Ja = {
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
function Ya(e) {
	let t = L(e, 1), n = e.width / 2, r = Math.round(e.length / Ja.patchEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(-n * .6, n * .6), a = t.between(Ja.patchLength[0], Ja.patchLength[1]), o = t.between(Ja.patchWidth[0], Ja.patchWidth[1]);
		return Array.from({ length: Ja.lobes }, () => {
			let n = t.between(-a, a) * .5, [s, c] = R(e, r + n, i + t.between(-o, o) * .4);
			return {
				x: s,
				y: c,
				rx: a * t.between(.5, .9),
				ry: o * t.between(.6, 1),
				angle: aa(e, r + n)
			};
		});
	}).flat();
}
function Xa(e) {
	let t = L(e, 2), n = e.width / 2, r = Math.round(e.length / Ja.sheenEvery);
	return Array.from({ length: r }, () => {
		let r = t.between(0, e.length), i = t.between(Ja.sheenWidth[0], Ja.sheenWidth[1]);
		return {
			from: r,
			to: r + t.between(Ja.sheenLength[0], Ja.sheenLength[1]),
			offset: t.between(-(n - i), n - i),
			width: i
		};
	});
}
function Za(e) {
	let t = sa(e, -e.width / 2, e.width / 2), n = Ya(e);
	return {
		road: t,
		rings: Ja.rings.map((e) => {
			let t = new Path2D();
			for (let r of n) {
				let [n, i] = [r.rx * e, r.ry * e];
				t.moveTo(r.x + n * Math.cos(r.angle), r.y + n * Math.sin(r.angle)), t.ellipse(r.x, r.y, n, i, r.angle, 0, 2 * Math.PI);
			}
			return t;
		}),
		sheen: Xa(e).map((t) => {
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
function Qa(e, t) {
	e.save(), e.fillStyle = Ja.colour, e.fill(t.road, "evenodd"), e.clip(t.road, "evenodd"), e.fillStyle = Ja.patch;
	for (let n of t.rings) e.fill(n);
	e.strokeStyle = Ja.sheen, e.lineCap = "round", e.lineJoin = "round";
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
function $a(e, t) {
	let n = e.length, r = Math.ceil(3 * t), i = Array.from({ length: 2 * r + 1 }, (e, n) => Math.exp(-((n - r) ** 2) / (2 * t * t))), a = i.reduce((e, t) => e + t, 0), o = new Float64Array(n);
	for (let t = 0; t < n; t++) {
		let s = 0;
		for (let a = -r; a <= r; a++) s += i[a + r] * e[((t + a) % n + n) % n];
		o[t] = s / a;
	}
	return o;
}
function eo(e) {
	let t = e.length / e.centreX.length, n = $a(e.curvature, H.smooth[0] / t), r = e.width / 2 - H.edge;
	return $a(n.map((e) => Math.max(-r, Math.min(r, H.gain * e))), H.smooth[1] / t);
}
function to(e, t, n, r, i) {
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
function no(e) {
	let t = L(e, 30), n = [];
	for (let r = t.between(0, H.patchEvery); r < e.length; r += H.patchEvery) {
		let i = r + t.between(-10, 10), a = t.between(H.patchLength[0], H.patchLength[1]), o = t.between(H.patchWidth[0], H.patchWidth[1]), s = e.width / 2 - o / 2 - .5;
		n.push(to(e, i, t.between(-s, s), a, o));
	}
	return n;
}
function ro(e, t = !1) {
	let n = [];
	for (let r = 0; r < H.slots; r++) {
		let i = e.length - (r + 1) * H.slotGap;
		(t || !ot(e, i) && !ot(e, i - H.slotDepth)) && n.push([i, (r % 2 == 0 ? 1 : -1) * (e.width / 4)]);
	}
	return n;
}
function io(e) {
	let t = e.centreX.length, n = eo(e), r = new Path2D();
	for (let i = 0; i <= (e.finish > 0 ? t - 1 : t); i++) {
		let a = i % t, o = e.centreX[a] + n[a] * e.normalX[a], s = e.centreY[a] + n[a] * e.normalY[a];
		i === 0 ? r.moveTo(o, s) : r.lineTo(o, s);
	}
	let i = new Path2D();
	for (let t of no(e)) {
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
	for (let [t, n] of ro(e)) {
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
function ao(e, t, n) {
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
function oo(e) {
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
function so(e) {
	return oo(e).some((e) => !e.open);
}
function co(e, t, n, r, i) {
	let a = e.centreX.length, o = (n + t.below(r)) % a, s = t.between(-(e.width / 2 - i), e.width / 2 - i);
	return [e.centreX[o] + s * e.normalX[o], e.centreY[o] + s * e.normalY[o]];
}
function lo(e) {
	let t = L(e, 40), n = e.length / e.centreX.length, r = e.centreX.length, i = [[], []], a = [[], []], o = [];
	for (let { first: s, count: c, open: l } of oo(e)) {
		let u = c * n * e.width;
		for (let n = 0; n < u / U.blotchArea; n++) {
			let r = t.between(U.blotchRadius[0], U.blotchRadius[1]), [a, o] = co(e, t, s, c, r);
			i[n % 2].push({
				x: a,
				y: o,
				r
			});
		}
		for (let n = 0; n < u / U.stoneArea; n++) {
			let r = t.between(U.stoneRadius[0], U.stoneRadius[1]), [i, o] = co(e, t, s, c, .3);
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
function uo(e) {
	let t = new Path2D();
	for (let { x: n, y: r, r: i } of e) t.moveTo(n + i, r), t.arc(n, r, i, 0, 2 * Math.PI);
	return t;
}
function fo(e) {
	let t = e.centreX.length, n = e.length / t, r = eo(e), i = new Path2D(), a = Array.from({ length: U.fadeSteps }, () => new Path2D()), o = (n) => [e.centreX[n % t], e.centreY[n % t]];
	for (let { first: s, count: c, open: l } of oo(e)) {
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
	let { blotches: s, stones: c, clods: l } = lo(e);
	return {
		ruts: i,
		blotches: [uo(s[0]), uo(s[1])],
		stones: [uo(c[0]), uo(c[1])],
		clods: uo(l),
		fades: a
	};
}
function po(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineWidth = t.width;
	let [r, i, a] = U.fadeColour;
	e.strokeStyle = `rgba(${r}, ${i}, ${a}, 0.15)`;
	for (let t of n.fades) e.stroke(t);
	e.fillStyle = U.light, e.fill(n.blotches[0]), e.fillStyle = U.dark, e.fill(n.blotches[1]), e.lineCap = "round", e.lineJoin = "round", e.strokeStyle = U.rutColour, e.lineWidth = U.rut, e.stroke(n.ruts), e.fillStyle = U.stone, e.fill(n.stones[0]), e.fillStyle = U.stoneDark, e.fill(n.stones[1]), e.fillStyle = `rgba(${r}, ${i}, ${a}, 0.85)`, e.fill(n.clods), e.restore();
}
// src/drift/road/grass.ts
var mo = {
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
function ho(e) {
	let [t, n, r, i] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let a = 0; a < e.centreX.length; a++) t = Math.min(t, e.centreX[a]), n = Math.max(n, e.centreX[a]), r = Math.min(r, e.centreY[a]), i = Math.max(i, e.centreY[a]);
	return {
		minX: t - mo.margin,
		maxX: n + mo.margin,
		minY: r - mo.margin,
		maxY: i + mo.margin
	};
}
function go(e) {
	let t = L(e, 21), n = ho(e), r = Math.round((n.maxX - n.minX) * (n.maxY - n.minY) / mo.patchArea);
	return Array.from({ length: r }, () => ({
		x: t.between(n.minX, n.maxX),
		y: t.between(n.minY, n.maxY),
		r: t.between(mo.patchRadius[0], mo.patchRadius[1])
	}));
}
function _o(e) {
	let t = e.centreX.length, n = e.length / t, r = L(e, 22);
	return Ea(e).map(([i, a, o]) => {
		let s = -Math.sign(e.curvature[a]), c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(mo.wearRun / n), u = r.between(mo.wear[0], mo.wear[1]), d = r.between(0, 2 * Math.PI), f = [];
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
function vo(e) {
	let t = ho(e), n = new Path2D(), r = L(e, 20).between(0, Math.PI), [i, a] = [Math.cos(r), Math.sin(r)], [o, s] = [(t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2], c = Math.hypot(t.maxX - t.minX, t.maxY - t.minY) / 2;
	for (let t = -c; !so(e) && t < c; t += 2 * mo.stripe) {
		let e = [
			[o + t * -a - c * i, s + t * i - c * a],
			[o + t * -a + c * i, s + t * i + c * a],
			[o + (t + mo.stripe) * -a + c * i, s + (t + mo.stripe) * i + c * a],
			[o + (t + mo.stripe) * -a - c * i, s + (t + mo.stripe) * i - c * a]
		];
		n.moveTo(e[0][0], e[0][1]);
		for (let [t, r] of e.slice(1)) n.lineTo(t, r);
		n.closePath();
	}
	let l = new Path2D(), u = e.width / 2;
	for (let t of _o(e)) {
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
		patches: go(e),
		worn: l,
		box: t
	};
}
function yo(e, t) {
	e.fillStyle = mo.light, e.fill(t.stripes), e.fillStyle = mo.patch;
	for (let n of [1, .6]) {
		e.beginPath();
		for (let r of t.patches) e.moveTo(r.x + n * r.r, r.y), e.arc(r.x, r.y, n * r.r, 0, 2 * Math.PI);
		e.fill();
	}
	e.fillStyle = mo.worn, e.fill(t.worn);
}
// src/drift/road/shadows.ts
var bo = {
	dir: [Math.SQRT1_2, -Math.SQRT1_2],
	colour: "rgba(6, 12, 8, 0.14)",
	passes: [[.22, 1], [-.08, .75]]
};
function xo(e, t, n, r = !1) {
	e.fillStyle = bo.colour;
	for (let [i, a] of bo.passes) {
		e.beginPath();
		for (let { x: o, y: s, r: c } of t) {
			let t = a * (r ? n : n * c), [l, u] = [o + t * bo.dir[0], s + t * bo.dir[1]], d = Math.max(.05, c + i);
			e.moveTo(l + d, u), e.arc(l, u, d, 0, 2 * Math.PI);
		}
		e.fill();
	}
}
function So(e, t, n) {
	e.fillStyle = bo.colour;
	for (let [r, i] of bo.passes) {
		e.beginPath();
		for (let { x: a, y: o, angle: s, length: c, width: l } of t) {
			let [t, u] = [a + i * n * bo.dir[0], o + i * n * bo.dir[1]], [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [c / 2 + r, Math.max(.05, l / 2 + r)];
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
function Co(e) {
	let t = e.centreX.length, n = e.length / t, r = new Uint8Array(t), i = Math.round(W.bendClear / n);
	for (let [n, , a] of Ea(e)) {
		let e = a < n ? a + t : a;
		for (let a = n - i; a <= e + i; a++) r[(a % t + t) % t] = 1;
	}
	let a = -(Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1), o = Math.max(1, Math.round(W.postEvery / n)), s = [], c = [];
	for (let n = 0; n <= t; n += o) {
		let i = Fo(e, n, a * (e.width / 2 + W.fenceOut));
		n < t && r[n % t] === 0 && Po(e, i, W.fenceClear) ? c.push(i) : (c.length > 2 && s.push(c), c = []);
	}
	return s;
}
function wo(e, t) {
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
		[...zo(o), [o.x, o.y]].every((t) => Po(e, t, 3.5)) && (n = o);
	}
	return {
		barn: t,
		tractor: n,
		fences: Co(e)
	};
}
function To(e) {
	return {
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: e.length,
		width: e.depth
	};
}
function Eo(e, t) {
	t.barn !== void 0 && So(e, [To(t.barn)], W.shade.barn), t.tractor !== void 0 && So(e, [To(t.tractor)], W.shade.tractor), So(e, t.fences.flat().map(([e, t]) => ({
		x: e,
		y: t,
		angle: 0,
		length: W.post,
		width: W.post
	})), W.shade.fence);
}
function Do(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Oo(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = W.wood, e.lineWidth = Math.max(W.rail, n), e.beginPath();
	for (let n of t.fences) n.forEach(([t, n], r) => r === 0 ? e.moveTo(t, n) : e.lineTo(t, n));
	e.stroke(), e.fillStyle = W.wood;
	for (let [n, r] of t.fences.flat()) e.fillRect(n - W.post / 2, r - W.post / 2, W.post, W.post);
	let r = t.barn;
	r !== void 0 && Do(e, r, () => {
		let [t, i] = [r.length / 2, r.depth / 2];
		e.fillStyle = W.roof[0], e.fillRect(-t, -i, r.length, i), e.fillStyle = W.roof[1], e.fillRect(-t, 0, r.length, i), e.strokeStyle = W.ridge, e.lineWidth = Math.max(.15, n), e.beginPath(), e.moveTo(-t, 0), e.lineTo(t, 0), e.stroke(), e.strokeRect(-t, -i, r.length, r.depth), e.fillStyle = W.door, e.fillRect(t - .4, -i * .6, .6, i * 1.2);
	});
	let i = t.tractor;
	i !== void 0 && Do(e, i, () => {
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
function ko(e, t, n) {
	let [r, i] = [Math.cos(e.angle), Math.sin(e.angle)], a = (-e.depth / 2 + n) * e.facing;
	return [e.x + t * r - a * i, e.y + t * i + a * r];
}
function Ao(e, t, n = []) {
	let r = L(e, 120), i = [];
	for (let e = -t.length / 2 + .5; e < t.length / 2 - .5; e += G.personEvery * r.between(.6, 1.4)) {
		if (r.nextFloat() < .2) continue;
		let [n, a] = ko(t, e, r.between(.8, 1.6));
		i.push({
			x: n,
			y: a,
			coat: r.below(G.coats.length)
		});
	}
	let a = [], [o, s] = G.car;
	for (let e = -t.length / 2 + s / 2; e < t.length / 2 - s / 2; e += s + G.carGap) {
		if (r.nextFloat() < .25) continue;
		let [n, i] = ko(t, e, G.hedgeAt + G.hedge + .5 + o / 2);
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
		let a = (Math.round(r / (e.length / c)) % c + c) % c, [o, s] = Fo(e, a, i * (e.width / 2 + G.hutOut + G.hut[1] / 2)), u = {
			x: o,
			y: s,
			length: G.hut[0],
			depth: G.hut[1],
			angle: Math.atan2(e.tangentY[a], e.tangentX[a]),
			facing: i
		}, d = [...zo(u), [o, s]], f = d.every((t) => Po(e, t, 3.5)), p = [t, ...n].every((e) => !d.some(([t, n]) => Ro(e, t, n, 1)));
		f && p && (l = u);
	}
	return {
		area: t,
		people: i,
		cars: a,
		hut: l
	};
}
function jo(e, t) {
	let [n, r] = ko(t.area, 0, G.hedgeAt + G.hedge / 2);
	So(e, [{
		x: n,
		y: r,
		angle: t.area.angle,
		length: t.area.length,
		width: G.hedge
	}], G.shade.hedge);
	let [i, a] = G.car;
	if (So(e, t.cars.map((e) => ({
		x: e.x,
		y: e.y,
		angle: e.angle,
		length: i,
		width: a
	})), G.shade.car), xo(e, t.people.map((e) => ({
		x: e.x,
		y: e.y,
		r: G.person
	})), G.shade.person, !0), t.hut !== void 0) {
		let n = t.hut;
		So(e, [{
			x: n.x,
			y: n.y,
			angle: n.angle,
			length: n.length,
			width: n.depth
		}], G.shade.hut);
	}
}
function Mo(e, t, n) {
	e.save();
	let [r, i] = G.car;
	for (let n of t.cars) e.save(), e.translate(n.x, n.y), e.rotate(n.angle), e.fillStyle = G.paint[n.paint], e.fillRect(-r / 2, -i / 2, r, i), e.fillStyle = G.glass, e.fillRect(-r * .1, -i * .4, r * .35, i * .8), e.restore();
	let a = new Path2D(), o = new Path2D();
	for (let e = -t.area.length / 2 + G.hedge / 2; e <= t.area.length / 2 - G.hedge / 2; e += G.hedge * .6) {
		let [n, r] = ko(t.area, e, G.hedgeAt + G.hedge / 2);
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
function No(e, t, n) {
	let r = 1e400;
	for (let i = 0; i < e.centreX.length; i++) {
		let a = t - e.centreX[i], o = n - e.centreY[i];
		r = Math.min(r, a * a + o * o);
	}
	return Math.sqrt(r);
}
function Po(e, [t, n], r) {
	return No(e, t, n) >= e.width / 2 + r;
}
function Fo(e, t, n) {
	let r = e.centreX.length, i = (t % r + r) % r;
	return [e.centreX[i] + n * e.normalX[i], e.centreY[i] + n * e.normalY[i]];
}
function Io(e, t = !1) {
	let n = e.centreX.length, r = e.length / n, i = [], a = [];
	for (let [o, s, c] of Ea(e)) {
		let l = -Math.sign(e.curvature[s]), u = c < o ? c + n : c, d = Math.abs(e.curvature[s]) > 1 / K.tight, f = e.width / 2 + (d ? K.wallOut : K.baleOut), p = d ? K.wallEvery : K.bale[0] + K.baleGap, m = o + Math.round((u - o) / 3), h = (u - m) * r;
		for (let o = 0; o <= h; o += p) {
			let s = m + Math.round(o / r), [c, u] = Fo(e, s, l * f);
			if (!Po(e, [c, u], K.clear)) continue;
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
				let [t, n] = Fo(e, s, l * (f + K.bale[1] + K.baleGap));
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
			let [_, v] = Fo(e, s, l * (f + K.tyre * 1.75)), [y, b] = [e.tangentX[h] * K.wallEvery * .5, e.tangentY[h] * K.wallEvery * .5];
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
function Lo(e, t, n = K.treeArea) {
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
		Po(e, [d, f], K.treeClear + u) && (t.some((e) => Ro(e, d, f, u + 1)) || l.push({
			x: d,
			y: f,
			r: u,
			shade: p
		}));
	}
	return l;
}
function Ro(e, t, n, r) {
	let [i, a] = [t - e.x, n - e.y], [o, s] = [Math.cos(e.angle), Math.sin(e.angle)];
	return Math.abs(i * o + a * s) < e.length / 2 + r && Math.abs(-i * s + a * o) < e.depth / 2 + r;
}
function zo(e) {
	let [t, n] = [Math.cos(e.angle), Math.sin(e.angle)], [r, i] = [e.length / 2, e.depth / 2];
	return [
		[-r, -i],
		[r, -i],
		[r, i],
		[-r, i]
	].map(([r, i]) => [e.x + r * t - i * n, e.y + r * n + i * t]);
}
function Bo(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.sign(e.curvature.reduce((e, t) => e + t, 0)) || 1, i = (i, a, o) => {
		for (let s of [r, -r]) for (let r of [
			0,
			12,
			-12,
			24,
			-24
		]) {
			let c = Math.round((a + r) / n), l = (c % t + t) % t, [u, d] = Fo(e, c, s * (e.width / 2 + K.buildingOut + i[1] / 2)), f = Math.atan2(e.tangentY[l], e.tangentX[l]), p = {
				x: u,
				y: d,
				length: i[0],
				depth: i[1],
				angle: f,
				facing: s
			}, m = [...zo(p), [u, d]].every((t) => Po(e, t, K.clear)), h = o === void 0 || !zo(p).some(([e, t]) => Ro(o, e, t, 2));
			if (m && h) return p;
		}
	}, a = i(K.stand, K.stand[0] / 2 + 4, void 0);
	return {
		stand: a,
		pits: i(K.pits, -K.pits[0] / 2 - 4, a)
	};
}
function Vo(e, t = !1) {
	let n = so(e), { tyres: r, bales: i } = Io(e, n), { stand: a, pits: o } = Bo(e), s = n ? wo(e, o) : void 0, c = [o, s?.tractor].filter((e) => e !== void 0), l = n && a !== void 0 ? Ao(e, a, c) : void 0;
	return {
		tyres: r,
		bales: i,
		trees: Lo(e, [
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
function Ho(e, t, n) {
	e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(1, t.facing), n(), e.restore();
}
function Uo(e, t) {
	Ho(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.roof, e.fillRect(-n, -r, t.length, t.depth);
		for (let i = 0; i < 6; i++) e.fillStyle = K.seats[i % 2], e.fillRect(-n + .4, -r + .3 + i * (t.depth * .55 / 6), t.length - .8, t.depth * .55 / 6 - .15);
		e.fillStyle = K.roof, e.fillRect(-n, -r + t.depth * .6, t.length, t.depth * .4), e.strokeStyle = K.roofLine, e.lineWidth = .15;
		for (let i = -n + 2; i < n; i += 2) e.beginPath(), e.moveTo(i, -r + t.depth * .6), e.lineTo(i, r), e.stroke();
		e.strokeRect(-n, -r, t.length, t.depth);
	});
}
function Wo(e, t) {
	Ho(e, t, () => {
		let [n, r] = [t.length / 2, t.depth / 2];
		e.fillStyle = K.pitRoof, e.fillRect(-n, -r, t.length, t.depth), e.fillStyle = K.door;
		let i = t.length / 5;
		for (let t = 0; t < 5; t++) e.fillRect(-n + t * i + .5, -r - .2, i - 1, .7);
		e.strokeStyle = K.roofLine, e.lineWidth = .15, e.strokeRect(-n, -r, t.length, t.depth), e.beginPath(), e.moveTo(-n, 0), e.lineTo(n, 0), e.stroke();
	});
}
function Go(e, t, n) {
	e.save();
	let [r, i] = K.bale;
	xo(e, t.tyres.map(({ x: e, y: t }) => ({
		x: e,
		y: t,
		r: K.tyre
	})), K.shade.tyre, !0), So(e, t.bales.map(({ x: e, y: t, angle: n }) => ({
		x: e,
		y: t,
		angle: n,
		length: r,
		width: i
	})), K.shade.bale);
	for (let [n, r] of [[t.stand, K.shade.stand], [t.pits, K.shade.pits]]) n !== void 0 && So(e, [{
		x: n.x,
		y: n.y,
		angle: n.angle,
		length: n.length,
		width: n.depth
	}], r);
	t.farm !== void 0 && Eo(e, t.farm), t.crowd !== void 0 && jo(e, t.crowd), xo(e, t.trees, K.shade.tree);
	let a = new Path2D(), o = new Path2D();
	for (let { x: e, y: n } of t.tyres) a.moveTo(e + K.tyre, n), a.arc(e, n, K.tyre, 0, 2 * Math.PI), o.moveTo(e + K.tyre * .45, n), o.arc(e, n, K.tyre * .45, 0, 2 * Math.PI);
	e.fillStyle = K.rubber, e.fill(a), e.fillStyle = K.tyreInner, e.fill(o);
	let [s, c] = K.bale;
	e.fillStyle = K.straw, e.strokeStyle = K.strawLine, e.lineWidth = Math.max(.08, n);
	for (let { x: n, y: r, angle: i } of t.bales) e.save(), e.translate(n, r), e.rotate(i), e.fillRect(-s / 2, -c / 2, s, c), e.strokeRect(-s / 2, -c / 2, s, c), e.restore();
	t.stand !== void 0 && Uo(e, t.stand), t.pits !== void 0 && Wo(e, t.pits), t.farm !== void 0 && Oo(e, t.farm, n), t.crowd !== void 0 && Mo(e, t.crowd, n), K.leaves.forEach((n, r) => {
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
var Ko = {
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
function qo(e) {
	let t = e.centreX.length, n = e.length / t, r = [];
	for (let [i, a, o] of Ea(e)) {
		let s = 1 / Math.abs(e.curvature[a]);
		if (s < Ko.radius[0] || s > Ko.radius[1]) continue;
		let c = a < i ? a + t : a, l = (o < i ? o + t : o) + Math.round(Ko.run / n), u = [];
		for (let e = c; e <= l; e++) {
			let n = (e - c) / Math.max(1, l - c);
			u.push([e % t, Ko.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		r.push({
			side: -Math.sign(e.curvature[a]),
			samples: u
		});
	}
	return r;
}
function Jo(e, t, n) {
	return [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
}
function Yo(e) {
	if (so(e)) return;
	let t = L(e, 60), n = e.width / 2 + Ko.gap, r = new Path2D(), i = [new Path2D(), new Path2D()];
	for (let { side: a, samples: o } of qo(e)) {
		o.forEach(([t, i], o) => {
			let s = Jo(e, t, a * (n + i));
			o === 0 ? r.moveTo(...s) : r.lineTo(...s);
		});
		for (let t = o.length - 1; t >= 0; t--) r.lineTo(...Jo(e, o[t][0], a * n));
		r.closePath();
		let s = e.length / e.centreX.length;
		for (let [r, c] of o) for (let o = 0; o < c * s / Ko.pebbleArea; o++) {
			let [o, l] = Jo(e, r, a * (n + t.between(0, c))), u = t.between(-s / 2, s / 2), d = t.between(Ko.pebble[0], Ko.pebble[1]), f = i[t.below(2)], [p, m] = [o + u * e.tangentX[r], l + u * e.tangentY[r]];
			f.moveTo(p + d, m), f.arc(p, m, d, 0, 2 * Math.PI);
		}
	}
	return {
		gravel: r,
		pebbles: i
	};
}
function Xo(e, t, n) {
	e.fillStyle = Ko.gravel, e.fill(t.gravel), e.strokeStyle = Ko.rim, e.lineWidth = Math.max(.12, n), e.stroke(t.gravel), e.fillStyle = Ko.pebbles[0], e.fill(t.pebbles[0]), e.fillStyle = Ko.pebbles[1], e.fill(t.pebbles[1]);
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
function Zo(e) {
	let t = e.centreX.length, n = e.length / t, r = Ea(e), i = [];
	return r.forEach(([a, o], s) => {
		if (Math.abs(e.curvature[o]) < 1 / q.tight) return;
		let c = ((a - r[(s - 1 + r.length) % r.length][2]) % t + t) % t * n;
		if (r.length > 1 && c < q.run) return;
		let l = -Math.sign(e.curvature[o]);
		q.at.forEach((r, o) => {
			let s = ((a - Math.round(r / n)) % t + t) % t, c = l * (e.width / 2 + q.out), u = e.centreX[s] + c * e.normalX[s], d = e.centreY[s] + c * e.normalY[s];
			No(e, u, d) < e.width / 2 + q.out - .5 || i.push({
				x: u,
				y: d,
				angle: Math.atan2(e.tangentY[s], e.tangentX[s]),
				bars: q.at.length - o
			});
		});
	}), i;
}
function Qo(e) {
	let t = Math.round(q.ahead / (e.length / e.centreX.length));
	return {
		x: e.centreX[t],
		y: e.centreY[t],
		angle: Math.atan2(e.tangentY[t], e.tangentX[t]),
		half: e.width / 2 + q.post
	};
}
function $o(e) {
	return {
		gantry: Qo(e),
		boards: Zo(e),
		country: so(e)
	};
}
function es(e, t, n) {
	let r = Math.max(1, q.leastPixels * n / q.board[0]), [i, a] = [q.board[0] * r, q.board[1] * r];
	e.save(), So(e, t.boards.map((e) => ({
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
	So(e, [{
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
function ts(e, t, n, r) {
	if (t.country) {
		ns(e, t.gantry, n);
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
function ns(e, { x: t, y: n, angle: r, half: i }, a) {
	e.save(), e.translate(t, n), e.rotate(r), e.lineWidth = Math.max(.05, a), e.fillStyle = q.cloth, e.fillRect(-q.beam / 2 - q.banner, -i * .75, q.banner, 1.5 * i), e.fillStyle = q.stripe, e.fillRect(-q.beam / 2 - q.banner * .65, -i * .75, q.banner * .3, 1.5 * i), e.fillStyle = q.timber, e.fillRect(-q.beam / 2, -i, q.beam, 2 * i), e.strokeStyle = q.grain, e.beginPath();
	for (let t of [-.2, .15]) e.moveTo(t * q.beam, -i), e.lineTo(t * q.beam, i);
	e.stroke(), e.fillStyle = q.timber;
	for (let t of [-1, 1]) e.beginPath(), e.arc(0, t * i, q.log, 0, 2 * Math.PI), e.fill(), e.stroke();
	e.restore();
}
// src/drift/road/puddles.ts
var rs = {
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
function is(e, t = rs.every) {
	let n = L(e, 70), r = [];
	for (let i = n.between(0, t); i < e.length; i += t) {
		let t = i + n.between(-5, 5), a = n.between(rs.length[0], rs.length[1]) / 2, o = n.between(rs.width[0], rs.width[1]) / 2, s = e.width / 2 - o - .3, c = n.nextFloat() < .5 ? -1 : 1, [l, u] = R(e, t, n.nextFloat() < rs.nearEdge ? c * n.between(s - 1.2, s) : n.between(-s, s)), d = e.centreX.length, f = (Math.round(t / e.length * d) % d + d) % d;
		r.push({
			x: l,
			y: u,
			rx: a,
			ry: o,
			angle: Math.atan2(e.tangentY[f], e.tangentX[f]),
			dirt: ot(e, t)
		});
	}
	return r;
}
function as(e) {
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
function os(e) {
	return so(e) ? is(e, rs.countryEvery).filter((e, t) => t % rs.dryShare === 0) : [];
}
function ss(e) {
	let t = so(e);
	return {
		wet: as(is(e, t ? rs.countryEvery : rs.every)),
		dry: t ? as(os(e)) : void 0,
		gloss: t
	};
}
function cs(e, t, n) {
	e.fillStyle = rs.water, e.fill(t.water), e.fillStyle = rs.mud, e.fill(t.mud), e.fillStyle = rs.sheen, e.fill(t.sheen), e.strokeStyle = rs.rim, e.lineWidth = Math.max(.06, .8 * n), e.stroke(t.water), e.stroke(t.mud);
}
function ls(e, t, n, r, i, a) {
	e.save(), a ? (e.lineJoin = "round", e.strokeStyle = rs.damp, e.lineWidth = n, e.stroke(t), r.gloss && (e.strokeStyle = rs.gloss, e.lineWidth = n * .55, e.stroke(t)), cs(e, r.wet, i)) : r.dry !== void 0 && cs(e, r.dry, i), e.restore();
}
// src/drift/road/berm.ts
var us = {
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
function ds(e) {
	let t = L(e, 80), n = [];
	for (let r of [-1, 1]) for (let i = 0; i < e.length; i += us.clodEvery) {
		let a = t.between(us.clodRadius[0], us.clodRadius[1]), o = e.width / 2 + t.between(.25, us.reach - .1), [s, c] = R(e, i + t.between(-.3, .3), r * o);
		n.push({
			x: s,
			y: c,
			r: a
		});
	}
	return n;
}
function fs(e) {
	if (!so(e)) return;
	let t = oa(e, e.width / 2, oa(e, -e.width / 2)), n = new Path2D();
	for (let { x: t, y: r, r: i } of ds(e)) n.moveTo(t + i, r), n.arc(t, r, i, 0, 2 * Math.PI);
	return {
		lips: t,
		clods: n
	};
}
function ps(e, t, n, r) {
	e.save(), e.lineJoin = "round", e.strokeStyle = us.fringeColour, e.lineWidth = n + 2 * (us.reach + us.fringe), e.stroke(t), e.strokeStyle = us.earth, e.lineWidth = n + 2 * us.reach, e.stroke(t), e.fillStyle = us.clod, e.fill(r.clods), e.restore();
}
function ms(e, t, n) {
	e.save(), e.lineJoin = "round", e.strokeStyle = us.lipColour, e.lineWidth = Math.max(us.lip, us.lipPixels * n), e.stroke(t.lips), e.restore();
}
// src/drift/road/banking.ts
var hs = {
	from: 1.6,
	reach: 2.8,
	run: 6,
	light: [-Math.SQRT1_2, Math.SQRT1_2],
	lit: "#8c7150",
	shade: "#4a3823",
	crest: "rgba(196, 168, 124, 0.7)"
};
function gs(e) {
	let t = e.centreX.length, n = e.length / t;
	return Ea(e).map(([r, i, a]) => {
		let o = (a < r ? a + t : a) + Math.round(hs.run / n), s = [];
		for (let e = r; e <= o; e++) {
			let n = (e - r) / Math.max(1, o - r);
			s.push([e % t, hs.reach * Math.sqrt(Math.max(0, 1 - (2 * n - 1) ** 2))]);
		}
		return {
			side: -Math.sign(e.curvature[i]),
			samples: s
		};
	});
}
function _s(e) {
	if (!so(e)) return;
	let t = new Path2D(), n = new Path2D(), r = new Path2D(), i = e.width / 2 + hs.from, a = (t, n) => [e.centreX[t] + n * e.normalX[t], e.centreY[t] + n * e.normalY[t]];
	for (let { side: o, samples: s } of gs(e)) {
		for (let r = 0; r + 1 < s.length; r++) {
			let [c, l] = s[r], [u, d] = s[r + 1], f = o * (e.normalX[c] * hs.light[0] + e.normalY[c] * hs.light[1]);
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
function vs(e, t, n) {
	e.save(), e.fillStyle = hs.lit, e.fill(t.lit), e.fillStyle = hs.shade, e.fill(t.shade), e.lineJoin = "round", e.strokeStyle = hs.crest, e.lineWidth = Math.max(.12, n), e.stroke(t.crest), e.restore();
}
// src/drift/road/ruts.ts
var ys = {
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
function bs(e, t) {
	let n = [], r = [];
	for (let i of t) ot(e, e.distance[i[0]]) ? r.push(i) : r.length > 0 && (n.push(r), r = []);
	return r.length > 1 && n.push(r), n.filter((e) => e.length > 1);
}
function xs(e) {
	let t = e.centreX.length, n = e.length / t, r = eo(e), i = e.width / 2 - ys.edge, a = (e) => Math.max(-i, Math.min(i, e)), o = [], s = [];
	for (let [i, c, l] of Ea(e)) {
		let u = -Math.sign(e.curvature[c]), d = c < i ? c + t : c, f = (l < i ? l + t : l) + Math.round(ys.run / n);
		for (let n = 1; n <= ys.fan; n++) for (let i of [-1, 1]) {
			let s = [];
			for (let e = d; e <= f; e++) {
				let o = (e - d) / Math.max(1, f - d), c = Math.sin(Math.PI * Math.min(1, o * 1.5) ** .8) * (o < 2 / 3 ? 1 : 1 - (o - 2 / 3) * 1.5);
				s.push([e % t, a(r[e % t] + i * ys.apart + u * n * ys.spread * Math.max(0, c))]);
			}
			o.push(...bs(e, s));
		}
		if (Math.abs(e.curvature[c]) < 1 / ys.tight) continue;
		let p = i - Math.round(ys.brake / n);
		for (let n of ys.brakeOffsets) {
			let o = [];
			for (let e = p; e <= i; e++) {
				let i = (e % t + t) % t;
				o.push([i, a(r[i] + n)]);
			}
			s.push(...bs(e, o));
		}
	}
	return {
		fans: o,
		brakes: s
	};
}
function Ss(e, t) {
	let n = new Path2D();
	for (let r of t) r.forEach(([t, r], i) => {
		let a = e.centreX[t] + r * e.normalX[t], o = e.centreY[t] + r * e.normalY[t];
		i === 0 ? n.moveTo(a, o) : n.lineTo(a, o);
	});
	return n;
}
function Cs(e) {
	if (e.dirt.length === 0) return;
	let { fans: t, brakes: n } = xs(e);
	return {
		fans: Ss(e, t),
		brakes: Ss(e, n)
	};
}
function ws(e, t) {
	e.save(), e.lineCap = "round", e.lineJoin = "round", e.lineWidth = ys.width, e.strokeStyle = ys.fanColour, e.stroke(t.fans), e.strokeStyle = ys.brakeColour, e.stroke(t.brakes), e.restore();
}
// src/drift/road/chalk.ts
var Ts = {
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
function Es(e) {
	let t = e.width / 2 - .3, n = [];
	for (let [t, r] of ro(e, !0)) {
		let i = t - Ts.slotDepth, [a, o] = [r + Ts.slotWidth / 2, r - Ts.slotWidth / 2];
		n.push([
			R(e, i, a),
			R(e, t, a),
			R(e, t, o),
			R(e, i, o)
		]);
	}
	return n.push([R(e, 0, t), R(e, 0, -t)]), n;
}
function Ds(e) {
	if (!so(e)) return;
	let t = L(e, 90), n = new Path2D(), r = new Path2D(), i = Es(e);
	for (let e of i) {
		e.forEach(([e, t], r) => r === 0 ? n.moveTo(e, t) : n.lineTo(e, t));
		for (let n = 0; n + 1 < e.length; n++) {
			let [[i, a], [o, s]] = [e[n], e[n + 1]], c = Math.hypot(o - i, s - a);
			for (let e = 0; e < c * Ts.specksPerMetre; e++) {
				let e = t.nextFloat(), [n, c] = [i + e * (o - i) + t.between(-1, 1) * Ts.scatter, a + e * (s - a) + t.between(-1, 1) * Ts.scatter];
				r.moveTo(n + Ts.speck, c), r.arc(n, c, Ts.speck, 0, 2 * Math.PI);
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
function Os(e, t, n) {
	e.save(), e.lineCap = "butt", e.lineJoin = "miter", e.strokeStyle = Ts.colour, e.lineWidth = Ts.line, e.stroke(t.line), e.lineWidth = Math.max(Ts.width, n), e.stroke(t.marks), e.fillStyle = Ts.speckColour, e.fill(t.specks), e.restore();
}
// src/drift/road/rough.ts
var ks = {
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
function As(e) {
	let t = L(e, 100), [n, r, i, a] = [
		1e400,
		-1e400,
		1e400,
		-1e400
	];
	for (let t = 0; t < e.centreX.length; t++) n = Math.min(n, e.centreX[t]), r = Math.max(r, e.centreX[t]), i = Math.min(i, e.centreY[t]), a = Math.max(a, e.centreY[t]);
	[n, r, i, a] = [
		n - ks.margin,
		r + ks.margin,
		i - ks.margin,
		a + ks.margin
	];
	let o = (r - n) * (a - i), s = (e) => ({
		x: t.between(n, r),
		y: t.between(i, a),
		r: t.between(e[0], e[1])
	}), c = Array.from({ length: Math.round(o / ks.tuftArea) }, () => s(ks.blade)), l = Array.from({ length: Math.round(o / ks.longArea) }, () => s(ks.longRadius)), u = [], d = e.centreX.length, f = e.length / d;
	for (let [n, r, i] of Ea(e)) {
		let a = -Math.sign(e.curvature[r]), o = e.distance[r], s = e.distance[i] + (i < n ? e.length : 0) + 6;
		for (let n = 0; n < ks.specks; n++) {
			let n = ks.spatter[0] + (ks.spatter[1] - ks.spatter[0]) * t.nextFloat() ** 2, [r, i] = R(e, t.between(o, Math.max(o + f, s)), a * (e.width / 2 + n));
			u.push({
				x: r,
				y: i,
				r: t.between(ks.speck[0], ks.speck[1])
			});
		}
	}
	return {
		tufts: c,
		long: l,
		spatter: u
	};
}
function js(e) {
	if (!so(e)) return;
	let { tufts: t, long: n, spatter: r } = As(e), i = [new Path2D(), new Path2D()];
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
function Ms(e, t, n) {
	e.save(), e.fillStyle = ks.long, e.fill(t.long), e.lineCap = "round", e.lineWidth = Math.max(.07, .8 * n), t.tufts.forEach((t, n) => {
		e.strokeStyle = ks.tufts[n], e.stroke(t);
	}), e.fillStyle = ks.dirt, e.fill(t.spatter), e.restore();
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
function Ns(e) {
	let t = L(e, 110), n = e.centreX.length, r = [];
	for (let i = 0; i < e.length; i += J.every) {
		let a = Math.round(i / e.length * n) % n, o = t.nextFloat() < .5 ? -1 : 1, s = e.width / 2 + J.out[0] + (J.out[1] - J.out[0]) * t.nextFloat() ** 1.5, c = t.between(J.radius[0], J.radius[1]), [l, u] = [e.centreX[a] + o * s * e.normalX[a], e.centreY[a] + o * s * e.normalY[a]], d = t.between(0, 2 * Math.PI), f = Array.from({ length: J.corners }, (e, n) => {
			let r = d + 2 * Math.PI * n / J.corners, i = c * t.between(.7, 1.15);
			return [l + i * Math.cos(r), u + i * Math.sin(r)];
		});
		No(e, l, u) - c * 1.15 < e.width / 2 + J.out[0] || r.push({
			corners: f,
			x: l,
			y: u,
			r: c
		});
	}
	return r;
}
function Ps(e, t) {
	let n = L(e, 111);
	return t.flatMap((e) => Array.from({ length: J.roots }, () => {
		let t = n.between(0, 2 * Math.PI), r = e.r + n.between(J.reach[0], J.reach[1]), i = n.between(-.3, .3);
		return [[e.x + .5 * e.r * Math.cos(t), e.y + .5 * e.r * Math.sin(t)], [e.x + r * Math.cos(t + i), e.y + r * Math.sin(t + i)]];
	}));
}
function Fs(e, t) {
	if (!so(e)) return;
	let n = Ns(e), r = new Path2D(), i = new Path2D();
	for (let e of n) {
		e.corners.forEach(([e, t], n) => n === 0 ? r.moveTo(e, t) : r.lineTo(e, t)), r.closePath();
		let t = e.r * .5, [n, a] = [e.x - e.r * .25, e.y + e.r * .25];
		i.moveTo(n + t, a), i.arc(n, a, t, 0, 2 * Math.PI);
	}
	let a = new Path2D();
	for (let [[n, r], [i, o]] of Ps(e, t)) a.moveTo(n, r), a.lineTo(i, o);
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
				let i = r + a * l, u = t + l * Math.cos(r + a * l / 2) - o * Math.sin(i), d = n + l * Math.sin(r + a * l / 2) + o * Math.cos(i), f = No(e, u, d) > e.width / 2 + 3;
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
function Is(e, t, n) {
	e.save(), e.lineCap = "round", e.strokeStyle = J.oldColour, e.lineWidth = .35, e.stroke(t.oldRuts), e.strokeStyle = J.rootColour, e.lineWidth = Math.max(J.root, .8 * n), e.stroke(t.roots), xo(e, t.rocks, J.shadow), e.fillStyle = J.stone, e.fill(t.stones), e.strokeStyle = J.edge, e.lineWidth = Math.max(.05, n), e.stroke(t.stones), e.fillStyle = J.lit, e.fill(t.lit), e.restore();
}
// src/drift/road/curbs.ts
var Ls = {
	width: .9,
	block: 2,
	exitRun: 6,
	red: "#c8332b",
	white: "#eef1f3"
};
function Rs(e) {
	let t = e.centreX.length, n = e.length / t, r = (n) => !ot(e, e.distance[n % t]), i = [], a = (e, n, a) => {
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
	for (let [r, i, o] of Ea(e)) {
		let s = Math.sign(e.curvature[i]), c = o < r ? o + t : o, l = i < r ? i + t : i;
		a(r, c, s), a(l, c + Math.round(Ls.exitRun / n), -s);
	}
	return i;
}
function zs(e) {
	let t = e.centreX.length, n = e.length / t, r = Math.max(1, Math.round(Ls.block / n)), i = e.width / 2, a = i - Ls.width, o = new Path2D(), s = new Path2D(), c = (n, r) => [e.centreX[n % t] + r * e.normalX[n % t], e.centreY[n % t] + r * e.normalY[n % t]];
	for (let t of Rs(e)) for (let e = 0, n = 0; e < t.count - 1; e += r, n++) {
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
function Bs(e, t) {
	e.fillStyle = Ls.red, e.fill(t.red), e.fillStyle = Ls.white, e.fill(t.white);
}
// src/drift/concrete/floor.ts
var Vs = {
	floor: "#4f5250",
	outside: "#121315",
	rubber: "rgba(10, 10, 12, 0.16)",
	marks: "rgba(8, 8, 10, 0.75)"
}, Y = {
	bayWidth: O.carWidth + 1.4,
	bayDepth: O.carLength + 1.6,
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
function Hs(e, t, n, r) {
	return Math.abs(De(e, t, n).offset) > e.width / 2 + e.apron + r;
}
function Us(e, t, n, r, i, a) {
	let [o, s] = [Math.max(1, Math.ceil(r / 1.5)), Math.max(1, Math.ceil(i / 1.5))];
	for (let c = 0; c <= o; c++) for (let l = 0; l <= s; l++) if (!Hs(e, t + r * c / o, n + i * l / s, a)) return !1;
	return !0;
}
function Ws(e) {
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
function Gs(e, t) {
	let n = new be(ia(e, 400)), { bayWidth: r, bayDepth: i } = Y, a = Ws(t), o = [], s = [], c = t.minX + Y.kerb + 1;
	a.rows.forEach((a, s) => {
		let l = String.fromCharCode(65 + s), u = 0, d = [], f = () => {
			d.length >= Y.run && o.push(...d), d = [];
		};
		for (let o = c; o + r <= t.maxX - Y.kerb - 1; o += r) u += 1, Us(e, o, a.y, r, i, Y.bayClear) ? d.push({
			x: o,
			y: a.y,
			opens: a.opens,
			label: `${l}${u}`,
			oil: n.between(0, 1) < Y.oily
		}) : f();
		f();
	}), a.spines.forEach((n, i) => {
		let a = 0;
		for (let o = c + Y.pillarEvery * r; o < t.maxX - r; o += Y.pillarEvery * r) a += 1, Hs(e, o, n, Y.pillarClear) && s.push({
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
		for (let r = t.minX + Y.arrowGap / 2; r < t.maxX - Y.arrow; r += Y.arrowGap) Us(e, r - Y.arrow / 2, n - 1, Y.arrow, 2, Y.arrowClear) && u.push({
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
		ramp: Ks(e, t),
		signs: qs(t)
	};
}
function Ks(e, t) {
	let { rampWidth: n, rampLength: r } = Y, i = [];
	for (let e = t.minY + Y.bayDepth + 1; e + n <= t.maxY - Y.bayDepth - 1; e += 1) i.push(e);
	for (let a of [t.maxX - r, t.minX]) {
		let o = i.find((t) => Us(e, a, t, r, n, Y.rampClear));
		if (o !== void 0) return {
			x: a,
			y: o,
			w: r,
			h: n,
			up: a === t.minX ? -1 : 1
		};
	}
}
function qs(e) {
	let t = Y.wall / 2;
	return [{
		x: e.minX - t,
		y: e.maxY - .3 * (e.maxY - e.minY)
	}, {
		x: e.maxX + t,
		y: e.minY + .3 * (e.maxY - e.minY)
	}];
}
function Js(e, t, n, r, i, a) {
	e.save(), e.translate(n, r), e.scale(i / 100, -i / 100), e.fillStyle = a, e.font = "bold 100px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, 0, 0), e.restore();
}
function Ys(e, t, n, r, i, a) {
	e.save(), e.beginPath(), e.rect(t, n, r, i), e.clip(), e.fillStyle = Y.hazard, e.fillRect(t, n, r, i), e.fillStyle = Y.hazardDark;
	for (let o = -i; o < r; o += 2 * a) e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + o + a, n), e.lineTo(t + o + a + i, n + i), e.lineTo(t + o + i, n + i), e.fill();
	e.restore();
}
function Xs(e, t, n) {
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
		Js(e, n.label, n.x + r / 2, t, Y.number, Y.numberColour);
	}
}
function Zs(e, { x: t, y: n, dir: r }) {
	let i = Y.arrow;
	e.save(), e.translate(t, n), e.scale(r, 1), e.fillStyle = Y.paint, e.beginPath(), e.moveTo(-i / 2, -.25), e.lineTo(i / 2 - 1, -.25), e.lineTo(i / 2 - 1, -.8), e.lineTo(i / 2, 0), e.lineTo(i / 2 - 1, .8), e.lineTo(i / 2 - 1, .25), e.lineTo(-i / 2, .25), e.closePath(), e.fill(), e.restore();
}
function Qs(e, t, n) {
	let { x: r, y: i, w: a, h: o, up: s } = t;
	e.fillStyle = Y.rampColour, e.fillRect(r, i, a, o);
	let c = new Path2D();
	for (let e = r + .4; e < r + a; e += .6) c.moveTo(e, i), c.lineTo(e, i + o);
	e.strokeStyle = Y.rampGroove, e.lineWidth = Math.max(.08, .5 * n), e.stroke(c), Ys(e, r, i, a, .5, .5), Ys(e, r, i + o - .5, a, .5, .5), e.strokeStyle = Y.paint, e.lineWidth = Math.max(.25, n), e.lineJoin = "miter";
	for (let t of [
		.3,
		.5,
		.7
	]) {
		let n = r + t * a;
		e.beginPath(), e.moveTo(n - s * .8, i + o / 2 - 1.6), e.lineTo(n + s * .8, i + o / 2), e.lineTo(n - s * .8, i + o / 2 + 1.6), e.stroke();
	}
	Js(e, s === 1 ? "P3" : "P1", r + (s === 1 ? .88 : .12) * a, i + o / 2, 1.4, Y.paint);
}
function $s(e, t, n) {
	let { box: r } = t, [i, a] = [r.maxX - r.minX, r.maxY - r.minY];
	e.fillStyle = Vs.floor, e.fillRect(r.minX, r.minY, i, a), e.save(), e.beginPath(), e.rect(r.minX, r.minY, i, a), e.clip();
	for (let n of t.lamps) {
		let t = e.createRadialGradient(n.x, n.y, 0, n.x, n.y, Y.pool);
		t.addColorStop(0, Y.poolColour), t.addColorStop(.5, "rgba(255, 222, 160, 0.08)"), t.addColorStop(1, "rgba(255, 222, 160, 0)"), e.fillStyle = t, e.fillRect(n.x - Y.pool, n.y - Y.pool, 2 * Y.pool, 2 * Y.pool);
	}
	e.strokeStyle = Y.jointColour, e.lineWidth = Math.max(.04, .6 * n), e.stroke(t.joints), t.ramp !== void 0 && Qs(e, t.ramp, n), Xs(e, t.bays, n);
	for (let n of t.arrows) Zs(e, n);
	e.restore();
	for (let r of t.pillars) {
		let [t, i] = [Y.bandSide, Y.pillarSide];
		Ys(e, r.x - t / 2, r.y - t / 2, t, t, .3), e.fillStyle = Y.pillarColour, e.fillRect(r.x - i / 2, r.y - i / 2, i, i), .6 / n >= 3.5 && Js(e, r.label, r.x, r.y, .6, Y.hazardDark);
	}
	e.lineJoin = "miter", e.strokeStyle = Y.kerbColour, e.lineWidth = Y.kerb, e.strokeRect(r.minX + Y.kerb / 2, r.minY + Y.kerb / 2, i - Y.kerb, a - Y.kerb), e.strokeStyle = Y.kerbEdge, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX + Y.kerb, r.minY + Y.kerb, i - 2 * Y.kerb, a - 2 * Y.kerb), e.strokeStyle = Y.wallColour, e.lineWidth = Y.wall, e.strokeRect(r.minX - Y.wall / 2, r.minY - Y.wall / 2, i + Y.wall, a + Y.wall), e.strokeStyle = Y.wallTop, e.lineWidth = Math.max(.1, n), e.strokeRect(r.minX - Y.wall, r.minY - Y.wall, i + 2 * Y.wall, a + 2 * Y.wall);
	for (let r of t.signs) {
		let t = Y.sign;
		e.fillStyle = Y.signColour, e.fillRect(r.x - t / 2, r.y - t / 2, t, t), e.strokeStyle = "#ffffff", e.lineWidth = Math.max(.12, n), e.strokeRect(r.x - t / 2 + .25, r.y - t / 2 + .25, t - .5, t - .5), Js(e, Y.level, r.x, r.y, 1.8, "#ffffff");
	}
}
// src/drift/sand/beach.ts
var ec = {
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
function tc(e) {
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
function nc(e, t, n, r) {
	return Math.abs(De(e, t, n).offset) > e.width / 2 + r;
}
function rc(e) {
	let t = L(e, 300), [n, r, i, a] = tc(e), o = new Path2D(), s = new Path2D(), c = Math.round((r - n) * (a - i) / X.rippleArea);
	for (let l = 0; l < c; l++) {
		let c = t.between(n, r), l = t.between(i, a), u = t.between(X.rippleLength[0], X.rippleLength[1]);
		if (!nc(e, c, l, X.rippleClear + u / 2)) continue;
		let d = X.wind + Math.PI / 2 + t.between(-X.windSpread, X.windSpread), [f, p] = [Math.cos(d), Math.sin(d)];
		for (let [e, t] of [[o, 0], [s, .18]]) for (let n = 0; n <= 6; n++) {
			let r = (n / 6 - .5) * u, i = X.rippleWave * Math.sin(n / 6 * Math.PI) + t, a = c + r * f - i * p, o = l + r * p + i * f;
			n === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
		}
	}
	return [o, s];
}
function ic(e) {
	let t = L(e, 301), [n, r, i, a] = tc(e), o = new Path2D(), s = 0;
	for (let c = 0; s < X.clumps && c < X.clumps * 20; c++) {
		let c = t.between(n, r), l = t.between(i, a);
		if (nc(e, c, l, X.clumpClear)) {
			s += 1;
			for (let e = 0; e < X.blades; e++) {
				let e = c + t.between(-X.clumpSpread, X.clumpSpread) * .4, n = l + t.between(-X.clumpSpread, X.clumpSpread) * .4, r = t.between(0, 2 * Math.PI), i = t.between(X.blade[0], X.blade[1]);
				o.moveTo(e, n), o.lineTo(e + i * Math.cos(r), n + i * Math.sin(r));
			}
		}
	}
	return o;
}
function ac(e) {
	let t = oa(e, X.lanes.offset);
	return oa(e, -X.lanes.offset, t);
}
function oc(e) {
	let t = new Path2D(), n = new Path2D(), r = e.centreX.length, i = e.length / r;
	for (let [a, o, s] of Ea(e)) {
		let c = -Math.sign(e.curvature[o]) * (e.width / 2 + X.postOut), l = (s - a + r) % r, u = !1;
		for (let r = a * i; r <= (a + l) * i; r += X.postGap) {
			let [i, a] = R(e, r, c);
			t.moveTo(i + X.postRadius, a), t.arc(i, a, X.postRadius, 0, 2 * Math.PI), u ? n.lineTo(i, a) : n.moveTo(i, a), u = !0;
		}
	}
	return [t, n];
}
function sc(e) {
	let t = L(e, 302), [n, r, i, a] = tc(e), o = [];
	for (let s = 0; o.length < X.logs && s < X.logs * 30; s++) {
		let s = t.between(n + X.margin / 2, r - X.margin / 2), c = t.between(i + X.margin / 2, a - X.margin / 2);
		nc(e, s, c, X.logClear) && o.push({
			x: s,
			y: c,
			angle: t.between(0, Math.PI),
			length: t.between(X.logLength[0], X.logLength[1]),
			width: t.between(X.logWidth[0], X.logWidth[1])
		});
	}
	return o;
}
function cc(e) {
	let [t, n] = rc(e), [r, i] = oc(e);
	return {
		verge: X.verge,
		ripples: t,
		ripplesLight: n,
		grass: ic(e),
		lanes: ac(e),
		posts: r,
		rope: i,
		logs: sc(e)
	};
}
function lc(e, t, n) {
	e.lineCap = "round", e.lineWidth = Math.max(.12, n), e.strokeStyle = X.rippleLight, e.stroke(t.ripplesLight), e.strokeStyle = X.ripple, e.stroke(t.ripples);
	for (let r of t.logs) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.roundRect(-r.length / 2, -r.width / 2, r.length, r.width, r.width / 2), e.fillStyle = X.log, e.fill(), e.strokeStyle = X.logEdge, e.lineWidth = Math.max(.06, n), e.stroke(), e.restore();
	e.strokeStyle = X.grass, e.lineWidth = Math.max(.12, n), e.stroke(t.grass);
}
function uc(e, t, n, r) {
	e.lineJoin = "round", e.strokeStyle = ec.verge, e.lineWidth = n + 2 * r.verge, e.stroke(t), e.strokeStyle = ec.road, e.lineWidth = n, e.stroke(t), e.strokeStyle = X.lanes.colour, e.lineWidth = X.lanes.width, e.stroke(r.lanes);
}
function dc(e, t, n) {
	e.strokeStyle = X.rope, e.lineWidth = Math.max(.08, n), e.stroke(t.rope), e.fillStyle = X.post, e.fill(t.posts);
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
	you: "#e0a43a",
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
}, fc = 110, pc = 5, mc = .5, hc = 20, gc = {
	dash: 3,
	gap: 3,
	width: .25,
	clear: 2
}, _c = /* @__PURE__ */ new Set(["Mudlark Woods"]), vc = 8;
function yc(e, t, n) {
	let r = e.centreX.length, i = new Path2D();
	i.moveTo(e.centreX[t % r], e.centreY[t % r]);
	for (let a = t + 1; a <= n; a++) i.lineTo(e.centreX[a % r], e.centreY[a % r]);
	return i;
}
function bc(e, t) {
	let n = e.centreX.length, r = new Path2D();
	for (let i = 0; i < n; i++) {
		let n = e.centreX[i] + t * e.normalX[i], a = e.centreY[i] + t * e.normalY[i];
		i === 0 ? r.moveTo(n, a) : r.lineTo(n, a);
	}
	return e.finish === 0 && r.closePath(), r;
}
function xc(e, t, n) {
	return Math.abs(De(e, t, n).offset) > e.width / 2 + e.apron + Q.clear;
}
function Sc(e, t, n, r, i, a) {
	for (let o = n + Q.bayWidth; o + Q.bayWidth <= r - Q.bayWidth; o += Q.bayWidth) {
		let n = i + a * Q.bayDepth;
		[
			[o, i],
			[o, n],
			[o + Q.bayWidth, i],
			[o + Q.bayWidth, n]
		].every(([t, n]) => xc(e, t, n)) && (t.moveTo(o, i), t.lineTo(o, n), t.moveTo(o + Q.bayWidth, i), t.lineTo(o + Q.bayWidth, n));
	}
}
function Cc(e, t, n) {
	let r = new Path2D();
	r.rect(t.minX, t.minY, t.maxX - t.minX, t.maxY - t.minY);
	let i = bc(e, e.width / 2 + e.apron);
	i.addPath(bc(e, -(e.width / 2 + e.apron)));
	let a = new Path2D();
	if (!n) return {
		slab: r,
		apron: i,
		bays: a
	};
	Sc(e, a, t.minX, t.maxX, t.maxY, -1), Sc(e, a, t.minX, t.maxX, t.minY, 1);
	for (let n = t.minY + Q.rowSpacing; n + Q.bayDepth < t.maxY - Q.bayDepth; n += Q.rowSpacing) Sc(e, a, t.minX, t.maxX, n, 1), Sc(e, a, t.minX, t.maxX, n, -1);
	return {
		slab: r,
		apron: i,
		bays: a
	};
}
function wc(e, t = void 0, n = "") {
	let r = e.centreX.length, i = yc(e, 0, r - 1);
	e.finish === 0 && i.closePath();
	let a = e.distance[1], o = e.dirt.map(([t, n]) => {
		let i = Math.floor(t * e.length / a), o = Math.ceil(n * e.length / a);
		return o < i && (o += r), yc(e, i, o);
	}), s = new Path2D(), c = !1;
	for (let t = 0; !e.ice && e.floor !== "sand" && t <= (e.finish > 0 ? r - 1 : r); t++) {
		let n = e.distance[t % r], i = ![
			-gc.clear,
			0,
			gc.clear
		].some((t) => ot(e, (n + t + e.length) % e.length));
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
		let t = e.floor === "concrete" ? Gs(e, v) : void 0;
		return {
			road: i,
			lot: Cc(e, v, t === void 0),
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
	if (e.floor === "sand") return Tc(e, i, o, s, u, d, v);
	let y = e.ice ? void 0 : Vo(e, _c.has(n));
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
		lake: e.ice ? Za(e) : void 0,
		cracks: e.ice ? va(e) : void 0,
		banks: e.ice ? da(e) : void 0,
		shore: e.ice ? Ba(e) : void 0,
		poles: e.ice ? Oa(e) : void 0,
		depth: e.ice ? Ka(e) : void 0,
		curbs: e.ice ? void 0 : zs(e),
		grass: e.ice ? void 0 : vo(e),
		asphalt: e.ice ? void 0 : io(e),
		dirtLook: e.ice ? void 0 : fo(e),
		scenery: y,
		runoff: e.ice ? void 0 : Yo(e),
		gantry: e.ice ? void 0 : $o(e),
		puddles: e.ice ? void 0 : ss(e),
		berm: e.ice ? void 0 : fs(e),
		banking: e.ice ? void 0 : _s(e),
		ruts: e.ice ? void 0 : Cs(e),
		chalk: e.ice ? void 0 : Ds(e),
		rough: e.ice ? void 0 : js(e),
		rocks: y === void 0 ? void 0 : Fs(e, y.trees)
	};
}
function Tc(e, t, n, r, i, a, o) {
	return {
		road: t,
		lot: void 0,
		concrete: void 0,
		sand: cc(e),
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
function Ec(e, t) {
	let n = e.car, r = Math.cos(n.heading), i = Math.sin(n.heading), a = (e) => Math.max(-20, Math.min(hc, e));
	return {
		x: n.x + a(mc * (n.vx * r - n.vy * i)),
		y: n.y + a(mc * (n.vx * i + n.vy * r)),
		scale: Math.max(t / fc, pc)
	};
}
function Dc(e, t, n) {
	let { minX: r, maxX: i, minY: a, maxY: o } = e.bounds;
	return {
		x: (r + i) / 2,
		y: (a + o) / 2,
		scale: Math.min(t / (i - r), n / (o - a))
	};
}
function Oc(e, t, n, r, i) {
	let a = t.scale * n;
	e.setTransform(a, 0, 0, -a, n * (r[0] + i[0] / 2) - t.x * a, n * (r[1] + i[1] / 2) + t.y * a);
}
function kc(e, t, n, r) {
	let i = n.lot;
	n.concrete === void 0 ? (e.fillStyle = Z.lot, e.fill(i.slab), e.strokeStyle = Z.lotEdge, e.lineWidth = Math.max(.4, 2 * r), e.stroke(i.slab)) : $s(e, n.concrete, r), e.lineCap = "butt", e.strokeStyle = Z.bay, e.lineWidth = Math.max(Q.paint * .75, r), e.stroke(i.bays), e.lineJoin = "round", e.strokeStyle = n.concrete === void 0 ? Z.rubber : Vs.rubber, e.lineWidth = n.concrete === void 0 ? t.width : .6 * t.width, e.stroke(n.road), e.strokeStyle = Z.apron, e.lineWidth = Math.max(Q.paint, r), e.setLineDash([Q.dash, Q.dash]), e.stroke(i.apron), e.setLineDash([]), Nc(e, n.start);
}
function Ac(e, t, n, r) {
	let i = Math.max(Q.cone, 2.4 * r), a = new Path2D(), o = new Path2D();
	for (let e = 0; e < t.conesX.length; e++) {
		if (n[e] === 1) continue;
		let r = t.conesX[e], s = t.conesY[e];
		a.moveTo(r + i, s), a.arc(r, s, i, 0, 2 * Math.PI), o.moveTo(r + i * .45, s), o.arc(r, s, i * .45, 0, 2 * Math.PI);
	}
	e.fillStyle = Z.cone, e.fill(a), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * r), e.stroke(a), e.fillStyle = Z.coneBand, e.fill(o);
}
function jc(e, t, n) {
	let r = Math.max(1, 2.4 * n / Q.cone), [i, a] = Q.coneLying.map((e) => e * r);
	for (let r of t.values()) e.save(), e.translate(r.x, r.y), e.rotate(r.angle), e.beginPath(), e.moveTo(i / 2, 0), e.lineTo(-i / 2, a / 2), e.lineTo(-i / 2, -a / 2), e.closePath(), e.fillStyle = Z.cone, e.fill(), e.strokeStyle = Z.coneEdge, e.lineWidth = Math.max(.05, .8 * n), e.stroke(), e.fillStyle = Z.coneBand, e.fillRect(-i * .05, -a * .3, i * .16, a * .6), e.restore();
}
function Mc(e, t, n, r, i) {
	if (n.lot !== void 0) kc(e, t, n, r);
	else if (n.sand !== void 0) lc(e, n.sand, r), uc(e, n.road, t.width, n.sand), dc(e, n.sand, r), Nc(e, n.start);
	else {
		e.lineJoin = "round", e.lineCap = "butt", n.shore !== void 0 && Ua(e, n.shore, r), n.grass !== void 0 && yo(e, n.grass), n.rough !== void 0 && Ms(e, n.rough, r), n.rocks !== void 0 && Is(e, n.rocks, r), n.runoff !== void 0 && Xo(e, n.runoff, r), n.banking !== void 0 && vs(e, n.banking, r), n.scenery !== void 0 && Go(e, n.scenery, r), n.banks === void 0 ? n.berm === void 0 ? (e.strokeStyle = t.ice ? Z.iceEdge : Z.edge, e.lineWidth = t.width + Math.max(.5, 2 * r), e.stroke(n.road)) : ps(e, n.road, t.width, n.berm) : fa(e, n.banks), n.lake === void 0 ? (e.strokeStyle = Z.asphalt, e.lineWidth = t.width, e.stroke(n.road)) : Qa(e, n.lake), n.depth !== void 0 && qa(e, n.depth), n.asphalt !== void 0 && ao(e, n.asphalt, r), n.curbs !== void 0 && Bs(e, n.curbs), n.cracks !== void 0 && ya(e, n.cracks, r), n.banks !== void 0 && pa(e, n.banks), n.poles !== void 0 && ka(e, n.poles, r), e.strokeStyle = Z.dirt;
		for (let t of n.dirt) e.stroke(t);
		n.dirtLook !== void 0 && po(e, t, n.dirtLook), n.ruts !== void 0 && ws(e, n.ruts), n.berm !== void 0 && ms(e, n.berm, r), n.puddles !== void 0 && ls(e, n.road, t.width, n.puddles, r, i), e.strokeStyle = Z.line, e.lineWidth = Math.max(gc.width, r), e.setLineDash([gc.dash, gc.gap]), e.stroke(n.line), e.setLineDash([]), n.chalk === void 0 ? Nc(e, n.start) : Os(e, n.chalk, r), n.finish !== void 0 && Nc(e, n.finish), n.gantry !== void 0 && es(e, n.gantry, r);
	}
}
function Nc(e, [t, n, r, i]) {
	let a = Math.hypot(r - t, i - n) / vc;
	e.save(), e.translate(t, n), e.rotate(Math.atan2(i - n, r - t));
	for (let t = 0; t < 2; t++) for (let n = 0; n < vc; n++) e.fillStyle = (t + n) % 2 == 0 ? Z.start : Z.check, e.fillRect(n * a, (t - 1) * a, a, a);
	e.restore();
}
function Pc(e, t, n) {
	let r = n.ice;
	e.lineCap = "round", e.lineJoin = "round", e.beginPath();
	for (let n of t) {
		let t = !1;
		for (let r of n) r.gap ? t = !1 : (t ? e.lineTo(r.x, r.y) : e.moveTo(r.x, r.y), t = !0);
	}
	e.strokeStyle = r ? Z.carved : n.floor === "sand" ? ec.marks : n.floor === "concrete" ? Vs.marks : Z.marks, e.lineWidth = Fc.wheel[1] * 1.2, e.stroke(), r && (e.strokeStyle = Z.groove, e.lineWidth = Fc.wheel[1] * .35, e.stroke());
}
var Fc = {
	wheel: [.7, .28],
	roll: .012,
	mostRoll: .18,
	shadow: .35,
	tyre: "#111418"
};
function Ic(e, t, n, r, i, a = [1, 1]) {
	let o = t.car, s = O.carLength, c = O.carWidth;
	e.save(), e.globalAlpha = r, So(e, [{
		x: o.x,
		y: o.y,
		angle: o.heading,
		length: s * a[0],
		width: c * a[1]
	}], Fc.shadow), e.translate(o.x, o.y), e.rotate(o.heading), e.scale(a[0], a[1]);
	let [l, u] = Fc.wheel;
	e.fillStyle = Fc.tyre;
	for (let [t, n] of hn) e.save(), e.translate(t, n), t > 0 && e.rotate(o.steer), e.fillRect(-l / 2, -u / 2, l, u), e.restore();
	let d = Math.max(-Fc.mostRoll, Math.min(Fc.mostRoll, -Fc.roll * o.vx * o.yawRate));
	e.translate(0, d);
	let f = c * .86;
	e.fillStyle = t.disqualified ? Z.out : n, e.fillRect(-s / 2, -f / 2, s, f), e.strokeStyle = "#0b1118", e.lineWidth = 1.5 * i, e.strokeRect(-s / 2, -f / 2, s, f), e.fillStyle = "rgba(11, 17, 24, 0.6)", e.fillRect(s * .08, -f * .38, s * .2, f * .76), e.fillStyle = "rgba(255, 255, 255, 0.16)", e.fillRect(-s * .22, -f * .36, s * .3, f * .72), e.restore();
}
function Lc(e, t, n, r) {
	let i = Math.min(r[0] * .26, 150), a = [r[0] - i - 8, 8];
	e.setTransform(n, 0, 0, n, 0, 0), e.fillStyle = Z.shade, e.fillRect(a[0], a[1], i, i);
	let o = Dc(t.paths, i - 8, i - 8);
	Oc(e, o, n, a, [i, i]);
	let s = 1 / o.scale;
	e.strokeStyle = Z.edge, e.lineWidth = Math.max(t.track.width, 3 * s), e.stroke(t.paths.road);
	for (let [n, r] of [[t.ghost, Z.ghost], [t.you, Z.you]]) e.fillStyle = n.disqualified ? Z.out : r, e.beginPath(), e.arc(n.car.x, n.car.y, 4 * s, 0, 2 * Math.PI), e.fill();
}
function Rc(e, t, n, r) {
	e.setTransform(r, 0, 0, r, 0, 0), e.fillStyle = t.track.ice ? Z.snow : t.track.floor === "sand" ? ec.dune : t.track.floor === "concrete" ? Vs.outside : Z.grass, e.fillRect(0, 0, n[0], n[1]);
	let i = t.whole ? Dc(t.paths, n[0], n[1]) : Ec(t.you, n[0]), a = {
		...i,
		scale: i.scale * t.zoom
	};
	Oc(e, a, r, t.shake, n), Mc(e, t.track, t.paths, 1 / a.scale, t.wet), Pc(e, t.marks, t.track), t.lot !== void 0 && (jc(e, t.flights, 1 / a.scale), Ac(e, t.lot, t.knocked, 1 / a.scale)), t.track.ice && (xa(e, t.track, t.ghost, Z.ghost, .6), xa(e, t.track, t.you, Z.you, 1));
	for (let n of t.effects) n.drawWorld?.(e, 1 / a.scale);
	Ic(e, t.ghost, Z.ghost, .6, 1 / a.scale), t.glow > 0 && (e.save(), e.globalAlpha = t.glow, e.shadowColor = "#ffffff", e.shadowBlur = 14 * r, e.strokeStyle = "#ffffff", e.lineWidth = 2 / a.scale, e.translate(t.you.car.x, t.you.car.y), e.rotate(t.you.car.heading), e.strokeRect(-O.carLength / 2, -O.carWidth / 2, O.carLength, O.carWidth), e.restore()), Ic(e, t.you, Z.you, 1, 1 / a.scale, t.carScale), t.paths.gantry !== void 0 && ts(e, t.paths.gantry, 1 / a.scale, t.you.steps > 0), e.setTransform(r, 0, 0, r, 0, 0);
	for (let r of t.effects) r.drawScreen?.(e, n);
	if (e.font = "600 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", e.textAlign = "left", e.textBaseline = "top", t.readout.forEach((t, n) => {
		let r = 8 + n * 20;
		e.fillStyle = Z.shade, e.fillRect(8, r, e.measureText(t).width + 12, 19), e.fillStyle = Z.label, e.fillText(t, 14, r + 2);
	}), t.whole || Lc(e, t, r, n), t.banner !== "") {
		e.setTransform(r, 0, 0, r, 0, 0), e.font = "600 16px system-ui, -apple-system, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
		let i = Math.min(e.measureText(t.banner).width + 28, n[0] - 16);
		e.fillStyle = Z.shade, e.fillRect((n[0] - i) / 2, n[1] - 52, i, 36), e.fillStyle = Z.label, e.fillText(t.banner, n[0] / 2, n[1] - 34, n[0] - 28);
	}
	t.verdict !== void 0 && (e.setTransform(r, 0, 0, r, 0, 0), _r(e, t.verdict.result, t.verdict.age, n, t.calm));
}
// src/drift/ice/snowfall.ts
var zc = {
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
function Bc([e, t], n) {
	return e + (t - e) * n;
}
var Vc = class {
	constructor() {
		_(this, "flakes", []), _(this, "on", !1), _(this, "size", [0, 0]), _(this, "time", 0);
	}
	advance(e, t, n) {
		if (this.on = n.session.track.ice && !n.calm, !this.on) return;
		this.time += e;
		let [r, i] = this.size;
		for (let t of this.flakes) t.y += Bc(zc.speed, t.depth) * e, t.x += zc.wind * e, t.y - 3 > i && (t.y -= i + 6), t.x - 20 > r && (t.x -= r + 40);
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (n !== this.size[0] || r !== this.size[1]) {
			this.size = [n, r];
			let e = Math.min(Math.round(n * r / zc.area), zc.most);
			this.flakes = Array.from({ length: e }, () => ({
				x: Math.random() * (n + 40) - 20,
				y: Math.random() * r,
				depth: Math.random(),
				phase: Math.random() * 2 * Math.PI,
				rate: Bc(zc.rate, Math.random())
			}));
		}
		e.save(), e.fillStyle = zc.colour;
		for (let t of [!1, !0]) {
			e.beginPath();
			for (let n of this.flakes) {
				if (n.depth >= .5 !== t) continue;
				let r = n.x + Bc(zc.sway, n.depth) * Math.sin(n.phase + 2 * Math.PI * n.rate * this.time), i = Bc(zc.radius, n.depth);
				e.moveTo(r + i, n.y), e.arc(r, n.y, i, 0, 2 * Math.PI);
			}
			e.globalAlpha = Bc(zc.alpha, t ? .75 : .25), e.fill();
		}
		e.restore();
	}
	clear() {}
}, Hc = {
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
}, Uc = {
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
}, Wc = {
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
function Gc(e, t) {
	return e === 1 ? t ? Uc.mud : Uc.dust : e === 2 ? Uc.grass : e === 3 ? Uc.frost : e === 4 ? Uc.snow : e === 5 || e === 6 ? Uc.sand : t ? Uc.spray : Uc.smoke;
}
var Kc = class {
	constructor() {
		_(this, "puffs", []), _(this, "specks", []), _(this, "owed", [0, 0]);
	}
	advance(e, t, n) {
		if (t <= 0) return;
		let { session: r } = n, i = Math.exp(-Hc.drag * t);
		for (let e of this.puffs) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= i, e.vy *= i;
		this.puffs = this.puffs.filter((e) => e.age < e.kick.life);
		let a = Math.exp(-Wc.drag * t);
		for (let e of this.specks) e.age += t, e.x += e.vx * t, e.y += e.vy * t, e.vx *= a, e.vy *= a;
		this.specks = this.specks.filter((e) => e.age < e.life), [[r.you, Hc.alpha], [r.ghost, Hc.ghostAlpha]].forEach(([e, i], a) => {
			if (!yn(e) || M(e, r.laps) !== "racing") {
				this.owed[a] = 0;
				return;
			}
			let o = e.car, s = ul((ll(o) - Hc.narrow) / (Hc.broad - Hc.narrow)), c = o.x - E.cgToRear * Math.cos(o.heading), l = o.y - E.cgToRear * Math.sin(o.heading), u = Gc(ct(r.track, De(r.track, c, l, e.sample)), n.wet), d = (e) => 1 + (Hc.wide[e] - 1) * s;
			for (this.owed[a] += Hc.rate * d("rate") * t; this.owed[a] >= 1;) --this.owed[a], u.spray === !0 ? this.sprayFrom(e, i / Hc.alpha * Wc.alpha, d("size")) : this.puffFrom(e, Math.min(i * u.alpha * d("alpha"), .5), d("size"), u);
		}), this.puffs.length > Hc.most && this.puffs.splice(0, this.puffs.length - Hc.most), this.specks.length > Wc.most && this.specks.splice(0, this.specks.length - Wc.most);
	}
	sprayFrom(e, t, n) {
		let r = e.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = -a, l = i, u = r.vy >= 0 ? 1 : -1;
		for (let e of [-1, 1]) {
			let d = r.x - E.cgToRear * i + e * (O.carWidth / 2) * c, f = r.y - E.cgToRear * a + e * (O.carWidth / 2) * l;
			for (let e = 0; e < Wc.per; e++) {
				let e = dl(Wc.throw) * n, r = dl(Wc.back), p = (Math.random() - .5) * 2 * Wc.spread, m = u * e * c - r * i, h = u * e * l - r * a;
				this.specks.push({
					x: d,
					y: f,
					vx: Wc.carry * o + m * Math.cos(p) - h * Math.sin(p),
					vy: Wc.carry * s + m * Math.sin(p) + h * Math.cos(p),
					age: Math.random() * .05,
					alpha: t,
					life: dl(Wc.life),
					r: dl(Wc.radius)
				});
			}
		}
	}
	puffFrom(e, t, n, r) {
		let i = e.car, a = Math.cos(i.heading), o = Math.sin(i.heading), s = i.vx * a - i.vy * o, c = i.vx * o + i.vy * a;
		for (let e of [-1, 1]) {
			let l = () => (Math.random() - .5) * .6;
			this.puffs.push({
				x: i.x - E.cgToRear * a - e * (O.carWidth / 2) * o + l(),
				y: i.y - E.cgToRear * o + e * (O.carWidth / 2) * a + l(),
				vx: Hc.carry * s + l(),
				vy: Hc.carry * c + l(),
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
				e.globalAlpha = n.alpha * (1 - r), e.beginPath(), e.arc(n.x, n.y, Math.max(n.r, Wc.least * t), 0, 2 * Math.PI), e.fill();
			}
			for (let t of this.puffs) {
				let n = Math.min(t.age / t.kick.life, 1);
				e.fillStyle = t.kick.colour, e.globalAlpha = t.alpha * (1 - n) * (1 - n), e.beginPath(), e.arc(t.x, t.y, t.size * (Hc.from + (t.kick.to - Hc.from) * Math.sqrt(n)), 0, 2 * Math.PI), e.fill();
			}
			e.restore();
		}
	}
	clear() {
		this.puffs = [], this.specks = [], this.owed = [0, 0];
	}
}, qc = {
	area: 3200,
	most: 260,
	speed: [520, 760],
	slant: .22,
	length: [9, 17],
	colour: "rgba(214, 226, 240, 0.32)",
	wash: "rgba(24, 34, 48, 0.16)"
}, Jc = class {
	constructor() {
		_(this, "drops", []), _(this, "on", !1), _(this, "calm", !1), _(this, "size", [0, 0]);
	}
	advance(e, t, n) {
		if (this.on = n.wet, this.calm = n.calm, !this.on || this.calm) return;
		let [r, i] = this.size;
		for (let t of this.drops) t.y += t.speed * e, t.x += t.speed * qc.slant * e, t.y - t.length > i && (t.y -= i + t.length, t.x = Math.random() * (r + i * qc.slant) - i * qc.slant);
	}
	drop(e, t) {
		return {
			x: Math.random() * (e + t * qc.slant) - t * qc.slant,
			y: Math.random() * t,
			speed: dl(qc.speed),
			length: dl(qc.length)
		};
	}
	drawScreen(e, t) {
		if (!this.on) return;
		let [n, r] = t;
		if (e.fillStyle = qc.wash, e.fillRect(0, 0, n, r), !this.calm) {
			if (n !== this.size[0] || r !== this.size[1]) {
				this.size = [n, r];
				let e = Math.min(Math.round(n * r / qc.area), qc.most);
				this.drops = Array.from({ length: e }, () => this.drop(n, r));
			}
			e.beginPath();
			for (let t of this.drops) e.moveTo(t.x, t.y), e.lineTo(t.x - t.length * qc.slant, t.y - t.length);
			e.strokeStyle = qc.colour, e.lineWidth = 1, e.lineCap = "round", e.stroke();
		}
	}
	clear() {}
}, Yc = {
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
}, Xc = class {
	constructor() {
		_(this, "points", []), _(this, "sparks", []), _(this, "owed", 0), _(this, "was", !1);
	}
	advance(e, t, n) {
		for (let t of this.points) t.age += e;
		this.points = this.points.filter((e) => e.age < Yc.life);
		for (let e of this.sparks) e.age += t, e.x += e.vx * t, e.y += e.vy * t;
		this.sparks = this.sparks.filter((e) => e.age < Yc.sparkLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && M(r.you, r.laps) === "racing";
		if (!a || t <= 0) {
			this.was = a && this.was;
			return;
		}
		let o = pt(i.run), s = r.you.car, c = Math.cos(s.heading), l = Math.sin(s.heading), u = s.x - E.cgToRear * c, d = s.y - E.cgToRear * l, f = o < 2 ? Yc.x1 : $c(o);
		if (this.points.push({
			x: u,
			y: d,
			age: 0,
			colour: f,
			alpha: o < 2 ? Yc.quiet : Yc.bright,
			start: !this.was
		}), this.was = !0, this.points.length > Yc.mostPoints && this.points.splice(0, this.points.length - Yc.mostPoints), !(o < 2)) {
			for (this.owed += Yc.sparkRate * (o - 1) * t; this.owed >= 1;) {
				--this.owed;
				let e = Math.random() < .5 ? -1 : 1, t = s.heading + Math.PI + e * (.3 + Math.random() * .9), n = dl(Yc.sparkSpeed);
				this.sparks.push({
					x: u - e * (O.carWidth / 2) * l,
					y: d + e * (O.carWidth / 2) * c,
					vx: n * Math.cos(t),
					vy: n * Math.sin(t),
					age: 0,
					alpha: 1
				});
			}
			this.sparks.length > Yc.mostSparks && this.sparks.splice(0, this.sparks.length - Yc.mostSparks);
		}
	}
	drawWorld(e, t) {
		if (!(this.points.length < 2 && this.sparks.length === 0)) {
			e.save(), e.lineCap = "round", e.lineWidth = Math.max(Yc.width, 2 * t);
			for (let t = 1; t < this.points.length; t++) {
				let n = this.points[t];
				if (n.start) continue;
				let r = this.points[t - 1];
				e.globalAlpha = n.alpha * (1 - n.age / Yc.life), e.strokeStyle = n.colour, e.beginPath(), e.moveTo(r.x, r.y), e.lineTo(n.x, n.y), e.stroke();
			}
			e.lineWidth = Math.max(.12, 2 * t), e.strokeStyle = "#ffe9a8";
			for (let t of this.sparks) e.globalAlpha = 1 - t.age / Yc.sparkLife, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - t.vx * .05, t.y - t.vy * .05), e.stroke();
			e.restore();
		}
	}
	clear() {
		this.points = [], this.sparks = [], this.owed = 0, this.was = !1;
	}
}, Zc = {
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
}, Qc = class {
	constructor() {
		_(this, "level", 1), _(this, "shown", 0), _(this, "time", 0), _(this, "calm", !1), _(this, "bonusAtStart", 0), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.time += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Zc.popLife);
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 ? pt(i.run) : 1, o = r.you.car;
		if (a > this.level && this.pops.push({
			text: `x${a}`,
			colour: $c(a),
			size: Zc.font + Zc.fontStep * (a - 2),
			age: 0,
			x: o.x,
			y: o.y
		}), n.driftMode && i.run === 0 && this.shown > 0) {
			let e = i.bonus - this.bonusAtStart;
			e >= Zc.leastEarned && this.pops.push({
				text: `-${Vn(e)}`,
				colour: Zc.earned,
				size: Zc.font,
				age: 0,
				x: o.x,
				y: o.y
			});
		}
		i.run === 0 && (this.bonusAtStart = i.bonus), this.shown = n.driftMode ? i.run : 0, this.level = a;
	}
	drawWorld(e, t) {
		tl(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		if (this.level < 2) return;
		let n = (this.level - 1) / (ut.most - 1), r = this.calm ? 1 : .75 + .25 * Math.sin(2 * Math.PI * Zc.pulse * this.time);
		el(e, t, $c(this.level), Zc.glow * n * r);
	}
	clear() {
		this.level = 1, this.shown = 0, this.bonusAtStart = 0, this.pops = [];
	}
};
function $c(e) {
	return Zc.colours[Math.min(e - 2, Zc.colours.length - 1)];
}
function el(e, [t, n], r, i) {
	let a = Math.hypot(t, n) / 2, o = e.createRadialGradient(t / 2, n / 2, a * (1 - Zc.reach), t / 2, n / 2, a);
	o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, r), e.save(), e.globalAlpha = i, e.fillStyle = o, e.fillRect(0, 0, t, n), e.restore();
}
function tl(e, t, n, r) {
	if (n.length !== 0) {
		e.save(), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
		for (let i of n) {
			let n = i.age / Zc.popLife, a = 1 + .8 * Math.max(0, 1 - n / .08), [o, s] = r ? [1, 1] : dr(i.age, .35);
			e.save(), e.translate(i.x, i.y), e.scale(t, -t), e.translate(0, -28 - (r ? 0 : Zc.rise * n)), e.scale(a * o, a * s), e.globalAlpha = n < .6 ? 1 : 1 - (n - .6) / .4, e.font = `800 ${i.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(i.text, 0, 0), e.fillStyle = i.colour, e.fillText(i.text, 0, 0), e.restore();
		}
		e.restore();
	}
}
var nl = {
	colour: "#5ad1f0",
	pulse: .35,
	glow: .45,
	gap: .4
}, rl = class {
	constructor() {
		_(this, "side", 0), _(this, "since", 1e400), _(this, "calm", !1), _(this, "pops", []);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < Zc.popLife);
		let { session: r } = n;
		if (!n.driftMode || r.yourDrift.run === 0) {
			this.side = 0;
			return;
		}
		if (!yn(r.you)) return;
		let i = r.you.car, a = Math.sign(i.vy - E.cgToRear * i.yawRate);
		this.side !== 0 && a !== 0 && a !== this.side && this.since >= nl.gap && (this.pops.push({
			text: "Switch!",
			colour: nl.colour,
			size: Zc.font,
			age: 0,
			x: i.x,
			y: i.y
		}), this.since = 0), a !== 0 && (this.side = a);
	}
	drawWorld(e, t) {
		tl(e, t, this.pops, this.calm);
	}
	drawScreen(e, t) {
		this.calm || this.since >= nl.pulse || el(e, t, nl.colour, nl.glow * (1 - this.since / nl.pulse));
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
}, il = class {
	constructor() {
		_(this, "slip", 0), _(this, "alpha", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.you.car, a = M(r.you, r.laps) === "racing" && r.started;
		this.slip = ll(i);
		let o = n.driftMode && a && this.slip > $.shows ? 1 : 0, s = e / $.fade;
		this.alpha = o > this.alpha ? Math.min(this.alpha + s, 1) : Math.max(this.alpha - s, 0), this.x = i.x, this.y = i.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = [
			[
				0,
				E.driftStart,
				$.colours.grip
			],
			[
				E.driftStart,
				E.driftFull,
				$.colours.building
			],
			[
				E.driftFull,
				E.driftHold,
				$.colours.sweet
			],
			[
				E.driftHold,
				E.driftSpin,
				$.colours.building
			],
			[
				E.driftSpin,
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
}, al = {
	from: 200,
	to: 340,
	gap: .06,
	dim: .25,
	glow: 8
}, ol = class {
	constructor() {
		_(this, "alpha", 0), _(this, "level", 1), _(this, "share", 0), _(this, "x", 0), _(this, "y", 0);
	}
	advance(e, t, n) {
		let { session: r } = n, i = r.yourDrift, a = n.driftMode && i.run > 0 && M(r.you, r.laps) === "racing", o = e / $.fade;
		this.alpha = a ? Math.min(this.alpha + o, 1) : Math.max(this.alpha - o, 0), a && (this.level = pt(i.run), this.share = i.run * E.dt % ut.stepSeconds / ut.stepSeconds), this.x = r.you.car.x, this.y = r.you.car.y;
	}
	drawWorld(e, t) {
		if (this.alpha <= 0) return;
		let n = ut.most - 1, r = al.from * Math.PI / 180, i = (al.to - al.from) * Math.PI / 180;
		e.save(), e.translate(this.x, this.y), e.scale(t, -t), e.lineCap = "butt";
		for (let t = 0; t < n; t++) {
			let a = r + i * t / n + al.gap / 2, o = r + i * (t + 1) / n - al.gap / 2, s = $c(t + 2);
			e.globalAlpha = this.alpha, e.lineWidth = $.width + 3, e.strokeStyle = "rgba(11, 17, 24, 0.7)", e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), e.lineWidth = $.width, e.strokeStyle = s, e.globalAlpha = this.alpha * (t < this.level - 1 ? 1 : al.dim), e.beginPath(), e.arc(0, 0, $.radius, a, o), e.stroke(), t === this.level - 1 && (e.globalAlpha = this.alpha, e.shadowColor = s, e.shadowBlur = al.glow, e.beginPath(), e.arc(0, 0, $.radius, a, a + (o - a) * this.share), e.stroke(), e.shadowBlur = 0);
		}
		e.restore();
	}
	clear() {
		this.alpha = 0, this.level = 1, this.share = 0;
	}
}, sl = {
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
}, cl = class {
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
				for (let e = 0; e < sl.confetti; e++) this.confetto(r, i);
			}
			this.since += e, this.untilLaunch -= e, this.since < sl.last && this.untilLaunch <= 0 && (this.untilLaunch = dl(sl.every), this.burst(r * (.15 + .7 * Math.random()), i * (.12 + .35 * Math.random())));
			for (let t of this.pieces) t.age += e, t.x += t.vx * e, t.y += t.vy * e, t.turn += t.spin * e, t.spin === 0 ? t.vy += sl.gravity * e : t.x += Math.sin(t.turn) * 30 * e;
			this.pieces = this.pieces.filter((e) => e.age < e.life && e.y < i + 10), this.pieces.length > sl.most && this.pieces.splice(0, this.pieces.length - sl.most);
		}
	}
	colour() {
		return sl.colours[Math.floor(Math.random() * sl.colours.length)];
	}
	confetto(e, t) {
		let n = dl(sl.fall);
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
		for (let r = 0; r < sl.sparks; r++) {
			let i = 2 * Math.PI * r / sl.sparks + Math.random() * .2, a = dl(sl.speed);
			this.pieces.push({
				x: e,
				y: t,
				vx: a * Math.cos(i),
				vy: a * Math.sin(i),
				age: 0,
				life: sl.sparkLife * (.7 + .3 * Math.random()),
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
function ll(e) {
	return Math.abs(Math.atan2(e.vy - E.cgToRear * e.yawRate, Math.max(Math.abs(e.vx), E.minSlipSpeed)));
}
function ul(e) {
	return Math.min(Math.max(e, 0), 1);
}
function dl([e, t]) {
	return e + Math.random() * (t - e);
}
var fl = {
	near: .6,
	clear: 1,
	look: 6,
	gap: .3,
	life: .9,
	colour: "#fff1a8"
}, pl = class {
	constructor() {
		_(this, "close", /* @__PURE__ */ new Set()), _(this, "done", /* @__PURE__ */ new Set()), _(this, "pops", []), _(this, "since", 1e400), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm, this.since += e;
		for (let t of this.pops) t.age += e;
		this.pops = this.pops.filter((e) => e.age < fl.life);
		let { session: r } = n, i = r.lot;
		if (i === void 0 || t <= 0 || M(r.you, r.laps) !== "racing") return;
		let a = r.you.car, o = Math.cos(a.heading), s = Math.sin(a.heading);
		for (let e = 0; e < i.conesX.length; e++) {
			let t = i.conesX[e] - a.x, r = i.conesY[e] - a.y;
			if (Math.abs(t) > fl.look || Math.abs(r) > fl.look) {
				this.close.delete(e) && this.passed(e, n);
				continue;
			}
			let c = Math.max(Math.abs(t * o + r * s) - O.carLength / 2, 0), l = Math.max(Math.abs(-t * s + r * o) - O.carWidth / 2, 0), u = Math.hypot(c, l);
			u < fl.near ? this.close.add(e) : u > fl.clear && this.close.delete(e) && this.passed(e, n);
		}
	}
	passed(e, t) {
		let { session: n } = t;
		n.yourCones[e] === 1 || this.done.has(e) || this.since < fl.gap || (this.done.add(e), this.since = 0, this.pops.push({
			text: "Close!",
			colour: fl.colour,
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
				let r = n.age / fl.life, [i, a] = this.calm ? [1, 1] : dr(n.age, .3);
				e.save(), e.translate(n.x, n.y), e.scale(t, -t), e.translate(0, -14 - (this.calm ? 0 : 24 * r)), e.scale(i, a), e.globalAlpha = r < .5 ? 1 : 1 - (r - .5) / .5, e.font = `800 ${n.size}px system-ui, -apple-system, sans-serif`, e.lineWidth = 4, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(n.text, 0, 0), e.fillStyle = n.colour, e.fillText(n.text, 0, 0), e.restore();
			}
			e.restore();
		}
	}
	clear() {
		this.close.clear(), this.done.clear(), this.pops = [], this.since = 1e400;
	}
}, ml = {
	life: 1.8,
	ahead: "#4fd1a5",
	behind: "#f06b7a",
	font: 30
}, hl = class {
	constructor() {
		_(this, "pop", void 0), _(this, "calm", !1);
	}
	show(e, t) {
		let n = `${t <= 0 ? "-" : "+"}${Vn(Math.abs(t))}`;
		this.pop = {
			label: e,
			text: n,
			colour: t <= 0 ? ml.ahead : ml.behind,
			age: 0
		};
	}
	advance(e, t, n) {
		this.calm = n.calm, this.pop !== void 0 && (this.pop.age += e, this.pop.age >= ml.life && (this.pop = void 0));
	}
	drawScreen(e, t) {
		if (this.pop === void 0) return;
		let { label: n, text: r, colour: i, age: a } = this.pop, o = a / ml.life, s = this.calm ? 1 : 1 + .6 * Math.max(0, 1 - a / .08), [c, l] = this.calm ? [1, 1] : dr(a, .25);
		e.save(), e.globalAlpha = o < .75 ? 1 : 1 - (o - .75) / .25, e.translate(t[0] / 2, 84), e.scale(s * c, s * l), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.font = "700 13px system-ui, -apple-system, sans-serif", e.lineWidth = 4, e.strokeText(n, 0, -24), e.fillStyle = "#e4ebf3", e.fillText(n, 0, -24), e.font = `800 ${ml.font}px system-ui, -apple-system, sans-serif`, e.lineWidth = 6, e.strokeText(r, 0, 0), e.fillStyle = i, e.fillText(r, 0, 0), e.restore();
	}
	clear() {
		this.pop = void 0;
	}
}, gl = {
	from: 10,
	full: 38,
	ease: .4,
	pullBack: .8,
	linesFrom: .45,
	lines: 28,
	length: [40, 110],
	rush: 1100,
	alpha: .35
}, _l = class {
	constructor() {
		_(this, "felt", 0), _(this, "follow", !1), _(this, "calm", !1), _(this, "direction", [1, 0]), _(this, "streaks", []);
	}
	advance(e, t, n) {
		this.follow = n.follow ?? !1, this.calm = n.calm;
		let r = n.session.you.car, i = Math.cos(r.heading), a = Math.sin(r.heading), o = r.vx * i - r.vy * a, s = r.vx * a + r.vy * i, c = Math.hypot(o, s);
		c > 1 && (this.direction = [o / c, -s / c]);
		let l = Math.min(Math.max((c - gl.from) / (gl.full - gl.from), 0), 1);
		this.felt += (l - this.felt) * Math.min(e / gl.ease, 1);
		for (let t of this.streaks) t.along -= gl.rush * e;
	}
	zoom() {
		if (!this.follow || this.calm) return 1;
		let e = this.felt * this.felt * (3 - 2 * this.felt);
		return 1 - (1 - gl.pullBack) * e;
	}
	drawScreen(e, t) {
		let n = (this.felt - gl.linesFrom) / (1 - gl.linesFrom);
		if (!this.follow || this.calm || n <= 0) return;
		let [r, i] = t, a = Math.hypot(r, i) / 2;
		this.streaks.length === 0 && (this.streaks = Array.from({ length: gl.lines }, () => this.streak(a, Math.random() * 2 - 1)));
		let [o, s] = this.direction;
		e.save(), e.translate(r / 2, i / 2), e.beginPath(), this.streaks = this.streaks.map((e) => e.along + e.length < -a ? this.streak(a, 1) : e);
		for (let t of this.streaks) {
			if (Math.abs(t.across) < a * .18) continue;
			let n = o * t.along - s * t.across, r = s * t.along + o * t.across;
			e.moveTo(n, r), e.lineTo(n + o * t.length, r + s * t.length);
		}
		e.strokeStyle = "#ffffff", e.globalAlpha = gl.alpha * Math.min(n, 1), e.lineWidth = 1.5, e.lineCap = "round", e.stroke(), e.restore();
	}
	streak(e, t) {
		return {
			across: (Math.random() * 2 - 1) * e,
			along: t * e,
			length: dl(gl.length)
		};
	}
	clear() {
		this.felt = 0, this.streaks = [];
	}
}, vl = {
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
}, yl = class {
	constructor() {
		_(this, "wait", bl()), _(this, "age", void 0), _(this, "bolts", []);
	}
	advance(e, t, n) {
		this.age !== void 0 && (this.age += e, this.age >= vl.life && (this.age = void 0)), !n.wet || n.calm ? this.age = void 0 : (this.wait -= e, this.wait > 0 || (this.wait = Math.random() < vl.again ? dl(vl.soon) : bl(), this.age = 0, this.bolts = xl()));
	}
	drawScreen(e, [t, n]) {
		if (this.age === void 0) return;
		let r = this.age / vl.life, i = this.age < vl.flicker ? 1 : this.age < 2 * vl.flicker ? .35 : .7 * (1 - r);
		e.save(), e.globalAlpha = vl.flash * i, e.fillStyle = vl.colour, e.fillRect(0, 0, t, n), e.lineJoin = "round", e.lineCap = "round", e.strokeStyle = vl.colour, e.shadowColor = vl.colour, e.shadowBlur = 12, this.bolts.forEach((r, a) => {
			e.globalAlpha = vl.bolt * i * (a === 0 ? 1 : .6), e.lineWidth = a === 0 ? 2.5 : 1.2, e.beginPath();
			for (let [i, a] of r) e.lineTo(i * t, a * n);
			e.stroke();
		}), e.restore();
	}
	clear() {
		this.age = void 0, this.wait = bl();
	}
};
function bl() {
	return vl.least + -Math.log(1 - Math.random()) * (vl.mean - vl.least);
}
function xl() {
	let e = [], t = .15 + Math.random() * .7, n = .3 + Math.random() * .25;
	for (let r = 0; r <= vl.steps; r++) e.push([t, n * r / vl.steps]), t += (Math.random() - .5) * 2 * vl.swing;
	return [e, ...Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => {
		let t = 2 + Math.floor(Math.random() * (vl.steps - 6)), [r, i] = e[t], a = Math.random() < .5 ? -1 : 1, o = [[r, i]];
		for (let e = 0; e < 5; e++) r += a * Math.random() * vl.swing, i += n / vl.steps * (.6 + Math.random() * .6), o.push([r, i]);
		return o;
	})];
}
function Sl() {
	return [
		new Xc(),
		new wa(),
		new Kc(),
		new Jc(),
		new yl(),
		new Vc(),
		new pl(),
		new il(),
		new ol(),
		new Qc(),
		new rl(),
		new cl()
	];
}
// src/drift/countdown.ts
var Cl = {
	light: .7,
	lights: 3,
	after: .8,
	red: "#f06b7a",
	green: "#4fd1a5",
	off: "#26313d",
	panel: "rgba(11, 17, 24, 0.85)"
}, wl = Cl.light * Cl.lights, Tl = class {
	constructor() {
		_(this, "age", void 0), _(this, "calm", !1);
	}
	advance(e, t, n) {
		this.calm = n.calm;
		let { session: r } = n;
		this.age = r.started ? this.age === void 0 ? r.steps > 0 ? wl + Cl.after : 0 : Math.min(this.age + e, wl + Cl.after) : void 0;
	}
	holding() {
		return this.age === void 0 || this.age < wl;
	}
	drawScreen(e, t) {
		if (this.age === void 0 || this.age >= wl + Cl.after) return;
		let n = this.age, r = n >= wl, i = r ? 1 - (n - wl) / Cl.after : 1, [a, o] = t;
		e.save(), e.globalAlpha = i;
		let s = Cl.lights * 2 * 11 + (Cl.lights + 1) * 10, c = (a - s) / 2;
		e.fillStyle = Cl.panel, e.fillRect(c, 10, s, 36);
		for (let t = 0; t < Cl.lights; t++) {
			let i = r || n >= t * Cl.light;
			e.fillStyle = r ? Cl.green : i ? Cl.red : Cl.off, e.beginPath(), e.arc(c + 10 + 11 + t * 32, 28, 11, 0, 2 * Math.PI), e.fill();
		}
		let l = r ? n - wl : n % Cl.light, u = r ? "GO!" : String(Cl.lights - Math.floor(n / Cl.light)), d = this.calm ? 1 : 1 + (r ? 1.2 : .7) * Math.max(0, 1 - l / .1), [f, p] = this.calm ? [1, 1] : dr(l, r ? .35 : .2);
		e.translate(a / 2, o * .42), e.scale(d * f, d * p), e.font = `800 ${Math.round(Math.min(Math.max(a / 7, 40), 96))}px system-ui, -apple-system, sans-serif`, e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round", e.lineWidth = 8, e.strokeStyle = "rgba(11, 17, 24, 0.85)", e.strokeText(u, 0, 0), e.fillStyle = r ? Cl.green : "#e4ebf3", e.fillText(u, 0, 0), e.restore();
	}
	clear() {
		this.age = void 0;
	}
}, El = "drift-racers", Dl = [
	.25,
	.5,
	1,
	2,
	4
], Ol = 40, kl = 560, Al = 3, jl = 4, Ml = {
	ppo: "self-taught ghost",
	imitation: "copycat ghost",
	rule: "rule driver"
}, Nl = "On an ice track the tyres hold almost nothing sideways, so the car keeps sliding the way it was going. Steer into the bend to swing the nose round until it points straight across it, about 90 degrees, then steer the other way and hold it with the gas on: that keeps the angle, and the front tyres and the gas pull the car round. A countersteer at a smaller angle straightens the car instead, and so does any countersteer with both pedals up: let go of the gas and steer out to leave a slide. Tap the brake mid-slide to slow down and tighten the line. Let go of the steering for more than a moment and the car straightens up too. A quick flick from one side to the other costs grip for a moment, so swing once and hold. Snow past the edge slows you down, and all four wheels in the snow puts you out. Ice tracks are always dry and have no drift mode. Glide School is one straight into one bend to practise on: get up to speed, start the swing about 15 m before the bend, hold the countersteer round it and cross the finish line after it. Hairpin School adds a second bend: a turn all the way back on itself to the left, then a quarter turn to the right, so you catch one slide and swing into the next. The practice courses after it get a little narrower and tighter each time, with more bends and quicker switches of side, up to Final Exam, which is nearly as tight as the full ice tracks.", Pl = `On a sand track the tyres hold about ${Math.round(100 * A.sand.grip)}% of what they hold on asphalt and the sand drags at the car all the time, so lifting off slows you hard and a big slide digs the tyres in and costs speed, and the fast way round is to keep the gas on and take wide, round lines with small slides. Soft sand past the edge is far heavier still, sand tracks are always dry since rain only packs sand harder, and the rule driver is the only ghost here.`, Fl = `A concrete lot is the polished floor of a parking garage, where the tyres hold about ${Math.round(100 * A.concrete.grip)}% of what they hold on asphalt but the car rolls just as freely, so the back steps out at lower speeds, slides go on for longer and a hard launch spins the wheels. Concrete lots are always dry, since a wet polished floor is close to ice, and the rule driver is the only ghost here.`, Il = `On a cone lot the whole lot is asphalt and the cones mark the course, so you can run wide and keep a drift going, but every cone you knock over adds ${k.penalty} s to your result and going more than ${k.apron} m past them puts you out.`, Ll = "\n.ai-game--drift-racers .dr-trophy { color: var(--ag-warn); font-weight: 600; }\n.ai-game--drift-racers .dr-trophy:empty { display: none; }\n.ai-game--drift-racers .dr-trophies { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }\n.ai-game--drift-racers .dr-trophies th, .ai-game--drift-racers .dr-trophies td { padding: 3px 4px; text-align: center; font-weight: 400; color: var(--ag-muted); }\n.ai-game--drift-racers .dr-trophies th[scope=\"row\"] { text-align: left; white-space: nowrap; }\n.ai-game--drift-racers .dr-trophies tr.dr-now th, .ai-game--drift-racers .dr-trophies tr.dr-now td { background: var(--ag-raised); color: var(--ag-ink); }\n.ai-game--drift-racers .dr-cup { display: inline-flex; vertical-align: middle; }\n.ai-game--drift-racers .dr-cup .ag-trophy-cup { width: 20px; height: 20px; fill: var(--ag-raised); stroke: var(--ag-line); stroke-width: 1; }\n.ai-game--drift-racers .dr-cup.dr-won .ag-trophy-cup { fill: #8a5a32; stroke: #a8754a; }\n.ai-game--drift-racers .dr-cup-silver.dr-won .ag-trophy-cup { fill: #c9d3de; stroke: #c9d3de; }\n.ai-game--drift-racers .dr-cup-gold .ag-trophy-cup { width: 28px; height: 28px; }\n.ai-game--drift-racers .dr-cup-gold.dr-won .ag-trophy-cup { fill: #f5c842; stroke: #f5c842; }\n.ai-game--drift-racers .dr-gold-line { display: flex; align-items: center; gap: 8px; }\n.ai-game--drift-racers .dr-canvas {\n  display: block; width: 100%; aspect-ratio: 16 / 10; min-height: 240px; max-height: 70vh;\n  border-radius: var(--ag-radius); background: #2c4a2f; touch-action: none;\n}\n.ai-game--drift-racers .dr-pads { display: none; justify-content: space-between; gap: 8px; }\n.ai-game--drift-racers .dr-pads .ag-row { flex-wrap: nowrap; flex: 1 1 0; gap: 6px; }\n.ai-game--drift-racers .dr-pads .ag-row + .ag-row { flex-grow: 1.6; }\n.ai-game--drift-racers .dr-pad {\n  min-width: 0; flex: 1 1 0; min-height: 56px; padding: 8px 6px; font-size: 16px; user-select: none; -webkit-user-select: none;\n  touch-action: none; -webkit-touch-callout: none;\n}\n.ai-game--drift-racers .dr-pad[data-held=\"true\"] { background: var(--ag-accent); border-color: var(--ag-accent); }\n@media (hover: none) and (pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n@media (any-pointer: coarse) {\n  .ai-game--drift-racers .dr-pads { display: flex; }\n}\n.ai-game--drift-racers .dr-table { width: 100%; border-collapse: collapse; font-size: 14px; }\n.ai-game--drift-racers .dr-table th { text-align: left; color: var(--ag-muted); font-weight: 400; padding: 2px 4px; }\n.ai-game--drift-racers .dr-table td { padding: 4px; font-variant-numeric: tabular-nums; }\n.ai-game--drift-racers .dr-dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }\n.ai-game--drift-racers .dr-out { color: var(--ag-bad); font-weight: 600; }\n.ai-game--drift-racers p { margin: 0; line-height: 1.45; }\n.ai-game--drift-racers .dr-times { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.ai-game--drift-racers .dr-times .ag-stat strong { font-size: 22px; }\n.ai-game--drift-racers .dr-new { color: var(--ag-good); }\n/* A picker's label stays on the same line as its drop-down when the row wraps on a phone. */\n.ai-game--drift-racers .dr-pick { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }\n";
function Rl(e) {
	return !zl(e) && e?.course !== !0 && e?.built !== !0;
}
function zl(e) {
	return e !== void 0 && (e.level !== void 0 || e.randomLot === !0);
}
function Bl(e) {
	return e !== void 0 && (e.lot !== void 0 || e.randomLot === !0);
}
function Vl(e) {
	return {
		dirt: "dirt",
		ice: "ice",
		sand: "sand",
		concrete: "concrete",
		lots: "lot"
	}[e] ?? "asphalt";
}
function Hl() {
	let e = {
		easy: "Easy",
		medium: "Medium",
		hard: "Hard",
		expert: "Expert"
	}, t = Ve(), n = Ye(), r = (n) => t.filter((e) => e.kind === n).map(({ name: t, level: r, track: i }) => ({
		id: `${n}:${t}`,
		label: `${t} (${e[r].toLowerCase()})`,
		track: i
	}));
	return [
		{
			id: "roads",
			title: "Roads",
			tracks: [...Re().map(({ name: t, level: n, track: r }) => ({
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
			tracks: [...We().map(({ name: e, track: t }) => ({
				id: `course:${e}`,
				label: `${e} (practice)`,
				track: t,
				ice: !0,
				course: !0
			})), ...Ue().map(({ name: e, track: t }) => ({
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
			tracks: Object.keys(Ne).map((t) => ({
				id: `level:${t}`,
				label: e[t],
				level: t
			}))
		}
	];
}
function Ul() {
	return 1 + Math.floor(Math.random() * 99999);
}
function Wl(e, t) {
	for (let n = 0; n < 20; n++) try {
		return {
			track: Le(t + n, e),
			seed: t + n
		};
	} catch {}
	throw Error(`No ${e} track near seed ${t}`);
}
function Gl(e) {
	for (let t = 0; t < 20; t++) try {
		return {
			lot: it(e + t),
			seed: e + t
		};
	} catch {}
	throw Error(`No cone lot near seed ${e}`);
}
function Kl(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window;
	s(n, El, Ll + ne);
	let i = ie(e, El);
	e.dataset.version = "2a5eb21";
	let a = Hl(), o = new Si(El, At(r)), c = li(r.location?.hash ?? "", o), l = o.choices();
	l.length > 0 && a.push({
		...vi,
		tracks: l
	});
	let u = a.flatMap((e) => e.tracks), d = (e) => a.find((t) => t.tracks.includes(e)), f = u.find((e) => e.id === c.id) ?? a[0].tracks[0], m = 0, h, g = !1, _ = !1, v = 1, x = "ppo", S = {}, C = !1, oe = new Ii(El, At(r)), w = oe.get().camera, se = w === "auto" ? void 0 : w === "whole", ce = !1, T = 1, le = Rn(), ue = {
		pause: !1,
		reset: !1
	}, de = () => {
		let e = Oi(r, 0);
		return (e && Di(e)) ?? zn(le);
	}, D = _n(f.track, 1), fe = {
		track: f.id,
		seed: 0,
		wet: !1,
		drift: !1,
		laps: 1
	}, pe, me = "2a5eb21", he = () => {
		pe = Mi(D, fe, me) ?? pe;
	}, ge = ji(n, () => Mi(D, fe, me) ?? pe), _e = wc(D.track), ve = new fr(), ye = new Tl(), be = new _l(), O = new hl(), xe = new Sr(), Se = [
		be,
		...Sl(),
		O,
		ve,
		xe,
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
	})(), Oe = (e, t = "best") => {
		let n = Number(De?.getItem(`drift-racers:${t}:${e}`) ?? NaN);
		return Number.isFinite(n) && n > 0 ? n : void 0;
	}, ke = (e, t, n = "best") => {
		try {
			De?.setItem(`${El}:${n}:${e}`, t.toFixed(3));
		} catch {}
	}, Ae = () => Number(De?.getItem("drift-racers:runs") ?? 0) || 0, je = Ae(), Me, Ne = () => {
		if (Me !== D && D.started) {
			Me = D, je = Ae();
			try {
				De?.setItem(`${El}:runs`, String(je + 1));
			} catch {}
		}
	}, Pe = () => je >= Al ? 0 : Math.min(Math.max(jl - On(D), 0), 1), Fe = !1, Ie = "", Le = x, Re = new jt(El, At(r));
	Re.forget(Xn), Re.forget(or);
	let ze = ra(n, Re), Be = ta(n, Re, a.map((e) => {
		let t = e.tracks.filter(Rl), n = t.find((e) => e.track !== void 0)?.track;
		return {
			title: e.title,
			tracks: t.map((e) => e.id),
			outline: n && {
				x: n.centreX,
				y: n.centreY
			},
			surface: Vl(e.id)
		};
	})), Ve = y("p", { class: "dr-trophy" }), He = y("p", { class: "dr-trophy" }), Ue = y("select", {
		id: ee("dr-type"),
		class: "ag-select"
	});
	for (let e of a) Ue.append(y("option", { value: e.id }, e.title));
	let We = y("select", {
		id: ee("dr-track"),
		class: "ag-select"
	}), Ge = /* @__PURE__ */ new Map(), Ke = (e) => {
		We.replaceChildren(...e.tracks.map((e) => y("option", {
			value: e.id,
			"data-label": e.label
		}, e.label)));
	};
	Ue.value = d(f).id, Ke(d(f)), We.value = f.id;
	let qe = re(Ue, ee("dr-type-pick")), Je = re(We, ee("dr-track-pick")), Ye = b("New track", () => {
		m = Ul(), j();
	}), Xe = b("Build a level", () => {
		let e = f.made;
		_i(n, {
			testDrive: (t) => Ut(t, e),
			close: Pt
		}, e);
	}), Ze = y("span", { class: "ag-muted ag-numbers" }), Qe = y("span", { class: "ag-muted ag-numbers" }), $e = b("Wet track", () => {
		g = !g, j(!1);
	}, { "aria-pressed": "false" }), et = b("Drift mode", () => {
		_ = !_, Rt(), j(!1);
	}, { "aria-pressed": "false" }), tt = b("Reset", () => Vt(), { class: "ag-button ag-primary" }), nt = ee("dr-laps"), rt = y("select", {
		id: nt,
		class: "ag-select"
	});
	for (let e of dn) rt.append(y("option", { value: String(e) }, String(e)));
	rt.value = "1";
	let it = ee("dr-ghost"), A = y("select", {
		id: it,
		class: "ag-select"
	});
	for (let e of Hn) A.append(y("option", {
		value: e,
		"data-label": Un[e]
	}, Un[e]));
	A.value = x, i.top.append(y("div", { class: "ag-row" }, y("span", { class: "dr-pick" }, y("label", {
		for: qe.id,
		class: "ag-muted"
	}, "Type"), qe.element), y("span", { class: "dr-pick" }, y("label", {
		for: Je.id,
		class: "ag-muted"
	}, "Track"), Je.element), Ye, Xe, Ze, Qe), y("div", { class: "ag-row" }, y("label", {
		for: it,
		class: "ag-muted"
	}, "Ghost"), A, y("label", {
		for: nt,
		class: "ag-muted"
	}, "Laps"), rt, $e, et, tt));
	let at = y("strong", {}, "None yet"), ot = y("span", {}, "Your best on this track"), st = y("strong", {}, ""), ct = "", lt = y("span", {}, "The ghost's lap"), ut = y("div", { class: "ag-stats dr-times" }, y("div", { class: "ag-stat" }, at, ot), y("div", { class: "ag-stat" }, st, lt)), dt = y("canvas", {
		class: "dr-canvas",
		tabindex: "0",
		"aria-label": "The race track, seen from above"
	}), ft = dt.getContext("2d");
	if (ft === null) throw Error("This browser cannot draw on a canvas.");
	let mt = b("Pause", () => Ht(!ce), { "aria-pressed": "false" }), ht = b("Step", () => {
		D.started = !0, Dn(D, de()), un(0, E.dt);
	}), gt = ee("dr-speed"), _t = y("select", {
		id: gt,
		class: "ag-select"
	});
	for (let e of Dl) _t.append(y("option", { value: String(e) }, `${e}x`));
	_t.value = "1";
	let vt = b("Follow car", () => {
		se = !(se ?? pn()), oe.set({ camera: se ? "whole" : "follow" }), vt.setAttribute("aria-pressed", String(!se)), Pt();
	}, { "aria-pressed": "false" }), yt = (e, t, n) => {
		let r = y("button", {
			type: "button",
			class: "ag-button dr-pad",
			"aria-label": n
		}, e), i = (e) => (n) => {
			n.preventDefault(), le = {
				...le,
				[t]: e
			}, r.setAttribute("data-held", String(e)), e && (D.started = !0);
		};
		r.addEventListener("pointerdown", i(!0));
		for (let e of [
			"pointerup",
			"pointercancel",
			"pointerleave"
		]) r.addEventListener(e, i(!1));
		return r.addEventListener("contextmenu", (e) => e.preventDefault()), r;
	}, bt = y("div", { class: "dr-pads" }, y("div", { class: "ag-row" }, yt("◀", "left", "Steer left"), yt("▶", "right", "Steer right")), y("div", { class: "ag-row" }, yt("Brake", "brake", "Brake"), yt("Slide", "handbrake", "Handbrake"), yt("Gas", "gas", "Gas"))), xt = y("p", { class: "ag-muted" }, y("span", { class: "ag-keys-only" }, "You drive the orange car and the ghost is the pale blue one. Drive with the arrow keys or WASD and press space to pull the handbrake, so the back steps out into a slide. Hold down or S to brake, and keep holding it once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth. Press R to reset and P to pause. A game controller works too: steer with the left stick, the right trigger is the gas, the left trigger brakes, and A pulls the handbrake. Start pauses and Select resets.", " ", Il, " ", Nl, " ", Pl, " ", Fl), y("span", { class: "ag-touch-only" }, "You drive the orange car and the ghost is the pale blue one. Hold the buttons under the track to drive and hold Slide to pull the handbrake, so the back steps out into a slide. Keep holding Brake once the car has stopped to back up. A held slide grips harder than a turning tyre, so drifting through a bend is the fast way round. Turn in with the gas held, or lift or brake as you turn in, and the back steps out. Keep the gas held and the drift lasts, steer to tighten or open it, and lift off to end it. In drift mode every second of drifting takes time off your lap, and the longer one drift lasts the more each second is worth.", " ", Il, " ", Nl, " ", Pl, " ", Fl));
	i.stage.append(ut, dt, bt, y("div", { class: "ag-row" }, mt, ht, y("label", {
		for: gt,
		class: "ag-muted"
	}, "Speed"), _t, vt, ge.element), xt);
	let St = y("p", {
		class: "ag-status",
		role: "status"
	}), wt = {
		you: y("tr"),
		ghost: y("tr")
	}, Tt = y("tr"), Et = y("table", { class: "dr-table" }, y("thead", {}, Tt), y("tbody", {}, wt.you, wt.ghost)), Ot = y("p", { class: "ag-muted ag-numbers" }), kt = y("p", { class: "ag-muted ag-numbers" }), Mt = y("p", { class: "ag-muted" });
	i.side.append(te("Race", Et, St, He, Ve, Ot, kt), te("The ghosts", y("p", {}, "The self-taught ghost is a network that learned by racing on its own and was rewarded for fast laps, so it drifts hard and is seconds quicker than the others. Its fastest network goes off on many hard tracks, and then a second one races instead, since that one trained on every level and in the wet and finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes off the next easier ghost races instead."), y("p", {}, "The copycat ghost is a network that learned by copying the rule driver, so it drives much like it and finishes almost every track. The rule driver aims at a point on the middle of the track ahead and brakes for each bend early enough to keep its grip, and it never drifts on purpose."), y("p", {}, "No ghost trained on ice. The learned ghosts all slide off early on every ice track, so the rule driver races there. On ice it drives by a rule of its own: it swings the nose off its path toward the bend, mostly under 10 degrees and never more than about 20, then holds it there by steering the other way with the gas on. It takes 39 to 43 seconds a lap, 12 to 29 seconds on the practice courses. It never swings as far as 90 degrees, so a full swing and countersteer leaves room to beat it."), Mt, y("p", { class: "ag-muted" }, "No ghost ever touches your car, so you race its time and not its line. All four wheels on the grass or snow means a DQ for either of you, and on a cone lot the ghost has its own set of cones and pays for every one it knocks over too.")), ze.element, Be.element);
	function Nt() {
		return `${f.id}:${m}:${g ? "wet" : "dry"}${_ ? ":drift" : ""}${v > 1 ? `:laps${v}` : ""}`;
	}
	function Pt() {
		dt.focus({ preventScroll: !0 });
	}
	function j(e = !0, t = !0) {
		f = u.find((e) => e.id === We.value) ?? f;
		let n;
		if (f.randomLot === !0) {
			if (e || m === 0 || h === void 0) {
				let e = Gl(m === 0 ? Ul() : m);
				m = e.seed, h = e.lot;
			}
			n = h.track, Ze.textContent = `Lot ${m}`;
		} else if (f.level !== void 0) {
			if (h = void 0, e || m === 0) {
				let e = Wl(f.level, m === 0 ? Ul() : m);
				m = e.seed, n = e.track;
			} else n = D.track;
			Ze.textContent = `Track ${m}`;
		} else m = 0, h = f.lot, n = f.track, Ze.textContent = "";
		Ye.disabled = !zl(f), Xe.textContent = f.built === !0 ? "Edit this level" : "Build a level", f.ice === !0 && (g = !1, _ && (_ = !1, Rt())), f.floor !== void 0 && (g = !1), $e.disabled = f.ice === !0 || f.floor !== void 0, et.disabled = f.ice === !0, $e.setAttribute("aria-pressed", String(g)), et.setAttribute("aria-pressed", String(_)), rt.disabled = f.course === !0, f.course === !0 && (v = 1, rt.value = "1");
		let r = v > 1 ? ` over ${v} laps` : "";
		ot.textContent = _ ? `Your best drift score${r}` : v > 1 ? `Your best${r}` : "Your best on this track", lt.textContent = _ ? `The ghost's drift score${r}` : v > 1 ? `The ghost's time${r}` : "The ghost's lap";
		let i = g ? fn : 1, a = f.floor !== void 0, o = Gn(n, i, _, a ? "rule" : x, S, v, h);
		he(), D = _n(n, i, o.driver, v, h), fe = {
			track: f.id,
			seed: m,
			wet: g,
			drift: _,
			laps: v
		}, _e = wc(n, h, f.id.split(":")[1] ?? ""), zt();
		let s = Ln(n);
		Qe.textContent = h === void 0 ? n.ice ? "100% ice" : n.floor === "sand" ? "100% sand" : s.dirt === 0 ? "100% road" : s.road === 0 ? "100% dirt" : `${s.road}% road, ${s.dirt}% dirt` : `${h.conesX.length} cones on ${n.floor === "concrete" ? "polished concrete" : "asphalt"}`, ct = o.lap === void 0 ? "Does not finish" : Vn(o.lap), Mt.textContent = a ? `No learned ghost has been trained on ${f.floor === "sand" ? "sand" : "polished concrete"} yet, so the rule driver is the only ghost here and has the only cup in each condition.` : Lt(o.name), Le = o.name;
		for (let e of A.options) e.hidden = a && e.value !== "rule", e.disabled = e.hidden;
		A.value = a ? "rule" : x, It(), Fe = !1, Ie = "", Ve.textContent = "", t && Pt();
	}
	function Ft() {
		return $n(f.id, !Rl(f));
	}
	function It() {
		let e = Ft(), t = Qn(g, _);
		ze.element.hidden = e === void 0, e !== void 0 && ze.show(e, t), Be.refresh();
		let n = (e) => e ? " 🏆" : "";
		for (let r of A.options) {
			let i = e !== void 0 && Re.has(er(e, t, r.value));
			r.textContent = r.dataset.label + n(i);
		}
		for (let e of We.options) Rl(u.find((t) => t.id === e.value)) && (e.textContent = e.dataset.label + n(Re.has(nr(e.value))));
		qe.sync(), Je.sync();
	}
	function Lt(e) {
		if (e === x) return "";
		let t = `so the ${Ml[e]} races instead`;
		return C ? `The learned ghosts could not be loaded, ${t}.` : Wn(x, _).every((e) => S[e] === void 0) ? `The ${Ml[x]} is still loading, ${t} for now.` : `The ${Ml[x]} goes off on this track, ${t}.`;
	}
	function Rt() {
		for (let e of Hn.slice(Hn.indexOf(x)).flatMap((e) => Wn(e, _))) S[e] === void 0 && t.entry(e).then((n) => {
			let r = n.settings ?? {}, i = Array.from({ length: r.depth ?? 0 }, () => r.width ?? 0);
			return t.load(e, (e) => Dt(Ct(e, i), r.hold ?? 1));
		}).then((t) => {
			S[e] = t, D.started || j(!1, !1);
		}).catch(() => {
			C = !0, D.started || j(!1, !1);
		});
	}
	function zt() {
		for (let e of Se) e.clear();
		Te = void 0;
		let e = Nt();
		Ce = {
			best: Oe(e),
			bestHalf: Oe(e, "split"),
			half: void 0,
			finished: !1
		};
	}
	function Bt() {
		Ce.half === void 0 && An(D, D.you) >= .5 && M(D.you, D.laps) === "racing" && (Ce.half = D.you.steps * E.dt, Ce.bestHalf !== void 0 && O.show("Halfway", Ce.half - Ce.bestHalf));
		let e = Nn(D, _);
		e === void 0 || Ce.finished || (Ce.finished = !0, Ce.best !== void 0 && O.show(_ ? "Drift score" : "Finish", e - Ce.best), Ce.half !== void 0 && e < (Ce.best ?? 1e400) && ke(Nt(), Ce.half, "split"));
	}
	function Vt() {
		he(), D = _n(D.track, D.grip, D.ghostDriver, D.laps, D.lot), zt(), Fe = !1, Ie = "", Ve.textContent = "", Pt();
	}
	function Ht(e) {
		ce = e, mt.textContent = ce ? "Resume" : "Pause", mt.setAttribute("aria-pressed", String(ce)), ht.disabled = !ce;
	}
	function Ut(e, t) {
		let n = o.add(e, t), r = a.find((e) => e.id === vi.id);
		r === void 0 && (r = {
			...vi,
			tracks: []
		}, a.push(r), Ue.append(y("option", { value: r.id }, r.title))), r.tracks = o.choices(), u = a.flatMap((e) => e.tracks), Ue.value = r.id, Ke(r), We.value = n, Wt();
	}
	function Wt() {
		m = 0;
		let e = Bl(f);
		Bl(u.find((e) => e.id === We.value)) && !e && !_ && (_ = !0, Rt()), j(), Ge.set(d(f).id, f.id);
	}
	We.addEventListener("change", Wt), Ue.addEventListener("change", () => {
		let e = a.find((e) => e.id === Ue.value);
		Ke(e), We.value = Ge.get(e.id) ?? e.tracks[0].id, Wt();
	}), rt.addEventListener("change", () => {
		v = Number(rt.value), j(!1);
	}), A.addEventListener("change", () => {
		x = A.value, Rt(), j(!1);
	}), _t.addEventListener("change", () => {
		T = Number(_t.value), Pt();
	});
	function Gt(e, t, n, r, i, a) {
		let o = M(r, D.laps), s = Mn(r, i, _, a), c = o === "finished" ? "Finished" : o === "disqualified" ? "DQ" : o === "out of time" ? "Out of time" : D.laps > 1 ? `Lap ${jn(D, r)} of ${D.laps}` : `${Math.floor(100 * An(D, r))}%`, l = Vn(s === void 0 ? Math.min(r.steps * E.dt, 180 * D.laps) : s);
		e.replaceChildren(y("td", {}, y("span", {
			class: "dr-dot",
			style: `background:${n}`
		}), t), y("td", o === "disqualified" ? { class: "dr-out" } : {}, c), y("td", {}, l), ...D.lot === void 0 ? [] : [y("td", {}, String(a))]);
	}
	function Kt() {
		let e = M(D.you, D.laps), t = M(D.ghost, D.laps), n = Nn(D, _), r = Pn(D, _);
		if (e === "disqualified" && D.lot !== void 0) return `You are out because all four wheels went more than ${k.apron} m past the cones, so press Reset to race again.`;
		if (e === "disqualified") return "You are out because all four wheels left the track, so press Reset to race again.";
		if (e === "out of time") return "The time ran out before the finish, so press Reset to try again.";
		if (n !== void 0 && r !== void 0) {
			let e = Math.abs(n - r);
			return n < r ? `You beat the ghost by ${Vn(e)}.` : n > r ? `The ghost beat you by ${Vn(e)}.` : "You tied with the ghost.";
		}
		return n !== void 0 && t === "disqualified" ? "You finished and the ghost went off the track." : n !== void 0 && Fn(D, _) ? "You crossed the line first, so you beat the ghost." : n === void 0 ? r === void 0 ? "" : "The ghost has finished, so the clock is now yours to beat." : "You finished, and the ghost is still racing.";
	}
	function qt() {
		st.textContent = vn(D) ? ct : "Hidden", vt.setAttribute("aria-pressed", String(!(se ?? pn()))), Tt.replaceChildren(y("th", {}, "Car"), y("th", {}, "Lap"), y("th", {}, "Time"), ...D.lot === void 0 ? [] : [y("th", {}, "Cones")]), Gt(wt.you, "You", "#e0a43a", D.you, D.yourDrift, Cn(D.yourCones)), Gt(wt.ghost, "Ghost", "#8fb5e4", D.ghost, D.ghostDrift, Cn(D.ghostCones));
		let e = Kt();
		St.textContent = e;
		let t = M(D.you, D.laps);
		St.classList.toggle("ag-error", t === "disqualified" || t === "out of time");
		let n = Nn(D, _), r = Nt();
		n !== void 0 && !Fe && (Oe(r) ?? 1e400) > n && (ke(r, n), Fe = !0, i.live.textContent = `New best ${_ ? "drift score" : "lap"} of ${Vn(n)}.`);
		let a = Vn(D.driftSteps * E.dt), o = Vn(D.longestRun * E.dt), s = Cn(D.yourCones);
		kt.textContent = s === 0 ? "" : `You knocked over ${s} ${s === 1 ? "cone" : "cones"}, which adds ${Vn(s * k.penalty)} to your ${_ ? "drift score" : "time"}.`, Ot.textContent = D.driftSteps === 0 ? "" : _ ? `You drifted for ${a}, ${o} at most in one go, and drifting took ${Vn(D.yourDrift.bonus)} off your time.` : `You drifted for ${a} of this ${D.laps > 1 ? "race" : "lap"}, and ${o} at most in one go.`;
		let c = Oe(r);
		at.textContent = c === void 0 ? "None yet" : Vn(c), at.classList.toggle("dr-new", Fe), e !== Ie && (Ie = e, e !== "" && (i.live.textContent = e)), Jt(e);
	}
	function Jt(e) {
		let t = Ft();
		if (t === void 0) return;
		let n = rr(Fn(D, _), Le);
		if (n.length === 0) return;
		let r = Qn(g, _), a = sr(Re, t, r, n);
		if (a.ghosts.length === 0) return;
		let o = a.ghosts.map((e) => `the ${Ml[e]}`), s = `New cup for beating ${o.length === 1 ? o[0] : `${o.slice(0, -1).join(", ")} and ${o.at(-1)}`} on this track (${r.label.toLowerCase()}).`;
		a.silver && (s += " Every ghost is beaten here in this condition, so the silver trophy is yours."), a.gold && (s += " That was the last silver on this track, so you win its gold trophy."), Ve.textContent = s, i.live.textContent = `${e} ${s}`, xe.show(Yt(t, r, a)), It();
	}
	function Yt(e, t, n) {
		let r = ar(e, t), i = r.filter((n) => Re.has(er(e, t, n))).length, a = [{
			kind: "bronze",
			count: n.ghosts.length,
			caption: `${i} of ${r.length} ${r.length === 1 ? "cup" : "cups"}`
		}];
		if (n.silver) {
			let t = Zn(e), n = t.filter((t) => Re.has(tr(e, t))).length;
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
	function Xt() {
		let e = D.yourDrift, t = e.run > 0 ? [`Drift ${Vn(e.run * E.dt)}${_ ? ` x${pt(e.run)}` : ""}`] : [];
		return _ && e.bonus >= .05 ? [...t, `-${Vn(e.bonus)}`] : t;
	}
	function Zt() {
		let e = Cn(D.yourCones);
		return D.lot !== void 0 && e > 0 ? [`Cones ${e} +${Vn(e * k.penalty)}`] : [];
	}
	function Qt() {
		let e = r.matchMedia?.("(hover: none) and (pointer: coarse)").matches ?? !1;
		return D.started ? ce ? "Paused" : D.you.disqualified ? "You are out, so press Reset to race again" : vn(D) ? "The race is over, so press Reset to race again" : "" : e ? "Hold Gas to start the race" : "Press up or W to start the race";
	}
	function $t() {
		let t = n.activeElement;
		return t instanceof HTMLSelectElement || t instanceof HTMLInputElement ? !1 : p(e) || t !== null && e.contains(t);
	}
	let en = (e) => {
		if (e.ctrlKey || e.metaKey || e.altKey || !$t()) return;
		let t = Bn(e.code);
		t === void 0 ? e.code === "KeyR" && !e.repeat ? (e.preventDefault(), Vt()) : e.code === "KeyP" && !e.repeat && (e.preventDefault(), Ht(!ce)) : (e.preventDefault(), le = {
			...le,
			[t]: !0
		}, t !== "handbrake" && (D.started = !0));
	}, tn = (e) => {
		let t = Bn(e.code);
		t !== void 0 && ($t() && e.preventDefault(), le = {
			...le,
			[t]: !1
		});
	}, nn = () => {
		le = Rn();
	};
	function rn() {
		let e = Oi(r, 0), t = e && Di(e);
		t !== void 0 && (t.steer !== 0 || t.throttle !== 0) && (D.started = !0);
		let { presses: n, now: i } = ki(e, ue);
		ue = i, n.pause && Ht(!ce), n.reset && Vt();
	}
	r.addEventListener("keydown", en), r.addEventListener("keyup", tn), r.addEventListener("blur", nn);
	let an = 0, on, sn = 0, cn = 0, ln = (e) => {
		let t = on === void 0 ? 0 : Math.min((e - on) / 1e3, .25);
		on = e, Ee = e / 1e3, Ne(), rn();
		let n = 0;
		if (!ce && D.started && !ve.holding() && !ye.holding()) {
			for (an += t * T; an >= E.dt && n < Ol;) Dn(D, de()), an -= E.dt, n += 1;
			n === Ol && (an = 0);
		} else an = 0;
		un(ce ? 0 : t, n * E.dt), mn(), cn += 1, cn % 4 == 0 && (qt(), ge.refresh(D.recorder.inputs.length > 0 || pe !== void 0)), sn = r.requestAnimationFrame(ln);
	};
	function un(e, t) {
		let n = pr(D, _), r = n === "win" && !ve.revealed() ? void 0 : n, i = {
			session: D,
			wet: g,
			calm: we,
			won: n === "win",
			lost: n === "lose",
			shown: r !== void 0,
			driftMode: _,
			follow: !(se ?? pn())
		};
		Bt();
		for (let n of Se) n.advance(e, t, i);
		r === void 0 ? Te = void 0 : Te?.result !== r && (Te = {
			result: r,
			at: Ee
		});
	}
	function pn() {
		return dt.getBoundingClientRect().width >= kl;
	}
	function mn() {
		let e = dt.getBoundingClientRect(), t = Math.min(r.devicePixelRatio || 1, 2), n = Math.max(1, Math.round(e.width)), i = Math.max(1, Math.round(e.height));
		(dt.width !== Math.round(n * t) || dt.height !== Math.round(i * t)) && (dt.width = Math.round(n * t), dt.height = Math.round(i * t));
		let a = Math.round(Math.hypot(D.you.car.vx, D.you.car.vy) * 3.6);
		Rc(ft, {
			track: D.track,
			paths: _e,
			lot: D.lot,
			knocked: D.yourCones,
			flights: D.flights,
			you: D.you,
			ghost: D.ghost,
			marks: D.marks,
			whole: se ?? pn(),
			readout: [
				`${Vn(On(D))}`,
				`${a} km/h`,
				...Xt(),
				...Zt()
			],
			banner: Qt(),
			glow: Pe(),
			effects: Se,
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
	return Ht(!1), j(!0, !1), c.problem !== void 0 && (He.textContent = `The level in this link could not be opened: ${c.problem}.`), Rt(), qt(), sn = r.requestAnimationFrame(ln), { destroy() {
		r.cancelAnimationFrame(sn), r.removeEventListener("keydown", en), r.removeEventListener("keyup", tn), r.removeEventListener("blur", nn), ae(e, El);
	} };
}
// src/games/drift-racers.ts
var ql = new v(new URL(
	/* @vite-ignore */
	"./models/",
	import.meta.url
)), Jl = u(El, (e) => Kl(e, ql));
export { Jl as mount };
