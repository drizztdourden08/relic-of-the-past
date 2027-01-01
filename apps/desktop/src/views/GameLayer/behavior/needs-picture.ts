/* @layer renderer-components @kind logic */
import { wasmGetFramesRun } from '@rotp/game-core';
import { GLOW_MIN_FRAME_MS } from './useEdgeGlowLoop.constants';

let painted = -Infinity, frame = -1;

const needsPicture = (time: number): boolean => {
  if (time === painted) return true;
  const next = wasmGetFramesRun();
  if (next === frame && time - painted < GLOW_MIN_FRAME_MS) return false;
  frame = next;
  painted = time;
  return true;
};

export { needsPicture };
