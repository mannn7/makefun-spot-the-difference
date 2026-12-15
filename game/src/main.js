// TWIN HARBOR — Spot 7 Differences. Bootstrap, game state and loop.
//
// Screens: 'menu' (level select), 'playing', 'won' (overlay on the
// finished level). Screenshot modes (?shot=cover|levels|snow|win) set
// up a frozen, deterministic frame for the dossier captures.

import { LEVELS, scoreFor, starsFor } from './levels.js';
import {
  drawPlayScreen, drawMenuScreen, levelCardRect,
  PANEL_A, PANEL_B, HINT_BUTTON, MENU_BUTTON,
  NEXT_BUTTON, REPLAY_BUTTON, WIN_MENU_BUTTON,
} from './hud.js';
import { attachInput, pointInRect } from './input.js';
import { playCorrect, playWrong, playHint, playWin, playClick } from './audio.js';

const CLICK_TOLERANCE = 38; // px from a difference centre that still counts
const HINTS_PER_LEVEL = 3;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  screen: 'menu',
  levelIndex: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  elapsed: 0,
  animTime: 0,
  hover: null,
  stars: [0, 0, 0, 0, 0],
  score: 0,
  earnedStars: 0,
  hintDiff: null,
  hintUntil: 0,
  wrongMarks: [],
  particles: [],
  message: '',
  frozen: false, // screenshot mode: no clock, no random motion
};

function startLevel(index) {
  state.levelIndex = index;
  state.screen = 'playing';
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.elapsed = 0;
  state.hintDiff = null;
  state.wrongMarks = [];
  state.particles = [];
  state.message = '';
}

function goToMenu() {
  state.screen = 'menu';
  state.message = '';
}

function burstParticles(panel, diff) {
  const colors = ['rgba(255,210,77,ALPHA)', 'rgba(255,255,255,ALPHA)', 'rgba(110,225,255,ALPHA)'];
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 46 + Math.random() * 90;
    state.particles.push({
      x: panel.x + diff.x,
      y: panel.y + diff.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      size: 3 + Math.random() * 3.4,
      life: 1,
      color: colors[i % colors.length],
    });
  }
}

function finishLevel() {
  state.screen = 'won';
  state.score = scoreFor(Math.floor(state.elapsed), state.mistakes,
    HINTS_PER_LEVEL - state.hintsLeft);
  state.earnedStars = starsFor(state.score);
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], state.earnedStars);
  playWin();
}

function registerFound(diff) {
  state.found.add(diff.id);
  state.message = `Found: ${diff.label}.`;
  burstParticles(PANEL_A, diff);
  burstParticles(PANEL_B, diff);
  if (state.found.size === LEVELS[state.levelIndex].differences.length) {
    finishLevel();
  } else {
    playCorrect();
  }
}

function handlePanelClick(panel, variant, x, y) {
  const localX = x - panel.x;
  const localY = y - panel.y;
  const level = LEVELS[state.levelIndex];
  let nearest = null;
  let nearestDistance = Infinity;
  for (const diff of level.differences) {
    const distance = Math.hypot(localX - diff.x, localY - diff.y);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = diff;
    }
  }
  if (nearest && nearestDistance <= CLICK_TOLERANCE) {
    if (!state.found.has(nearest.id)) registerFound(nearest);
    return; // clicking an already-ringed difference is never a mistake
  }
  state.mistakes += 1;
  state.message = 'Not there — keep looking.';
  state.wrongMarks.push({ variant, x: localX, y: localY, at: state.animTime });
  playWrong();
}

function useHint() {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return;
  const remaining = LEVELS[state.levelIndex].differences
    .filter((diff) => !state.found.has(diff.id));
  if (remaining.length === 0) return;
  state.hintsLeft -= 1;
  state.hintDiff = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = state.animTime + 2.4;
  state.message = 'A hint pulses on both pictures…';
  playHint();
}

function hoverTarget(x, y) {
  if (state.screen === 'menu') {
    for (let i = 0; i < LEVELS.length; i++) {
      if (pointInRect(x, y, levelCardRect(i))) return `card-${i}`;
    }
    return null;
  }
  if (state.screen === 'won') {
    if (pointInRect(x, y, NEXT_BUTTON)) return 'next';
    if (pointInRect(x, y, REPLAY_BUTTON)) return 'replay';
    if (pointInRect(x, y, WIN_MENU_BUTTON)) return 'win-menu';
    return null;
  }
  if (pointInRect(x, y, HINT_BUTTON)) return 'hint';
  if (pointInRect(x, y, MENU_BUTTON)) return 'menu';
  return null;
}

function handlePointerDown(x, y) {
  if (state.frozen) return;
  if (state.screen === 'menu') {
    for (let i = 0; i < LEVELS.length; i++) {
      if (pointInRect(x, y, levelCardRect(i))) {
        playClick();
        startLevel(i);
        return;
      }
    }
    return;
  }
  if (state.screen === 'won') {
    if (pointInRect(x, y, NEXT_BUTTON)) {
      playClick();
      startLevel((state.levelIndex + 1) % LEVELS.length);
    } else if (pointInRect(x, y, REPLAY_BUTTON)) {
      playClick();
      startLevel(state.levelIndex);
    } else if (pointInRect(x, y, WIN_MENU_BUTTON)) {
      playClick();
      goToMenu();
    }
    return;
  }
  // Playing: buttons first, then the two panels.
  if (pointInRect(x, y, HINT_BUTTON)) { useHint(); return; }
  if (pointInRect(x, y, MENU_BUTTON)) { playClick(); goToMenu(); return; }
  if (pointInRect(x, y, PANEL_A)) handlePanelClick(PANEL_A, 'A', x, y);
  else if (pointInRect(x, y, PANEL_B)) handlePanelClick(PANEL_B, 'B', x, y);
}

attachInput(canvas, {
  onPointerDown: handlePointerDown,
  onPointerMove(x, y) {
    state.hover = hoverTarget(x, y);
    canvas.style.cursor = state.hover ? 'pointer' : 'crosshair';
  },
  onHintKey: useHint,
  onRestartKey() {
    if (state.screen !== 'menu' && !state.frozen) startLevel(state.levelIndex);
  },
  onMenuKey() {
    if (!state.frozen) goToMenu();
  },
  onLevelKey(index) {
    if (!state.frozen) startLevel(index);
  },
});

// Deterministic screenshot setups: a posed mid-game frame with the
// animation clock frozen, so captures are identical every run.
function applyShotMode(shot) {
  state.frozen = true;
  state.animTime = 2.4;
  if (shot === 'levels') {
    state.screen = 'menu';
    state.stars = [3, 2, 0, 1, 0];
    return;
  }
  if (shot === 'snow') {
    startLevel(2);
    state.found = new Set(['scarf-colour', 'crescent-moon']);
    state.elapsed = 47;
    state.message = 'Found: The moon became a crescent.';
  } else if (shot === 'win') {
    startLevel(0);
    state.found = new Set(LEVELS[0].differences.map((diff) => diff.id));
    state.elapsed = 63;
    state.mistakes = 0;
    state.hintsLeft = HINTS_PER_LEVEL;
    state.screen = 'won';
    state.score = scoreFor(63, 0, 0);
    state.earnedStars = starsFor(state.score);
    state.stars[0] = state.earnedStars;
  } else { // cover: harbor, three rings up, four still hiding
    startLevel(0);
    state.found = new Set(['sail-colour', 'missing-gull', 'extra-barrel']);
    state.elapsed = 84;
    state.mistakes = 1;
    state.message = 'Found: An extra barrel appeared.';
  }
  state.frozen = true; // startLevel does not clear it, but be explicit
  state.animTime = 2.4;
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) applyShotMode(shot);

let lastTimestamp = performance.now();
function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (!state.frozen) {
    state.animTime += dt;
    if (state.screen === 'playing') state.elapsed += dt;
    state.wrongMarks = state.wrongMarks.filter(
      (mark) => state.animTime - mark.at < 0.95);
    for (const particle of state.particles) {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 190 * dt;
      particle.life -= dt * 1.15;
    }
    state.particles = state.particles.filter((particle) => particle.life > 0);
  }
  if (state.screen === 'menu') drawMenuScreen(ctx, state);
  else drawPlayScreen(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
