/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';

const fitSwipeRibbon = (canvas: HTMLCanvasElement, look: RibbonLook, { snesWidth, snesHeight }: ViewportInfo): void => {
  const [width, height] = look === 'pixels'
    ? [snesWidth, snesHeight]
    : [Math.round(canvas.clientWidth * devicePixelRatio), Math.round(canvas.clientHeight * devicePixelRatio)];
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
};

export { fitSwipeRibbon };
