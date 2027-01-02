/* @layer renderer-components @kind logic */
import { wasmGetFramesRun } from '@rotp/game-core';
import { GAME_RUNS_MS, GLOW_MIN_FRAME_MS } from './useEdgeGlowLoop.constants';

const now = { asked: -Infinity, answer: false, painted: -Infinity, stepped: -Infinity, frame: -1 };

const isDue = (time: number): boolean => {
  const frame = wasmGetFramesRun();
  if (frame === now.frame) return time - now.stepped >= GAME_RUNS_MS && time - now.painted >= GLOW_MIN_FRAME_MS;
  Object.assign(now, { frame, stepped: time });
  return true;
};

const needsPicture = (time: number): boolean => {
  if (time === now.asked) return now.answer;
  const answer = isDue(time);
  Object.assign(now, { asked: time, answer, painted: answer ? time : now.painted });
  return answer;
};

export { needsPicture };
