// Level 3 — "Snowy Village".
// A moonlit village: snow-capped cottages with glowing windows, pines,
// a snowman, a sled and a frozen pond under falling snow.
// Variant B changes: snowman's scarf, a cottage window, the moon, the
// sled colour, the tree-top star, the lamp colour, the door wreath.

import {
  PANEL_W, PANEL_H, seededRandom, verticalGradient, fillRounded, circle,
  ellipse, polygon, line, glow, pineTree, star, streetLamp,
} from './draw.js';

function snowCottage(ctx, x, baseY, w, h, wall, roof, litWindows, wreath) {
  // Warm light spilling onto the snow.
  ellipse(ctx, x + w / 2, baseY + 8, w * 0.62, 12, 'rgba(255,205,130,0.28)');
  fillRounded(ctx, x, baseY - h, w, h, 4, wall);
  // Log lines.
  for (let ly = baseY - h + 16; ly < baseY - 8; ly += 16) {
    line(ctx, x + 4, ly, x + w - 4, ly, 'rgba(60,40,30,0.22)', 2);
  }
  // Steep roof with a thick snow cap.
  polygon(ctx, [[x - 10, baseY - h + 4], [x + w + 10, baseY - h + 4], [x + w / 2, baseY - h - 46]], roof);
  polygon(ctx, [
    [x - 10, baseY - h + 4], [x + w / 2, baseY - h - 46], [x + w + 10, baseY - h + 4],
    [x + w - 6, baseY - h - 2], [x + w / 2, baseY - h - 34], [x + 6, baseY - h - 2],
  ], '#f4f8ff');
  // Chimney with smoke curls.
  fillRounded(ctx, x + w - 30, baseY - h - 44, 16, 34, 3, '#8a5a52');
  fillRounded(ctx, x + w - 33, baseY - h - 50, 22, 9, 4, '#f4f8ff');
  ellipse(ctx, x + w - 20, baseY - h - 62, 10, 7, 'rgba(230,238,250,0.75)');
  ellipse(ctx, x + w - 12, baseY - h - 80, 14, 9, 'rgba(230,238,250,0.55)');
  ellipse(ctx, x + w - 2, baseY - h - 100, 18, 11, 'rgba(230,238,250,0.38)');
  // Windows with cross frames and snow sills.
  const positions = [[x + 14, baseY - h + 22], [x + w - 38, baseY - h + 22]];
  positions.forEach(([wx, wy], index) => {
    const lit = litWindows.includes(index);
    fillRounded(ctx, wx, wy, 24, 30, 3, lit ? '#ffd98a' : '#2c3a5e');
    if (lit) glow(ctx, wx + 12, wy + 15, 34, 'rgba(255,205,110,0.5)');
    line(ctx, wx + 12, wy, wx + 12, wy + 30, 'rgba(70,50,35,0.7)', 2.4);
    line(ctx, wx, wy + 15, wx + 24, wy + 15, 'rgba(70,50,35,0.7)', 2.4);
    fillRounded(ctx, wx - 3, wy + 30, 30, 6, 3, '#f4f8ff');
  });
  // Door, step and optional wreath.
  fillRounded(ctx, x + w / 2 - 14, baseY - 52, 28, 52, 10, '#6e4a35');
  circle(ctx, x + w / 2 + 8, baseY - 26, 2.6, '#ffd98a');
  fillRounded(ctx, x + w / 2 - 20, baseY - 4, 40, 7, 3, '#e8f0fa');
  if (wreath) {
    ctx.beginPath();
    ctx.arc(x + w / 2, baseY - 38, 10, 0, Math.PI * 2);
    ctx.strokeStyle = '#3e7d44';
    ctx.lineWidth = 6;
    ctx.stroke();
    circle(ctx, x + w / 2 - 8, baseY - 44, 3, '#d9534f');
    circle(ctx, x + w / 2 + 8, baseY - 44, 3, '#d9534f');
    circle(ctx, x + w / 2, baseY - 28, 3, '#f4d35e');
  }
  // Icicles along the eaves.
  for (let i = 0; i < 6; i++) {
    const ix = x + 6 + i * ((w - 12) / 5);
    polygon(ctx, [[ix - 3, baseY - h + 6], [ix + 3, baseY - h + 6], [ix, baseY - h + 20 + (i % 3) * 5]],
      'rgba(205,230,250,0.9)');
  }
}

function snowman(ctx, x, baseY, scarfColor) {
  ellipse(ctx, x, baseY + 4, 44, 8, 'rgba(140,170,220,0.4)');
  circle(ctx, x, baseY - 30, 34, '#f7fbff');
  circle(ctx, x, baseY - 82, 25, '#f7fbff');
  circle(ctx, x, baseY - 122, 18, '#f7fbff');
  ellipse(ctx, x - 10, baseY - 44, 16, 20, 'rgba(190,215,245,0.5)');
  // Buttons, carrot nose, coal eyes and smile.
  circle(ctx, x, baseY - 88, 3.4, '#2e3448');
  circle(ctx, x, baseY - 72, 3.4, '#2e3448');
  circle(ctx, x, baseY - 34, 3.8, '#2e3448');
  circle(ctx, x - 6, baseY - 128, 2.6, '#2e3448');
  circle(ctx, x + 6, baseY - 128, 2.6, '#2e3448');
  polygon(ctx, [[x, baseY - 124], [x + 24, baseY - 119], [x, baseY - 116]], '#e8913a');
  for (let i = 0; i < 4; i++) {
    circle(ctx, x - 8 + i * 5.4, baseY - 112 + Math.abs(i - 1.5) * 1.6, 1.7, '#2e3448');
  }
  // Rosy cheeks and twig arms.
  circle(ctx, x - 12, baseY - 118, 4.6, 'rgba(244,150,160,0.65)');
  circle(ctx, x + 12, baseY - 118, 4.6, 'rgba(244,150,160,0.65)');
  line(ctx, x - 22, baseY - 88, x - 52, baseY - 112, '#6e4a35', 4);
  line(ctx, x - 46, baseY - 106, x - 56, baseY - 120, '#6e4a35', 3);
  line(ctx, x + 22, baseY - 88, x + 50, baseY - 70, '#6e4a35', 4);
  line(ctx, x + 44, baseY - 74, x + 56, baseY - 84, '#6e4a35', 3);
  // Scarf — difference #1: red in A, teal in B.
  fillRounded(ctx, x - 17, baseY - 108, 34, 11, 5, scarfColor);
  fillRounded(ctx, x + 6, baseY - 100, 11, 30, 4, scarfColor);
  line(ctx, x + 8, baseY - 72, x + 8, baseY - 64, scarfColor, 2.4);
  line(ctx, x + 13, baseY - 72, x + 13, baseY - 64, scarfColor, 2.4);
  // Bobble hat.
  ctx.beginPath();
  ctx.arc(x, baseY - 134, 17, Math.PI, 0);
  ctx.fillStyle = '#3d6e9e';
  ctx.fill();
  fillRounded(ctx, x - 18, baseY - 138, 36, 8, 4, '#fdf6e3');
  circle(ctx, x, baseY - 154, 6, '#fdf6e3');
}

export function paintSnow(ctx, x, y, w, h, variant) {
  const B = variant === 'B';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PANEL_W, h / PANEL_H);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  const rand = seededRandom(3301);

  // Night sky, stars and aurora ribbons.
  verticalGradient(ctx, 0, 0, PANEL_W, 300, [
    [0, '#141c3d'], [0.55, '#27335e'], [1, '#4a5a8a'],
  ]);
  for (let i = 0; i < 90; i++) {
    const sx = rand() * PANEL_W;
    const sy = rand() * 230;
    circle(ctx, sx, sy, 0.8 + rand() * 1.6, `rgba(255,255,255,${0.35 + rand() * 0.6})`);
  }
  star(ctx, 96, 58, 5, '#ffffff');
  star(ctx, 238, 34, 4, '#ffe9c4');
  star(ctx, 402, 66, 4.4, '#ffffff');
  for (const [offset, color] of [[0, 'rgba(110,230,190,0.16)'], [26, 'rgba(150,140,255,0.13)']]) {
    ctx.beginPath();
    ctx.moveTo(-20, 96 + offset);
    ctx.bezierCurveTo(160, 40 + offset, 340, 130 + offset, 620, 56 + offset);
    ctx.lineTo(620, 96 + offset);
    ctx.bezierCurveTo(340, 168 + offset, 160, 84 + offset, -20, 136 + offset);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  // Moon — difference #3: full in A, crescent in B.
  glow(ctx, 510, 80, 78, 'rgba(240,244,255,0.4)');
  circle(ctx, 510, 80, 30, '#f4f0dc');
  circle(ctx, 498, 70, 6, 'rgba(205,200,180,0.8)');
  circle(ctx, 520, 92, 4.6, 'rgba(205,200,180,0.8)');
  circle(ctx, 516, 64, 3.6, 'rgba(205,200,180,0.7)');
  if (B) circle(ctx, 526, 72, 26, '#232f57');

  // Far hills and a pine forest silhouette.
  polygon(ctx, [[0, 300], [140, 238], [300, 286], [450, 244], [600, 292], [600, 470], [0, 470]], '#a9c2e4');
  for (let i = 0; i < 14; i++) {
    const tx = 14 + i * 44 + (i % 3) * 7;
    pineTree(ctx, tx, 312 - (i % 4) * 7, 74 + (i % 3) * 16, ['#2c4a63', '#35597a', '#2c4a63'], true);
  }

  // Snowfield with drifts and sparkle.
  verticalGradient(ctx, 0, 300, PANEL_W, 170, [[0, '#e9f1fc'], [1, '#c3d6f2']]);
  ellipse(ctx, 110, 356, 150, 26, '#f2f7ff');
  ellipse(ctx, 480, 372, 170, 30, '#eef5ff');
  ellipse(ctx, 300, 452, 260, 34, '#e2edfb');
  for (let i = 0; i < 40; i++) {
    circle(ctx, rand() * PANEL_W, 316 + rand() * 146, 1.3, 'rgba(255,255,255,0.9)');
  }
  // Footprints wandering to the door.
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 236 + i * 13, 448 - i * 8 + (i % 2) * 5, 5, 3, 'rgba(150,180,225,0.65)');
  }

  // Cottages. Difference #2: left cottage's left window dark in B.
  // Difference #7: middle cottage's wreath missing in B.
  snowCottage(ctx, 34, 356, 118, 104, '#a9745a', '#7a4a52', B ? [1] : [0, 1], true);
  snowCottage(ctx, 196, 368, 128, 116, '#8a6248', '#5a4a6e', [0, 1], !B);
  snowCottage(ctx, 452, 348, 112, 96, '#b58a6a', '#6e4a5a', [0], true);

  // Decorated pine between the cottages — difference #5: gold star
  // on top in A, gone in B. Baubles and a light string either way.
  pineTree(ctx, 392, 392, 196, ['#2e5c46', '#38704f', '#2e5c46'], true);
  if (!B) {
    glow(ctx, 392, 196, 30, 'rgba(255,214,110,0.55)');
    star(ctx, 392, 196, 13, '#ffd24d');
  }
  const baubles = ['#d9534f', '#f4d35e', '#5aa9e6', '#e76f9f', '#f4a261'];
  const baubleSpots = [
    [378, 262], [406, 278], [366, 308], [392, 318], [418, 322],
    [352, 352], [382, 360], [412, 362], [434, 356], [392, 246],
  ];
  baubleSpots.forEach(([bx, by], i) => {
    circle(ctx, bx, by, 5.4, baubles[i % baubles.length]);
    circle(ctx, bx - 1.8, by - 1.8, 1.7, 'rgba(255,255,255,0.8)');
  });
  ctx.beginPath();
  ctx.moveTo(368, 252);
  ctx.quadraticCurveTo(392, 292, 420, 262);
  ctx.quadraticCurveTo(392, 330, 356, 322);
  ctx.quadraticCurveTo(392, 378, 438, 340);
  ctx.strokeStyle = 'rgba(255,220,150,0.75)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Snowman on the right — scarf is difference #1.
  snowman(ctx, 508, 446, B ? '#2a9d8f' : '#d9534f');

  // Sled with presents — difference #4: red in A, blue in B.
  const sled = B ? '#3d7ab5' : '#c94f4f';
  ellipse(ctx, 128, 446, 66, 8, 'rgba(140,170,220,0.45)');
  ctx.beginPath();
  ctx.moveTo(66, 442);
  ctx.lineTo(178, 442);
  ctx.quadraticCurveTo(202, 442, 198, 420);
  ctx.strokeStyle = '#8a93a7';
  ctx.lineWidth = 4.4;
  ctx.stroke();
  for (let i = 0; i < 4; i++) fillRounded(ctx, 76 + i * 28, 424, 24, 8, 3, sled);
  line(ctx, 84, 432, 84, 442, '#6e4a35', 4);
  line(ctx, 160, 432, 160, 442, '#6e4a35', 4);
  fillRounded(ctx, 92, 396, 34, 30, 3, '#2a9d8f');
  line(ctx, 109, 396, 109, 426, '#f4d35e', 5);
  line(ctx, 92, 411, 126, 411, '#f4d35e', 5);
  fillRounded(ctx, 130, 404, 28, 24, 3, '#e76f9f');
  line(ctx, 144, 404, 144, 428, '#ffffff', 4);
  line(ctx, 66, 438, 40, 428, '#c94f4f', 3);

  // Fence, frozen pond and skates left behind.
  for (let i = 0; i < 6; i++) {
    const fx = 16 + i * 30;
    fillRounded(ctx, fx, 388, 7, 40, 3, '#7a5a44');
    fillRounded(ctx, fx - 2, 384, 11, 8, 4, '#f4f8ff');
  }
  line(ctx, 12, 400, 172, 400, '#8a6a52', 5);
  line(ctx, 12, 416, 172, 416, '#8a6a52', 5);
  ellipse(ctx, 300, 446, 84, 17, '#b9d6f2');
  ellipse(ctx, 300, 444, 70, 12, '#d3e7fa');
  line(ctx, 252, 444, 330, 440, 'rgba(255,255,255,0.85)', 2.4);
  line(ctx, 276, 452, 348, 448, 'rgba(255,255,255,0.6)', 2);

  // Lamp — difference #6: warm amber in A, cool blue-white in B.
  streetLamp(ctx, 70, 452, 84, true);
  if (B) {
    glow(ctx, 70, 360, 44, 'rgba(150,200,255,0.55)');
    circle(ctx, 70, 360, 9, '#cfe8ff');
  }
  streetLamp(ctx, 580, 430, 70, true);

  // Falling snow, identical on both panels.
  const snowRand = seededRandom(9917);
  for (let i = 0; i < 110; i++) {
    const sx = snowRand() * PANEL_W;
    const sy = snowRand() * PANEL_H;
    circle(ctx, sx, sy, 1 + snowRand() * 2.4, `rgba(255,255,255,${0.4 + snowRand() * 0.55})`);
  }

  ctx.restore();
}
