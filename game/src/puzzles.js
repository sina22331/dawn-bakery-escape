// puzzles.js — the four-lock chain and every tool combination.
// Each lock rewards understanding a clue, never brute force, never punishment.

import { KEYPAD_CODE, DIAL_TARGET, DIAL_GLYPHS } from "./data.js";

export function freshState() {
  return {
    room: 0,
    locks: [false, false, false, false],
    inventory: [],          // tool ids in the order taken
    taken: {},              // tool id -> true once collected
    clues: [],              // clue ids in the order found
    recipes: [],            // recipe indexes collected
    selected: null,         // selected tool id
    tokenInserted: false,
    keypadEntry: "",
    dial: [3, 4, 5],        // moon, star, leaf — the night, wrong on purpose
    panel: null,            // {kind, ...} modal panel or null
    message: "Locked in at sunrise! Four locks on the fair door. Click anything to examine it.",
    floaters: [],           // {text, x, y, born, color}
    hintsUsed: [0, 0, 0, 0],
    achievements: [],
    moves: 0,
    startedAt: Date.now(),
    escaped: false,
    freeMode: false,
    paused: false,
    journalTab: "recipes",
    focusSpot: -1,
    hoverSpot: null,
  };
}

export const lockCount = (s) => s.locks.filter(Boolean).length;
export const has = (s, tool) => s.inventory.includes(tool);

export function addClue(s, id) {
  if (!id || s.clues.includes(id)) return false;
  s.clues.push(id);
  return true;
}
export function addRecipe(s, idx) {
  if (idx === undefined || s.recipes.includes(idx)) return false;
  s.recipes.push(idx);
  return true;
}
export function addTool(s, id) {
  if (s.taken[id]) return false;
  s.taken[id] = true;
  s.inventory.push(id);
  return true;
}

// What happens when the selected tool meets a hotspot.
// Returns {ok, text, unlock?, gainTool?, clue?} or null for "no special use".
export function useToolOn(s, tool, spot) {
  const id = spot.id;
  if (tool === "scissors" && id === "lockRibbon" && !s.locks[0])
    return { ok: true, unlock: 0, text: "Snip! The festival ribbon falls in two red curls. Lock 1 is open — the fair is one lock closer." };
  if (tool === "token" && id === "lockKeypad" && !s.tokenInserted)
    return { ok: true, insertToken: true, text: "The brass token clicks home and the keypad wakes with a warm green glow. Now: the code the chalkboard keeps repeating." };
  if (tool === "spoon" && id === "honeyPot" && !s.taken.goldenKey)
    return { ok: true, gainTool: "goldenKey", text: "The long spoon dredges the honey pot and comes up with a GOLDEN KEY, dripping and gleaming. The fourth lock just got nervous." };
  if (tool === "goldenKey" && id === "lockGolden" && !s.locks[3])
    return { ok: true, unlock: 3, text: "The golden key turns like it was poured for this lock. Lock 4 opens with a honey-sweet click." };
  if (tool === "rollingPin" && id === "flourSack")
    return { ok: true, clue: "flour", text: "Thump! A puff of flour reveals a handprint pointing at the ceiling. Grandma's filing system remains mysterious." };
  if (tool === "butterKnife" && id === "jamShelf")
    return { ok: true, text: "The butter knife levers a jam lid with a happy pop. Apricot. You resist — barely. Escape first, toast after." };
  if (tool === "magnifier" && id === "chalkboard")
    return { ok: true, clue: "codePrice", text: "Through the lens, tiny chalk underlines appear beneath the prices: bun 3, tart 1, loaf 4, roll 1. A code hiding in plain sight." };
  if (tool === "magnifier" && id === "mural")
    return { ok: true, clue: "glyphs", text: "Magnified, the mural's order is unmistakable: SUN first, then WHEAT, then EGG. The morning, in order." };
  if (tool === "ovenMitt" && id === "oven")
    return { ok: true, text: "Mitt on, you peek into the oven's warm dark. Yesterday's last loaf is still there, keeping the bricks company." };
  if (tool === "peel" && id === "oven")
    return { ok: true, text: "You slide the peel in and out in one practised motion. Muscle memory: intact. Door: still locked." };
  if (tool === "twine" && id === "bunting")
    return { ok: true, text: "You tie one loose flag back into the pattern: sun, wheat, egg. The bunting approves." };
  if (tool === "yeastJar" && id === "proofingRack")
    return { ok: true, text: "You hum at the yeast. It bubbles. The proofing dough rises a fraction faster out of solidarity." };
  return null;
}

// Gentle guidance when a lock is clicked without its answer ready.
export function lockGuidance(s, index) {
  if (s.locks[index]) return "That lock is already open. One less between you and the fair.";
  if (index === 0) return has(s, "scissors")
    ? "Select the Ribbon Scissors in your inventory, then click the ribbon."
    : "The ribbon will not untie. Something in this bakery cuts ribbon — check Grandma's apron.";
  if (index === 1) return !has(s, "token") && !s.tokenInserted
    ? "The keypad sleeps. It wants a brass token — tokens live with money, in the till."
    : "Select the Brass Token and click the keypad to wake it. The chalkboard knows the code.";
  if (index === 2) return "Three glyph wheels. The bunting and the oven mural both paint the morning in order.";
  return has(s, "goldenKey")
    ? "Select the Golden Key, then click this lock."
    : "A wheat-ear keyhole. Something golden glints at the bottom of the pantry honey pot.";
}

export function tryKeypad(s) {
  if (s.keypadEntry === KEYPAD_CODE) {
    s.locks[1] = true;
    return { ok: true, text: "3-1-4-1. The keypad chimes like a till bell. Lock 2 is open — Pi Day saves the morning." };
  }
  const entered = s.keypadEntry;
  s.keypadEntry = "";
  return { ok: false, text: entered.length < 4
    ? "Four digits, baker. The chalkboard menu is hiding them in plain sight."
    : "A soft buzz, no punishment. The chalkboard says it plainly: bun, tart, loaf, roll." };
}

export function dialGlyphs(s) {
  return s.dial.map((i) => DIAL_GLYPHS[i]);
}
export function tryDial(s) {
  const now = dialGlyphs(s);
  if (now.join() === DIAL_TARGET.join()) {
    s.locks[2] = true;
    return { ok: true, text: "SUN, WHEAT, EGG — first light, then grain, then breakfast. The dial lock sighs open. Lock 3 done." };
  }
  const right = now.filter((g, i) => g === DIAL_TARGET[i]).length;
  return { ok: false, text: right === 0
    ? "The wheels resist. Think morning: what comes first, what bends, what is gathered?"
    : `${right} wheel${right > 1 ? "s" : ""} already greet${right > 1 ? "" : "s"} the morning correctly. The mural knows the rest.` };
}

export function checkAchievements(s) {
  const earned = [];
  const grant = (id, cond) => {
    if (cond && !s.achievements.includes(id)) { s.achievements.push(id); earned.push(id); }
  };
  grant("firstClue", s.clues.length >= 1);
  grant("halfClues", s.clues.length >= 12);
  grant("allClues", s.clues.length >= 24);
  grant("recipes8", s.recipes.length >= 8);
  grant("recipes16", s.recipes.length >= 16);
  grant("tools12", s.inventory.filter((t) => t !== "goldenKey").length >= 12);
  grant("lock1", s.locks[0]);
  grant("escaped", s.escaped);
  return earned;
}

export function nextHint(s) {
  const idx = s.locks.findIndex((open) => !open);
  if (idx === -1) return "All four locks are open. Click the door and go to the fair!";
  return idx;
}
