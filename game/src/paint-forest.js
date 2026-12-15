// Level 4 — "Forest Cabin".
// A log cabin in a pine clearing: deer, owl, tent, campfire, stream,
// mushrooms and fireflies in late-afternoon light.
// Variant B changes: the owl, tent colour, a mushroom, the deer's
// spots, the cabin curtains, the campfire logs, a butterfly.

import {
  PANEL_W, PANEL_H, seededRandom, verticalGradient, fillRounded, circle,
  ellipse, polygon, line, glow, pineTree, bird, lantern,
} from './draw.js';

function logCabin(ctx, x, baseY, w, h, curtainColor) {
  ellipse(ctx, x + w / 2, baseY + 8, w * 0.6, 11, 'rgba(40,70,40,0.35)');
  fillRounded(ctx, x, baseY - h, w, h, 4, '#8a6248');
  // Horizontal logs with end caps.
  for (let ly = baseY - h + 12; ly < baseY - 4; ly += 15) {
    line(ctx, x + 3, ly, x + w - 3, ly, 'rgba(70,45,25,0.45)', 2.6);
    circle(ctx, x + 2, ly - 6, 5, '#a97c50');
    circle(ctx, x + w - 2, ly - 6, 5, '#a97c50');
  }
  // Roof with mossy shingles.
  polygon(ctx, [[x - 14, baseY - h + 6], [x + w + 14, baseY - h + 6], [x + w / 2, baseY - h - 52]], '#5d4030');
  polygon(ctx, [[x - 14, baseY - h + 6], [x + w / 2, baseY - h - 52], [x + w + 14, baseY - h + 6],
    [x + w - 4, baseY - h - 4], [x + w / 2, baseY - h - 40], [x + 4, baseY - h - 4]], '#6e7d4a');
  // Stone chimney with drifting smoke.
  fillRounded(ctx, x + w - 42, baseY - h - 58, 20, 42, 3, '#8a8a94');
  circle(ctx, x + w - 36, baseY - h - 44, 5, '#6e6e7a');
  circle(ctx, x + w - 28, baseY - h - 30, 5, '#75757f');
  ellipse(ctx, x + w - 30, baseY - h - 72, 11, 8, 'rgba(245,245,240,0.8)');
  ellipse(ctx, x + w - 18, baseY - h - 92, 15, 10, 'rgba(245,245,240,0.6)');
  ellipse(ctx, x + w - 2, baseY - h - 114, 19, 12, 'rgba(245,245,240,0.42)');
  // Windows — difference #5: curtains cream in A, red-checked in B.
  for (const wx of [x + 18, x + w - 52]) {
    fillRounded(ctx, wx, baseY - h + 26, 34, 38, 3, '#ffe3a1');
    glow(ctx, wx + 17, baseY - h + 45, 36, 'rgba(255,205,110,0.45)');
    polygon(ctx, [[wx, baseY - h + 26], [wx + 13, baseY - h + 26], [wx + 6, baseY - h + 52], [wx, baseY - h + 64]], curtainColor);
    polygon(ctx, [[wx + 34, baseY - h + 26], [wx + 21, baseY - h + 26], [wx + 28, baseY - h + 52], [wx + 34, baseY - h + 64]], curtainColor);
    line(ctx, wx + 17, baseY - h + 26, wx + 17, baseY - h + 64, 'rgba(70,50,35,0.7)', 2.6);
    fillRounded(ctx, wx - 4, baseY - h + 64, 42, 7, 3, '#6e4c36');
    circle(ctx, wx + 6, baseY - h + 62, 4, '#e76f9f');
    circle(ctx, wx + 17, baseY - h + 60, 4, '#f4d35e');
    circle(ctx, wx + 28, baseY - h + 62, 4, '#e76f51');
  }
  // Door with a round window and a porch lantern.
  fillRounded(ctx, x + w / 2 - 17, baseY - 66, 34, 66, 12, '#5d4030');
  circle(ctx, x + w / 2, baseY - 48, 9, '#ffe3a1');
  ctx.beginPath();
  ctx.arc(x + w / 2, baseY - 48, 9, 0, Math.PI * 2);
  ctx.strokeStyle = '#3e2a1c';
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, x + w / 2 + 11, baseY - 30, 2.8, '#ffd98a');
  lantern(ctx, x + w / 2 + 30, baseY - 58, 9, '#e76f51');
  // Wood pile beside the cabin.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      const lx = x + w + 14 + i * 17 + row * 8;
      const ly = baseY - 10 - row * 15;
      circle(ctx, lx, ly, 8, '#c9a06a');
      ctx.beginPath();
      ctx.arc(lx, ly, 8, 0, Math.PI * 2);
      ctx.strokeStyle = '#8a6248';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      circle(ctx, lx, ly, 2.6, '#a97c50');
    }
  }
}

function deer(ctx, x, groundY, spotted) {
  ellipse(ctx, x, groundY + 4, 52, 7, 'rgba(40,70,40,0.35)');
  // Legs with dark hooves.
  for (const [lx, bend] of [[-30, 0], [-18, 4], [24, -3], [36, 2]]) {
    line(ctx, x + lx, groundY - 52, x + lx + bend, groundY - 24, '#a9744f', 7);
    line(ctx, x + lx + bend, groundY - 24, x + lx + bend - 2, groundY - 2, '#96683f', 5.4);
    fillRounded(ctx, x + lx + bend - 6, groundY - 5, 9, 5, 2, '#4a3428');
  }
  // Body, belly and tail.
  ellipse(ctx, x, groundY - 66, 48, 27, '#b57e52');
  ellipse(ctx, x + 2, groundY - 54, 38, 17, '#d9b48a');
  polygon(ctx, [[x - 46, groundY - 82], [x - 58, groundY - 62], [x - 42, groundY - 58]], '#96683f');
  // Difference #4: white spots on the flank in A, plain in B.
  if (spotted) {
    for (const [sx, sy] of [[-24, -78], [-8, -86], [8, -76], [-16, -64], [16, -88], [26, -70]]) {
      ellipse(ctx, x + sx, groundY + sy, 5.4, 3.8, '#fdf3e0');
    }
  }
  // Neck, head, ear, antlers and muzzle.
  polygon(ctx, [[x + 34, groundY - 84], [x + 52, groundY - 122], [x + 66, groundY - 116], [x + 48, groundY - 66]], '#b57e52');
  ellipse(ctx, x + 64, groundY - 122, 17, 12, '#c08a5c');
  ellipse(ctx, x + 78, groundY - 116, 9, 7, '#d9b48a');
  circle(ctx, x + 85, groundY - 118, 3.4, '#3a2a2a');
  circle(ctx, x + 62, groundY - 126, 3, '#2e2a2a');
  circle(ctx, x + 63, groundY - 127, 1.1, '#ffffff');
  ellipse(ctx, x + 48, groundY - 134, 10, 5, '#a9744f');
  for (const side of [0, 9]) {
    ctx.beginPath();
    ctx.moveTo(x + 54 + side, groundY - 132);
    ctx.quadraticCurveTo(x + 46 + side, groundY - 158, x + 54 + side, groundY - 172);
    ctx.strokeStyle = '#8a6a4a';
    ctx.lineWidth = 3.6;
    ctx.stroke();
    line(ctx, x + 50 + side, groundY - 150, x + 40 + side, groundY - 160, '#8a6a4a', 2.8);
    line(ctx, x + 52 + side, groundY - 162, x + 62 + side, groundY - 170, '#8a6a4a', 2.8);
  }
}

function owl(ctx, x, y) {
  ellipse(ctx, x, y + 16, 17, 21, '#8a6a52');
  ellipse(ctx, x, y + 22, 11, 14, '#d9c3a5');
  circle(ctx, x - 7, y - 2, 8.4, '#f4e8d4');
  circle(ctx, x + 7, y - 2, 8.4, '#f4e8d4');
  circle(ctx, x - 7, y - 2, 4, '#2e2a2a');
  circle(ctx, x + 7, y - 2, 4, '#2e2a2a');
  circle(ctx, x - 5.6, y - 3.6, 1.4, '#ffffff');
  circle(ctx, x + 8.4, y - 3.6, 1.4, '#ffffff');
  polygon(ctx, [[x - 3.4, y + 5], [x + 3.4, y + 5], [x, y + 10]], '#e9a13b');
  polygon(ctx, [[x - 14, y - 12], [x - 9, y - 22], [x - 4, y - 13]], '#8a6a52');
  polygon(ctx, [[x + 14, y - 12], [x + 9, y - 22], [x + 4, y - 13]], '#8a6a52');
  ellipse(ctx, x - 17, y + 18, 6, 14, '#75573f');
  ellipse(ctx, x + 17, y + 18, 6, 14, '#75573f');
  line(ctx, x - 6, y + 37, x - 6, y + 42, '#e9a13b', 2.6);
  line(ctx, x + 6, y + 37, x + 6, y + 42, '#e9a13b', 2.6);
}

function mushroom(ctx, x, groundY, scale, capColor) {
  fillRounded(ctx, x - 4 * scale, groundY - 16 * scale, 8 * scale, 16 * scale, 3, '#f4ead8');
  ctx.beginPath();
  ctx.arc(x, groundY - 15 * scale, 13 * scale, Math.PI, 0);
  ctx.fillStyle = capColor;
  ctx.fill();
  circle(ctx, x - 6 * scale, groundY - 21 * scale, 2.6 * scale, '#ffffff');
  circle(ctx, x + 4 * scale, groundY - 24 * scale, 3 * scale, '#ffffff');
  circle(ctx, x + 8 * scale, groundY - 18 * scale, 2 * scale, '#ffffff');
}

export function paintForest(ctx, x, y, w, h, variant) {
  const B = variant === 'B';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PANEL_W, h / PANEL_H);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  const rand = seededRandom(4409);

  // Golden-hour sky through the canopy.
  verticalGradient(ctx, 0, 0, PANEL_W, 300, [
    [0, '#f7d9a0'], [0.55, '#f2b880'], [1, '#e89a6a'],
  ]);
  glow(ctx, 96, 84, 110, 'rgba(255,230,170,0.85)');
  circle(ctx, 96, 84, 34, '#ffe9b8');
  bird(ctx, 300, 66, 12, '#6a4a3a');
  bird(ctx, 344, 50, 9, '#6a4a3a');
  bird(ctx, 452, 84, 10, '#7a5a44');

  // Back row of tall pines, then a nearer row framing the clearing.
  for (let i = 0; i < 11; i++) {
    pineTree(ctx, 8 + i * 58, 322, 210 + (i % 3) * 34,
      ['#3a6a4e', '#457a58', '#3a6a4e']);
  }
  pineTree(ctx, 26, 470, 330, ['#2c5c40', '#38704f', '#2c5c40']);
  pineTree(ctx, 578, 470, 348, ['#2c5c40', '#38704f', '#2c5c40']);
  pineTree(ctx, 540, 452, 240, ['#33684a', '#3f7d58', '#33684a']);

  // Clearing floor: grass, path and scattered stones.
  verticalGradient(ctx, 0, 306, PANEL_W, 164, [[0, '#7fae5a'], [1, '#4e7d42']]);
  ellipse(ctx, 300, 392, 300, 66, 'rgba(150,195,105,0.55)');
  // Dirt path from the cabin door to the bottom edge.
  polygon(ctx, [[258, 470], [322, 470], [302, 382], [276, 382]], '#c9b088');
  for (let i = 0; i < 26; i++) {
    const gx = 20 + rand() * 560;
    const gy = 330 + rand() * 132;
    line(ctx, gx, gy, gx - 3, gy - 9, '#5d9a4e', 2);
    line(ctx, gx + 4, gy, gx + 7, gy - 8, '#6fae5a', 2);
  }
  for (const [sx, sy, sr] of [[70, 420, 13], [512, 446, 16], [196, 456, 10], [430, 414, 9]]) {
    ellipse(ctx, sx, sy, sr, sr * 0.62, '#9aa39a');
    ellipse(ctx, sx - sr * 0.3, sy - sr * 0.24, sr * 0.5, sr * 0.3, '#bcc4ba');
  }

  // Stream curling along the bottom right with stepping stones.
  ctx.beginPath();
  ctx.moveTo(392, 470);
  ctx.bezierCurveTo(430, 424, 500, 430, 600, 398);
  ctx.lineTo(600, 470);
  ctx.closePath();
  ctx.fillStyle = '#7ec8d8';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(420, 462);
  ctx.bezierCurveTo(470, 430, 530, 428, 596, 410);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(ctx, 478, 446, 22, 8, '#a8b0a4');
  ellipse(ctx, 530, 434, 18, 7, '#98a294');
  for (const [rx, ry] of [[404, 448], [416, 440], [586, 404]]) {
    line(ctx, rx, ry, rx - 3, ry - 26, '#4e8a5a', 3);
    ellipse(ctx, rx - 3, ry - 30, 4, 9, '#8a6248');
  }

  // The cabin, centre-left. Curtains are difference #5.
  logCabin(ctx, 158, 378, 176, 118, B ? '#c94f4f' : '#fdf3e0');

  // Owl on a branch — difference #1: present in A, gone in B.
  line(ctx, 428, 196, 548, 176, '#5d4030', 9);
  line(ctx, 500, 184, 528, 158, '#5d4030', 5);
  for (const [lx, ly] of [[452, 176], [476, 168], [524, 150], [546, 168]]) {
    ellipse(ctx, lx, ly, 15, 9, '#3f7d58');
  }
  if (!B) owl(ctx, 480, 148);

  // Tent — difference #2: orange in A, blue in B.
  const tent = B ? '#3d7ab5' : '#e8913a';
  ellipse(ctx, 104, 446, 66, 9, 'rgba(40,70,40,0.35)');
  polygon(ctx, [[40, 444], [104, 356], [168, 444]], tent);
  polygon(ctx, [[104, 356], [168, 444], [104, 444]], B ? '#33669c' : '#d97e2c');
  polygon(ctx, [[82, 444], [104, 392], [126, 444]], '#4a3428');
  polygon(ctx, [[104, 392], [126, 444], [104, 444]], '#5d4433');
  line(ctx, 104, 356, 104, 340, '#5d4030', 3);
  polygon(ctx, [[104, 340], [126, 346], [104, 353]], '#d9534f');
  line(ctx, 52, 430, 30, 448, 'rgba(90,70,50,0.8)', 2);
  line(ctx, 156, 430, 178, 448, 'rgba(90,70,50,0.8)', 2);
  // Backpack and enamel mug by the tent.
  fillRounded(ctx, 164, 416, 26, 32, 8, '#2a9d8f');
  fillRounded(ctx, 170, 408, 14, 12, 5, '#238276');
  fillRounded(ctx, 196, 432, 13, 12, 3, '#d9534f');

  // Deer grazing right of the cabin — spots are difference #4.
  deer(ctx, 448, 404, !B);

  // Campfire — difference #6: three logs in A, two in B (flame same).
  ellipse(ctx, 252, 452, 44, 9, 'rgba(50,40,30,0.4)');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI;
    ellipse(ctx, 252 + Math.cos(a) * 38, 450 - Math.sin(a) * 7, 8, 6, '#8a8a94');
  }
  line(ctx, 228, 448, 272, 436, '#6e4a35', 8);
  line(ctx, 276, 448, 234, 434, '#7a563e', 8);
  if (!B) line(ctx, 252, 452, 252, 430, '#5d4030', 8);
  glow(ctx, 252, 420, 52, 'rgba(255,170,80,0.55)');
  polygon(ctx, [[236, 440], [252, 396], [268, 440]], '#e76f2e');
  polygon(ctx, [[243, 440], [252, 410], [261, 440]], '#f4a261');
  polygon(ctx, [[248, 440], [252, 422], [256, 440]], '#ffd98a');
  circle(ctx, 240, 404, 2.4, '#ffb26a');
  circle(ctx, 264, 392, 2, '#ffb26a');
  circle(ctx, 254, 380, 1.7, '#ffd98a');
  // Log seats around the fire.
  fillRounded(ctx, 196, 448, 40, 13, 6, '#8a6248');
  fillRounded(ctx, 272, 448, 40, 13, 6, '#8a6248');

  // Mushrooms — difference #3: an extra red-cap in B.
  mushroom(ctx, 330, 452, 1.15, '#d9534f');
  mushroom(ctx, 354, 458, 0.8, '#e9a13b');
  mushroom(ctx, 312, 460, 0.65, '#d9534f');
  if (B) mushroom(ctx, 372, 444, 1.0, '#c94f7a');

  // Butterfly — difference #7: violet in A, orange in B.
  const wing = B ? '#f4a261' : '#9a7bd8';
  ellipse(ctx, 82, 112, 13, 9, wing);
  ellipse(ctx, 106, 112, 13, 9, wing);
  ellipse(ctx, 86, 126, 9, 7, wing);
  ellipse(ctx, 102, 126, 9, 7, wing);
  ellipse(ctx, 94, 119, 3.4, 11, '#3a2f4a');
  line(ctx, 92, 109, 84, 98, '#3a2f4a', 1.8);
  line(ctx, 96, 109, 104, 98, '#3a2f4a', 1.8);
  circle(ctx, 80, 110, 3, 'rgba(255,255,255,0.75)');
  circle(ctx, 108, 110, 3, 'rgba(255,255,255,0.75)');

  // Flowers, ferns and fireflies.
  const flowerColors = ['#e76f9f', '#f4d35e', '#ffffff', '#e76f51'];
  for (let i = 0; i < 22; i++) {
    const fx = 24 + rand() * 552;
    const fy = 356 + rand() * 104;
    if (fx > 380 && fy > 420) continue;
    line(ctx, fx, fy, fx, fy - 8, '#4e8a4a', 1.8);
    circle(ctx, fx, fy - 11, 3.6, flowerColors[i % flowerColors.length]);
    circle(ctx, fx, fy - 11, 1.4, '#f7b267');
  }
  for (const [fx, fy] of [[64, 330], [560, 356], [368, 336]]) {
    for (let frond = -2; frond <= 2; frond++) {
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(fx + frond * 12, fy - 20, fx + frond * 20, fy - 8);
      ctx.strokeStyle = '#3f7d4a';
      ctx.lineWidth = 3.4;
      ctx.stroke();
    }
  }
  for (let i = 0; i < 16; i++) {
    const fx = 40 + rand() * 520;
    const fy = 180 + rand() * 200;
    glow(ctx, fx, fy, 9, 'rgba(255,240,160,0.5)');
    circle(ctx, fx, fy, 1.9, '#fff3b0');
  }

  ctx.restore();
}
