// HUD, menus and overlays. Everything here is pure drawing from the
// state object main.js owns; button/card geometry is exported so input
// handling and drawing always agree on where things are.

import { fillRounded, roundedRect, circle, label, star, glow } from './draw.js';
import { LEVELS } from './levels.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_A = { x: 28, y: 118, w: 600, h: 470 };
export const PANEL_B = { x: 652, y: 118, w: 600, h: 470 };
export const HINT_BUTTON = { x: 1052, y: 26, w: 96, h: 52 };
export const MENU_BUTTON = { x: 1160, y: 26, w: 92, h: 52 };
export const NEXT_BUTTON = { x: 440, y: 520, w: 190, h: 56 };
export const REPLAY_BUTTON = { x: 646, y: 520, w: 96, h: 56 };
export const WIN_MENU_BUTTON = { x: 758, y: 520, w: 96, h: 56 };

export function levelCardRect(index) {
  return { x: 30 + index * 248, y: 196, w: 228, h: 330 };
}

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function drawBackdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#1b2547');
  grad.addColorStop(0.6, '#121a36');
  grad.addColorStop(1, '#0b1020');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Faint twin rings motif behind everything.
  ctx.strokeStyle = 'rgba(244,211,94,0.07)';
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.arc(150, 660, 190, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1160, 60, 170, 0, Math.PI * 2);
  ctx.stroke();
}

function drawButton(ctx, rect, text, options = {}) {
  const { fill = '#26325c', textColor = '#f4f0e6', hover = false, disabled = false } = options;
  ctx.save();
  if (hover && !disabled) {
    ctx.shadowColor = 'rgba(244,211,94,0.45)';
    ctx.shadowBlur = 18;
  }
  fillRounded(ctx, rect.x, rect.y, rect.w, rect.h, 14, disabled ? '#1c2442' : fill);
  ctx.restore();
  roundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 14);
  ctx.strokeStyle = hover && !disabled ? '#f4d35e' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();
  label(ctx, text, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, 21,
    disabled ? '#6a7595' : textColor, 700);
}

// Gold pulsing ring + check badge marking a found difference.
function drawFoundRing(ctx, cx, cy, radius, animTime) {
  const pulse = 1 + Math.sin(animTime * 3.2) * 0.045;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(60,40,10,0.55)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, radius * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd24d';
  ctx.lineWidth = 4.4;
  ctx.stroke();
  const badgeX = cx + radius * 0.78;
  const badgeY = cy - radius * 0.78;
  circle(ctx, badgeX, badgeY, 12, '#ffd24d');
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 12, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6a1a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(badgeX - 5.4, badgeY);
  ctx.lineTo(badgeX - 1.6, badgeY + 4.2);
  ctx.lineTo(badgeX + 5.8, badgeY - 4.6);
  ctx.strokeStyle = '#5a4308';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// Expanding cyan rings drawing the eye to a hinted difference.
function drawHintPulse(ctx, cx, cy, radius, animTime) {
  for (let i = 0; i < 3; i++) {
    const phase = (animTime * 0.9 + i / 3) % 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * (0.7 + phase * 0.9), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(110,225,255,${0.85 * (1 - phase)})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  circle(ctx, cx, cy, 5, '#aef1ff');
}

// Fading red X where a wrong click landed.
function drawWrongMark(ctx, cx, cy, age) {
  const alpha = Math.max(0, 1 - age / 0.9);
  const size = 15;
  ctx.strokeStyle = `rgba(255,84,84,${alpha})`;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - size, cy - size);
  ctx.lineTo(cx + size, cy + size);
  ctx.moveTo(cx + size, cy - size);
  ctx.lineTo(cx - size, cy + size);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, size + 8, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255,84,84,${alpha * 0.55})`;
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawPanel(ctx, state, panel, variant, tag) {
  const level = LEVELS[state.levelIndex];
  // Frame with a soft shadow, then the scene clipped inside it.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  fillRounded(ctx, panel.x - 4, panel.y - 4, panel.w + 8, panel.h + 8, 16, '#0e1530');
  ctx.restore();
  ctx.save();
  roundedRect(ctx, panel.x, panel.y, panel.w, panel.h, 12);
  ctx.clip();
  level.paint(ctx, panel.x, panel.y, panel.w, panel.h, variant);
  ctx.restore();
  roundedRect(ctx, panel.x, panel.y, panel.w, panel.h, 12);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // A / B tag in the top-left corner of each panel.
  fillRounded(ctx, panel.x + 12, panel.y + 12, 34, 34, 10, 'rgba(11,16,32,0.72)');
  label(ctx, tag, panel.x + 29, panel.y + 30, 20, '#ffd24d', 800);
  // Found rings, hint pulse and wrong marks for this panel.
  for (const diff of level.differences) {
    if (state.found.has(diff.id)) {
      drawFoundRing(ctx, panel.x + diff.x, panel.y + diff.y, diff.r, state.animTime);
    }
  }
  if (state.hintDiff && state.animTime < state.hintUntil) {
    drawHintPulse(ctx, panel.x + state.hintDiff.x, panel.y + state.hintDiff.y,
      state.hintDiff.r, state.animTime);
  }
  for (const mark of state.wrongMarks) {
    if (mark.variant === variant) {
      drawWrongMark(ctx, panel.x + mark.x, panel.y + mark.y, state.animTime - mark.at);
    }
  }
}

function drawTopBar(ctx, state) {
  const level = LEVELS[state.levelIndex];
  // Title block on the left.
  label(ctx, 'TWIN HARBOR', 30, 30, 17, '#f4d35e', 800, 'left');
  label(ctx, `${state.levelIndex + 1}. ${level.name}`, 30, 64, 31, '#ffffff', 800, 'left');
  // Centre: progress dots + counter.
  const foundCount = state.found.size;
  for (let i = 0; i < 7; i++) {
    const cx = 520 + i * 40;
    if (i < foundCount) {
      glow(ctx, cx, 42, 20, 'rgba(255,210,77,0.5)');
      circle(ctx, cx, 42, 13, '#ffd24d');
      ctx.beginPath();
      ctx.moveTo(cx - 5, 42);
      ctx.lineTo(cx - 1.4, 46);
      ctx.lineTo(cx + 5.6, 37.4);
      ctx.strokeStyle = '#5a4308';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(cx, 42, 13, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
  }
  label(ctx, `${foundCount} / 7 found`, 640, 80, 22, '#ffffff', 700);
  // Timer and mistakes.
  label(ctx, formatTime(state.elapsed), 906, 44, 32, '#ffffff', 800);
  label(ctx, 'TIME', 906, 76, 13, '#93a3c9', 700);
  label(ctx, `✕ ${state.mistakes}`, 994, 44, 26, state.mistakes ? '#ff9a9a' : '#ffffff', 800);
  label(ctx, 'MISSES', 994, 76, 13, '#93a3c9', 700);
  drawButton(ctx, HINT_BUTTON, `Hint · ${state.hintsLeft}`, {
    fill: '#8a6a1a', hover: state.hover === 'hint', disabled: state.hintsLeft <= 0,
  });
  drawButton(ctx, MENU_BUTTON, 'Menu', { hover: state.hover === 'menu' });
}

function drawFooter(ctx, state) {
  const message = state.message || 'Click either picture where the two disagree.';
  label(ctx, message, 640, 626, 23, '#e8ecfa', 600);
  label(ctx, 'H hint    ·    R restart    ·    Esc menu    ·    1–5 choose level',
    640, 668, 17, '#7d8bb5', 600);
  // Thin progress bar under the panels.
  fillRounded(ctx, 28, 600, 1224, 6, 3, 'rgba(255,255,255,0.14)');
  if (state.found.size > 0) {
    fillRounded(ctx, 28, 600, (1224 * state.found.size) / 7, 6, 3, '#ffd24d');
  }
}

export function drawPlayScreen(ctx, state) {
  drawBackdrop(ctx);
  drawTopBar(ctx, state);
  drawPanel(ctx, state, PANEL_A, 'A', 'A');
  drawPanel(ctx, state, PANEL_B, 'B', 'B');
  drawFooter(ctx, state);
  // Sparkle particles burst from freshly found differences.
  for (const particle of state.particles) {
    const alpha = Math.max(0, particle.life);
    circle(ctx, particle.x, particle.y, particle.size * alpha + 0.6,
      particle.color.replace('ALPHA', String(alpha)));
  }
  if (state.screen === 'won') drawWinOverlay(ctx, state);
}

function drawStarsRow(ctx, cx, cy, earned, size, gap) {
  for (let i = 0; i < 3; i++) {
    const sx = cx + (i - 1) * gap;
    const lift = i === 1 ? -size * 0.34 : 0;
    if (i < earned) glow(ctx, sx, cy + lift, size * 1.7, 'rgba(255,210,77,0.5)');
    star(ctx, sx, cy + lift, size, i < earned ? '#ffd24d' : 'rgba(255,255,255,0.2)');
  }
}

function drawWinOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(6,9,20,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const card = { x: 390, y: 128, w: 500, h: 452 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 36;
  fillRounded(ctx, card.x, card.y, card.w, card.h, 24, '#18224a');
  ctx.restore();
  roundedRect(ctx, card.x, card.y, card.w, card.h, 24);
  ctx.strokeStyle = 'rgba(244,211,94,0.55)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  label(ctx, 'All 7 found!', 640, 186, 44, '#ffffff', 800);
  label(ctx, LEVELS[state.levelIndex].name, 640, 226, 21, '#93a3c9', 700);
  drawStarsRow(ctx, 640, 292, state.earnedStars, 40, 104);
  // Stat rows: time, misses, hints, score.
  const rows = [
    ['Time', formatTime(state.elapsed)],
    ['Misses', String(state.mistakes)],
    ['Hints used', String(3 - state.hintsLeft)],
    ['Score', String(state.score)],
  ];
  rows.forEach(([name, value], i) => {
    const ry = 356 + i * 38;
    label(ctx, name, 500, ry, 21, '#aebadd', 600, 'left');
    label(ctx, value, 780, ry, 23, i === 3 ? '#ffd24d' : '#ffffff', 800, 'right');
  });
  const isLast = state.levelIndex === LEVELS.length - 1;
  drawButton(ctx, NEXT_BUTTON, isLast ? 'Play again' : 'Next level →', {
    fill: '#c9971c', textColor: '#241a04', hover: state.hover === 'next',
  });
  drawButton(ctx, REPLAY_BUTTON, 'Replay', { hover: state.hover === 'replay' });
  drawButton(ctx, WIN_MENU_BUTTON, 'Menu', { hover: state.hover === 'win-menu' });
}

export function drawMenuScreen(ctx, state) {
  drawBackdrop(ctx);
  // Twin-ring logo mark.
  ctx.beginPath();
  ctx.arc(606, 66, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd24d';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(650, 66, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#6ee1ff';
  ctx.stroke();
  label(ctx, 'TWIN HARBOR', 640, 132, 52, '#ffffff', 800);
  label(ctx, 'Two pictures, seven quiet differences. Click where they disagree.',
    640, 168, 21, '#aebadd', 600);
  LEVELS.forEach((level, index) => {
    const card = levelCardRect(index);
    const hover = state.hover === `card-${index}`;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = hover ? 30 : 16;
    ctx.shadowOffsetY = hover ? 4 : 8;
    fillRounded(ctx, card.x, card.y - (hover ? 6 : 0), card.w, card.h, 18, '#18224a');
    ctx.restore();
    const top = card.y - (hover ? 6 : 0);
    // Miniature of the scene itself as the card art.
    ctx.save();
    roundedRect(ctx, card.x + 12, top + 12, card.w - 24, 160, 12);
    ctx.clip();
    level.paint(ctx, card.x + 12, top + 12, card.w - 24, 160, 'A');
    ctx.restore();
    roundedRect(ctx, card.x + 12, top + 12, card.w - 24, 160, 12);
    ctx.strokeStyle = hover ? level.accent : 'rgba(255,255,255,0.2)';
    ctx.lineWidth = hover ? 3 : 2;
    ctx.stroke();
    circle(ctx, card.x + 34, top + 34, 17, 'rgba(11,16,32,0.78)');
    label(ctx, String(index + 1), card.x + 34, top + 35, 19, level.accent, 800);
    label(ctx, level.name, card.x + card.w / 2, top + 202, 23, '#ffffff', 800);
    label(ctx, level.tagline, card.x + card.w / 2, top + 230, 14.5, '#93a3c9', 600);
    drawStarsRow(ctx, card.x + card.w / 2, top + 268, state.stars[index], 16, 44);
    label(ctx, state.stars[index] > 0 ? '7 / 7 found — play again' : '7 differences to find',
      card.x + card.w / 2, top + 304, 15, level.accent, 700);
  });
  label(ctx, 'Click a scene, or press 1–5  ·  H hint  ·  R restart  ·  Esc menu',
    640, 592, 18, '#7d8bb5', 600);
  const totalStars = state.stars.reduce((sum, value) => sum + value, 0);
  label(ctx, totalStars > 0 ? `★ ${totalStars} / 15 stars collected` : 'Earn up to 3 stars per scene',
    640, 634, 20, '#f4d35e', 700);
}
