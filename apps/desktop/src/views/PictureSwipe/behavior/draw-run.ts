/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import type { SwipeRibbon, SwipeRun } from '../PictureSwipe.type';
import { edgeAt } from './edge-at';
import { fitSwipeRibbon } from './fit-swipe-ribbon';
import { showSide } from './show-side';

const drawRun = (
  { original, ribbon, look }: { original: HTMLCanvasElement; ribbon: HTMLCanvasElement; look: RibbonLook },
  { run, line, viewport, isRight, seconds }: { run: SwipeRun; line: SwipeRibbon | null; viewport: ViewportInfo; isRight: boolean; seconds: number },
): void => {
  const view = { width: viewport.snesWidth, height: viewport.snesHeight }, edge = edgeAt(run.share, view);
  showSide(original, run, edge, view);
  fitSwipeRibbon(ribbon, look, viewport);
  line?.draw({ edge, isRight, view, seconds });
};

export { drawRun };
