// Level 2 — "Market Morning".
// Striped awnings over fruit stalls, hanging lanterns, a cart, a cat and
// a bicycle against sunlit old-town buildings.
// Variant B changes: left awning colour, middle lantern colour, the cat,
// a green apple in the pile, the sign's symbol, the parasol, a melon.

import {
  PANEL_W, PANEL_H, seededRandom, verticalGradient, fillRounded, circle,
  ellipse, polygon, line, glow, cloud, bird, lantern, crate, star, label,
} from './draw.js';

// Striped scalloped awning over a stall.
function awning(ctx, x, y, w, colorA, colorB) {
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    polygon(ctx, [
      [sx + 6, y - 34], [sx + w / stripes + 6, y - 34],
      [sx + w / stripes, y], [sx, y],
    ], i % 2 === 0 ? colorA : colorB);
    // Scalloped front edge.
    ctx.beginPath();
    ctx.arc(sx + w / stripes / 2, y, w / stripes / 2, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fill();
  }
  line(ctx, x + 4, y - 36, x + w + 8, y - 36, 'rgba(90,60,40,0.6)', 3);
}

// A pyramid pile of round fruit in a crate.
function fruitPile(ctx, x, baseY, rows, colors, rand) {
  crate(ctx, x - 8, baseY - 6, rows * 17 + 16, '#a9743f');
  for (let row = 0; row < rows; row++) {
    const count = rows - row;
    for (let i = 0; i < count; i++) {
      const fx = x + 8 + i * 17 + row * 8.5;
      const fy = baseY - 12 - row * 14;
      circle(ctx, fx, fy, 8.5, colors[Math.floor(rand() * colors.length)]);
      circle(ctx, fx - 3, fy - 3, 2.6, 'rgba(255,255,255,0.55)');
    }
  }
}

function stall(ctx, x, baseY, w, awningColors, postColor = '#6e4c36') {
  line(ctx, x + 6, baseY, x + 6, baseY - 118, postColor, 6);
  line(ctx, x + w - 6, baseY, x + w - 6, baseY - 118, postColor, 6);
  awning(ctx, x - 8, baseY - 112, w + 16, awningColors[0], awningColors[1]);
  // Counter table with a cloth front.
  fillRounded(ctx, x, baseY - 52, w, 12, 3, '#8a6248');
  fillRounded(ctx, x + 4, baseY - 42, w - 8, 42, 3, '#e8dcc4');
  for (let stripe = 0; stripe < 6; stripe++) {
    ctx.fillStyle = 'rgba(190,90,70,0.35)';
    ctx.fillRect(x + 10 + stripe * ((w - 20) / 6), baseY - 42, 7, 42);
  }
}

function backgroundBuilding(ctx, x, baseY, w, h, wall, roof) {
  fillRounded(ctx, x, baseY - h, w, h, 3, wall);
  polygon(ctx, [[x - 6, baseY - h], [x + w + 6, baseY - h], [x + w / 2, baseY - h - 30]], roof);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const wx = x + 12 + col * (w - 38);
      const wy = baseY - h + 18 + row * 44;
      fillRounded(ctx, wx, wy, 17, 24, 7, '#4a5a74');
      fillRounded(ctx, wx - 4, wy + 24, 25, 5, 2, '#8a6a52');
      circle(ctx, wx + 2, wy + 22, 3.4, '#d9534f');
      circle(ctx, wx + 9, wy + 21, 3.4, '#e76f9f');
      circle(ctx, wx + 16, wy + 22, 3.4, '#f4d35e');
    }
  }
}

function bicycle(ctx, x, groundY) {
  const wheelR = 24;
  for (const wx of [x - 34, x + 34]) {
    ctx.beginPath();
    ctx.arc(wx, groundY - wheelR, wheelR, 0, Math.PI * 2);
    ctx.strokeStyle = '#33405e';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    for (let spoke = 0; spoke < 6; spoke++) {
      const a = (spoke * Math.PI) / 3;
      line(ctx, wx, groundY - wheelR,
        wx + Math.cos(a) * wheelR, groundY - wheelR + Math.sin(a) * wheelR,
        'rgba(90,100,125,0.7)', 1.4);
    }
    circle(ctx, wx, groundY - wheelR, 3.4, '#8a93a7');
  }
  const frame = '#c94f4f';
  line(ctx, x - 34, groundY - wheelR, x - 6, groundY - 58, frame, 4);
  line(ctx, x - 6, groundY - 58, x + 26, groundY - 56, frame, 4);
  line(ctx, x + 26, groundY - 56, x + 34, groundY - wheelR, frame, 4);
  line(ctx, x - 2, groundY - wheelR - 2, x - 6, groundY - 58, frame, 4);
  line(ctx, x - 2, groundY - wheelR - 2, x + 26, groundY - 56, frame, 4);
  line(ctx, x - 12, groundY - 64, x + 2, groundY - 64, '#4a3428', 5);
  line(ctx, x + 26, groundY - 56, x + 30, groundY - 68, '#33405e', 3.4);
  line(ctx, x + 22, groundY - 68, x + 38, groundY - 68, '#33405e', 3.4);
  // Basket with baguettes on the front.
  polygon(ctx, [[x + 30, groundY - 58], [x + 56, groundY - 58], [x + 50, groundY - 38], [x + 34, groundY - 38]], '#b07c47');
  ellipse(ctx, x + 40, groundY - 64, 5, 13, '#e0aa6e');
  ellipse(ctx, x + 49, groundY - 62, 5, 12, '#d99a58');
}

function cat(ctx, x, groundY) {
  ellipse(ctx, x, groundY - 13, 24, 14, '#e8913a');
  circle(ctx, x + 20, groundY - 26, 12, '#e8913a');
  polygon(ctx, [[x + 11, groundY - 34], [x + 15, groundY - 46], [x + 20, groundY - 35]], '#e8913a');
  polygon(ctx, [[x + 22, groundY - 36], [x + 28, groundY - 46], [x + 31, groundY - 33]], '#e8913a');
  polygon(ctx, [[x + 14, groundY - 37], [x + 16, groundY - 43], [x + 19, groundY - 36]], '#f4b8c1');
  circle(ctx, x + 24, groundY - 27, 2.2, '#2e2a2a');
  circle(ctx, x + 31, groundY - 22, 2, '#c96a7a');
  // Stripes and a curling tail.
  for (let i = 0; i < 3; i++) {
    line(ctx, x - 12 + i * 10, groundY - 24, x - 10 + i * 10, groundY - 12, '#c46a24', 3);
  }
  ctx.beginPath();
  ctx.arc(x - 28, groundY - 16, 13, Math.PI * 0.4, Math.PI * 1.7);
  ctx.strokeStyle = '#e8913a';
  ctx.lineWidth = 6;
  ctx.stroke();
  ellipse(ctx, x + 12, groundY - 3, 9, 4, '#f4c48a');
  ellipse(ctx, x - 12, groundY - 3, 9, 4, '#f4c48a');
  ellipse(ctx, x, groundY + 2, 30, 4, 'rgba(90,60,30,0.25)');
}

export function paintMarket(ctx, x, y, w, h, variant) {
  const B = variant === 'B';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PANEL_W, h / PANEL_H);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  const rand = seededRandom(2207);

  // Morning sky, sun, clouds, birds.
  verticalGradient(ctx, 0, 0, PANEL_W, 240, [
    [0, '#7ec8e3'], [0.6, '#bfe6f2'], [1, '#fdf0d0'],
  ]);
  glow(ctx, 540, 58, 90, 'rgba(255,230,160,0.8)');
  circle(ctx, 540, 58, 28, '#ffdf8a');
  cloud(ctx, 110, 52, 0.95, 'rgba(255,255,255,0.92)');
  cloud(ctx, 330, 36, 0.75, 'rgba(255,255,255,0.85)');
  cloud(ctx, 452, 96, 0.6, 'rgba(255,255,255,0.7)');
  bird(ctx, 210, 78, 12, '#4a5a74');
  bird(ctx, 252, 58, 9, '#4a5a74');
  bird(ctx, 150, 108, 9, '#6a7a94');

  // Old-town buildings behind the stalls.
  backgroundBuilding(ctx, 8, 300, 104, 196, '#f2d5a7', '#b5654d');
  backgroundBuilding(ctx, 118, 300, 96, 228, '#eeb4a0', '#8a4a52');
  backgroundBuilding(ctx, 392, 300, 100, 210, '#f7e3c2', '#a85a44');
  backgroundBuilding(ctx, 498, 300, 96, 182, '#d9e4ec', '#5a6a8a');
  // Clock tower in the middle distance.
  fillRounded(ctx, 272, 96, 56, 204, 4, '#e8c9a0');
  polygon(ctx, [[264, 98], [336, 98], [300, 52]], '#7a8a5a');
  circle(ctx, 300, 128, 19, '#fdf6e3');
  ctx.beginPath();
  ctx.arc(300, 128, 19, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6a52';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, 300, 128, 300, 114, '#4a3428', 3);
  line(ctx, 300, 128, 310, 133, '#4a3428', 3);
  fillRounded(ctx, 288, 176, 24, 36, 10, '#4a5a74');
  fillRounded(ctx, 288, 238, 24, 36, 10, '#4a5a74');

  // Cobblestone square.
  verticalGradient(ctx, 0, 300, PANEL_W, 170, [[0, '#d9c39a'], [1, '#b8946a']]);
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 12; col++) {
      const cx = 26 + col * 50 + (row % 2) * 24;
      const cy = 316 + row * 27;
      ellipse(ctx, cx, cy, 21, 8, row % 2 ? 'rgba(160,128,88,0.5)' : 'rgba(235,215,180,0.55)');
    }
  }

  // Lantern strings across the square — difference #2: the middle
  // lantern at (300, 95) is red in A, teal in B.
  for (const [y0, sag] of [[64, 34], [118, 26]]) {
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(300, y0 + sag * 2, 606, y0 - 8);
    ctx.strokeStyle = 'rgba(70,50,40,0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const lanternColors = ['#e76f51', '#f4d35e', '#2a9d8f', '#e76f9f', '#f4a261'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const lx = -6 + 612 * t;
    const ly = 64 + 68 * Math.sin(t * Math.PI) - 8 * t + 16;
    const isMiddle = i === 4;
    lantern(ctx, lx, isMiddle ? 95 : ly, 13,
      isMiddle ? (B ? '#2a9d8f' : '#d9534f') : lanternColors[i % lanternColors.length]);
  }
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const lx = -6 + 612 * t;
    const ly = 118 + 52 * Math.sin(t * Math.PI) - 8 * t + 14;
    lantern(ctx, lx, ly, 10, lanternColors[(i + 2) % lanternColors.length]);
  }

  // Left stall — difference #1: awning red/cream in A, blue/cream in B.
  stall(ctx, 28, 392, 196, B ? ['#3d7ab5', '#fdf3e0'] : ['#d9534f', '#fdf3e0']);
  fruitPile(ctx, 44, 338, 4, ['#d9534f', '#e76f51', '#c94f4f'], rand);
  fruitPile(ctx, 130, 338, 4, ['#f4a261', '#e8913a', '#f7b267'], rand);
  // Difference #4: one apple in the left pile is green in B.
  if (B) {
    circle(ctx, 86, 300, 8.5, '#7ab648');
    circle(ctx, 83, 297, 2.6, 'rgba(255,255,255,0.55)');
    line(ctx, 86, 292, 89, 286, '#5d4030', 2);
  }
  // Hanging scale and price cards on the left stall.
  line(ctx, 210, 282, 210, 306, '#4a3428', 2);
  ellipse(ctx, 210, 312, 16, 5, '#b8a888');
  fillRounded(ctx, 58, 352, 30, 20, 3, '#fdf6e3');
  label(ctx, '3', 73, 363, 15, '#8a4a3a');
  fillRounded(ctx, 150, 352, 30, 20, 3, '#fdf6e3');
  label(ctx, '2', 165, 363, 15, '#8a4a3a');

  // Right stall with melons and jars.
  stall(ctx, 376, 392, 196, ['#2a9d8f', '#fdf3e0']);
  // Watermelons — difference #7: one extra melon on top in B.
  const melon = (mx, my, r) => {
    circle(ctx, mx, my, r, '#3e7d44');
    ctx.beginPath();
    ctx.arc(mx, my, r * 0.72, 0.3, Math.PI - 0.3);
    ctx.strokeStyle = '#2c5c33';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, my, r * 0.42, 0.3, Math.PI - 0.3);
    ctx.stroke();
  };
  melon(404, 322, 19);
  melon(442, 322, 19);
  melon(423, 296, 18);
  if (B) melon(462, 296, 18);
  // A cut melon slice showing red flesh.
  polygon(ctx, [[478, 330], [516, 330], [497, 306]], '#e2543e');
  polygon(ctx, [[478, 330], [516, 330], [497, 338]], '#3e7d44');
  circle(ctx, 493, 322, 2, '#3a2a2a');
  circle(ctx, 503, 320, 2, '#3a2a2a');
  // Honey jars and bread loaves.
  for (let i = 0; i < 3; i++) {
    fillRounded(ctx, 528 + i * 20, 312, 16, 24, 4, '#e9a13b');
    fillRounded(ctx, 530 + i * 20, 306, 12, 7, 2, '#8a5a33');
  }
  ellipse(ctx, 540, 286, 22, 11, '#d99a58');
  ellipse(ctx, 540, 282, 18, 8, '#e8b478');

  // Centre signpost — difference #5: star in A, heart-ish moon in B.
  fillRounded(ctx, 294, 268, 9, 124, 4, '#6e4c36');
  fillRounded(ctx, 252, 196, 96, 40, 8, '#7a4a35');
  ctx.strokeStyle = '#f4d35e';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(257, 201, 86, 30);
  if (B) {
    circle(ctx, 300, 216, 11, '#f4d35e');
    circle(ctx, 306, 212, 9, '#7a4a35');
  } else {
    star(ctx, 300, 216, 13, '#f4d35e');
  }
  polygon(ctx, [[252, 252], [300, 252], [300, 270], [252, 270], [240, 261]], '#2a9d8f');
  polygon(ctx, [[300, 278], [348, 278], [360, 287], [348, 296], [300, 296]], '#e76f51');
  label(ctx, 'FRUIT', 276, 262, 13, '#ffffff');
  label(ctx, 'HONEY', 324, 288, 13, '#ffffff');

  // Cart with sacks in the middle ground.
  fillRounded(ctx, 238, 398, 118, 16, 4, '#8a6248');
  ellipse(ctx, 272, 392, 26, 18, '#c9a86a');
  ellipse(ctx, 318, 390, 24, 17, '#b8945a');
  ellipse(ctx, 295, 376, 22, 15, '#d9bc82');
  for (const wx of [258, 336]) {
    ctx.beginPath();
    ctx.arc(wx, 434, 19, 0, Math.PI * 2);
    ctx.strokeStyle = '#5d4030';
    ctx.lineWidth = 5;
    ctx.stroke();
    for (let spoke = 0; spoke < 4; spoke++) {
      const a = (spoke * Math.PI) / 4;
      line(ctx, wx - Math.cos(a) * 17, 434 - Math.sin(a) * 17,
        wx + Math.cos(a) * 17, 434 + Math.sin(a) * 17, '#8a6248', 3);
    }
  }
  line(ctx, 356, 406, 392, 388, '#6e4c36', 5);
  line(ctx, 238, 406, 206, 390, '#6e4c36', 5);

  // Parasol over crates — difference #6: coral in A, violet in B.
  line(ctx, 520, 452, 520, 356, '#6e4c36', 5);
  const parasol = B ? '#7d5ba6' : '#ef7d6b';
  for (let wedge = 0; wedge < 6; wedge++) {
    const a1 = Math.PI + (wedge * Math.PI) / 6;
    const a2 = Math.PI + ((wedge + 1) * Math.PI) / 6;
    polygon(ctx, [
      [520, 356],
      [520 + Math.cos(a1) * 72, 356 + Math.sin(a1) * 44],
      [520 + Math.cos(a2) * 72, 356 + Math.sin(a2) * 44],
    ], wedge % 2 ? parasol : '#fdf3e0');
  }
  circle(ctx, 520, 310, 5, '#f4d35e');
  crate(ctx, 466, 418, 38);
  crate(ctx, 508, 428, 32, '#96683a');
  fruitPile(ctx, 470, 416, 3, ['#f4d35e', '#e9c46a'], rand);

  // Bicycle left, cat right — difference #3: the cat is gone in B.
  bicycle(ctx, 96, 458);
  if (!B) cat(ctx, 428, 452);
  // Pigeons pecking near the cart.
  for (const [px, py] of [[196, 448], [222, 458], [392, 458]]) {
    ellipse(ctx, px, py, 11, 7, '#8a93a7');
    circle(ctx, px + 10, py - 6, 5, '#6a7a94');
    polygon(ctx, [[px - 10, py - 2], [px - 20, py - 8], [px - 18, py + 2]], '#6a7a94');
    circle(ctx, px + 11, py - 7, 1.4, '#2e2a2a');
  }
  // Flower pots flanking the square.
  for (const px of [16, 566]) {
    polygon(ctx, [[px, 438], [px + 26, 438], [px + 21, 462], [px + 5, 462]], '#b5654d');
    circle(ctx, px + 6, 430, 7, '#5a8a4a');
    circle(ctx, px + 20, 430, 7, '#5a8a4a');
    circle(ctx, px + 13, 422, 6, '#e76f9f');
    circle(ctx, px + 5, 424, 4.6, '#f4d35e');
    circle(ctx, px + 21, 424, 4.6, '#e76f51');
  }

  ctx.restore();
}
