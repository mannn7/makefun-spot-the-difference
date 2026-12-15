// Pointer and keyboard input. Converts browser events into game-space
// coordinates (the canvas is CSS-scaled, its backing store is 1280x720)
// and forwards them to the handlers main.js provides.

export function attachInput(canvas, handlers) {
  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    const point = toGameCoords(event);
    handlers.onPointerDown(point.x, point.y);
  });

  canvas.addEventListener('pointermove', (event) => {
    const point = toGameCoords(event);
    handlers.onPointerMove(point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === 'h') handlers.onHintKey();
    else if (key === 'r') handlers.onRestartKey();
    else if (key === 'escape') handlers.onMenuKey();
    else if (key >= '1' && key <= '5') handlers.onLevelKey(Number(key) - 1);
  });
}

// True when a point falls inside a {x, y, w, h} rectangle.
export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
