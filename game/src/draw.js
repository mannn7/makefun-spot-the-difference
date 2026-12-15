// Shared canvas drawing helpers for the five procedural scenes.
// Every painter works in panel-local coordinates (600 x 470) and uses
// these primitives so the scenes share one soft, outlined look.

export const PANEL_W = 600;
export const PANEL_H = 470;

// Deterministic pseudo-random stream: same seed, same scatter of stars,
// waves or fruit on both panels (only the 7 differences may diverge).
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// Soft radial glow behind lamps, windows, the sun and the moon.
export function glow(ctx, x, y, r, color) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// A puffy cloud built from overlapping ellipses.
export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 13 * scale, color);
  ellipse(ctx, x - 22 * scale, y + 4 * scale, 22 * scale, 10 * scale, color);
  ellipse(ctx, x + 24 * scale, y + 4 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 20 * scale, 12 * scale, color);
}

// A pine tree: trunk plus three stacked, slightly drooping tiers.
export function pineTree(ctx, x, baseY, height, colors, snow = false) {
  const w = height * 0.42;
  fillRounded(ctx, x - 3, baseY - height * 0.14, 6, height * 0.14, 2, '#5d4030');
  for (let tier = 0; tier < 3; tier++) {
    const tierW = w * (1 - tier * 0.24);
    const tierBase = baseY - height * (0.1 + tier * 0.27);
    const tierTop = tierBase - height * 0.42;
    polygon(ctx, [
      [x - tierW / 2, tierBase], [x + tierW / 2, tierBase], [x, tierTop],
    ], colors[tier % colors.length]);
    if (snow) {
      polygon(ctx, [
        [x - tierW * 0.3, tierBase - height * 0.16],
        [x + tierW * 0.3, tierBase - height * 0.16],
        [x, tierTop],
      ], 'rgba(240,247,255,0.92)');
    }
  }
}

// A small bird: two arcs for wings, optional body dot.
export function bird(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.arc(x - size * 0.5, y, size * 0.55, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + size * 0.5, y, size * 0.55, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.6, size * 0.14);
  ctx.lineCap = 'round';
  ctx.stroke();
}

// Five-pointed star, used for ornaments, ratings and sparkles.
export function star(ctx, x, y, r, color, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = rotation + (i * Math.PI) / 5;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

// A hanging lantern with a warm core and a cap.
export function lantern(ctx, x, y, r, bodyColor) {
  glow(ctx, x, y, r * 2.6, 'rgba(255,196,86,0.35)');
  ellipse(ctx, x, y, r * 0.82, r, bodyColor);
  ellipse(ctx, x, y, r * 0.45, r * 0.72, 'rgba(255,236,180,0.85)');
  fillRounded(ctx, x - r * 0.42, y - r - 3, r * 0.84, 5, 2, '#4a3428');
  fillRounded(ctx, x - r * 0.42, y + r - 2, r * 0.84, 5, 2, '#4a3428');
  line(ctx, x, y + r + 3, x, y + r + 11, '#c94f4f', 2);
}

// A wooden crate with cross braces.
export function crate(ctx, x, y, size, color = '#a9743f') {
  fillRounded(ctx, x, y, size, size, 3, color);
  ctx.strokeStyle = 'rgba(70,44,20,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
  line(ctx, x + 2, y + 2, x + size - 2, y + size - 2, 'rgba(70,44,20,0.45)', 2);
  line(ctx, x + size - 2, y + 2, x + 2, y + size - 2, 'rgba(70,44,20,0.45)', 2);
}

// A barrel with two dark hoops.
export function barrel(ctx, x, y, w, h, color = '#8a5a33') {
  ellipse(ctx, x + w / 2, y + 4, w / 2, 5, '#b07c47');
  fillRounded(ctx, x, y + 3, w, h - 3, 6, color);
  ctx.fillStyle = 'rgba(52,34,18,0.8)';
  ctx.fillRect(x, y + h * 0.3, w, 4);
  ctx.fillRect(x, y + h * 0.72, w, 4);
  line(ctx, x + w / 2, y + 6, x + w / 2, y + h - 3, 'rgba(52,34,18,0.35)', 2);
}

// A street lamp: post, arm, glowing head.
export function streetLamp(ctx, x, baseY, height, lit = true) {
  line(ctx, x, baseY, x, baseY - height, '#2e3448', 5);
  circle(ctx, x, baseY - height - 8, 9, lit ? '#ffd98a' : '#8b93a7');
  if (lit) glow(ctx, x, baseY - height - 8, 42, 'rgba(255,205,110,0.45)');
  polygon(ctx, [
    [x - 13, baseY - height - 13], [x + 13, baseY - height - 13], [x, baseY - height - 26],
  ], '#2e3448');
  fillRounded(ctx, x - 8, baseY - 4, 16, 5, 2, '#2e3448');
}

// Text with a chosen weight, centred by default.
export function label(ctx, text, x, y, size, color, weight = 700, align = 'center') {
  ctx.font = `${weight} ${size}px "Segoe UI", system-ui, Arial, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
