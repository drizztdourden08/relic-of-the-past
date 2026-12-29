/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import type { PathRibbonProps } from '../PathRibbon.type';

const fitRibbonCanvas = (canvas: HTMLCanvasElement, look: RibbonLook, viewport: ViewportInfo, size: PathRibbonProps): void => {
  const [width, height] = look === 'pixels'
    ? [viewport.snesWidth, viewport.snesHeight]
    : [Math.round(size.width * devicePixelRatio), Math.round(size.height * devicePixelRatio)];
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
};

export { fitRibbonCanvas };
