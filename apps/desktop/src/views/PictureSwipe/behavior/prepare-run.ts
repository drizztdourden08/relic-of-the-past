/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import { HALF_WAY } from '../PictureSwipe.constants';
import type { OriginalPainter, SwipeRibbon } from '../PictureSwipe.type';
import { drawRun } from './draw-run';

const prepareRun = (
  canvases: { original: HTMLCanvasElement; ribbon: HTMLCanvasElement; look: RibbonLook },
  { painter, line, game, viewport }: { painter: OriginalPainter; line: SwipeRibbon | null; game: HTMLCanvasElement; viewport: ViewportInfo },
): void => {
  painter.paint(canvases.original, game);
  drawRun(canvases, { run: HALF_WAY, line, viewport, isRight: true, seconds: 0 });
  line?.clear();
  painter.rest();
};

export { prepareRun };
