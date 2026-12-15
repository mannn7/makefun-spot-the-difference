// Level catalogue: five scenes, each with exactly 7 differences.
// Difference coordinates are in panel space (600 x 470); `r` is the
// marker ring radius, and clicks within ~38px of the centre count.
// The painters draw variant 'A' and 'B' from the same code — each
// difference below names the element that changes between them.

import { paintHarbor } from './paint-harbor.js';
import { paintMarket } from './paint-market.js';
import { paintSnow } from './paint-snow.js';
import { paintForest } from './paint-forest.js';
import { paintDesert } from './paint-desert.js';

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    tagline: 'Sails, gulls and a striped lighthouse',
    accent: '#f4a261',
    paint: paintHarbor,
    differences: [
      { id: 'sail-colour', x: 172, y: 292, r: 34, label: 'The big sail changed colour' },
      { id: 'lighthouse-flag', x: 520, y: 74, r: 26, label: 'The lighthouse flag changed colour' },
      { id: 'missing-gull', x: 330, y: 92, r: 24, label: 'A gull flew away' },
      { id: 'dark-window', x: 43, y: 249, r: 22, label: 'A house window went dark' },
      { id: 'extra-barrel', x: 443, y: 424, r: 27, label: 'An extra barrel appeared' },
      { id: 'sign-arrow', x: 250, y: 388, r: 26, label: 'The dock sign points the other way' },
      { id: 'dark-lamp', x: 545, y: 370, r: 24, label: 'The right lamp went out' },
    ],
  },
  {
    id: 'market',
    name: 'Market Morning',
    tagline: 'Fruit stalls, lanterns and one cat',
    accent: '#e76f51',
    paint: paintMarket,
    differences: [
      { id: 'awning-colour', x: 126, y: 262, r: 34, label: 'The left awning changed colour' },
      { id: 'lantern-colour', x: 300, y: 95, r: 24, label: 'The middle lantern changed colour' },
      { id: 'missing-cat', x: 428, y: 436, r: 30, label: 'The cat wandered off' },
      { id: 'green-apple', x: 86, y: 300, r: 22, label: 'One apple turned green' },
      { id: 'sign-symbol', x: 300, y: 216, r: 24, label: 'The sign shows a moon, not a star' },
      { id: 'parasol-colour', x: 520, y: 336, r: 34, label: 'The parasol changed colour' },
      { id: 'extra-melon', x: 462, y: 296, r: 24, label: 'An extra watermelon appeared' },
    ],
  },
  {
    id: 'snow',
    name: 'Snowy Village',
    tagline: 'Moonlight, cottages and a snowman',
    accent: '#7ec8e3',
    paint: paintSnow,
    differences: [
      { id: 'scarf-colour', x: 508, y: 342, r: 27, label: "The snowman's scarf changed colour" },
      { id: 'dark-window', x: 60, y: 289, r: 24, label: 'A cottage window went dark' },
      { id: 'crescent-moon', x: 510, y: 80, r: 32, label: 'The moon became a crescent' },
      { id: 'sled-colour', x: 128, y: 424, r: 30, label: 'The sled changed colour' },
      { id: 'tree-star', x: 392, y: 196, r: 24, label: 'The tree-top star vanished' },
      { id: 'lamp-colour', x: 70, y: 360, r: 24, label: 'The lamp glows blue instead of amber' },
      { id: 'missing-wreath', x: 260, y: 330, r: 22, label: 'The door wreath is missing' },
    ],
  },
  {
    id: 'forest',
    name: 'Forest Cabin',
    tagline: 'A deer, an owl and a campfire',
    accent: '#7fae5a',
    paint: paintForest,
    differences: [
      { id: 'missing-owl', x: 480, y: 150, r: 27, label: 'The owl flew away' },
      { id: 'tent-colour', x: 104, y: 398, r: 36, label: 'The tent changed colour' },
      { id: 'extra-mushroom', x: 372, y: 428, r: 22, label: 'A pink mushroom sprouted' },
      { id: 'deer-spots', x: 448, y: 330, r: 32, label: "The deer's spots faded" },
      { id: 'curtain-colour', x: 193, y: 305, r: 26, label: 'The cabin curtains changed colour' },
      { id: 'campfire-log', x: 252, y: 440, r: 24, label: 'A campfire log is missing' },
      { id: 'butterfly-colour', x: 94, y: 118, r: 24, label: 'The butterfly changed colour' },
    ],
  },
  {
    id: 'desert',
    name: 'Desert Oasis',
    tagline: 'Palms, a pool and a patient camel',
    accent: '#f4d35e',
    paint: paintDesert,
    differences: [
      { id: 'blanket-colour', x: 392, y: 360, r: 30, label: "The camel's blanket changed colour" },
      { id: 'coconut-count', x: 142, y: 196, r: 26, label: 'Two coconuts fell down' },
      { id: 'cactus-flower', x: 548, y: 344, r: 22, label: 'The cactus flower changed colour' },
      { id: 'tent-flag', x: 467, y: 254, r: 24, label: 'The tent flag changed colour' },
      { id: 'pool-lotus', x: 196, y: 434, r: 24, label: 'A lotus bloomed in the pool' },
      { id: 'sun-bird', x: 492, y: 96, r: 26, label: 'A bird crossed the sun' },
      { id: 'extra-jar', x: 40, y: 440, r: 24, label: 'An extra clay jar appeared' },
    ],
  },
];

// Score for a finished level: starts at 1000, time, mistakes and hints
// chip away at it, never below 100.
export function scoreFor(seconds, mistakes, hintsUsed) {
  return Math.max(100, 1000 - seconds * 2 - mistakes * 25 - hintsUsed * 50);
}

// 3 stars for a clean, quick solve; 2 for a solid one; 1 for finishing.
export function starsFor(score) {
  if (score >= 800) return 3;
  if (score >= 550) return 2;
  return 1;
}
