/* @layer bridge-wasm @kind logic */
import { FADE_PER_MS, LONGEST_STEP_MS } from './live-scene.constants';
import type { LiveState } from './live-scene.type';
import { toward } from './toward';

const fadeLight = (state: LiveState, isWanted: boolean, { clearness, time }: { clearness: number; time: number }): void => {
  const step = Math.min(LONGEST_STEP_MS, time - state.lastTime) * FADE_PER_MS;
  state.lastTime = time;
  state.clearness = state.strength === 0 ? clearness : toward(state.clearness, clearness, step);
  state.strength = toward(state.strength, isWanted ? 1 : 0, step);
};

export { fadeLight };
