// data.js — every room, hotspot, clue, tool, recipe and lock of The Dawn Bakery.
// 3 rooms x 16 hotspots = 48 hotspots, 24 clues, 12 tools, 4 locks, 16 recipes.

export const TITLE = "THE DAWN BAKERY";
export const TAGLINE = "3 ROOMS · 48 HOTSPOTS · 24 CLUES · 12 TOOLS · 4 LOCKS · 16 RECIPES";
export const KEYPAD_CODE = "3141";
export const DIAL_TARGET = ["sun", "wheat", "egg"];
export const DIAL_GLYPHS = ["sun", "wheat", "egg", "moon", "star", "leaf"];

export const ROOMS = [
  { id: "bakery", name: "The Bakery", sub: "sunrise, and the door will not budge" },
  { id: "pantry", name: "The Pantry", sub: "jars, sacks and one suspicious honey pot" },
  { id: "oven", name: "The Oven Nook", sub: "brick heat and a painted mural" },
];

// icon: a tiny procedural glyph key the art layer knows how to draw.
export const TOOLS = {
  scissors:    { name: "Ribbon Scissors", icon: "scissors", note: "Blades shaped like two wheat ears. They snip ribbon, twine and day-old excuses." },
  rollingPin:  { name: "Rolling Pin", icon: "pin", note: "Maple, flour-dusted, perfectly balanced. Good for dough and for thumping sacks." },
  spoon:       { name: "Long Spoon", icon: "spoon", note: "Long enough to fish the bottom of the deepest honey pot in the pantry." },
  token:       { name: "Brass Token", icon: "token", note: "Stamped with a sunrise. The keypad by the door has a slot exactly this shape." },
  flourScoop:  { name: "Flour Scoop", icon: "scoop", note: "One scoop, one loaf. Grandma measured everything else by eye." },
  yeastJar:    { name: "Yeast Jar", icon: "jar", note: "It bubbles if you hum at it. The label says: feed me, then wait." },
  jamJar:      { name: "Apricot Jam", icon: "jam", note: "Sealed last August. The lid is on very, very tight." },
  twine:       { name: "Baker's Twine", icon: "twine", note: "For tying parcels, bouquets and one memorable birthday cake." },
  butterKnife: { name: "Butter Knife", icon: "knife", note: "Dull edge, kind heart. It levers lids better than it cuts." },
  ovenMitt:    { name: "Oven Mitt", icon: "mitt", note: "Quilted with sunflowers. Still warm from yesterday's last batch." },
  magnifier:   { name: "Magnifier", icon: "lens", note: "Grandma's reading lens. Small print surrenders immediately." },
  peel:        { name: "Baker's Peel", icon: "peel", note: "The long wooden paddle that slides loaves in and out of the brick oven." },
  goldenKey:   { name: "Golden Key", icon: "key", note: "Warm, honey-sweet, and cut for the fourth lock on the bakery door." },
};

export const RECIPES = [
  "Sunrise Sourdough", "Honey Milk Buns", "Apricot Jam Tarts", "Cinnamon Morning Rolls",
  "Seeded Farmhouse Loaf", "Egg Custard Buns", "Herb Focaccia", "Plum Galette",
  "Cardamom Knots", "Toasted Oat Bread", "Lemon Drizzle Loaf", "Cheese & Chive Scones",
  "Fig and Walnut Bread", "Vanilla Bean Brioche", "Poppy Seed Twists", "The First Loaf",
];

export const CLUES = {
  dawn: "The market bell rings at seven. The fair — and your freedom — start then.",
  codeBoard: "Chalkboard, in Grandma's hand: 'Pi Day special — three-one-four-one, same as always.'",
  codePrice: "Menu prices: bun 3, tart 1, loaf 4, roll 1. The chalk underlines them twice.",
  ribbon: "The first lock is no lock at all: a festival ribbon, knotted tight around the handle.",
  tokenSlot: "The keypad sleeps until a brass token wakes it. The till is where tokens live.",
  glyphs: "The oven mural paints the morning in order: first the SUN, then WHEAT, then the EGG.",
  honey: "Something golden glints at the bottom of the honey pot, too deep for fingers.",
  keyShape: "The fourth lock's keyhole is shaped like a wheat ear. Something golden fits it.",
  cat: "Marmalade the cat watches the door like she locked it herself. She probably did.",
  clock: "The wall clock stopped at 6:41 — the minute the ribbon was tied, perhaps.",
  yeast: "Yeast label: 'Warmth wakes me. Patience feeds everyone.'",
  flour: "A handprint in the flour dust points, unhelpfully, at the ceiling.",
  ovenHeat: "The thermometer needle rests at 'gentle'. The oven is dreaming, not dead.",
  scale: "The pantry scale balances at exactly one loaf, though it holds nothing at all.",
  herbs: "Dried herbs hang in bunches of three: thyme, sage, and something that smells like rain.",
  eggs: "Twelve eggs, one of them painted gold for the fair. Not edible. Probably.",
  churn: "The milk churn is empty, polished, and faintly humming a tune you almost know.",
  ladder: "The ladder's top rung is worn smooth — someone climbs to the high shelf daily.",
  bricks: "One chimney brick is newer than the rest, and its mortar is still soft.",
  kettle: "The kettle whistles a single note when the oven breathes. A duet, of sorts.",
  bunting: "Festival bunting: sun, wheat, egg, sun, wheat, egg, all the way to the door.",
  till: "The till drawer sticks unless you lift it first. Grandma's note says so, twice.",
  apron: "Grandma's apron pockets hold scissors, a pencil stub, and absolute confidence.",
  firstLoaf: "The last recipe card is blank except for: 'Bake it, share it, then go.'",
};

// h(room, x, y, w, h, id, label, text, extra) — extra: {clue, tool, recipe, action}
const h = (room, x, y, w, hh, id, label, text, extra = {}) =>
  ({ room, x, y, w, h: hh, id, label, text, ...extra });

export const HOTSPOTS = [
  // ---- Room 0: The Bakery (16) ----
  h(0, 56, 96, 250, 300, "window", "Arched Window",
    "Sunrise over the market square. Stalls are opening, flags are up, and the whole fair is out there — on the other side of one very locked door.", { clue: "dawn" }),
  h(0, 338, 92, 238, 168, "chalkboard", "Chalkboard Menu",
    "Bun 3 · Tart 1 · Loaf 4 · Roll 1. Underneath, in Grandma's looping hand: 'Pi Day special — three-one-four-one, same as always.'", { clue: "codeBoard" }),
  h(0, 606, 92, 300, 150, "breadShelf", "Bread Shelf",
    "Yesterday's loaves in a proud row, crusts crackling softly as they cool. Every one of them is spoken for by a neighbour.", { recipe: 0 }),
  h(0, 330, 420, 330, 130, "counter", "Oak Counter",
    "Flour in the grain of the wood, a rolling pin resting where a hand left it, and the smell of cinnamon that never quite leaves.", { tool: "rollingPin" }),
  h(0, 690, 400, 150, 130, "cakeDome", "Cake Dome",
    "Under glass: the fair's prize apricot tart, glazed like amber. A recipe card is tucked under the plate, for safekeeping.", { recipe: 2 }),
  h(0, 858, 250, 86, 190, "apron", "Grandma's Apron",
    "Hanging by the door, pockets bulging. Scissors with wheat-ear blades peek from the left pocket.", { tool: "scissors", clue: "apron" }),
  h(0, 330, 556, 200, 86, "drawer", "Cutlery Drawer",
    "Spoons nested like commas. The longest one could reach the bottom of anything.", { tool: "spoon" }),
  h(0, 556, 556, 190, 86, "till", "The Till",
    "Lift, then pull — the drawer sighs open. Among the coins: one brass token stamped with a sunrise.", { tool: "token", clue: "till" }),
  h(0, 790, 540, 130, 104, "cat", "Marmalade the Cat",
    "Marmalade sits on a recipe card like a furry paperweight and judges your escape plan. She approves of none of it.", { recipe: 3, clue: "cat" }),
  h(0, 86, 470, 120, 170, "plant", "Window Herbs",
    "Basil and mint in terracotta. Under the basil pot, a folded recipe card keeps the saucer level.", { recipe: 6 }),
  h(0, 606, 262, 120, 120, "clock", "Wall Clock",
    "Stopped at 6:41, the minute someone tied that ribbon. Behind the clock, a recipe card serves as a shim.", { recipe: 9, clue: "clock" }),
  h(0, 338, 262, 238, 66, "bunting", "Festival Bunting",
    "Paper flags in a repeating pattern: sun, wheat, egg. Sun, wheat, egg. All the way to the door.", { clue: "bunting" }),
  h(0, 1006, 300, 96, 110, "lockRibbon", "Lock 1 · Festival Ribbon",
    "A red festival ribbon is knotted around the door handle in a sailor's knot. It will not untie. It might, however, snip.", { clue: "ribbon", action: "ribbon" }),
  h(0, 1118, 300, 96, 110, "lockKeypad", "Lock 2 · Token Keypad",
    "A brass keypad with a token slot above it. The display is dark, waiting to be woken.", { clue: "tokenSlot", action: "keypad" }),
  h(0, 1006, 436, 96, 110, "lockDial", "Lock 3 · Glyph Dial",
    "Three brass wheels, each carved with sun, wheat, egg, moon, star and leaf. The morning, in the right order, opens it.", { action: "dial" }),
  h(0, 1118, 436, 96, 150, "lockGolden", "Lock 4 · Golden Lock",
    "The last lock, and the door itself. Its keyhole is shaped like a wheat ear, and something golden belongs in it.", { clue: "keyShape", action: "golden" }),

  // ---- Room 1: The Pantry (16) ----
  h(1, 96, 380, 190, 220, "honeyPot", "The Honey Pot",
    "A great earthenware pot of wildflower honey. Deep at the bottom, something golden glints — far beyond finger reach.", { clue: "honey", action: "honey" }),
  h(1, 360, 420, 190, 190, "flourSack", "Flour Sack",
    "A sack of stone-milled flour with the scoop buried in it like a flag on a summit.", { tool: "flourScoop", clue: "flour" }),
  h(1, 96, 120, 240, 120, "yeastShelf", "Yeast Shelf",
    "Jars of starter, each labelled with a name and a birthday. The liveliest one is yours to take.", { tool: "yeastJar", clue: "yeast" }),
  h(1, 380, 120, 240, 120, "jamShelf", "Jam Shelf",
    "Apricot, plum, fig — August in jars. One apricot jar sits forward, as if volunteering.", { tool: "jamJar" }),
  h(1, 664, 120, 200, 120, "twineShelf", "Twine & String",
    "Balls of baker's twine in red, cream and wheat-gold, wound tight as planets.", { tool: "twine" }),
  h(1, 560, 420, 190, 130, "butterDish", "Butter Dish",
    "A butter dish, a butter knife, and the eternal question of toast. The knife comes with you.", { tool: "butterKnife" }),
  h(1, 908, 120, 240, 120, "spiceRack", "Spice Rack",
    "Cinnamon, cardamom, poppy seed. A recipe card is pinned where the nutmeg should be.", { recipe: 8 }),
  h(1, 908, 280, 240, 130, "eggBasket", "Egg Basket",
    "Twelve eggs in straw, one painted gold for the fair. Under the straw, a custard recipe.", { recipe: 5, clue: "eggs" }),
  h(1, 790, 440, 150, 180, "churn", "Milk Churn",
    "Empty, polished, and humming very faintly. Inside the lid, someone chalked a recipe.", { recipe: 1, clue: "churn" }),
  h(1, 664, 280, 170, 330, "ladder", "Pantry Ladder",
    "The top rung is worn smooth as a spoon. Whatever is up there gets visited daily.", { clue: "ladder" }),
  h(1, 330, 262, 240, 120, "sacks", "Grain Sacks",
    "Wheat, oat and rye, each sack stencilled with the farm it came from. You know all three farmers by name.", { recipe: 4 }),
  h(1, 96, 262, 200, 100, "jarsRow", "Pickle Jars",
    "Pickled plums in a row like a sunset gradient. The middle jar hides a galette recipe behind it.", { recipe: 7 }),
  h(1, 980, 440, 190, 150, "recipeBox", "Recipe Box",
    "Grandma's recipe box, cards soft as cloth from handling. One card on top is newer than the rest.", { recipe: 13 }),
  h(1, 380, 262, 0, 0, "herbs", "Hanging Herbs",
    "Thyme, sage, and something that smells like rain, in bunches of three. A focaccia card is tied into the sage.", { recipe: 10, clue: "herbs" }),
  h(1, 560, 262, 170, 130, "scale", "Pantry Scale",
    "The brass scale balances at exactly one loaf, though it holds nothing. A scone recipe weights the far pan.", { recipe: 11, clue: "scale" }),
  h(1, 664, 60, 200, 0, "pantryWindow", "Pantry Window",
    "A small round window, green with morning. Swallows are already arguing about the fair.", { clue: "dawn" }),

  // ---- Room 2: The Oven Nook (16) ----
  h(2, 360, 150, 430, 400, "oven", "The Brick Oven",
    "The great brick oven, mouth dark, heart warm. A sunflower oven mitt hangs at its side, still holding yesterday's heat.", { tool: "ovenMitt", clue: "ovenHeat" }),
  h(2, 96, 120, 230, 250, "mural", "The Morning Mural",
    "Painted above the bench in ochre and gold: first the SUN rises, then the WHEAT bends, then the EGG is gathered. The morning, in order.", { clue: "glyphs" }),
  h(2, 96, 420, 220, 180, "woodPile", "Wood Pile",
    "Applewood and oak, stacked by size. A recipe card is wedged between logs like a bookmark.", { recipe: 12 }),
  h(2, 830, 420, 150, 140, "kettle", "The Kettle",
    "When the oven breathes, the kettle answers with one clear note. Under it, a lemon loaf recipe, slightly steamed.", { recipe: 10 + 0, clue: "kettle" }),
  h(2, 830, 120, 320, 130, "proofingRack", "Proofing Rack",
    "Baskets of dough under linen, rising slow and sure. A brioche recipe is pinned to the rack's end.", { recipe: 13 - 0 }),
  h(2, 830, 280, 180, 120, "mixingBowl", "Mixing Bowl",
    "The great mixing bowl, and beneath it — Grandma's magnifier, where she left it after reading the small print.", { tool: "magnifier" }),
  h(2, 1040, 280, 140, 170, "stool", "The Stool",
    "Three legs, one wobble, decades of service. Someone has carved tiny suns into the seat.", {}),
  h(2, 360, 560, 200, 80, "handprint", "Flour Handprint",
    "A handprint in spilled flour, pointing at the ceiling. Yours? Grandma's? The cat declines to comment.", { clue: "flour" }),
  h(2, 820, 560, 170, 80, "thermometer", "Oven Thermometer",
    "The needle rests at 'gentle'. The oven is dreaming of bread, not dead.", { clue: "ovenHeat" }),
  h(2, 96, 60, 0, 0, "peelHook", "The Baker's Peel",
    "The long wooden peel hangs by the chimney, flour on its blade from a thousand loaves.", { tool: "peel" }),
  h(2, 1020, 470, 170, 130, "coolingRack", "Cooling Rack",
    "Twists and knots cooling in rows. A poppy-seed recipe is clipped to the rack, dusted with seeds.", { recipe: 14 }),
  h(2, 560, 60, 0, 0, "recipeWall", "Recipe Wall",
    "Cards pinned in a sunburst around a painted wheat ear — the bakery's whole memory, on one wall.", { recipe: 15, clue: "firstLoaf" }),
  h(2, 1040, 90, 140, 170, "sunflowers", "Sunflower Vase",
    "Sunflowers taller than you, turning to the window. A cheese scone recipe serves as their coaster.", { recipe: 11 }),
  h(2, 96, 380, 230, 0, "bench", "Work Bench",
    "Scarred, floured, beloved. Every loaf this bakery ever sold began on this bench.", {}),
  h(2, 600, 560, 170, 80, "ashBucket", "Ash Bucket",
    "Fine grey ash for the garden, and — buried shallow — a fig bread recipe in a tin.", { recipe: 12 }),
  h(2, 830, 60, 0, 0, "chimney", "Chimney Bricks",
    "One brick is newer than the rest, its mortar still soft. Behind it: a card, folded twice.", { recipe: 15, clue: "bricks" }),
];

// Fix zero-size helper entries into real, clickable rectangles.
const FIX = {
  herbs: [396, 262, 150, 110], pantryWindow: [664, 56, 200, 110],
  peelHook: [1080, 60, 90, 200], recipeWall: [420, 56, 300, 80],
  bench: [96, 380, 230, 36], chimney: [830, 56, 180, 56],
};
for (const spot of HOTSPOTS) {
  if (FIX[spot.id]) [spot.x, spot.y, spot.w, spot.h] = FIX[spot.id];
}
// Recipe cards are unique: later duplicates become plain examines.
const seenRecipes = new Set();
for (const spot of HOTSPOTS) {
  if (spot.recipe !== undefined) {
    if (seenRecipes.has(spot.recipe)) delete spot.recipe;
    else seenRecipes.add(spot.recipe);
  }
}

export const LOCK_NAMES = ["Festival Ribbon", "Token Keypad", "Glyph Dial", "Golden Lock"];

export const HINTS = [
  ["The ribbon will not untie. Something in the bakery cuts ribbon for a living.",
   "Grandma's apron hangs by the door. Check its pockets.",
   "Take the Ribbon Scissors from the apron, select them, then click the ribbon lock."],
  ["The keypad is asleep. It wakes for a brass token, and tokens live with money.",
   "Lift the till drawer, then pull. Then read the chalkboard menu very carefully.",
   "Insert the Brass Token, then type the Pi Day code from the chalkboard: 3-1-4-1."],
  ["Three wheels, six glyphs each. The bakery itself paints the right order, twice.",
   "Look at the bunting, then at the mural in the Oven Nook. Morning, in order.",
   "Set the wheels to SUN, WHEAT, EGG — first light, then grain, then breakfast."],
  ["The last key is golden, and the pantry keeps golden things in a pot.",
   "Something glints at the bottom of the honey pot, too deep for fingers. You need reach.",
   "Take the Long Spoon from the cutlery drawer, select it, and fish the honey pot."],
];

export const ACHIEVEMENTS = [
  { id: "firstClue", name: "First Light", text: "Find your first clue" },
  { id: "halfClues", name: "Half the Morning", text: "Record 12 of 24 clues" },
  { id: "allClues", name: "Grandma's Memory", text: "Record all 24 clues" },
  { id: "recipes8", name: "Recipe Keeper", text: "Collect 8 of 16 recipes" },
  { id: "recipes16", name: "The Whole Book", text: "Collect all 16 recipes" },
  { id: "tools12", name: "Full Apron", text: "Carry all 12 tools" },
  { id: "lock1", name: "Snip!", text: "Open the first lock" },
  { id: "escaped", name: "Out Before the Bell", text: "Escape the Dawn Bakery" },
];
