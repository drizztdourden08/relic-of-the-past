/* @layer renderer-components @kind logic */
import type { SwipeRun } from '../PictureSwipe.type';

const showSide = (canvas: HTMLCanvasElement, { to }: SwipeRun, edgeShare: number): void => {
  const percent = Math.min(1, Math.max(0, edgeShare)) * 100;
  canvas.style.clipPath = to === 'original' ? `inset(0 ${100 - percent}% 0 0)` : `inset(0 0 0 ${percent}%)`;
};

export { showSide };
