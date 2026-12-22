// main.js — The Dawn Bakery: input, HUD, inventory, panels, game loop.
// 3 rooms · 48 hotspots · 24 clues · 12 tools · 4 locks · 16 recipes.

import { TITLE, TAGLINE, ROOMS, TOOLS, RECIPES, CLUES, HOTSPOTS, LOCK_NAMES, HINTS, ACHIEVEMENTS } from "./data.js";
import { drawRoom, drawEnding, drawIcon, drawGlyph, loaf, rr, circle, ellipse, fill, label, W, H } from "./art.js";
import {
  freshState, lockCount, has, addClue, addRecipe, addTool, useToolOn,
  lockGuidance, tryKeypad, tryDial, dialGlyphs, checkAchievements, nextHint,
} from "./puzzles.js";
import { ensureAudio, startMusic, stopMusic, musicOn, sfx } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
document.getElementById("fallback").remove();

const state = freshState();
let buttons = [];
const TOOL_ORDER = Object.keys(TOOLS);

function floater(text, x, y, color = "#fff3c4") {
  state.floaters.push({ text, x, y, born: performance.now(), color });
}
function say(text) { state.message = text; }
function celebrate() {
  for (const id of checkAchievements(state)) {
    const a = ACHIEVEMENTS.find((x) => x.id === id);
    if (a) floater(`★ ${a.name}`, 640, 120, "#ffd98a");
  }
}
function gainClue(id, x = 640, y = 200) {
  if (addClue(state, id)) {
    floater(`+1 CLUE · ${state.clues.length}/24`, x, y, "#bfe8a8");
    sfx("clue");
    celebrate();
  }
}

// ---------- staged screenshots (?shot=cover|keypad|journal|ending) ----------
function stageShot(name) {
  const give = (tools) => tools.forEach((t) => addTool(state, t));
  const clues = (n) => Object.keys(CLUES).slice(0, n).forEach((id) => addClue(state, id));
  const recipes = (n) => { for (let i = 0; i < n; i++) addRecipe(state, i); };
  if (name === "cover") {
    give(["scissors", "rollingPin", "spoon", "token", "flourScoop", "yeastJar", "jamJar", "twine"]);
    clues(17); recipes(11);
    state.locks[0] = true;
    state.selected = "token";
    say("Lock 1 snipped open! The token keypad is next — and the chalkboard menu is hiding its code in plain sight.");
    floater("+1 CLUE · 17/24", 240, 312, "#bfe8a8");
    floater("LOCK 1 OPEN ✓", 1112, 96, "#ffd98a");
  } else if (name === "keypad") {
    give(["scissors", "rollingPin", "spoon", "token", "flourScoop", "yeastJar", "jamJar", "twine", "butterKnife", "ovenMitt"]);
    clues(19); recipes(12);
    state.locks[0] = true;
    state.tokenInserted = true;
    state.keypadEntry = "314";
    state.panel = { kind: "keypad" };
    say("The token woke the keypad. Bun 3, tart 1, loaf 4, roll 1…");
  } else if (name === "journal") {
    state.room = 1;
    give(["scissors", "rollingPin", "spoon", "token", "flourScoop", "yeastJar", "jamJar", "twine", "butterKnife", "ovenMitt", "magnifier"]);
    clues(20); recipes(14);
    state.locks[0] = true; state.locks[1] = true;
    state.panel = { kind: "journal" };
    state.journalTab = "recipes";
    say("Grandma's recipe book: 14 of 16 cards found. Two locks down, two to go.");
  } else if (name === "ending") {
    give(TOOL_ORDER);
    clues(24); recipes(16);
    state.locks = [true, true, true, true];
    state.escaped = true;
    state.moves = 87;
    state.panel = { kind: "ending" };
    say("Out before the bell — with every recipe, every clue, and warm buns for the fair.");
  }
}
const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) stageShot(shotParam);

// ---------- interaction ----------
function roomSpots() { return HOTSPOTS.filter((s) => s.room === state.room); }

function openExamine(spot) {
  state.panel = { kind: "examine", spot };
  if (spot.clue) gainClue(spot.clue, spot.x + spot.w / 2, Math.max(120, spot.y - 14));
  sfx("click");
}

function activateSpot(spot) {
  state.moves += 1;
  const tool = state.selected;
  if (tool) {
    const result = useToolOn(state, tool, spot);
    if (result) {
      if (result.insertToken) state.tokenInserted = true;
      if (result.gainTool) { addTool(state, result.gainTool); floater("+ GOLDEN KEY", spot.x + spot.w / 2, spot.y - 10, "#ffd98a"); }
      if (result.clue) gainClue(result.clue, spot.x + spot.w / 2, spot.y - 10);
      if (result.unlock !== undefined) {
        state.locks[result.unlock] = true;
        floater(`LOCK ${result.unlock + 1} OPEN ✓`, spot.x + spot.w / 2, spot.y - 16, "#ffd98a");
        sfx("unlock");
      } else sfx("take");
      say(result.text);
      state.selected = null;
      celebrate();
      if (spot.action === "keypad" && state.tokenInserted && !state.locks[1]) state.panel = { kind: "keypad" };
      return;
    }
    say(`${TOOLS[tool].name} doesn't help with the ${spot.label.toLowerCase()}. Try examining it plainly, or pick another tool.`);
    sfx("deny");
    return;
  }
  if (spot.action === "ribbon" || spot.action === "golden") {
    if (spot.action === "golden" && state.locks.every(Boolean) && !state.escaped) return escape();
    if (spot.action === "golden" && state.escaped) { state.panel = { kind: "ending" }; return; }
    say(lockGuidance(state, spot.action === "ribbon" ? 0 : 3));
    openExamine(spot);
    return;
  }
  if (spot.action === "keypad") {
    if (state.locks[1]) { say(lockGuidance(state, 1)); openExamine(spot); return; }
    if (state.tokenInserted) { state.panel = { kind: "keypad" }; sfx("click"); return; }
    say(lockGuidance(state, 1));
    openExamine(spot);
    return;
  }
  if (spot.action === "dial") {
    if (state.locks[2]) { say(lockGuidance(state, 2)); openExamine(spot); return; }
    state.panel = { kind: "dial" };
    gainClue("glyphs", spot.x + spot.w / 2, spot.y - 14);
    sfx("click");
    return;
  }
  openExamine(spot);
}

function escape() {
  state.escaped = true;
  state.panel = { kind: "ending" };
  sfx("escape");
  celebrate();
  say("Out before the bell! The fair, the flags, the first loaf — all yours.");
}

function takeFromPanel() {
  const spot = state.panel?.spot;
  if (!spot) return;
  if (spot.tool && addTool(state, spot.tool)) {
    floater(`+ ${TOOLS[spot.tool].name.toUpperCase()}`, 640, 210, "#ffd98a");
    say(`Taken: ${TOOLS[spot.tool].name}. ${TOOLS[spot.tool].note}`);
    sfx("take");
  }
  if (spot.recipe !== undefined && addRecipe(state, spot.recipe)) {
    floater(`+ RECIPE · ${state.recipes.length}/16`, 640, 250, "#ffc4d6");
    say(`Recipe card collected: “${RECIPES[spot.recipe]}” (${state.recipes.length} of 16). Press J to read the book.`);
    sfx("clue");
  }
  celebrate();
  state.panel = null;
}

function pressButton(btn) {
  const a = btn.action;
  ensureAudio();
  if (a === "room") { state.room = btn.data; state.focusSpot = -1; say(`${ROOMS[btn.data].name} — ${ROOMS[btn.data].sub}.`); sfx("click"); }
  else if (a === "close") { state.panel = null; sfx("click"); }
  else if (a === "take") takeFromPanel();
  else if (a === "hint") { state.panel = { kind: "hint" }; sfx("click"); }
  else if (a === "hintMore") {
    const idx = nextHint(state);
    if (typeof idx === "number") state.hintsUsed[idx] = Math.min(2, state.hintsUsed[idx] + 1);
    sfx("clue");
  }
  else if (a === "journal") { state.panel = { kind: "journal" }; sfx("click"); }
  else if (a === "tab") { state.journalTab = btn.data; sfx("click"); }
  else if (a === "music") { if (musicOn()) stopMusic(); else startMusic(); }
  else if (a === "help") { state.panel = { kind: "help" }; sfx("click"); }
  else if (a === "key") {
    if (state.keypadEntry.length < 4) state.keypadEntry += btn.data;
    sfx("key");
  }
  else if (a === "keyClear") { state.keypadEntry = ""; sfx("click"); }
  else if (a === "keyEnter") {
    const r = tryKeypad(state);
    say(r.text);
    if (r.ok) { state.panel = null; floater("LOCK 2 OPEN ✓", 1166, 272, "#ffd98a"); sfx("unlock"); celebrate(); }
    else sfx("deny");
  }
  else if (a === "wheel") {
    state.dial[btn.data] = (state.dial[btn.data] + 1) % 6;
    sfx("dial");
  }
  else if (a === "dialTry") {
    const r = tryDial(state);
    say(r.text);
    if (r.ok) { state.panel = null; floater("LOCK 3 OPEN ✓", 1054, 408, "#ffd98a"); sfx("unlock"); celebrate(); }
    else sfx("deny");
  }
  else if (a === "freeMode") { state.freeMode = true; state.panel = null; say("Free morning: wander, bake, finish the recipe book. The fair can wait a little."); }
  else if (a === "restart") { Object.assign(state, freshState()); say("A new sunrise, a newly locked door. Four locks, baker. Go."); }
  else if (a === "tool") {
    const id = btn.data;
    if (state.selected === id) state.panel = { kind: "toolCard", tool: id };
    else {
      state.selected = id;
      say(`${TOOLS[id].name} selected. Click where to use it — or click it again to inspect.`);
      sfx("click");
    }
  }
}

function canvasPos(evt) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - r.left) * (W / r.width),
    y: (evt.clientY - r.top) * (H / r.height),
  };
}
canvas.addEventListener("pointermove", (evt) => {
  const p = canvasPos(evt);
  state.hoverSpot = roomSpots().find((s) => p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h) || null;
  canvas.style.cursor = state.hoverSpot || buttons.some((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h)
    ? "pointer" : "default";
});
canvas.addEventListener("pointerdown", (evt) => {
  canvas.focus();
  ensureAudio();
  const p = canvasPos(evt);
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { pressButton(b); return; }
  }
  if (state.panel) return; // modal: only its buttons answer
  const spot = [...roomSpots()].reverse()
    .find((s) => p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h);
  if (spot) activateSpot(spot);
});
canvas.addEventListener("keydown", (evt) => {
  ensureAudio();
  const spots = roomSpots();
  if (evt.key === "Tab" || evt.key.startsWith("Arrow")) {
    evt.preventDefault();
    const dir = evt.shiftKey || evt.key === "ArrowLeft" || evt.key === "ArrowUp" ? -1 : 1;
    state.focusSpot = (state.focusSpot + dir + spots.length) % spots.length;
    say(`${spots[state.focusSpot].label} — press Enter to examine.`);
  } else if (evt.key === "Enter" && !state.panel && state.focusSpot >= 0) {
    activateSpot(spots[state.focusSpot]);
  } else if (evt.key === "Escape") state.panel = null;
  else if (evt.key === "h" || evt.key === "H") state.panel = { kind: "hint" };
  else if (evt.key === "j" || evt.key === "J") state.panel = { kind: "journal" };
  else if (evt.key === "p" || evt.key === "P") state.panel = { kind: "help" };
  else if (["1", "2", "3"].includes(evt.key) && !state.panel) pressButton({ action: "room", data: Number(evt.key) - 1 });
  else if (state.panel?.kind === "keypad" && /^[0-9]$/.test(evt.key)) pressButton({ action: "key", data: evt.key });
  else if (state.panel?.kind === "keypad" && evt.key === "Enter") pressButton({ action: "keyEnter" });
  else if (state.panel?.kind === "keypad" && evt.key === "Backspace") pressButton({ action: "keyClear" });
});

// ---------- drawing ----------
function btn(x, y, w, h, text, action, data, opts = {}) {
  buttons.push({ x, y, w, h, action, data });
  rr(ctx, x, y, w, h, 9);
  fill(ctx, opts.bg || "#8a5a24");
  rr(ctx, x, y, w, h - 4, 9);
  fill(ctx, opts.face || "#c98a3c");
  label(ctx, text, x + w / 2, y + h / 2, opts.size || 16, opts.color || "#fff8ea");
}
function wrapText(text, x, y, maxWidth, lineHeight, size, color, align = "left", weight = "normal") {
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  const words = text.split(" ");
  let line = "", yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy); line = word; yy += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
  return yy + lineHeight;
}
function panelShell(x, y, w, h, title) {
  ctx.fillStyle = "rgba(43,22,8,.55)";
  ctx.fillRect(0, 54, W, 634);
  rr(ctx, x + 6, y + 8, w, h, 18); fill(ctx, "rgba(43,22,8,.45)");
  rr(ctx, x, y, w, h, 18); fill(ctx, "#fff6e3");
  ctx.strokeStyle = "#b57a3e"; ctx.lineWidth = 4; rr(ctx, x, y, w, h, 18); ctx.stroke();
  rr(ctx, x, y, w, 52, 18); fill(ctx, "#c96a1e");
  ctx.fillRect(x, y + 34, w, 18);
  label(ctx, title, x + w / 2, y + 27, 23, "#fff8ea");
  drawGlyph(ctx, "wheat", x + 34, y + 27, 14, "#ffe9b8");
  drawGlyph(ctx, "wheat", x + w - 34, y + 27, 14, "#ffe9b8");
}

function drawHud() {
  const g = ctx.createLinearGradient(0, 0, 0, 54);
  g.addColorStop(0, "#6e3d10"); g.addColorStop(1, "#4a2708");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 54);
  drawGlyph(ctx, "sun", 34, 27, 17, "#ffd98a");
  label(ctx, TITLE, 62, 27, 25, "#ffe9b8", "left");
  // room tabs
  ROOMS.forEach((room, i) => {
    const x = 430 + i * 150;
    btn(x, 9, 140, 36, `${i + 1} · ${room.name.replace("The ", "")}`, "room", i, {
      face: state.room === i ? "#e8a83c" : "#7a4a1c",
      bg: "#3a1d09", size: 16,
      color: state.room === i ? "#4a2708" : "#f3e2bb",
    });
  });
  // stats
  const stats = [
    [`LOCKS ${lockCount(state)}/4`, 916], [`CLUES ${state.clues.length}/24`, 1006],
    [`RECIPES ${state.recipes.length}/16`, 1096], [`TOOLS ${state.inventory.filter((t) => t !== "goldenKey").length}/12`, 1186],
  ];
  for (const [text, x] of stats) {
    rr(ctx, x - 43, 11, 86, 32, 16); fill(ctx, "rgba(255,233,184,.16)");
    label(ctx, text, x, 27, 12.5, "#ffe9b8");
  }
}

function drawInventory() {
  const g = ctx.createLinearGradient(0, 688, 0, 800);
  g.addColorStop(0, "#5d3608"); g.addColorStop(1, "#3a1d09");
  ctx.fillStyle = g; ctx.fillRect(0, 688, W, 112);
  ctx.fillStyle = "#c98a3c"; ctx.fillRect(0, 688, W, 3);
  label(ctx, "INVENTORY", 16, 706, 13, "#d9b878", "left");
  const slotW = 76;
  for (let i = 0; i < 13; i++) {
    const x = 14 + i * slotW, y = 716;
    const id = state.inventory[i];
    rr(ctx, x, y, 68, 58, 10);
    fill(ctx, id && state.selected === id ? "#e8a83c" : "rgba(255,246,227,.13)");
    ctx.strokeStyle = id && state.selected === id ? "#ffe9b8" : "rgba(217,184,120,.5)";
    ctx.lineWidth = id && state.selected === id ? 3 : 1.6;
    rr(ctx, x, y, 68, 58, 10); ctx.stroke();
    if (id) {
      drawIcon(ctx, TOOLS[id].icon, x + 34, y + 24, 17);
      label(ctx, TOOLS[id].name.split(" ").slice(-1)[0], x + 34, y + 49, 11,
        state.selected === id ? "#4a2708" : "#f3e2bb");
      buttons.push({ x, y, w: 68, h: 58, action: "tool", data: id });
    }
  }
  btn(1012, 700, 82, 38, "HINT (H)", "hint", null, { size: 14 });
  btn(1102, 700, 82, 38, "JOURNAL", "journal", null, { size: 14 });
  btn(1192, 700, 76, 38, musicOn() ? "♪ ON" : "♪ OFF", "music", null, { size: 14 });
  btn(1012, 744, 82, 32, "HELP (P)", "help", null, { size: 13, face: "#7a4a1c" });
  btn(1102, 744, 166, 32, state.escaped ? "ESCAPED ✓" : `${4 - lockCount(state)} LOCKS TO GO`, "hint", null,
    { size: 13, face: state.escaped ? "#67ad4e" : "#7a4a1c" });
  label(ctx, TAGLINE, 16, 788, 14, "#d9b878", "left");
}

function drawMessage() {
  const text = state.message;
  ctx.font = "italic 17px Georgia, serif";
  const w = Math.min(1080, ctx.measureText(text).width + 44);
  rr(ctx, (W - w) / 2, 646, w, 36, 18);
  fill(ctx, "rgba(58,29,9,.88)");
  ctx.strokeStyle = "rgba(255,217,138,.65)"; ctx.lineWidth = 1.6;
  rr(ctx, (W - w) / 2, 646, w, 36, 18); ctx.stroke();
  label(ctx, text.length > 118 ? `${text.slice(0, 117)}…` : text, W / 2, 665, 16.5, "#ffe9b8", "center", "normal");
}

function drawHotspotHints(t) {
  const spots = roomSpots();
  spots.forEach((spot, i) => {
    const hot = state.hoverSpot === spot || state.focusSpot === i;
    const unclaimed = (spot.tool && !state.taken[spot.tool]) ||
      (spot.recipe !== undefined && !state.recipes.includes(spot.recipe));
    if (unclaimed && !state.panel) {
      const pulse = 0.55 + Math.sin(t / 420 + i) * 0.45;
      drawGlyph(ctx, "star", spot.x + spot.w - 8, spot.y + 10, 9, `rgba(255,217,138,${pulse})`);
    }
    if (hot && !state.panel) {
      ctx.strokeStyle = "rgba(255,240,200,.95)"; ctx.lineWidth = 3;
      rr(ctx, spot.x, spot.y, spot.w, spot.h, 12); ctx.stroke();
      ctx.font = "bold 15px Georgia, serif";
      const w = ctx.measureText(spot.label).width + 26;
      const lx = Math.max(8, Math.min(W - w - 8, spot.x + spot.w / 2 - w / 2));
      const ly = Math.max(60, spot.y - 34);
      rr(ctx, lx, ly, w, 28, 14); fill(ctx, "rgba(58,29,9,.92)");
      label(ctx, spot.label, lx + w / 2, ly + 15, 15, "#ffe9b8");
    }
  });
}

function drawExamine() {
  const spot = state.panel.spot;
  panelShell(340, 170, 600, 380, spot.label.toUpperCase());
  // inspection card art: icon or glyph medallion
  circle(ctx, 640, 292, 56); fill(ctx, "#f7e3b8");
  ctx.strokeStyle = "#d9b878"; ctx.lineWidth = 3; circle(ctx, 640, 292, 56); ctx.stroke();
  if (spot.tool) drawIcon(ctx, TOOLS[spot.tool].icon, 640, 292, 36);
  else if (spot.recipe !== undefined) { label(ctx, "▤", 640, 284, 44, "#c96a1e"); label(ctx, `No. ${spot.recipe + 1}`, 640, 322, 15, "#7a4a12"); }
  else drawGlyph(ctx, spot.action ? "sun" : "wheat", 640, 292, 34, "#c98a2e");
  wrapText(spot.text, 640, 386, 510, 27, 19, "#5d3a14", "center");
  const canTake = (spot.tool && !state.taken[spot.tool]) ||
    (spot.recipe !== undefined && !state.recipes.includes(spot.recipe));
  if (canTake) {
    const what = spot.tool ? `TAKE · ${TOOLS[spot.tool].name.toUpperCase()}` : `RECORD RECIPE · ${RECIPES[spot.recipe].toUpperCase()}`;
    btn(470, 472, 340, 50, what, "take", null, { face: "#67ad4e", bg: "#3f6b2a", size: 16 });
  } else {
    btn(540, 472, 200, 50, "CLOSE (ESC)", "close", null, { size: 16 });
  }
  if (canTake) btn(830, 472, 84, 50, "LATER", "close", null, { face: "#7a4a1c", size: 14 });
}

function drawKeypad() {
  panelShell(440, 140, 400, 500, "LOCK 2 · TOKEN KEYPAD");
  label(ctx, "Token accepted ✓ · Pi Day code", 640, 222, 16, "#7a4a12", "center", "normal");
  rr(ctx, 520, 244, 240, 58, 10); fill(ctx, "#2e4038");
  const shown = state.keypadEntry.padEnd(4, "·").split("").join("  ");
  label(ctx, shown, 640, 274, 34, "#9fd8a8");
  label(ctx, "bun 3 · tart 1 · loaf 4 · roll 1", 640, 326, 16, "#a9743c", "center", "normal");
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⏎"];
  keys.forEach((k, i) => {
    const x = 520 + (i % 3) * 84, y = 352 + Math.floor(i / 3) * 62;
    if (k === "C") btn(x, y, 72, 52, "CLEAR", "keyClear", null, { face: "#b4552d", size: 14 });
    else if (k === "⏎") btn(x, y, 72, 52, "ENTER", "keyEnter", null, { face: "#67ad4e", bg: "#3f6b2a", size: 14 });
    else btn(x, y, 72, 52, k, "key", k, { size: 24 });
  });
  btn(570, 612 - 18, 140, 40, "STEP BACK", "close", null, { face: "#7a4a1c", size: 14 });
}

function drawDial() {
  panelShell(340, 170, 600, 400, "LOCK 3 · GLYPH DIAL");
  label(ctx, "Turn each wheel. The morning, in order: first light, then grain, then breakfast.",
    640, 244, 16.5, "#7a4a12", "center", "normal");
  const glyphs = dialGlyphs(state);
  glyphs.forEach((g, i) => {
    const x = 480 + i * 160, y = 350;
    circle(ctx, x, y, 66); fill(ctx, "#f7e3b8");
    ctx.strokeStyle = "#b57a3e"; ctx.lineWidth = 5; circle(ctx, x, y, 66); ctx.stroke();
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 57, y + Math.sin(a) * 57, 2.6); fill(ctx, "#b57a3e");
    }
    drawGlyph(ctx, g, x, y - 8, 34, "#7a4a12");
    label(ctx, g.toUpperCase(), x, y + 38, 16, "#7a4a12");
    label(ctx, `WHEEL ${i + 1}`, x, y - 92, 14, "#a9743c");
    buttons.push({ x: x - 66, y: y - 66, w: 132, h: 132, action: "wheel", data: i });
    label(ctx, "click to turn ↻", x, y + 86, 13, "#a9743c", "center", "normal");
  });
  btn(500, 492, 280, 52, "TRY THE MORNING", "dialTry", null, { face: "#67ad4e", bg: "#3f6b2a", size: 17 });
  btn(800, 492, 104, 52, "LATER", "close", null, { face: "#7a4a1c", size: 14 });
}

function drawJournal() {
  panelShell(190, 84, 900, 556, "GRANDMA'S JOURNAL");
  const tabs = [["recipes", `RECIPES ${state.recipes.length}/16`], ["clues", `CLUES ${state.clues.length}/24`], ["diary", "DIARY & BADGES"]];
  tabs.forEach(([id, text], i) => {
    btn(250 + i * 270, 152, 250, 42, text, "tab", id, {
      face: state.journalTab === id ? "#e8a83c" : "#a9743c",
      color: state.journalTab === id ? "#4a2708" : "#fff8ea", size: 16,
    });
  });
  if (state.journalTab === "recipes") {
    RECIPES.forEach((name, i) => {
      const x = 240 + (i % 4) * 205, y = 222 + Math.floor(i / 4) * 92;
      const got = state.recipes.includes(i);
      rr(ctx, x, y, 190, 80, 10); fill(ctx, got ? "#fffdf4" : "rgba(169,116,60,.18)");
      ctx.strokeStyle = got ? "#d9b878" : "rgba(169,116,60,.4)"; ctx.lineWidth = 2;
      rr(ctx, x, y, 190, 80, 10); ctx.stroke();
      if (got) {
        loaf(ctx, x + 34, y + 34, 44, ["#c97e35", "#b96a28", "#d98f42", "#a95e22"][i % 4]);
        wrapText(name, x + 66, y + 26, 116, 19, 15, "#5d3a14", "left", "bold");
        label(ctx, `card ${i + 1} of 16 ✓`, x + 66, y + 62, 12.5, "#67ad4e", "left");
      } else {
        label(ctx, "?", x + 95, y + 30, 30, "rgba(122,74,28,.45)");
        label(ctx, `recipe ${i + 1} — still hidden`, x + 95, y + 60, 12.5, "rgba(122,74,28,.6)");
      }
    });
  } else if (state.journalTab === "clues") {
    const found = state.clues;
    if (!found.length) label(ctx, "No clues yet — click the room, baker. Everything answers.", 640, 300, 19, "#7a4a12");
    found.slice(-12).forEach((id, i) => {
      const y = 232 + i * 32;
      drawGlyph(ctx, "star", 258, y, 9, "#e8a83c");
      wrapText(CLUES[id], 284, y, 740, 20, 15.5, "#5d3a14", "left");
    });
    label(ctx, `${found.length} of 24 clues recorded${found.length > 12 ? " · showing the latest 12" : ""}`,
      640, 622 - 14, 14, "#a9743c");
  } else {
    label(ctx, `Locks open: ${lockCount(state)}/4 · Moves: ${state.moves} · Room: ${ROOMS[state.room].name}`,
      640, 232, 18, "#5d3a14");
    LOCK_NAMES.forEach((name, i) => {
      const x = 300 + i * 185;
      circle(ctx, x, 300, 34); fill(ctx, state.locks[i] ? "#a8cc84" : "#e8d9b8");
      label(ctx, state.locks[i] ? "✓" : `${i + 1}`, x, 301, 26, state.locks[i] ? "#3f6b2a" : "#7a4a12");
      wrapText(name, x, 352, 150, 19, 14.5, "#5d3a14", "center", "bold");
    });
    ACHIEVEMENTS.forEach((a, i) => {
      const x = 250 + (i % 4) * 205, y = 420 + Math.floor(i / 4) * 92;
      const got = state.achievements.includes(a.id);
      rr(ctx, x, y, 190, 80, 10); fill(ctx, got ? "#fff3c4" : "rgba(169,116,60,.15)");
      label(ctx, got ? "★" : "☆", x + 95, y + 24, 24, got ? "#e8a83c" : "rgba(122,74,28,.4)");
      label(ctx, a.name, x + 95, y + 50, 14.5, got ? "#7a4a12" : "rgba(122,74,28,.55)");
      label(ctx, a.text, x + 95, y + 68, 11.5, "rgba(122,74,28,.7)", "center", "normal");
    });
  }
  btn(560, 596, 160, 36, "CLOSE (ESC)", "close", null, { size: 14 });
}

function drawHint() {
  const idx = nextHint(state);
  panelShell(340, 200, 600, 330, "GRANDMA'S HINT");
  if (typeof idx !== "number") {
    wrapText(idx, 640, 330, 500, 30, 21, "#5d3a14", "center");
  } else {
    label(ctx, `For Lock ${idx + 1} · ${LOCK_NAMES[idx]}`, 640, 262, 19, "#c96a1e");
    wrapText(HINTS[idx][state.hintsUsed[idx]], 640, 330, 500, 30, 20, "#5d3a14", "center");
    label(ctx, `hint ${state.hintsUsed[idx] + 1} of 3 — no shame, only sunrise`, 640, 420, 14, "#a9743c", "center", "normal");
    if (state.hintsUsed[idx] < 2) btn(430, 452, 220, 48, "STRONGER HINT", "hintMore", null, { face: "#e8a83c", color: "#4a2708", size: 15 });
  }
  btn(680, 452, 170, 48, "BACK TO IT", "close", null, { size: 15 });
}

function drawToolCard() {
  const tool = TOOLS[state.panel.tool];
  panelShell(400, 210, 480, 310, tool.name.toUpperCase());
  circle(ctx, 640, 330, 54); fill(ctx, "#f7e3b8");
  drawIcon(ctx, tool.icon, 640, 330, 36);
  wrapText(tool.note, 640, 424, 400, 26, 18, "#5d3a14", "center");
  btn(550, 462, 180, 44, "CLOSE", "close", null, { size: 15 });
}

function drawHelp() {
  panelShell(320, 150, 640, 440, "HOW TO ESCAPE THE DAWN BAKERY");
  const lines = [
    "You are locked in at sunrise. The fair door wears FOUR locks:",
    "a ribbon, a token keypad, a glyph dial, and a golden lock.",
    "",
    "• Click anything to examine it — 48 hotspots across 3 rooms.",
    "• Take 12 tools and 16 recipe cards; clues (24) log themselves.",
    "• Select a tool in the inventory, then click where to use it.",
    "• Every answer hides in plain sight: menu, bunting, mural, honey.",
    "• No timer, no punishment. Wrong codes earn a raised eyebrow.",
    "",
    "Keys: 1/2/3 rooms · Tab+Enter examine · H hint · J journal · Esc close",
  ];
  lines.forEach((line, i) => label(ctx, line, 640, 248 + i * 30, 17.5, "#5d3a14", "center", i === 0 ? "bold" : "normal"));
  btn(550, 522, 180, 46, "BAKE ON", "close", null, { face: "#67ad4e", bg: "#3f6b2a", size: 16 });
}

function drawEndingPanel() {
  panelShell(340, 300, 600, 300, "★ THE FAIR IS YOURS ★");
  const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  label(ctx, `4/4 locks · ${state.clues.length}/24 clues · ${state.recipes.length}/16 recipes`, 640, 402, 21, "#5d3a14");
  label(ctx, `${state.inventory.filter((t) => t !== "goldenKey").length}/12 tools · ${state.moves} moves · about ${mins} min`,
    640, 440, 18, "#7a4a12", "center", "normal");
  wrapText(state.recipes.length >= 16
    ? "Every recipe card found. Grandma would hand you the bakery keys — and the first loaf."
    : "The fair is yours. A few recipe cards still hide in the bakery, if you fancy a free morning.",
    640, 486, 500, 26, 17, "#5d3a14", "center");
  btn(420, 532, 210, 48, "FREE MORNING", "freeMode", null, { face: "#67ad4e", bg: "#3f6b2a", size: 15 });
  btn(660, 532, 210, 48, "NEW SUNRISE", "restart", null, { size: 15 });
}

function drawFloaters(now) {
  state.floaters = state.floaters.filter((f) => now - f.born < 2400);
  for (const f of state.floaters) {
    const age = (now - f.born) / 2400;
    const y = f.y - age * 54;
    ctx.globalAlpha = age < 0.75 ? 1 : 1 - (age - 0.75) / 0.25;
    ctx.font = "bold 21px Georgia, serif";
    const w = ctx.measureText(f.text).width + 30;
    rr(ctx, f.x - w / 2, y - 19, w, 38, 19); fill(ctx, "rgba(58,29,9,.88)");
    label(ctx, f.text, f.x, y + 1, 20, f.color);
    ctx.globalAlpha = 1;
  }
}

function frame(now) {
  buttons = [];
  ctx.clearRect(0, 0, W, H);
  if (state.escaped && !state.freeMode) drawEnding(ctx, state, now);
  else drawRoom(ctx, state, now);
  drawHotspotHints(now);
  drawHud();
  drawInventory();
  if (!state.panel) drawMessage();
  const kind = state.panel?.kind;
  if (kind === "examine") drawExamine();
  else if (kind === "keypad") drawKeypad();
  else if (kind === "dial") drawDial();
  else if (kind === "journal") drawJournal();
  else if (kind === "hint") drawHint();
  else if (kind === "toolCard") drawToolCard();
  else if (kind === "help") drawHelp();
  else if (kind === "ending") drawEndingPanel();
  drawFloaters(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.focus();

// Exposed for automated playthrough QA (read-only by convention).
window.__dawnBakery = { state, HOTSPOTS, activateSpot, pressButton };
