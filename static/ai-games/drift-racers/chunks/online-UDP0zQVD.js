// src/drift/builder/online.ts
var e = class extends Error {}, t = "drift-racers:voter", n = "drift-racers:votes", r = 2e3, i = 1e4, a = (e) => typeof e == "number" && Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0;
function o(e, t) {
	if (typeof e != "object" || !e) return;
	let n = e;
	if (typeof n.id == "string" && /^[0-9a-f]{12}$/.test(n.id) && typeof n.text == "string") try {
		return {
			id: n.id,
			level: t.decode(n.text),
			up: a(n.up),
			down: a(n.down),
			featured: n.featured === !0,
			created: a(n.created)
		};
	} catch {
		return;
	}
}
function s(s, c, l, u) {
	let d = s.replace(/\/+$/, ""), f, p = (e) => {
		try {
			return l?.getItem(e) ?? void 0;
		} catch {
			return;
		}
	}, m = (e, t) => {
		try {
			l?.setItem(e, t);
		} catch {}
	}, h = (() => {
		try {
			let e = JSON.parse(p(n) ?? "{}");
			return typeof e != "object" || !e ? {} : Object.fromEntries(Object.entries(e).filter(([e, t]) => /^[0-9a-f]{12}$/.test(e) && (t === 1 || t === -1)));
		} catch {
			return {};
		}
	})(), g = async (t, n, r) => {
		let a = new AbortController(), o = setTimeout(() => a.abort(), i), s;
		try {
			s = await c(`${d}${n}`, {
				method: t,
				cache: "no-cache",
				signal: a.signal,
				headers: r === void 0 ? {} : { "Content-Type": "application/json" },
				body: r === void 0 ? null : JSON.stringify(r)
			});
		} catch {
			throw new e("The level server could not be reached. Check the connection and try again");
		} finally {
			clearTimeout(o);
		}
		let l;
		try {
			l = await s.json();
		} catch {
			l = void 0;
		}
		let u = typeof l == "object" && l && !Array.isArray(l) ? l : {};
		if (!s.ok) throw new e(typeof u.error == "string" ? u.error.slice(0, 120) : `The level server answered ${s.status}`);
		return u;
	}, _ = () => {
		if (f !== void 0) return f;
		let e = p(t);
		return e !== void 0 && /^[A-Za-z0-9-]{16,64}$/.test(e) || (e = crypto.randomUUID(), m(t, e)), f = e, e;
	};
	return {
		voter: _,
		myVote: (e) => h[e] ?? 0,
		async list(e, t, n) {
			let r = new URLSearchParams({
				sort: e,
				page: String(n)
			});
			t !== void 0 && r.set("ground", t);
			let i = await g("GET", `/levels?${r}`);
			return {
				levels: Array.isArray(i.levels) ? i.levels.map((e) => o(e, u)).filter((e) => e !== void 0) : [],
				more: i.more === !0
			};
		},
		async publish(t) {
			let n = await g("POST", "/levels", { text: u.encode(t) });
			if (typeof n.id != "string") throw new e("The server gave an answer the game does not understand");
			return n.id;
		},
		async vote(e, t) {
			let i = await g("POST", `/levels/${e}/vote`, {
				voter: _(),
				value: t
			});
			t === 0 ? delete h[e] : h[e] = t;
			let o = Object.keys(h);
			for (let e of o.slice(0, Math.max(0, o.length - r))) delete h[e];
			return m(n, JSON.stringify(h)), {
				up: a(i.up),
				down: a(i.down)
			};
		},
		async report(e, t) {
			await g("POST", `/levels/${e}/report`, {
				voter: _(),
				reason: t
			});
		}
	};
}
export { s as levelServer };
