/* @layer renderer-components @kind logic */
import { wasmFreeOriginalFrame, wasmOriginalFrame, wasmStreamFrame } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { toCanvasOrder } from '@app/stream/feed/to-canvas-order';
import type { OriginalPainter } from '../PictureSwipe.type';

const createOriginalPainter = (): OriginalPainter => {
  const source = document.createElement('canvas');
  let shown = 0;
  return {
    paint: (canvas, game) => {
      const drawn = wasmStreamFrame();
      const isSized = canvas.width === game.width && canvas.height === game.height;
      if (!drawn) return shown > 0;
      if (drawn.serial === shown && isSized) return true;
      const original = wasmOriginalFrame(drawn), context = canvas.getContext('2d', { alpha: false });
      if (!original || !context) return shown > 0;
      if (!isSized) [canvas.width, canvas.height] = [game.width, game.height];
      if (source.width !== original.width || source.height !== original.height) [source.width, source.height] = [original.width, original.height];
      source.getContext('2d')?.putImageData(new ImageData(toCanvasOrder(original.data.slice()), original.width, original.height), 0, 0);
      context.imageSmoothingEnabled = liveSettingsNow()?.linearFiltering === true;
      context.drawImage(source, 0, 0, canvas.width, canvas.height);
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
