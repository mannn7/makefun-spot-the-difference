// Level 1 — "Harbor at Dusk".
// A sunset port: gradient sky, low sun, striped lighthouse, three sail
// boats, a boardwalk with crates and barrels, houses and street lamps.
// Variant B changes: big sail colour, lighthouse flag, one gull, a lit
// window, an extra barrel, the dock sign's arrow, the right lamp.

import {
  PANEL_W, PANEL_H, seededRandom, verticalGradient, fillRounded, circle,
  ellipse, polygon, line, glow, cloud, bird, crate, barrel, streetLamp,
} from './draw.js';

function sailBoat(ctx, x, waterY, scale, sailColor, stripeColor, hullColor) {
  // Mast and rigging.
  line(ctx, x, waterY - 96 * scale, x, waterY - 8 * scale, '#4a3428', 3 * scale);
  line(ctx, x, waterY - 94 * scale, x - 34 * scale, waterY - 12 * scale, 'rgba(40,30,40,0.6)', 1.4);
  line(ctx, x, waterY - 94 * scale, x + 36 * scale, waterY - 12 * scale, 'rgba(40,30,40,0.6)', 1.4);
  // Main sail (the big triangle right of the mast).
  polygon(ctx, [
    [x + 3 * scale, waterY - 92 * scale],
    [x + 3 * scale, waterY - 16 * scale],
    [x + 40 * scale, waterY - 16 * scale],
  ], sailColor);
  if (stripeColor) {
    polygon(ctx, [
      [x + 3 * scale, waterY - 62 * scale],
      [x + 3 * scale, waterY - 46 * scale],
      [x + 24 * scale, waterY - 46 * scale],
      [x + 17 * scale, waterY - 62 * scale],
    ], stripeColor);
  }
  // Jib sail on the left.
  polygon(ctx, [
    [x - 3 * scale, waterY - 84 * scale],
    [x - 3 * scale, waterY - 16 * scale],
    [x - 30 * scale, waterY - 16 * scale],
  ], '#f4ead8');
  // Hull with a painted stripe and a soft reflection.
  polygon(ctx, [
    [x - 42 * scale, waterY - 12 * scale], [x + 46 * scale, waterY - 12 * scale],
    [x + 34 * scale, waterY + 6 * scale], [x - 28 * scale, waterY + 6 * scale],
  ], hullColor);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillRect(x - 40 * scale, waterY - 12 * scale, 84 * scale, 3.4 * scale);
  ellipse(ctx, x, waterY + 16 * scale, 40 * scale, 5 * scale, 'rgba(255,170,110,0.35)');
}

function harborHouse(ctx, x, baseY, w, h, wall, roof, litWindows) {
  fillRounded(ctx, x, baseY - h, w, h, 3, wall);
  polygon(ctx, [[x - 5, baseY - h], [x + w + 5, baseY - h], [x + w / 2, baseY - h - 24]], roof);
  fillRounded(ctx, x + w - 16, baseY - h - 20, 9, 18, 2, '#7a5a4a');
  // Two rows of windows; lit ones glow amber.
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const wx = x + 10 + col * (w - 30);
      const wy = baseY - h + 14 + row * 30;
      const lit = litWindows.includes(row * 2 + col);
      fillRounded(ctx, wx, wy, 15, 19, 2, lit ? '#ffd98a' : '#33405e');
      if (lit) glow(ctx, wx + 7, wy + 9, 20, 'rgba(255,205,110,0.4)');
      line(ctx, wx + 7.5, wy, wx + 7.5, wy + 19, 'rgba(40,30,30,0.5)', 1.6);
    }
  }
  fillRounded(ctx, x + w / 2 - 8, baseY - 30, 16, 30, 6, '#5d4030');
  circle(ctx, x + w / 2 + 4, baseY - 15, 2, '#ffd98a');
}

function lighthouse(ctx, x, baseY, flagColor) {
  // Rocky point and the striped tower.
  polygon(ctx, [[x - 46, baseY], [x + 52, baseY], [x + 30, baseY - 26], [x - 26, baseY - 26]], '#4c4a63');
  for (let band = 0; band < 5; band++) {
    const bandY = baseY - 26 - (band + 1) * 34;
    const inset = band * 2.4;
    ctx.fillStyle = band % 2 === 0 ? '#f2ede2' : '#d9534f';
    ctx.beginPath();
    ctx.moveTo(x - 24 + inset, bandY + 34);
    ctx.lineTo(x + 24 - inset, bandY + 34);
    ctx.lineTo(x + 21.6 - inset, bandY);
    ctx.lineTo(x - 21.6 + inset, bandY);
    ctx.closePath();
    ctx.fill();
  }
  fillRounded(ctx, x - 7, baseY - 62, 14, 20, 6, '#33405e');
  circle(ctx, x, baseY - 118, 6, '#ffd98a');
  glow(ctx, x, baseY - 118, 22, 'rgba(255,205,110,0.45)');
  // Lamp room, gallery rail and roof.
  fillRounded(ctx, x - 20, baseY - 212, 40, 8, 3, '#2e3448');
  fillRounded(ctx, x - 13, baseY - 238, 26, 26, 3, '#ffe3a1');
  glow(ctx, x, baseY - 225, 58, 'rgba(255,214,130,0.55)');
  line(ctx, x - 13, baseY - 225, x + 13, baseY - 225, '#8a6a3a', 2);
  polygon(ctx, [[x - 19, baseY - 238], [x + 19, baseY - 238], [x, baseY - 262]], '#2e3448');
  // Flag on the very top — difference #2 (red in A, teal in B).
  line(ctx, x, baseY - 262, x, baseY - 288, '#2e3448', 3);
  polygon(ctx, [[x, baseY - 288], [x + 30, baseY - 281], [x, baseY - 273]], flagColor);
  // Light beam sweeping left over the water.
  const beam = ctx.createLinearGradient(x - 14, 0, x - 300, 0);
  beam.addColorStop(0, 'rgba(255,226,160,0.34)');
  beam.addColorStop(1, 'rgba(255,226,160,0)');
  ctx.fillStyle = beam;
  polygon(ctx, [[x - 14, baseY - 232], [x - 300, baseY - 268], [x - 300, baseY - 176], [x - 14, baseY - 216]], beam);
}

export function paintHarbor(ctx, x, y, w, h, variant) {
  const B = variant === 'B';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / PANEL_W, h / PANEL_H);
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();

  // Sky, sun and clouds.
  verticalGradient(ctx, 0, 0, PANEL_W, 300, [
    [0, '#3b3f6e'], [0.42, '#8a5a7d'], [0.74, '#e07a5f'], [1, '#f4a261'],
  ]);
  glow(ctx, 300, 262, 130, 'rgba(255,190,110,0.55)');
  circle(ctx, 300, 262, 40, '#ffd9a0');
  circle(ctx, 300, 262, 31, '#ffe9c4');
  cloud(ctx, 96, 62, 1.05, 'rgba(255,190,170,0.75)');
  cloud(ctx, 430, 44, 0.85, 'rgba(255,205,185,0.7)');
  cloud(ctx, 210, 116, 0.7, 'rgba(250,170,160,0.6)');
  cloud(ctx, 520, 128, 0.65, 'rgba(255,190,170,0.55)');
  cloud(ctx, 52, 150, 0.6, 'rgba(240,160,155,0.5)');

  // Gulls — difference #3: the gull at (330, 92) is missing in B.
  bird(ctx, 150, 84, 15, '#2e2a44');
  bird(ctx, 196, 64, 11, '#2e2a44');
  if (!B) bird(ctx, 330, 92, 16, '#2e2a44');
  bird(ctx, 386, 70, 12, '#2e2a44');
  bird(ctx, 262, 140, 10, '#463a55');
  bird(ctx, 452, 168, 11, '#463a55');

  // Distant headland silhouettes.
  polygon(ctx, [[0, 268], [120, 232], [230, 262], [300, 270], [0, 270]], 'rgba(70,58,96,0.85)');
  polygon(ctx, [[600, 270], [520, 240], [452, 264], [420, 270]], 'rgba(70,58,96,0.85)');

  // Sea with sun glitter and wave strokes.
  verticalGradient(ctx, 0, 268, PANEL_W, 130, [
    [0, '#e8906a'], [0.25, '#9a5f7d'], [1, '#3d4a7a'],
  ]);
  const rand = seededRandom(1103);
  for (let i = 0; i < 46; i++) {
    const wx = 12 + rand() * 576;
    const wy = 278 + rand() * 104;
    const len = 10 + rand() * 30;
    const nearSun = Math.abs(wx - 300) < 70;
    line(ctx, wx, wy, wx + len, wy,
      nearSun ? 'rgba(255,214,150,0.75)' : 'rgba(220,225,255,0.34)', 2.2);
  }
  ellipse(ctx, 300, 292, 54, 7, 'rgba(255,220,165,0.8)');
  ellipse(ctx, 300, 316, 40, 5, 'rgba(255,210,150,0.55)');

  // Houses on the left shore — difference #4: top-left window of the
  // first house is lit in A, dark in B (window index 0 at ~(72, 205)).
  polygon(ctx, [[0, 470], [0, 318], [196, 318], [226, 470]], '#5a4a63');
  harborHouse(ctx, 26, 322, 84, 96, '#e8b4a0', '#8a4a52', B ? [1, 2] : [0, 1, 2]);
  harborHouse(ctx, 118, 326, 72, 78, '#a8c3cf', '#4a5a7a', [0, 3]);
  // Bunting strung between the houses.
  ctx.beginPath();
  ctx.moveTo(60, 216);
  ctx.quadraticCurveTo(112, 240, 156, 240);
  ctx.strokeStyle = 'rgba(40,30,50,0.7)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  const bunting = ['#e76f51', '#f4d35e', '#2a9d8f', '#e76f51', '#f4d35e', '#2a9d8f'];
  bunting.forEach((color, i) => {
    const t = (i + 0.5) / bunting.length;
    const bx = 60 + (156 - 60) * t;
    const by = 216 + 24 * t + 18 * Math.sin(t * Math.PI);
    polygon(ctx, [[bx - 7, by], [bx + 7, by], [bx, by + 13]], color);
  });

  // Boats. Difference #1: the big boat's sail is cream in A, coral in B.
  sailBoat(ctx, 150, 352, 1.12, B ? '#ef7d6b' : '#fdf3e0', null, '#2a6f77');
  sailBoat(ctx, 368, 338, 0.92, '#fdf3e0', '#2a9d8f', '#b5443c');
  sailBoat(ctx, 472, 316, 0.62, '#f7e3c2', '#e9a13b', '#3d5a80');
  // Rowboat near the dock with oars.
  polygon(ctx, [[238, 386], [300, 386], [288, 400], [250, 400]], '#7a4a35');
  line(ctx, 262, 386, 240, 404, '#5d4030', 3);
  line(ctx, 278, 386, 300, 404, '#5d4030', 3);
  ellipse(ctx, 269, 408, 34, 4, 'rgba(255,180,120,0.35)');

  // Lighthouse on its rocky point (right side).
  lighthouse(ctx, 505, 356, B ? '#2a9d8f' : '#d9534f');

  // Boardwalk across the bottom with plank lines and posts.
  verticalGradient(ctx, 0, 398, PANEL_W, 72, [[0, '#8a6248'], [1, '#63452f']]);
  for (let px = 8; px < PANEL_W; px += 34) {
    line(ctx, px, 400, px - 6, 470, 'rgba(52,34,18,0.4)', 2);
  }
  line(ctx, 0, 398, PANEL_W, 398, '#a97c50', 4);
  for (let px = 30; px < PANEL_W; px += 86) {
    fillRounded(ctx, px, 384, 9, 22, 3, '#5d4030');
    circle(ctx, px + 4.5, 382, 6, '#6e4c36');
  }
  // Rope swags between the posts.
  ctx.strokeStyle = 'rgba(230,205,170,0.8)';
  ctx.lineWidth = 2.4;
  for (let px = 34; px < PANEL_W - 80; px += 86) {
    ctx.beginPath();
    ctx.moveTo(px, 386);
    ctx.quadraticCurveTo(px + 43, 402, px + 86, 386);
    ctx.stroke();
  }

  // Crates, sacks and barrels — difference #5: a third barrel in B.
  crate(ctx, 44, 404, 40);
  crate(ctx, 88, 414, 32, '#96683a');
  crate(ctx, 58, 368, 34, '#b07c47');
  ellipse(ctx, 150, 436, 24, 17, '#c9a86a');
  ellipse(ctx, 150, 424, 13, 9, '#b8945a');
  barrel(ctx, 392, 404, 32, 48);
  barrel(ctx, 462, 404, 32, 48, '#7c4f2c');
  if (B) barrel(ctx, 427, 396, 32, 56, '#96683a');
  // Fish crates and a coiled rope.
  crate(ctx, 512, 420, 34, '#8a7a5a');
  ctx.beginPath();
  ctx.arc(330, 440, 17, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9c39a';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(330, 440, 9, 0, Math.PI * 2);
  ctx.stroke();

  // Dock sign — difference #6: it points right in A, left in B.
  fillRounded(ctx, 246, 392, 7, 44, 3, '#5d4030');
  const signDir = B ? -1 : 1;
  polygon(ctx, [
    [250 - 26 * signDir, 378], [250 + 20 * signDir, 378],
    [250 + 34 * signDir, 388], [250 + 20 * signDir, 398],
    [250 - 26 * signDir, 398],
  ], '#2a6f77');
  circle(ctx, 250, 388, 4, '#ffd98a');

  // Street lamps — difference #7: the right lamp is dark in B.
  streetLamp(ctx, 196, 452, 74, true);
  streetLamp(ctx, 545, 452, 74, !B);

  // Foreground vignette for depth.
  const shade = ctx.createLinearGradient(0, 400, 0, PANEL_H);
  shade.addColorStop(0, 'rgba(20,16,40,0)');
  shade.addColorStop(1, 'rgba(20,16,40,0.28)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 400, PANEL_W, 70);

  ctx.restore();
}
