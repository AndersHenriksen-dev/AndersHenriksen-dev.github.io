var e = `
.dr-ui { ${Object.entries({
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
}).map(([e, t]) => `--ui-${e.replace(/[A-Z0-9]/g, (e) => `-${e.toLowerCase()}`)}: ${t};`).join(" ")} font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif-condensed, sans-serif; color: var(--ui-text); background: var(--ui-bg); -webkit-font-smoothing: antialiased; }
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
function t(t) {
	if (t.getElementById("dr-ui-css")) return;
	let n = t.createElement("style");
	n.id = "dr-ui-css", n.textContent = e, t.head.append(n);
}
export { t };
