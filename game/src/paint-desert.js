// Level 5 — "Desert Oasis".
// Dunes, palms and a spring pool at golden hour, with a camel, a tent,
// cacti and clay jars.
// Variant B changes: camel's blanket, palm coconuts, cactus flower,
// tent flag, pool lily, a bird by the sun, an extra jar.

import {
  PANEL_W, PANEL_H, seededRandom, verticalGradient, fillRounded, circle,
  ellipse, polygon, line, glow, cloud, bird, lantern,
} from './draw.js';

function palmTree(ctx, x, baseY, height, lean, coconutCount) {
  ellipse(ctx, x, baseY + 4, 40, 7, 'rgba(160,110,60,0.4)');
  // Curved trunk with ring marks.
  const topX = x + lean;
  const topY = baseY - height;
  ctx.beginPath();
  ctx.moveTo(x - 8, baseY);
  ctx.quadraticCurveTo(x + lean * 0.3 - 6, baseY - height * 0.55, topX - 5, topY);
  ctx.lineTo(topX + 6, topY);
  ctx.quadraticCurveTo(x + lean * 0.3 + 8, baseY - height * 0.55, x + 9, baseY);
  ctx.closePath();
  ctx.fillStyle = '#9a6a44';
  ctx.fill();
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    const rx = x + lean * t * t;
    const ry = baseY - height * t;
    line(ctx, rx - 7, ry, rx + 7, ry - 3, 'rgba(90,58,32,0.55)', 2.4);
  }
  // Fronds arching out from the crown.
  for (let i = 0; i < 9; i++) {
    const angle = Math.PI * (0.06 + i * 0.11);
    const length = 78 - Math.abs(i - 4) * 6;
    const endX = topX + Math.cos(angle) * length * (i < 4 ? -1 : 1) * 0.95;
    const endY = topY - Math.sin(angle) * 34 + 30;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + (endX - topX) * 0.55, topY - 34, endX, endY);
    ctx.strokeStyle = i % 2 ? '#3e8a4e' : '#4e9e58';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
    // Leaflets along the frond tip.
    for (let j = 0; j < 4; j++) {
      const t = 0.55 + j * 0.14;
      const lx = topX + (endX - topX) * t;
      const ly = topY - 30 * Math.sin(t * Math.PI) + 26 * t * t;
      line(ctx, lx, ly, lx + (i < 4 ? -9 : 9), ly + 11, '#3e8a4e', 2.4);
    }
  }
  // Coconuts clustered under the crown — difference #2 counts them.
  const spots = [[-11, 9], [2, 13], [13, 8], [-4, 20], [9, 19]];
  for (let i = 0; i < coconutCount; i++) {
    circle(ctx, topX + spots[i][0], topY + spots[i][1], 7, '#7a5636');
    circle(ctx, topX + spots[i][0] - 2, topY + spots[i][1] - 2, 2.2, '#a97c50');
  }
  return { topX, topY };
}

function camel(ctx, x, groundY, blanketColor) {
  ellipse(ctx, x, groundY + 5, 74, 9, 'rgba(160,110,60,0.45)');
  // Legs with knees and broad feet.
  for (const [lx, bend] of [[-44, 3], [-30, -3], [38, -3], [52, 3]]) {
    line(ctx, x + lx, groundY - 66, x + lx + bend, groundY - 34, '#c99a63', 10);
    line(ctx, x + lx + bend, groundY - 34, x + lx + bend - 2, groundY - 4, '#bd8d55', 8);
    ellipse(ctx, x + lx + bend, groundY - 2, 9, 4, '#a97c50');
  }
  // Body with two humps.
  ellipse(ctx, x, groundY - 84, 62, 34, '#d9ab72');
  ellipse(ctx, x - 26, groundY - 116, 24, 20, '#d9ab72');
  ellipse(ctx, x + 24, groundY - 118, 25, 21, '#d9ab72');
  ellipse(ctx, x, groundY - 68, 48, 20, '#e8c48f');
  // Saddle blanket between the humps — difference #1.
  polygon(ctx, [
    [x - 22, groundY - 122], [x + 22, groundY - 122],
    [x + 28, groundY - 82], [x - 28, groundY - 82],
  ], blanketColor);
  for (let i = 0; i < 4; i++) {
    line(ctx, x - 24 + i * 16, groundY - 84, x - 24 + i * 16, groundY - 74, blanketColor, 3);
  }
  polygon(ctx, [[x - 22, groundY - 122], [x + 22, groundY - 122], [x + 18, groundY - 110], [x - 18, groundY - 110]], '#f4d35e');
  circle(ctx, x, groundY - 100, 6, '#fdf3e0');
  // Curved neck, head, ear and calm eye.
  ctx.beginPath();
  ctx.moveTo(x + 48, groundY - 96);
  ctx.quadraticCurveTo(x + 82, groundY - 116, x + 84, groundY - 152);
  ctx.lineTo(x + 102, groundY - 150);
  ctx.quadraticCurveTo(x + 100, groundY - 104, x + 66, groundY - 74);
  ctx.closePath();
  ctx.fillStyle = '#d9ab72';
  ctx.fill();
  ellipse(ctx, x + 104, groundY - 152, 19, 11, '#d9ab72');
  ellipse(ctx, x + 118, groundY - 146, 10, 7, '#e8c48f');
  circle(ctx, x + 124, groundY - 149, 2.6, '#6e4a35');
  circle(ctx, x + 98, groundY - 157, 3.2, '#2e2a2a');
  circle(ctx, x + 99, groundY - 158, 1.2, '#ffffff');
  ellipse(ctx, x + 88, groundY - 164, 7, 4.4, '#bd8d55');
  // Bridle with a tassel and a bell.
  line(ctx, x + 92, groundY - 142, x + 116, groundY - 140, '#c94f4f', 3.4);
  circle(ctx, x + 100, groundY - 130, 5, '#f4d35e');
  line(ctx, x + 100, groundY - 136, x + 100, groundY - 142, '#c94f4f', 2.6);
  // Tail with a tuft.
  ctx.beginPath();
  ctx.moveTo(x - 58, groundY - 96);
  ctx.quadraticCurveTo(x - 72, groundY - 66, x - 66, groundY - 40);
  ctx.strokeStyle = '#bd8d55';
  ctx.lineWidth = 5;
  ctx.stroke();
  ellipse(ctx, x - 66, groundY - 34, 6, 10, '#8a6248');
}

function cactus(ctx, x, groundY, height, flowerColor) {
  ellipse(ctx, x, groundY + 3, 30, 6, 'rgba(160,110,60,0.4)');
  fillRounded(ctx, x - 11, groundY - height, 22, height, 11, '#3e8a5a');
  // Arms.
  ctx.beginPath();
  ctx.moveTo(x - 10, groundY - height * 0.55);
  ctx.quadraticCurveTo(x - 30, groundY - height * 0.55, x - 30, groundY - height * 0.78);
  ctx.strokeStyle = '#3e8a5a';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 10, groundY - height * 0.42);
  ctx.quadraticCurveTo(x + 28, groundY - height * 0.42, x + 28, groundY - height * 0.64);
  ctx.stroke();
  // Ribs and spines.
  for (const offset of [-6, 0, 6]) {
    line(ctx, x + offset, groundY - height + 8, x + offset, groundY - 8, 'rgba(30,90,55,0.55)', 2);
  }
  const rand = seededRandom(77);
  for (let i = 0; i < 14; i++) {
    const sx = x - 9 + rand() * 18;
    const sy = groundY - 12 - rand() * (height - 24);
    line(ctx, sx, sy, sx + 4, sy - 3, 'rgba(240,250,235,0.85)', 1.4);
  }
  // Flower on top — difference #3: pink in A, yellow in B.
  for (let petal = 0; petal < 6; petal++) {
    const a = (petal * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(a) * 8, groundY - height - 4 + Math.sin(a) * 5, 6.4, 4.4, flowerColor);
  }
  circle(ctx, x, groundY - height - 4, 4.6, '#f7b267');
}

function clayJar(ctx, x, baseY, scale, color) {
  ellipse(ctx, x, baseY + 2, 15 * scale, 3.4 * scale, 'rgba(140,95,50,0.4)');
  ctx.beginPath();
  ctx.moveTo(x - 7 * scale, baseY - 34 * scale);
  ctx.bezierCurveTo(x - 17 * scale, baseY - 26 * scale, x - 16 * scale, baseY - 8 * scale, x - 8 * scale, baseY);
  ctx.lineTo(x + 8 * scale, baseY);
  ctx.bezierCurveTo(x + 16 * scale, baseY - 8 * scale, x + 17 * scale, baseY - 26 * scale, x + 7 * scale, baseY - 34 * scale);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  fillRounded(ctx, x - 9 * scale, baseY - 40 * scale, 18 * scale, 8 * scale, 3, color);
  ctx.beginPath();
  ctx.arc(x - 14 * scale, baseY - 26 * scale, 6 * scale, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * scale;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 14 * scale, baseY - 26 * scale, 6 * scale, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();
  line(ctx, x - 13 * scale, baseY - 18 * scale, x + 13 * scale, baseY - 18 * scale, 'rgba(255,240,220,0.65)', 2.6 * scale);
}

export function paintDesert(ctx, x, y, w, h, variant) {
  const B = variant === 'B';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PANEL_W, h / PANEL_H);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  const rand = seededRandom(5513);

  // Hot sky and a big low sun.
  verticalGradient(ctx, 0, 0, PANEL_W, 320, [
    [0, '#f9c784'], [0.55, '#f7a56b'], [1, '#ee7f5a'],
  ]);
  glow(ctx, 500, 104, 150, 'rgba(255,214,150,0.85)');
  circle(ctx, 500, 104, 52, '#ffd98a');
  circle(ctx, 500, 104, 42, '#ffe9b8');
  cloud(ctx, 120, 64, 0.9, 'rgba(255,235,215,0.85)');
  cloud(ctx, 300, 42, 0.65, 'rgba(255,240,225,0.7)');
  // Birds — difference #6: the bird crossing the sun is gone in B.
  bird(ctx, 180, 110, 13, '#7a4a3a');
  bird(ctx, 226, 88, 10, '#7a4a3a');
  if (!B) bird(ctx, 492, 96, 15, '#8a5a3a');
  bird(ctx, 392, 140, 10, '#8a5a3a');

  // Layered dunes with wind-ripple strokes.
  polygon(ctx, [[0, 300], [150, 246], [330, 288], [480, 252], [600, 290], [600, 470], [0, 470]], '#e8a868');
  polygon(ctx, [[0, 348], [180, 300], [380, 340], [600, 316], [600, 470], [0, 470]], '#f0bc7e');
  polygon(ctx, [[0, 410], [220, 372], [440, 404], [600, 388], [600, 470], [0, 470]], '#f7cf96');
  for (let i = 0; i < 34; i++) {
    const rx = 16 + rand() * 560;
    const ry = 316 + rand() * 140;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx + 18, ry - 5, rx + 38, ry);
    ctx.strokeStyle = 'rgba(190,125,70,0.4)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
  // Dune crest highlights.
  ctx.beginPath();
  ctx.moveTo(0, 348);
  ctx.quadraticCurveTo(180, 298, 380, 340);
  ctx.quadraticCurveTo(500, 362, 600, 316);
  ctx.strokeStyle = 'rgba(255,240,205,0.8)';
  ctx.lineWidth = 3.4;
  ctx.stroke();

  // The spring pool with reeds and reflections.
  ellipse(ctx, 196, 428, 132, 34, '#d9a05e');
  ellipse(ctx, 196, 424, 122, 30, '#5ab8c9');
  ellipse(ctx, 196, 420, 104, 24, '#7ecfd8');
  ellipse(ctx, 160, 414, 44, 9, 'rgba(255,255,255,0.55)');
  for (let i = 0; i < 12; i++) {
    const rx = 86 + i * 20 + (i % 3) * 4;
    const ry = 446 - Math.abs(i - 5.5) * 2.4;
    if (i % 2 === 0) continue;
    line(ctx, rx, ry, rx - 3, ry - 30, '#3e8a5a', 3.2);
    ellipse(ctx, rx - 3, ry - 34, 4, 9, '#8a6248');
  }
  // Lily pads — difference #5: a pink lotus blooms in B.
  ellipse(ctx, 140, 430, 17, 7, '#4e9e58');
  ellipse(ctx, 238, 436, 15, 6.4, '#3e8a4e');
  ellipse(ctx, 196, 442, 13, 5.6, '#57aa63');
  if (B) {
    for (let petal = -2; petal <= 2; petal++) {
      ellipse(ctx, 196 + petal * 7, 432 - Math.abs(petal) * -2, 6, 9, '#f2a7c3');
    }
    circle(ctx, 196, 434, 4, '#f4d35e');
  }
  // Dragonfly over the water.
  ellipse(ctx, 268, 398, 13, 4, 'rgba(220,245,255,0.8)');
  ellipse(ctx, 292, 398, 13, 4, 'rgba(220,245,255,0.8)');
  line(ctx, 280, 392, 280, 412, '#2a7d8f', 3.4);
  circle(ctx, 280, 390, 3.6, '#2a7d8f');

  // Palms around the pool — difference #2: five coconuts in A, three in B.
  palmTree(ctx, 108, 420, 238, 34, B ? 3 : 5);
  palmTree(ctx, 316, 428, 196, -26, 4);
  palmTree(ctx, 52, 436, 168, 20, 3);
  // Fallen dates and a woven basket.
  for (let i = 0; i < 8; i++) {
    circle(ctx, 96 + rand() * 60, 438 + rand() * 14, 3.6, '#c96a3a');
  }
  polygon(ctx, [[330, 448], [362, 448], [356, 470], [336, 470]], '#b07c47');
  ellipse(ctx, 346, 446, 15, 6, '#e8913a');

  // Tent on the right dune — difference #4: flag teal in A, red in B.
  ellipse(ctx, 452, 372, 86, 10, 'rgba(170,115,65,0.45)');
  polygon(ctx, [[378, 368], [452, 272], [526, 368]], '#e8dcc4');
  polygon(ctx, [[452, 272], [526, 368], [452, 368]], '#d9c8a8');
  for (let stripe = 0; stripe < 4; stripe++) {
    const t = 0.24 + stripe * 0.2;
    line(ctx, 452 - 74 * t, 272 + 96 * t, 452 + 74 * t, 272 + 96 * t,
      stripe % 2 ? 'rgba(201,79,79,0.75)' : 'rgba(42,125,143,0.7)', 5);
  }
  polygon(ctx, [[428, 368], [452, 314], [476, 368]], '#5d4433');
  polygon(ctx, [[452, 314], [476, 368], [452, 368]], '#6e5340');
  line(ctx, 452, 272, 452, 246, '#6e4a35', 3.4);
  polygon(ctx, [[452, 246], [482, 254], [452, 263]], B ? '#d9534f' : '#2a9d8f');
  line(ctx, 392, 352, 362, 380, 'rgba(110,80,55,0.85)', 2.2);
  line(ctx, 512, 352, 542, 380, 'rgba(110,80,55,0.85)', 2.2);
  lantern(ctx, 404, 340, 10, '#e76f51');
  lantern(ctx, 500, 340, 10, '#f4a261');
  // Rug and cushions in front of the tent.
  polygon(ctx, [[404, 384], [500, 384], [516, 402], [388, 402]], '#c94f4f');
  polygon(ctx, [[420, 388], [484, 388], [494, 398], [410, 398]], '#e8b478');
  fillRounded(ctx, 424, 372, 24, 14, 6, '#2a9d8f');
  fillRounded(ctx, 458, 372, 24, 14, 6, '#7d5ba6');

  // Camel resting centre-right — blanket is difference #1.
  camel(ctx, 392, 462, B ? '#2a7d8f' : '#c94f4f');

  // Cactus — difference #3: flower colour.
  cactus(ctx, 548, 452, 104, B ? '#f4d35e' : '#f2a7c3');
  cactus(ctx, 36, 392, 62, '#f2a7c3');

  // Clay jars by the pool — difference #7: a third jar in B.
  clayJar(ctx, 74, 462, 1.05, '#b5654d');
  clayJar(ctx, 108, 466, 0.8, '#c97a58');
  if (B) clayJar(ctx, 40, 466, 0.9, '#a85a44');
  // Scattered rocks, tufts and a tiny scorpion-free corner of bones.
  for (const [rx, ry, rr] of [[150, 382, 11], [560, 402, 13], [262, 368, 8]]) {
    ellipse(ctx, rx, ry, rr, rr * 0.6, '#c9a06a');
    ellipse(ctx, rx - 3, ry - 3, rr * 0.55, rr * 0.34, '#e0bc8a');
  }
  for (let i = 0; i < 18; i++) {
    const tx = 24 + rand() * 552;
    const ty = 372 + rand() * 88;
    if (tx > 70 && tx < 330 && ty > 400) continue;
    line(ctx, tx, ty, tx - 4, ty - 11, '#c9a84e', 2.2);
    line(ctx, tx + 3, ty, tx + 6, ty - 10, '#d9bc62', 2.2);
  }

  ctx.restore();
}
