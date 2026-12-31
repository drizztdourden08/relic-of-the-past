/* @layer renderer-components @kind logic */
import { wasmGetFramesRun } from '@rotp/game-core';
import { picturePull } from './picture-pull';
import { GLOW_MIN_FRAME_MS } from './useEdgeGlowLoop.constants';

const pullPicture = (time: number): number => {
  const frame = wasmGetFramesRun();
  picturePull.asked = time;
  if (frame === picturePull.frame && time - picturePull.painted < GLOW_MIN_FRAME_MS) return frame;
  picturePull.paint?.(time);
  Object.assign(picturePull, { painted: time, frame });
  return frame;
};

export { pullPicture };
