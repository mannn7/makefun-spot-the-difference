// Synthesized sound effects with WebAudio — no audio files, no network.
// The context is created lazily on the first user gesture so browsers
// never block it, and every cue is a short envelope-shaped tone.

let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

// One note: oscillator + gain envelope, optional slide to a second pitch.
function tone(frequency, startOffset, duration, type = 'sine', volume = 0.16, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

// Bright two-note chime when a difference is found.
export function playCorrect() {
  tone(880, 0, 0.16, 'sine', 0.18);
  tone(1318.5, 0.09, 0.24, 'sine', 0.16);
}

// Low, soft thud for a wrong click — noticeable, never harsh.
export function playWrong() {
  tone(196, 0, 0.2, 'triangle', 0.16, 147);
}

// Sparkly arpeggio when a hint is spent.
export function playHint() {
  tone(1046.5, 0, 0.14, 'sine', 0.12);
  tone(1568, 0.08, 0.18, 'sine', 0.1);
}

// Little fanfare arpeggio for finishing a level.
export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((frequency, index) => {
    tone(frequency, index * 0.11, 0.34, 'triangle', 0.16);
  });
  tone(261.63, 0, 0.7, 'sine', 0.08);
}

// Gentle click for menu buttons.
export function playClick() {
  tone(660, 0, 0.07, 'sine', 0.08);
}
