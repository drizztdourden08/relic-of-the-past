/* @layer bridge-wasm @kind logic */
import type { ShownWidth } from './edge-glow-programs.type';

const watchShownWidth = (canvas: HTMLCanvasElement): ShownWidth => {
  const shown = { width: canvas.clientWidth }, watcher = new ResizeObserver(() => { shown.width = canvas.clientWidth; });
  watcher.observe(canvas);
  return { now: () => shown.width, stop: () => { watcher.disconnect(); } };
};

export { watchShownWidth };
