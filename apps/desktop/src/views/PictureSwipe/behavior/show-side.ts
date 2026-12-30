/* @layer renderer-components @kind logic */
import type { SwipeRun } from '../PictureSwipe.type';
import { edgeSteps } from './edge-steps';

const showSide = (canvas: HTMLCanvasElement, { to }: SwipeRun, edge: number, view: { width: number; height: number }): void => {
  const side = to === 'original' ? '0%' : '100%';
  canvas.style.clipPath = `polygon(${[`${side} 0%`, ...edgeSteps(edge, view), `${side} 100%`].join(', ')})`;
};

export { showSide };
