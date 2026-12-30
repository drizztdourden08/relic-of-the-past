/* @layer renderer-components @kind logic */
import { wasmFreeOriginalFrame, wasmOriginalFrame, wasmStreamFrame } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import type { OriginalPainter } from '../PictureSwipe.type';
import { putPixels } from './put-pixels';

const createOriginalPainter = (): OriginalPainter => {
  const source = document.createElement('canvas');
  let shown = 0;
  return {
    paint: (canvas, { width, height }) => {
      const drawn = wasmStreamFrame(), isSized = canvas.width === width && canvas.height === height;
      if (!drawn || (drawn.serial === shown && isSized)) return shown > 0;
      const original = wasmOriginalFrame(drawn), context = canvas.getContext('2d', { alpha: false });
      if (!original || !context) return shown > 0;
      if (!isSized) [canvas.width, canvas.height] = [width, height];
      putPixels(source, original);
      context.imageSmoothingEnabled = liveSettingsNow()?.linearFiltering === true;
      context.drawImage(source, 0, 0, width, height);
      shown = drawn.serial;
      return true;
    },
    rest: () => {
      shown = 0;
      wasmFreeOriginalFrame();
    },
  };
};

export { createOriginalPainter };
