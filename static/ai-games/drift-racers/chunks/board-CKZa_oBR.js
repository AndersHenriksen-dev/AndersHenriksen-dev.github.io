import { t as e } from "./theme-BHHrony1.js";
// src/drift/together/share.ts
var t = "ghost=", n = "A friend";
function r(e) {
	let t = [...e.replace(/[\p{C}]/gu, "").replace(/\s+/gu, " ").trim()].slice(0, 20).join("").trim();
	return t === "" ? n : t;
}
function i({ logValue: e, toBase64Url: t }, n) {
	let i = JSON.stringify({
		name: r(n.name),
		...e(n.log)
	});
	return t(new TextEncoder().encode(i));
}
function a({ fromBase64Url: e, logFrom: t, MOST_TEXT: n }, i) {
	if (i.length > n * 4 / 3 + 4) return "the ghost in the link is too long";
	let a = e(i);
	if (a === void 0) return "the link is damaged";
	let o;
	try {
		o = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(a));
	} catch {
		return "the link is damaged";
	}
	if (typeof o != "object" || !o || Array.isArray(o)) return "the link is damaged";
	let { name: s, ...c } = o;
	if (typeof s != "string" || s.length > 200) return "the link is damaged";
	let l = t(c);
	return typeof l == "string" ? l === "The file is not a run log." ? "the link holds no ghost" : "the ghost in the link is damaged" : l.result === void 0 ? "the ghost in the link did not finish" : {
		name: r(s),
		log: l
	};
}
function o(e) {
	let t = e.startsWith("#") ? e.slice(1) : e;
	for (let e of t.split("&")) if (e.startsWith("ghost=")) return e.slice(6);
}
function s(e, n, r, a = "") {
	return `${n.split("#")[0]}#${a === "" ? "" : `${a}&`}${t}${i(e, r)}`;
}
function c(e, t) {
	return `${e}:friends:${t}`;
}
function l({ logFrom: e }, t, n) {
	let i;
	try {
		i = JSON.parse(t?.getItem(n) ?? "[]");
	} catch {
		return [];
	}
	if (!Array.isArray(i)) return [];
	let a = [];
	for (let t of i.slice(0, 12)) {
		if (typeof t != "object" || !t) continue;
		let { name: n, raced: i, log: o } = t, s = e(o);
		typeof n == "string" && typeof s != "string" && s.result !== void 0 && a.push({
			name: r(n),
			log: s,
			raced: i === !0
		});
	}
	return a.sort((e, t) => e.log.result - t.log.result);
}
function u({ logValue: e }, t, n, r) {
	try {
		return t?.setItem(n, JSON.stringify(r.map(({ name: t, raced: n, log: r }) => ({
			name: t,
			raced: n,
			log: e(r)
		})))), t !== void 0;
	} catch {
		return !1;
	}
}
function d(e, t, n, i) {
	let a = l(e, t, n), o = r(i.name), s = a.find((e) => e.name === o);
	if (s !== void 0 && s.log.result <= i.log.result) return a;
	let c = [...a.filter((e) => e !== s), {
		name: o,
		log: i.log,
		raced: !1
	}].sort((e, t) => e.log.result - t.log.result).slice(0, 12);
	return u(e, t, n, c), c;
}
function f(e, t, n, r) {
	let i = l(e, t, n), a = i.find((e) => e.name === r);
	a === void 0 || a.raced || (a.raced = !0, u(e, t, n, i));
}
// src/drift/together/board.ts
var p = "\n.dr-ui.dr-board { padding: 18px; border-radius: 4px; background: var(--ui-surface); }\n.dr-board h3 { margin: 0 0 10px; font-style: italic; font-weight: 800; font-size: 24px; text-transform: uppercase; line-height: 1; }\n.dr-board h3 em { color: var(--ui-accent); font-style: italic; }\n.dr-board .dr-tower { display: grid; gap: 4px; margin: 0 0 14px; }\n.dr-board .dr-tower .ui-row { height: 44px; padding: 0 12px 0 0; gap: 10px; justify-content: flex-start; overflow: hidden; background: var(--ui-bg); text-align: left; }\n.dr-board .dr-tower .ui-row:hover, .dr-board .dr-tower .ui-row:focus-visible { background: var(--ui-raised); }\n.dr-board .dr-tower .ui-row:focus-visible::before { content: \"\"; position: absolute; left: -5px; top: 0; bottom: 0; width: 5px; background: var(--ui-accent); }\n.dr-board .ui-plate:focus-visible { outline: 3px solid var(--ui-accent); outline-offset: 3px; }\n.dr-board .dr-pos { flex: none; width: 38px; align-self: stretch; display: flex; align-items: center; justify-content: center;\n  font-style: italic; font-weight: 800; font-size: 20px; background: var(--ui-line); font-variant-numeric: tabular-nums; }\n.dr-board .dr-strip { flex: none; width: 5px; align-self: stretch; background: var(--ui-muted); }\n.dr-board .dr-you .dr-strip { background: var(--ui-p1); }\n.dr-board .dr-name { flex: 1 1 auto; min-width: 3em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: italic; font-weight: 800; }\n.dr-board .dr-gap { flex: none; font-variant-numeric: tabular-nums; color: var(--ui-text); }\n.dr-board .dr-hidden { flex: none; white-space: nowrap; color: var(--ui-muted); font-size: 14px; letter-spacing: 1px; }\n.dr-board .dr-racing { flex: none; color: var(--ui-on-accent); background: var(--ui-accent); font-size: 13px; letter-spacing: 1px; padding: 1px 8px; }\n.dr-board .dr-empty { color: var(--ui-muted); font-weight: 600; font-size: 16px; margin: 0 0 14px; }\n.dr-board .dr-share { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }\n.dr-board label { color: var(--ui-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 15px; }\n.dr-board input { font: inherit; font-weight: 700; font-size: 18px; min-height: 48px; padding: 0 12px; width: 12em; max-width: 100%;\n  background: var(--ui-bg); color: var(--ui-text); border: 0; border-radius: 4px; }\n.dr-board input:focus-visible { outline: 3px solid var(--ui-accent); outline-offset: 3px; }\n.dr-board .ui-plate:disabled { opacity: 0.4; }\n.dr-board .dr-note { color: var(--ui-text-2); font-weight: 600; font-size: 16px; margin: 10px 0 0; overflow-wrap: anywhere; }\n";
function m({ el: t, uniqueId: n }, r, i, a, o, s) {
	e(r), r.getElementById("dr-board-css") || r.head.append(t("style", { id: "dr-board-css" }, p));
	let c = t("div", {
		class: "dr-tower",
		role: "list"
	}), l = t("p", { class: "dr-empty" }), u = n("dr-name"), d = t("input", {
		id: u,
		type: "text",
		maxlength: String(a),
		autocomplete: "nickname",
		placeholder: "Your name"
	});
	d.value = i;
	let f = t("button", {
		type: "button",
		class: "ui-plate ui-primary"
	}, "Share my best");
	f.addEventListener("click", () => s(d.value));
	let m = t("p", {
		class: "dr-note",
		role: "status"
	});
	return {
		element: t("section", { class: "dr-ui dr-board" }, t("h3", {}, "Friends ", t("em", {}, "board")), c, l, t("div", { class: "dr-share" }, t("label", { for: u }, "Name"), d, f), m),
		show(e, n) {
			c.replaceChildren(...e.map((e, n) => {
				let r = t("button", {
					type: "button",
					class: `ui-row${e.you ? " dr-you" : ""}`,
					role: "listitem",
					"aria-label": `Race ${e.you ? "your best" : `${e.name}'s ghost`}`
				}, t("span", { class: "dr-pos" }, String(n + 1)), t("span", { class: "dr-strip" }), t("span", { class: "dr-name" }, e.name), e.racing ? t("span", { class: "dr-racing" }, "Racing") : "", e.time === void 0 ? t("span", { class: "dr-hidden" }, "HIDDEN") : t("span", { class: "dr-gap" }, e.time));
				return r.addEventListener("click", () => o(e.id)), r;
			})), l.textContent = e.length === 0 ? "Finish a race here to set your best, then share it with a link." : "", f.disabled = !n;
		},
		say(e) {
			m.textContent = e;
		}
	};
}
function h(e) {
	let { codec: t, storage: n, slug: r } = e, i = `${r}:name`, u = "";
	try {
		u = n?.getItem(i) ?? "";
	} catch {}
	let p = () => l(t, n, c(r, e.key())), h = m(e.kit, e.doc, u, 20, e.race, (r) => {
		try {
			n?.setItem(i, r);
		} catch {}
		let a = e.best();
		if (a === void 0) {
			h.say("Finish a race here first: your best run is what the link shares.");
			return;
		}
		let o = s(t, e.href(), {
			name: r,
			log: a
		}, e.levelPart()), c = () => h.say("Link copied. Whoever opens it races your best here, in these conditions, with its time hidden until the race is decided."), l = () => h.say(`Copy this link: ${o}`);
		e.clipboard === void 0 ? l() : e.clipboard.writeText(o).then(c, l);
	}), g = () => {
		let t = e.best(), n = e.racing(), r = [...t?.result === void 0 ? [] : [{
			id: "best",
			name: "You",
			result: t.result,
			time: e.formatTime(t.result),
			you: !0
		}], ...p().map((t) => ({
			id: `friend:${t.name}`,
			name: t.name,
			result: t.raced ? t.log.result : 1e400,
			time: t.raced ? e.formatTime(t.log.result) : void 0,
			you: !1
		}))].sort((e, t) => e.result - t.result);
		h.show(r.map(({ id: e, name: t, time: r, you: i }) => ({
			id: e,
			name: t,
			time: r,
			you: i,
			racing: n === e
		})), t !== void 0);
	};
	return {
		element: h.element,
		refresh: g,
		friends: p,
		raced(i) {
			f(t, n, c(r, e.key()), i), g();
		},
		openLink(e, i) {
			let s = o(e);
			if (s === void 0) return;
			let l;
			try {
				l = a(t, decodeURIComponent(s));
			} catch {
				l = "the link is damaged";
			}
			if (typeof l == "string") return l;
			let u = i(l);
			return u === void 0 ? "its track is not in this version of the game" : (d(t, n, c(r, u), l), l);
		}
	};
}
export { h as attachSocial };
