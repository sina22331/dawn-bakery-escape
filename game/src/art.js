// art.js — all procedural canvas painting for The Dawn Bakery.
// Warm sunrise palette, one composed room per frame, baker and cat in shot.

export const W = 1280;
export const H = 800;

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
export function ellipse(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
export function fill(c, color) { c.fillStyle = color; c.fill(); }
export function label(c, text, x, y, size, color, align = "center", weight = "bold") {
  c.fillStyle = color;
  c.font = `${weight} ${size}px Georgia, serif`;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(text, x, y);
}
function shadow(c, x, y, rx, ry, a = 0.18) {
  ellipse(c, x, y, rx, ry); fill(c, `rgba(60,30,5,${a})`);
}
export function loaf(c, x, y, w, tone = "#c97e35") {
  ellipse(c, x, y, w / 2, w / 3.1); fill(c, tone);
  ellipse(c, x, y - w / 9, w / 2.25, w / 4.2); fill(c, "#e2a458");
  c.strokeStyle = "rgba(255,236,200,.85)"; c.lineWidth = 2.4; c.lineCap = "round";
  for (let i = -1; i <= 1; i++) {
    c.beginPath(); c.moveTo(x + i * w / 4 - 6, y - w / 5); c.lineTo(x + i * w / 4 + 6, y - w / 9); c.stroke();
  }
}
function jar(c, x, y, w, h, body, lid = "#8a5a24") {
  rr(c, x - w / 2, y - h / 2, w, h, 7); fill(c, body);
  rr(c, x - w / 2 - 2, y - h / 2 - 8, w + 4, 11, 4); fill(c, lid);
  rr(c, x - w / 2 + 5, y - h / 2 + 8, 7, h - 18, 3); fill(c, "rgba(255,255,255,.35)");
  rr(c, x - w / 4, y - 8, w / 2, 17, 3); fill(c, "#fff3d9");
}
function sack(c, x, y, w, h, tone, mark) {
  c.beginPath();
  c.moveTo(x - w / 2, y + h / 2);
  c.quadraticCurveTo(x - w / 2 - 6, y - h / 4, x - w / 4, y - h / 2);
  c.lineTo(x + w / 4, y - h / 2);
  c.quadraticCurveTo(x + w / 2 + 6, y - h / 4, x + w / 2, y + h / 2);
  c.closePath(); fill(c, tone);
  rr(c, x - w / 4 - 3, y - h / 2 - 7, w / 2 + 6, 13, 5); fill(c, "#a9743c");
  label(c, mark, x, y + 8, 17, "rgba(90,50,15,.75)");
}
function plant(c, x, y, s = 1) {
  c.beginPath();
  c.moveTo(x - 34 * s, y); c.lineTo(x + 34 * s, y); c.lineTo(x + 25 * s, y + 52 * s); c.lineTo(x - 25 * s, y + 52 * s);
  c.closePath(); fill(c, "#b4552d");
  rr(c, x - 38 * s, y - 9 * s, 76 * s, 13 * s, 4); fill(c, "#cf6a3a");
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34;
    const lx = x + Math.cos(a) * 46 * s, ly = y - 12 * s + Math.sin(a) * 46 * s;
    ellipse(c, lx, ly, 17 * s, 9 * s); fill(c, i % 2 ? "#4e8f3f" : "#67ad4e");
  }
}
function sunflower(c, x, y, r) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.62, r * 0.3);
    fill(c, "#f6b73c");
  }
  circle(c, x, y, r * 0.72); fill(c, "#6b3d12");
  circle(c, x - r * 0.2, y - r * 0.15, r * 0.12); fill(c, "#8a5a24");
  circle(c, x + r * 0.25, y + r * 0.2, r * 0.12); fill(c, "#8a5a24");
}
export function drawGlyph(c, glyph, x, y, s, color = "#7a4a12") {
  c.save(); c.translate(x, y); c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 2.6; c.lineCap = "round";
  if (glyph === "sun") {
    circle(c, 0, 0, s * 0.42); c.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.beginPath();
      c.moveTo(Math.cos(a) * s * 0.58, Math.sin(a) * s * 0.58);
      c.lineTo(Math.cos(a) * s * 0.92, Math.sin(a) * s * 0.92); c.stroke();
    }
  } else if (glyph === "wheat") {
    c.beginPath(); c.moveTo(0, s * 0.95); c.lineTo(0, -s * 0.7); c.stroke();
    for (let i = 0; i < 4; i++) {
      const yy = s * 0.55 - i * s * 0.36;
      ellipse(c, -s * 0.3, yy, s * 0.3, s * 0.16); c.fill();
      ellipse(c, s * 0.3, yy, s * 0.3, s * 0.16); c.fill();
    }
    ellipse(c, 0, -s * 0.82, s * 0.2, s * 0.34); c.fill();
  } else if (glyph === "egg") {
    ellipse(c, 0, s * 0.08, s * 0.52, s * 0.72); c.fill();
    ellipse(c, -s * 0.18, -s * 0.2, s * 0.16, s * 0.3); fill(c, "rgba(255,255,255,.55)");
  } else if (glyph === "moon") {
    circle(c, 0, 0, s * 0.7); c.fill();
    circle(c, s * 0.38, -s * 0.25, s * 0.58); fill(c, "#f7e3b8");
  } else if (glyph === "star") {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? s * 0.42 : s * 0.9;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fill();
  } else { // leaf
    c.beginPath();
    c.moveTo(0, s * 0.9);
    c.quadraticCurveTo(s * 0.95, s * 0.2, 0, -s * 0.9);
    c.quadraticCurveTo(-s * 0.95, s * 0.2, 0, s * 0.9);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,.6)";
    c.beginPath(); c.moveTo(0, s * 0.85); c.lineTo(0, -s * 0.8); c.stroke();
  }
  c.restore();
}

export function drawIcon(c, icon, x, y, s = 22) {
  c.save(); c.translate(x, y); c.lineCap = "round"; c.lineJoin = "round";
  const ink = "#5d3608";
  if (icon === "scissors") {
    c.strokeStyle = "#8a97a5"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-s * .6, s * .7); c.lineTo(s * .65, -s * .8); c.stroke();
    c.beginPath(); c.moveTo(s * .6, s * .7); c.lineTo(-s * .65, -s * .8); c.stroke();
    c.strokeStyle = "#c23b2e"; c.lineWidth = 3.4;
    circle(c, -s * .62, s * .78, s * .3); c.stroke();
    circle(c, s * .62, s * .78, s * .3); c.stroke();
  } else if (icon === "pin") {
    rr(c, -s * .85, -s * .34, s * 1.7, s * .68, s * .3); fill(c, "#e0aa66");
    rr(c, -s * 1.15, -s * .16, s * .34, s * .32, 5); fill(c, "#a9743c");
    rr(c, s * .82, -s * .16, s * .34, s * .32, 5); fill(c, "#a9743c");
  } else if (icon === "spoon") {
    c.strokeStyle = "#9aa7b4"; c.lineWidth = 5;
    c.beginPath(); c.moveTo(s * .55, s * .85); c.lineTo(-s * .25, -s * .25); c.stroke();
    ellipse(c, -s * .48, -s * .52, s * .42, s * .55); fill(c, "#c3cedb");
    ellipse(c, -s * .48, -s * .52, s * .27, s * .4); fill(c, "#e8eef5");
  } else if (icon === "token") {
    circle(c, 0, 0, s * .85); fill(c, "#d99a2b");
    circle(c, 0, 0, s * .68); fill(c, "#f2bc4e");
    drawGlyph(c, "sun", 0, 0, s * .5, "#8a5a10");
  } else if (icon === "scoop") {
    c.beginPath(); c.arc(0, -s * .1, s * .72, 0, Math.PI); c.closePath(); fill(c, "#b8c4d0");
    rr(c, s * .55, -s * .32, s * .75, s * .3, 6); fill(c, "#8a97a5");
    ellipse(c, 0, -s * .14, s * .6, s * .2); fill(c, "#fff8ea");
  } else if (icon === "jar" || icon === "jam") {
    jar(c, 0, s * .12, s * 1.25, s * 1.5, icon === "jam" ? "#e8842c" : "#f3e2bb");
    if (icon === "jar") { circle(c, -s * .2, s * .1, s * .14); fill(c, "#d9b878"); circle(c, s * .22, s * .35, s * .11); fill(c, "#d9b878"); }
  } else if (icon === "twine") {
    circle(c, 0, 0, s * .8); fill(c, "#e8d9b8");
    c.strokeStyle = "#b99a5e"; c.lineWidth = 2.6;
    for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(0, 0, s * .8 - Math.abs(i) * 3, i * .5, i * .5 + 2.4); c.stroke(); }
    c.strokeStyle = "#c23b2e"; c.beginPath(); c.moveTo(s * .6, s * .55); c.quadraticCurveTo(s * 1.2, s * .9, s * .9, s * 1.25); c.stroke();
  } else if (icon === "knife") {
    c.beginPath();
    c.moveTo(-s * .9, -s * .55); c.quadraticCurveTo(s * .5, -s * .8, s * .95, -s * .2);
    c.lineTo(s * .2, s * .05); c.lineTo(-s * .9, s * .05); c.closePath(); fill(c, "#c3cedb");
    rr(c, -s * .15, s * .02, s * 1.05, s * .34, 7); fill(c, "#8a5a24");
  } else if (icon === "mitt") {
    rr(c, -s * .55, -s * .85, s * 1.1, s * 1.55, s * .5); fill(c, "#d96f32");
    ellipse(c, s * .62, s * .05, s * .34, s * .48); fill(c, "#d96f32");
    rr(c, -s * .55, s * .55, s * 1.1, s * .42, 6); fill(c, "#f6b73c");
    sunflower(c, 0, -s * .25, s * .34);
  } else if (icon === "lens") {
    circle(c, -s * .18, -s * .2, s * .68); fill(c, "rgba(190,225,245,.55)");
    c.strokeStyle = "#8a5a24"; c.lineWidth = 5; circle(c, -s * .18, -s * .2, s * .68); c.stroke();
    c.strokeStyle = ink; c.lineWidth = 7;
    c.beginPath(); c.moveTo(s * .3, s * .3); c.lineTo(s * .9, s * .95); c.stroke();
  } else if (icon === "peel") {
    ellipse(c, 0, -s * .45, s * .72, s * .55); fill(c, "#dcae72");
    rr(c, -s * .13, s * .02, s * .26, s * 1.05, 6); fill(c, "#a9743c");
    loaf(c, 0, -s * .5, s * .95);
  } else if (icon === "key") {
    c.strokeStyle = "#d99a2b"; c.lineWidth = 6;
    circle(c, -s * .55, 0, s * .42); c.stroke();
    c.beginPath(); c.moveTo(-s * .15, 0); c.lineTo(s * .95, 0); c.stroke();
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(s * .62, 0); c.lineTo(s * .62, s * .42); c.stroke();
    c.beginPath(); c.moveTo(s * .92, 0); c.lineTo(s * .92, s * .55); c.stroke();
    drawGlyph(c, "wheat", -s * .55, 0, s * .3, "#a97410");
  } else {
    circle(c, 0, 0, s * .6); fill(c, "#f2bc4e");
  }
  c.restore();
}

function roomShell(c, wallTop, wallBot, floor) {
  const g = c.createLinearGradient(0, 54, 0, 688);
  g.addColorStop(0, wallTop); g.addColorStop(1, wallBot);
  c.fillStyle = g; c.fillRect(0, 54, W, 634);
  // wainscot + floor planks
  c.fillStyle = "rgba(146,90,40,.35)"; c.fillRect(0, 560, W, 8);
  c.fillStyle = floor; c.fillRect(0, 568, W, 120);
  c.strokeStyle = "rgba(90,50,15,.28)"; c.lineWidth = 2;
  for (let x = -80; x < W + 80; x += 92) {
    c.beginPath(); c.moveTo(x, 568); c.lineTo(x - 46, 688); c.stroke();
  }
  c.beginPath(); c.moveTo(0, 606); c.lineTo(W, 606); c.stroke();
  c.beginPath(); c.moveTo(0, 646); c.lineTo(W, 646); c.stroke();
  // soft window light wash
  const lg = c.createRadialGradient(190, 220, 40, 190, 220, 620);
  lg.addColorStop(0, "rgba(255,214,140,.5)"); lg.addColorStop(1, "rgba(255,214,140,0)");
  c.fillStyle = lg; c.fillRect(0, 54, W, 634);
}
function shelf(c, x, y, w) {
  rr(c, x, y, w, 13, 4); fill(c, "#8a5a24");
  rr(c, x, y, w, 5, 3); fill(c, "#b07c3c");
  c.fillStyle = "#6e451a";
  c.fillRect(x + 14, y + 13, 9, 22); c.fillRect(x + w - 23, y + 13, 9, 22);
}
function bunting(c, x1, y1, x2, y2, t) {
  const cols = ["#e2574c", "#f6b73c", "#67ad4e", "#4e9bb5", "#e8842c"];
  const glyphs = ["sun", "wheat", "egg"];
  c.strokeStyle = "rgba(90,50,15,.7)"; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 56, x2, y2); c.stroke();
  for (let i = 0; i < 11; i++) {
    const u = (i + 0.5) / 11;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 56) + u * u * y2;
    const sway = Math.sin(t / 900 + i) * 2.2;
    c.beginPath();
    c.moveTo(px - 17, py); c.lineTo(px + 17, py); c.lineTo(px + sway, py + 34);
    c.closePath(); fill(c, cols[i % cols.length]);
    drawGlyph(c, glyphs[i % 3], px + sway * 0.4, py + 13, 8, "rgba(255,248,230,.92)");
  }
}
function baker(c, x, y, t) {
  const bob = Math.sin(t / 1100) * 2.4;
  shadow(c, x, y + 128, 62, 13);
  // skirt + apron
  c.beginPath();
  c.moveTo(x - 34, y + 18); c.lineTo(x + 34, y + 18); c.lineTo(x + 52, y + 126); c.lineTo(x - 52, y + 126);
  c.closePath(); fill(c, "#c94f38");
  c.beginPath();
  c.moveTo(x - 27, y + 22); c.lineTo(x + 27, y + 22); c.lineTo(x + 38, y + 112); c.lineTo(x - 38, y + 112);
  c.closePath(); fill(c, "#fff6e3");
  rr(c, x - 24, y + 66, 48, 34, 6); fill(c, "#f3e2bb");
  drawGlyph(c, "wheat", x, y + 50, 13, "#d99a2b");
  // torso, arms, tray of buns
  rr(c, x - 32, y - 34 + bob, 64, 58, 18); fill(c, "#e8842c");
  c.strokeStyle = "#f2c094"; c.lineWidth = 15; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 28, y - 18 + bob); c.quadraticCurveTo(x - 62, y + 8, x - 44, y + 26); c.stroke();
  c.beginPath(); c.moveTo(x + 28, y - 18 + bob); c.quadraticCurveTo(x + 66, y - 2, x + 58, y - 22); c.stroke();
  ellipse(c, x + 72, y - 30 + bob, 52, 10); fill(c, "#9aa7b4");
  loaf(c, x + 44, y - 40 + bob, 40); loaf(c, x + 76, y - 46 + bob, 44, "#b96a28"); loaf(c, x + 104, y - 38 + bob, 36);
  // head, hair bun, face
  circle(c, x, y - 62 + bob, 31); fill(c, "#f7cfa5");
  c.beginPath(); c.arc(x, y - 70 + bob, 32, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); fill(c, "#5d3608");
  circle(c, x + 24, y - 96 + bob, 15); fill(c, "#5d3608");
  sunflower(c, x + 30, y - 104 + bob, 9);
  circle(c, x - 11, y - 62 + bob, 3.4); fill(c, "#3a2410");
  circle(c, x + 11, y - 62 + bob, 3.4); fill(c, "#3a2410");
  circle(c, x - 19, y - 50 + bob, 6); fill(c, "rgba(240,130,110,.55)");
  circle(c, x + 19, y - 50 + bob, 6); fill(c, "rgba(240,130,110,.55)");
  c.strokeStyle = "#8a4a2a"; c.lineWidth = 2.6;
  c.beginPath(); c.arc(x, y - 54 + bob, 10, 0.25, Math.PI - 0.25); c.stroke();
  // shoes
  ellipse(c, x - 28, y + 130, 19, 7); fill(c, "#5d3608");
  ellipse(c, x + 28, y + 130, 19, 7); fill(c, "#5d3608");
}
function cat(c, x, y, t) {
  const tail = Math.sin(t / 700) * 9;
  shadow(c, x, y + 40, 56, 10);
  ellipse(c, x, y + 16, 52, 30); fill(c, "#e8842c");
  circle(c, x - 40, y - 6, 25); fill(c, "#f09a44");
  c.beginPath(); c.moveTo(x - 60, y - 20); c.lineTo(x - 56, y - 42); c.lineTo(x - 40, y - 27); c.closePath(); fill(c, "#e8842c");
  c.beginPath(); c.moveTo(x - 34, y - 27); c.lineTo(x - 24, y - 44); c.lineTo(x - 16, y - 20); c.closePath(); fill(c, "#e8842c");
  c.strokeStyle = "#c96a1e"; c.lineWidth = 5; c.lineCap = "round";
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 4 + i * 18, y - 8); c.lineTo(x - 8 + i * 18, y + 16); c.stroke(); }
  c.strokeStyle = "#e8842c"; c.lineWidth = 11;
  c.beginPath(); c.moveTo(x + 46, y + 24); c.quadraticCurveTo(x + 84, y + 16, x + 76 + tail, y - 22); c.stroke();
  circle(c, x - 48, y - 8, 3.2); fill(c, "#3a2410");
  circle(c, x - 32, y - 8, 3.2); fill(c, "#3a2410");
  label(c, "Marmalade", x, y + 58, 13, "rgba(90,50,15,.8)");
}
function lockPlate(c, x, y, open, kind, t) {
  rr(c, x, y, 92, 104, 12); fill(c, open ? "#7fae56" : "#6e451a");
  rr(c, x + 5, y + 5, 82, 94, 9); fill(c, open ? "#a8cc84" : "#8a5a24");
  if (kind === 0) { // ribbon
    c.strokeStyle = open ? "#b9b0a0" : "#c23b2e"; c.lineWidth = 11; c.lineCap = "round";
    c.beginPath(); c.moveTo(x + 16, y + 22); c.quadraticCurveTo(x + 46, y + 58, x + 76, y + 20); c.stroke();
    if (!open) {
      ellipse(c, x + 30, y + 44, 17, 11); fill(c, "#e2574c");
      ellipse(c, x + 62, y + 44, 17, 11); fill(c, "#e2574c");
      circle(c, x + 46, y + 46, 10); fill(c, "#a52a20");
    }
  } else if (kind === 1) { // keypad mini
    rr(c, x + 18, y + 12, 56, 24, 5); fill(c, open ? "#cfe8b8" : "#2e3b33");
    label(c, open ? "OPEN" : "· · · ·", x + 46, y + 25, 14, open ? "#3f6b2a" : "#9fd8a8");
    for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
      circle(c, x + 28 + col * 18, y + 48 + r * 15, 6); fill(c, "#f3e2bb");
    }
  } else if (kind === 2) { // dial mini
    const glyphs = ["sun", "wheat", "egg"];
    for (let i = 0; i < 3; i++) {
      circle(c, x + 23 + i * 23, y + 42, 14); fill(c, "#f7e3b8");
      c.strokeStyle = "#6e451a"; c.lineWidth = 2.2; circle(c, x + 23 + i * 23, y + 42, 14); c.stroke();
      drawGlyph(c, glyphs[i], x + 23 + i * 23, y + 42, 8.5);
    }
    label(c, open ? "MORNING ✓" : "3 WHEELS", x + 46, y + 74, 12, "#fff3d9");
  } else { // golden
    circle(c, x + 46, y + 40, 24); fill(c, open ? "#ffe9a8" : "#d99a2b");
    c.strokeStyle = "#8a5a10"; c.lineWidth = 3; circle(c, x + 46, y + 40, 24); c.stroke();
    drawGlyph(c, "wheat", x + 46, y + 40, 13, "#7a4a12");
    rr(c, x + 40, y + 62, 12, 24, 6); fill(c, "#5d3608");
  }
  label(c, open ? "OPEN ✓" : `LOCK ${kind + 1}`, x + 46, y + 94, 13, "#fff8ea");
  if (!open) {
    const pulse = 0.5 + Math.sin(t / 480 + kind) * 0.5;
    c.strokeStyle = `rgba(255,207,125,${0.35 + pulse * 0.4})`; c.lineWidth = 3;
    rr(c, x - 3, y - 3, 98, 110, 14); c.stroke();
  }
}

function drawBakery(c, s, t) {
  roomShell(c, "#f7dfae", "#eec98e", "#b57a3e");
  // arched window with sunrise fair
  c.save();
  c.beginPath();
  c.moveTo(70, 396); c.lineTo(70, 210); c.arc(181, 210, 111, Math.PI, 0); c.lineTo(292, 396);
  c.closePath(); c.clip();
  const sky = c.createLinearGradient(0, 90, 0, 400);
  sky.addColorStop(0, "#ffd98a"); sky.addColorStop(0.55, "#ffb066"); sky.addColorStop(1, "#ff8f5e");
  c.fillStyle = sky; c.fillRect(56, 90, 250, 310);
  circle(c, 181, 300, 52); fill(c, "#fff3c4");
  circle(c, 181, 300, 40); fill(c, "#ffe28a");
  c.fillStyle = "rgba(146,70,40,.75)";
  c.beginPath(); c.moveTo(56, 396); c.lineTo(56, 348); c.lineTo(110, 318); c.lineTo(164, 348);
  c.lineTo(210, 322); c.lineTo(262, 348); c.lineTo(306, 330); c.lineTo(306, 396); c.closePath(); c.fill();
  for (let i = 0; i < 5; i++) { // fair flags
    const fx = 78 + i * 48;
    c.strokeStyle = "rgba(90,40,20,.8)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(fx, 348); c.lineTo(fx, 306); c.stroke();
    c.beginPath(); c.moveTo(fx, 306); c.lineTo(fx + 22, 313); c.lineTo(fx, 321); c.closePath();
    fill(c, ["#e2574c", "#f6b73c", "#67ad4e", "#4e9bb5", "#e8842c"][i]);
  }
  c.restore();
  c.strokeStyle = "#7a4a1c"; c.lineWidth = 11;
  c.beginPath(); c.moveTo(70, 396); c.lineTo(70, 210); c.arc(181, 210, 111, Math.PI, 0); c.lineTo(292, 396); c.stroke();
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(181, 102); c.lineTo(181, 396); c.stroke();
  c.beginPath(); c.moveTo(70, 262); c.lineTo(292, 262); c.stroke();
  plant(c, 128, 586, 0.95); plant(c, 232, 592, 0.75);
  // chalkboard menu — the clue in plain sight
  rr(c, 338, 92, 238, 168, 8); fill(c, "#6e451a");
  rr(c, 348, 102, 218, 148, 5); fill(c, "#2e4038");
  label(c, "— TODAY —", 457, 126, 19, "#ffe9b8");
  label(c, "bun 3    tart 1", 457, 156, 21, "#f4f1e4");
  label(c, "loaf 4    roll 1", 457, 186, 21, "#f4f1e4");
  label(c, "Pi Day: 3-1-4-1", 457, 220, 22, "#ffd98a");
  drawGlyph(c, "sun", 366, 220, 11, "#ffd98a"); drawGlyph(c, "wheat", 548, 220, 11, "#ffd98a");
  bunting(c, 338, 272, 576, 272, t);
  // bread shelf
  shelf(c, 606, 150, 300); shelf(c, 606, 228, 300);
  for (let i = 0; i < 5; i++) loaf(c, 648 + i * 56, 132, 48, ["#c97e35", "#b96a28", "#d98f42", "#c97e35", "#a95e22"][i]);
  for (let i = 0; i < 4; i++) jar(c, 652 + i * 70, 198, 42, 52, ["#e8842c", "#c94f38", "#f2bc4e", "#9c5aa0"][i]);
  label(c, "FRESH TODAY", 756, 262, 15, "rgba(90,50,15,.85)");
  // clock
  circle(c, 666, 322, 52); fill(c, "#fff6e3");
  c.strokeStyle = "#7a4a1c"; c.lineWidth = 8; circle(c, 666, 322, 52); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, 666 + Math.cos(a) * 40, 322 + Math.sin(a) * 40, 2.6); fill(c, "#7a4a1c");
  }
  c.strokeStyle = "#3a2410"; c.lineCap = "round";
  c.lineWidth = 6; c.beginPath(); c.moveTo(666, 322); c.lineTo(644, 302); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(666, 322); c.lineTo(690, 338); c.stroke();
  label(c, "6:41", 666, 392, 15, "rgba(90,50,15,.85)");
  // counter with drawer + till
  shadow(c, 560, 656, 250, 16);
  rr(c, 330, 470, 420, 26, 7); fill(c, "#9c6630");
  rr(c, 342, 496, 396, 150, 8); fill(c, "#b57a3e");
  for (let i = 0; i < 4; i++) { rr(c, 362 + i * 96, 514, 80, 112, 6); fill(c, "rgba(122,74,28,.4)"); }
  rr(c, 350, 560, 180, 72, 7); fill(c, "#8a5a24");
  label(c, "CUTLERY", 440, 584, 15, "#ffe9b8");
  drawIcon(c, "spoon", 440, 614, 15);
  rr(c, 566, 556, 168, 80, 8); fill(c, "#5d6b5a");
  rr(c, 586, 566, 128, 34, 5); fill(c, "#e8f0d8");
  label(c, s.taken.token ? "0" : "TOKEN", 650, 584, 17, "#3a4a34");
  for (let i = 0; i < 4; i++) { circle(c, 596 + i * 34, 620, 10); fill(c, "#f3e2bb"); }
  if (!s.taken.rollingPin) drawIcon(c, "pin", 470, 452, 30);
  loaf(c, 380, 452, 58); loaf(c, 640, 450, 64, "#b96a28");
  // cake dome table
  rr(c, 700, 512, 130, 14, 5); fill(c, "#8a5a24");
  c.fillStyle = "#7a4a1c"; c.fillRect(716, 526, 10, 116); c.fillRect(804, 526, 10, 116);
  ellipse(c, 765, 512, 62, 12); fill(c, "#e8eef5");
  ellipse(c, 765, 494, 46, 20); fill(c, "#e8842c");
  for (let i = 0; i < 5; i++) { circle(c, 732 + i * 17, 484, 8); fill(c, "#f6a83c"); }
  c.beginPath(); c.arc(765, 512, 58, Math.PI, 0); c.closePath();
  fill(c, "rgba(200,230,245,.32)");
  c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 3;
  c.beginPath(); c.arc(765, 512, 58, Math.PI, 0); c.stroke();
  circle(c, 765, 448, 8); fill(c, "#c3cedb");
  label(c, "PRIZE TART", 765, 548, 13, "rgba(90,50,15,.85)");
  // apron on hook (kept clear of the door frame so its label never clips)
  circle(c, 901, 262, 7); fill(c, "#5d3608");
  c.beginPath();
  c.moveTo(870, 278); c.lineTo(932, 278); c.lineTo(944, 428); c.lineTo(858, 428);
  c.closePath(); fill(c, "#fff6e3");
  rr(c, 876, 356, 50, 44, 6); fill(c, "#f3e2bb");
  c.strokeStyle = "#d9b878"; c.lineWidth = 2.4; rr(c, 876, 356, 50, 44, 6); c.stroke();
  c.strokeStyle = "#e8842c"; c.lineWidth = 5; c.lineCap = "round";
  c.beginPath(); c.moveTo(882, 282); c.lineTo(870, 330); c.stroke();
  c.beginPath(); c.moveTo(920, 282); c.lineTo(932, 330); c.stroke();
  drawGlyph(c, "wheat", 901, 322, 15, "#d99a2b");
  if (!s.taken.scissors) drawIcon(c, "scissors", 901, 372, 19);
  label(c, "GRANDMA'S", 901, 452, 13, "rgba(90,50,15,.85)");
  // rug + cat + baker
  ellipse(c, 850, 648, 130, 26); fill(c, "rgba(201,79,56,.5)");
  ellipse(c, 850, 648, 96, 18); fill(c, "rgba(246,183,60,.5)");
  cat(c, 850, 592, t);
  baker(c, 232, 452, t);
  // THE DOOR with four locks
  shadow(c, 1112, 664, 130, 15);
  c.beginPath();
  c.moveTo(992, 660); c.lineTo(992, 220); c.arc(1112, 220, 120, Math.PI, 0); c.lineTo(1232, 660);
  c.closePath(); fill(c, s.locks.every(Boolean) ? "#ffe2a0" : "#7a4a1c");
  c.beginPath();
  c.moveTo(1008, 660); c.lineTo(1008, 226); c.arc(1112, 226, 104, Math.PI, 0); c.lineTo(1216, 660);
  c.closePath(); fill(c, s.locks.every(Boolean) ? "#fff0c0" : "#96622c");
  c.strokeStyle = "rgba(90,50,15,.45)"; c.lineWidth = 3;
  for (let x = 1044; x < 1216; x += 42) { c.beginPath(); c.moveTo(x, 150); c.lineTo(x, 660); c.stroke(); }
  circle(c, 1112, 196, 34); fill(c, "#ffd98a");
  c.strokeStyle = "#7a4a1c"; c.lineWidth = 6; circle(c, 1112, 196, 34); c.stroke();
  drawGlyph(c, "sun", 1112, 196, 20, "#a95e10");
  label(c, "THE FAIR DOOR", 1112, 262, 17, "#fff3d9");
  lockPlate(c, 1008, 300, s.locks[0], 0, t);
  lockPlate(c, 1120, 300, s.locks[1], 1, t);
  lockPlate(c, 1008, 436, s.locks[2], 2, t);
  lockPlate(c, 1120, 436, s.locks[3], 3, t);
  label(c, s.locks.every(Boolean) ? "CLICK THE DOOR — GO!" : `${s.locks.filter(Boolean).length} / 4 LOCKS OPEN`,
    1112, 592, 16, "#fff3d9");
  circle(c, 1112, 628, 13); fill(c, "#d99a2b");
}

function drawPantry(c, s, t) {
  roomShell(c, "#f3e0b4", "#e6c98f", "#a9743c");
  // round window
  circle(c, 764, 150, 72); fill(c, "#ffd98a");
  circle(c, 764, 150, 58); fill(c, "#ffe9b0");
  c.strokeStyle = "#7a4a1c"; c.lineWidth = 9; circle(c, 764, 150, 72); c.stroke();
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(764, 78); c.lineTo(764, 222); c.stroke();
  c.beginPath(); c.moveTo(692, 150); c.lineTo(836, 150); c.stroke();
  drawGlyph(c, "sun", 764, 150, 24, "#e8a83c");
  // shelves of jars
  shelf(c, 96, 232, 240); shelf(c, 380, 232, 240); shelf(c, 908, 232, 240);
  for (let i = 0; i < 4; i++) jar(c, 132 + i * 56, 196, 42, 60, ["#f3e2bb", "#e8d9a8", "#f7ecc8", "#e8842c"][i]);
  label(c, "STARTERS", 216, 258, 14, "rgba(90,50,15,.85)");
  for (let i = 0; i < 4; i++) jar(c, 416 + i * 56, 196, 42, 60, ["#e8842c", "#c94f38", "#9c5aa0", "#e2574c"][i]);
  label(c, "AUGUST, IN JARS", 500, 258, 14, "rgba(90,50,15,.85)");
  const spice = ["#c96a1e", "#8a5a24", "#3a3a3a", "#b4552d"];
  for (let i = 0; i < 4; i++) jar(c, 944 + i * 56, 196, 38, 56, spice[i]);
  label(c, "SPICES", 1028, 258, 14, "rgba(90,50,15,.85)");
  // twine shelf
  shelf(c, 664, 232, 200);
  // (window overlaps; twine balls beside it)
  for (let i = 0; i < 3; i++) drawIcon(c, "twine", 700 + i * 64, 294, 24);
  label(c, "TWINE", 776, 332, 14, "rgba(90,50,15,.85)");
  // pickle jars + grain sacks + herbs + scale row
  shelf(c, 96, 362, 200);
  for (let i = 0; i < 3; i++) jar(c, 132 + i * 60, 326, 44, 62, ["#c94f7a", "#e8842c", "#f2bc4e"][i]);
  label(c, "PICKLED PLUMS", 196, 388, 13, "rgba(90,50,15,.85)");
  sack(c, 392, 330, 96, 104, "#e8d9b8", "WHEAT");
  sack(c, 492, 330, 96, 104, "#dcc49a", "OAT");
  // herbs hang high and slim so they never cover the WHEAT / OAT stencils
  for (let i = 0; i < 3; i++) {
    const hx = 420 + i * 52;
    c.strokeStyle = "#6e7a3a"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(hx, 262); c.lineTo(hx, 286); c.stroke();
    ellipse(c, hx, 302, 14, 19); fill(c, ["#67ad4e", "#4e8f3f", "#8fae4e"][i]);
    ellipse(c, hx - 8, 296, 7, 12); fill(c, "rgba(255,255,255,.22)");
  }
  // scale
  rr(c, 586, 368, 118, 14, 5); fill(c, "#8a5a24");
  c.fillStyle = "#6e451a"; c.fillRect(638, 292, 12, 78);
  c.strokeStyle = "#8a5a24"; c.lineWidth = 6;
  c.beginPath(); c.moveTo(566, 300); c.lineTo(722, 300); c.stroke();
  ellipse(c, 578, 326, 34, 10); fill(c, "#d99a2b");
  ellipse(c, 710, 326, 34, 10); fill(c, "#d99a2b");
  loaf(c, 578, 312, 44);
  label(c, "ONE LOAF", 644, 398, 13, "rgba(90,50,15,.85)");
  // ladder — top starts below the twine balls/label and right of the scale pan
  c.strokeStyle = "#8a5a24"; c.lineWidth = 10; c.lineCap = "round";
  c.beginPath(); c.moveTo(730, 610); c.lineTo(748, 352); c.stroke();
  c.beginPath(); c.moveTo(812, 610); c.lineTo(812, 352); c.stroke();
  c.lineWidth = 7;
  for (let i = 0; i < 6; i++) {
    const y = 392 + i * 42;
    c.beginPath(); c.moveTo(750 - i * 3, y); c.lineTo(812, y); c.stroke();
  }
  // egg basket
  c.beginPath(); c.moveTo(922, 356); c.lineTo(1134, 356); c.lineTo(1106, 410); c.lineTo(950, 410);
  c.closePath(); fill(c, "#b57a3e");
  for (let i = 0; i < 6; i++) {
    ellipse(c, 956 + i * 30, 348, 14, 18); fill(c, i === 3 ? "#f2bc4e" : "#fff6e3");
  }
  label(c, "12 EGGS · 1 GOLD", 1028, 432, 13, "rgba(90,50,15,.85)");
  // honey pot — big and golden
  shadow(c, 190, 618, 104, 15);
  c.beginPath();
  c.moveTo(112, 470); c.quadraticCurveTo(84, 580, 140, 612);
  c.lineTo(242, 612); c.quadraticCurveTo(296, 580, 268, 470);
  c.closePath(); fill(c, "#b4552d");
  ellipse(c, 190, 468, 80, 20); fill(c, "#8a3d1e");
  ellipse(c, 190, 466, 68, 15); fill(c, "#f2a83c");
  ellipse(c, 168, 462, 26, 7); fill(c, "#ffd98a");
  if (!s.taken.goldenKey) {
    const glint = 0.6 + Math.sin(t / 380) * 0.4;
    drawGlyph(c, "star", 214, 462, 13, `rgba(255,240,180,${glint})`);
    label(c, "something glints…", 190, 640, 15, "rgba(90,50,15,.9)");
  }
  label(c, "WILDFLOWER HONEY", 180, 540, 15, "#ffe9b8");
  // flour sack + butter + churn + recipe box (sack shifted right, clear of baker)
  sack(c, 462, 520, 170, 180, "#f0e2c0", "FLOUR");
  if (!s.taken.flourScoop) drawIcon(c, "scoop", 482, 448, 24);
  rr(c, 552, 500, 178, 66, 10); fill(c, "#e8eef5");
  rr(c, 582, 472, 118, 40, 9); fill(c, "#ffe28a");
  if (!s.taken.butterKnife) drawIcon(c, "knife", 641, 452, 24);
  label(c, "BUTTER", 641, 588, 14, "rgba(90,50,15,.85)");
  c.beginPath(); c.moveTo(826, 620); c.lineTo(842, 478); c.lineTo(918, 478); c.lineTo(934, 620);
  c.closePath(); fill(c, "#9aa7b4");
  ellipse(c, 880, 478, 40, 11); fill(c, "#c3cedb");
  rr(c, 872, 438, 16, 44, 6); fill(c, "#8a5a24");
  label(c, "MILK", 880, 556, 16, "#eef3f8");
  rr(c, 980, 470, 190, 118, 9); fill(c, "#8a5a24");
  rr(c, 992, 482, 166, 94, 7); fill(c, "#a9743c");
  for (let i = 0; i < 4; i++) { rr(c, 1010 + i * 36, 500 - i * 4, 30, 58, 3); fill(c, "#fff6e3"); }
  label(c, "RECIPES", 1075, 606, 15, "#ffe9b8");
  baker(c, 320, 486, t);
  cat(c, 1010, 640, t);
}

function drawOven(c, s, t) {
  roomShell(c, "#f0d9ac", "#e2bd82", "#9c6630");
  // mural
  rr(c, 96, 110, 230, 260, 10); fill(c, "#fff3d9");
  c.strokeStyle = "#b57a3e"; c.lineWidth = 5; rr(c, 96, 110, 230, 260, 10); c.stroke();
  label(c, "THE MORNING", 211, 142, 18, "#7a4a12");
  drawGlyph(c, "sun", 150, 205, 30, "#e8a83c");
  label(c, "1 · SUN", 150, 252, 15, "#7a4a12");
  drawGlyph(c, "wheat", 272, 205, 30, "#c98a2e");
  label(c, "2 · WHEAT", 272, 252, 15, "#7a4a12");
  drawGlyph(c, "egg", 211, 312, 26, "#d9a05a");
  label(c, "3 · EGG", 211, 356, 15, "#7a4a12");
  // bench + wood pile
  rr(c, 96, 392, 230, 20, 6); fill(c, "#8a5a24");
  c.fillStyle = "#6e451a"; c.fillRect(112, 412, 12, 60); c.fillRect(298, 412, 12, 60);
  loaf(c, 160, 378, 56); loaf(c, 240, 378, 56, "#b96a28");
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) {
    const lx = 140 + i * 52 + r * 26, ly = 578 - r * 40;
    circle(c, lx, ly, 24); fill(c, "#c98a4e");
    circle(c, lx, ly, 16); fill(c, "#e8c48a");
    circle(c, lx, ly, 7); fill(c, "#c98a4e");
  }
  label(c, "APPLEWOOD", 206, 628, 13, "rgba(90,50,15,.85)");
  // recipe wall sunburst
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    const px = 570 + Math.cos(a) * 118, py = 150 + Math.sin(a) * 62;
    c.save(); c.translate(px, py); c.rotate((i - 3) * 0.14);
    rr(c, -26, -34, 52, 68, 4); fill(c, "#fff6e3");
    c.strokeStyle = "rgba(122,74,28,.5)"; c.lineWidth = 2; rr(c, -26, -34, 52, 68, 4); c.stroke();
    c.restore();
  }
  drawGlyph(c, "wheat", 570, 128, 26, "#c98a2e");
  label(c, "RECIPE WALL", 570, 176, 14, "rgba(90,50,15,.9)");
  // brick oven
  shadow(c, 575, 572, 240, 18);
  rr(c, 360, 190, 430, 372, 26); fill(c, "#a85a38");
  c.strokeStyle = "rgba(90,40,20,.4)"; c.lineWidth = 3;
  for (let y = 226; y < 560; y += 36) { c.beginPath(); c.moveTo(366, y); c.lineTo(784, y); c.stroke(); }
  for (let r = 0; r < 10; r++) for (let x = 400 + (r % 2) * 40; x < 790; x += 80) {
    c.beginPath(); c.moveTo(x, 196 + r * 36); c.lineTo(x, 230 + r * 36); c.stroke();
  }
  c.beginPath();
  c.moveTo(445, 520); c.lineTo(445, 380); c.arc(575, 380, 130, Math.PI, 0); c.lineTo(705, 520);
  c.closePath(); fill(c, "#3a1d09");
  const fire = 0.75 + Math.sin(t / 300) * 0.25;
  const fg = c.createRadialGradient(575, 500, 10, 575, 470, 150);
  fg.addColorStop(0, `rgba(255,190,90,${0.95 * fire})`);
  fg.addColorStop(0.55, `rgba(240,110,40,${0.75 * fire})`);
  fg.addColorStop(1, "rgba(120,40,10,0)");
  c.fillStyle = fg;
  c.beginPath();
  c.moveTo(445, 520); c.lineTo(445, 380); c.arc(575, 380, 130, Math.PI, 0); c.lineTo(705, 520);
  c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) loaf(c, 492 + i * 56, 492, 50, "#8a4a1e");
  label(c, "THE BRICK OVEN · GENTLE", 575, 224, 17, "#ffe9b8");
  if (!s.taken.ovenMitt) drawIcon(c, "mitt", 752, 300, 30);
  // peel on wall
  if (!s.taken.peel) drawIcon(c, "peel", 1124, 150, 44);
  label(c, "PEEL", 1124, 232, 13, "rgba(90,50,15,.85)");
  // proofing rack + mixing bowl + sunflowers
  shelf(c, 830, 232, 320);
  for (let i = 0; i < 4; i++) {
    ellipse(c, 878 + i * 76, 214, 32, 17); fill(c, "#c98a4e");
    ellipse(c, 878 + i * 76, 206, 28, 14); fill(c, "#fff6e3");
  }
  label(c, "PROOFING · RISING SLOW", 990, 258, 14, "rgba(90,50,15,.85)");
  c.beginPath(); c.arc(920, 352, 62, 0, Math.PI); c.closePath(); fill(c, "#b4552d");
  ellipse(c, 920, 352, 62, 13); fill(c, "#f3e2bb");
  if (!s.taken.magnifier) drawIcon(c, "lens", 920, 420, 22);
  label(c, "MIXING BOWL", 920, 448, 13, "rgba(90,50,15,.85)");
  c.strokeStyle = "#4e8f3f"; c.lineWidth = 6; c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(1110, 252); c.quadraticCurveTo(1080 + i * 34, 190, 1072 + i * 38, 138); c.stroke();
    sunflower(c, 1072 + i * 38, 128 - (i % 2) * 16, 24);
  }
  c.beginPath(); c.moveTo(1076, 252); c.lineTo(1144, 252); c.lineTo(1132, 330); c.lineTo(1088, 330);
  c.closePath(); fill(c, "#4e9bb5");
  // stool, kettle, cooling rack
  ellipse(c, 1110, 452, 52, 14); fill(c, "#b57a3e");
  c.strokeStyle = "#8a5a24"; c.lineWidth = 9;
  c.beginPath(); c.moveTo(1080, 462); c.lineTo(1070, 540); c.stroke();
  c.beginPath(); c.moveTo(1140, 462); c.lineTo(1150, 540); c.stroke();
  c.beginPath(); c.moveTo(1110, 464); c.lineTo(1110, 542); c.stroke();
  circle(c, 905, 500, 44); fill(c, "#5d6b5a");
  ellipse(c, 905, 462, 26, 10); fill(c, "#48544a");
  c.strokeStyle = "#48544a"; c.lineWidth = 8;
  c.beginPath(); c.arc(905, 478, 40, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  c.beginPath(); c.moveTo(862, 492); c.lineTo(828, 470); c.lineTo(838, 500); c.closePath(); fill(c, "#48544a");
  label(c, "KETTLE", 905, 562, 13, "rgba(90,50,15,.85)");
  shelf(c, 1020, 560, 170);
  for (let i = 0; i < 3; i++) loaf(c, 1052 + i * 54, 542, 46, "#d98f42");
  label(c, "COOLING", 1105, 588, 13, "rgba(90,50,15,.85)");
  // handprint, thermometer, ash
  label(c, "flour handprint →", 460, 600, 16, "rgba(255,248,230,.95)");
  rr(c, 820, 586, 170, 30, 15); fill(c, "#fff6e3");
  rr(c, 830, 596, 96, 10, 5); fill(c, "#e8842c");
  label(c, "GENTLE", 905, 638, 13, "rgba(90,50,15,.85)");
  c.beginPath(); c.moveTo(612, 640); c.lineTo(628, 574); c.lineTo(732, 574); c.lineTo(748, 640);
  c.closePath(); fill(c, "#8a97a5");
  ellipse(c, 680, 574, 52, 11); fill(c, "#d8d8d8");
  label(c, "ASH FOR THE GARDEN", 680, 660, 12, "rgba(90,50,15,.85)");
  baker(c, 300, 486, t);
}

export function drawRoom(c, s, t) {
  if (s.room === 0) drawBakery(c, s, t);
  else if (s.room === 1) drawPantry(c, s, t);
  else drawOven(c, s, t);
  // drifting flour motes in the light
  for (let i = 0; i < 26; i++) {
    const mx = ((i * 173 + t / 42) % 1280);
    const my = 90 + ((i * 97 + Math.sin(t / 1400 + i) * 22) % 520);
    circle(c, mx, my, 2.1); fill(c, "rgba(255,240,200,.4)");
  }
}

export function drawEnding(c, s, t) {
  const g = c.createLinearGradient(0, 54, 0, 688);
  g.addColorStop(0, "#ffe9b0"); g.addColorStop(0.5, "#ffb066"); g.addColorStop(1, "#ff8f5e");
  c.fillStyle = g; c.fillRect(0, 54, W, 634);
  circle(c, 640, 330, 120); fill(c, "#fff3c4");
  circle(c, 640, 330, 94); fill(c, "#ffe28a");
  // market stalls — striped awnings with scalloped valances, cloth-fronted
  // counters, woven baskets of goods, posts and price tags
  const cols = ["#e2574c", "#67ad4e", "#4e9bb5", "#e8842c", "#9c5aa0"];
  const signShift = [-22, 0, 0, 0, 38]; // keep BREAD / CAKES clear of baker & cat
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 238;
    shadow(c, x + 100, 628, 112, 13, 0.22);
    // posts
    c.fillStyle = "#6e451a";
    c.fillRect(x + 4, 428, 10, 192); c.fillRect(x + 186, 428, 10, 192);
    // counter body + striped cloth front
    rr(c, x, 470, 200, 150, 8); fill(c, "#8a5a24");
    rr(c, x + 12, 508, 176, 100, 6); fill(c, "#fff6e3");
    c.save();
    rr(c, x + 12, 508, 176, 100, 6); c.clip();
    for (let k = 0; k < 6; k++) {
      c.fillStyle = cols[i] + "55";
      c.fillRect(x + 12 + k * 32, 508, 16, 100);
    }
    c.restore();
    c.strokeStyle = "rgba(122,74,28,.55)"; c.lineWidth = 2.4;
    rr(c, x + 12, 508, 176, 100, 6); c.stroke();
    // counter plank
    rr(c, x - 8, 460, 216, 17, 6); fill(c, "#a9743c");
    rr(c, x - 8, 460, 216, 6, 3); fill(c, "#c98a4e");
    // awning: striped canopy panels + scalloped valance + ridge flags
    for (let k = 0; k < 5; k++) {
      c.beginPath();
      c.moveTo(x - 14 + k * 46, 462); c.lineTo(x + 9 + k * 46, 404); c.lineTo(x + 32 + k * 46, 462);
      c.closePath(); fill(c, k % 2 ? "#fff6e3" : cols[i]);
      c.strokeStyle = "rgba(90,50,15,.35)"; c.lineWidth = 2; c.stroke();
    }
    for (let k = 0; k < 8; k++) {
      circle(c, x + 2 + k * 28, 462, 14); fill(c, k % 2 ? "#fff6e3" : cols[i]);
    }
    rr(c, x - 14, 444, 228, 18, 6); fill(c, cols[i]);
    for (let k = 0; k < 8; k++) {
      circle(c, x + 2 + k * 28, 462, 13); fill(c, k % 2 ? "#fff6e3" : cols[i]);
      c.strokeStyle = "rgba(90,50,15,.3)"; c.lineWidth = 1.8;
      c.beginPath(); c.arc(x + 2 + k * 28, 462, 13, 0, Math.PI); c.stroke();
    }
    for (const fx of [x + 9, x + 191]) {
      c.strokeStyle = "#6e451a"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(fx, 408); c.lineTo(fx, 380); c.stroke();
      c.beginPath(); c.moveTo(fx, 380); c.lineTo(fx + 24, 387); c.lineTo(fx, 395);
      c.closePath(); fill(c, cols[i]);
    }
    // two woven baskets of goods on the counter
    for (let b = 0; b < 2; b++) {
      const bx = x + 52 + b * 96;
      if (i === 1) for (let k = 0; k < 3; k++) jar(c, bx - 24 + k * 24, 438, 20, 30, ["#e8842c", "#c94f38", "#9c5aa0"][k]);
      else if (i === 2) for (let k = 0; k < 3; k++) { ellipse(c, bx - 24 + k * 24, 442, 11, 14); fill(c, k === 1 ? "#f2bc4e" : "#fff6e3"); }
      else for (let k = 0; k < 3; k++) loaf(c, bx - 26 + k * 26, 444, 34, ["#c97e35", "#b96a28", "#d98f42"][k]);
      c.beginPath();
      c.moveTo(bx - 42, 452); c.lineTo(bx + 42, 452); c.lineTo(bx + 32, 492); c.lineTo(bx - 32, 492);
      c.closePath(); fill(c, "#b57a3e");
      c.strokeStyle = "rgba(90,50,15,.5)"; c.lineWidth = 2.2;
      for (let k = 0; k < 3; k++) {
        c.beginPath(); c.moveTo(bx - 40 + k * 4, 462 + k * 10); c.lineTo(bx + 40 - k * 4, 462 + k * 10); c.stroke();
      }
      rr(c, bx - 44, 448, 88, 10, 4); fill(c, "#8a5a24");
      // price tag
      rr(c, bx - 13, 494, 26, 17, 3); fill(c, "#fffdf4");
      c.strokeStyle = "rgba(122,74,28,.6)"; c.lineWidth = 1.6; rr(c, bx - 13, 494, 26, 17, 3); c.stroke();
      label(c, "✿", bx, 503, 11, cols[i]);
    }
    label(c, ["BREAD", "JAM", "EGGS", "HONEY", "CAKES"][i], x + 100 + signShift[i], 578, 18, "#7a4a12");
  }
  // festoon lights strung between the stall awnings
  for (let i = 0; i < 4; i++) {
    const x1 = 170 + i * 238, x2 = x1 + 238;
    c.strokeStyle = "rgba(90,50,15,.75)"; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x1, 398);
    c.quadraticCurveTo((x1 + x2) / 2, 442, x2, 398); c.stroke();
    for (let k = 1; k < 6; k++) {
      const u = k / 6;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
      const py = (1 - u) * (1 - u) * 398 + 2 * (1 - u) * u * 442 + u * u * 398;
      const glow = 0.55 + Math.sin(t / 500 + i * 6 + k) * 0.3;
      circle(c, px, py + 9, 11); fill(c, `rgba(255,217,138,${glow * 0.45})`);
      circle(c, px, py + 9, 5.5); fill(c, "#ffe9a8");
      c.fillStyle = "#6e451a"; c.fillRect(px - 2, py, 4, 6);
    }
  }
  // confetti petals on the fairground
  const petalCols = ["#e2574c", "#f6b73c", "#67ad4e", "#4e9bb5", "#fff6e3"];
  for (let i = 0; i < 42; i++) {
    const px = 40 + ((i * 173) % 1200), py = 634 + ((i * 37) % 44);
    ellipse(c, px, py, 6, 3); fill(c, petalCols[i % petalCols.length] + "cc");
  }
  bunting(c, 40, 120, 1240, 120, t);
  baker(c, 238, 452, t);
  cat(c, 1052, 606, t);
  label(c, "OUT BEFORE THE BELL!", 640, 196, 54, "#7a3a10");
  label(c, "The fair is yours, baker. First loaf's on the house.", 640, 240, 23, "#8a4a1c", "center", "normal");
}
