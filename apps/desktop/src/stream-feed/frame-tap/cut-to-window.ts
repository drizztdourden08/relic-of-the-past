/* @layer renderer-lib @kind logic */
import { wasmGetHandheldWindow, wasmGetViewportInfo } from '@rotp/game-core';
import type { StreamPicture } from '@rotp/game-core';
import { BYTES_PER_PIXEL } from '@rotp/stream-views';
import { WINDOW_DOTS } from '@app/views/GameLayer/behavior/handheld-window.constants';

const cutToWindow = (picture: StreamPicture): StreamPicture => {
  const at = wasmGetHandheldWindow(), viewport = at && wasmGetViewportInfo();
  if (!at || !viewport) return picture;
  const scale = picture.width / viewport.snesWidth;
  const left = (viewport.extraLeftRight + at.x) * scale, above = (viewport.extraTopBottom + at.y) * scale;
  return {
    ...picture,
    data: picture.data.subarray(above * picture.pitch + left * BYTES_PER_PIXEL),
    width: WINDOW_DOTS.w * scale,
    height: WINDOW_DOTS.h * scale,
  };
};

export { cutToWindow };
