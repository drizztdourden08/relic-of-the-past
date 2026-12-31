/* @layer bridge-wasm @kind logic */
import type { SnowNow, SnowState } from './snow-now.type';

const createSnowNow = (): SnowNow => {
  const now: { state: SnowState | null } = { state: null };
  return {
    tell: (state) => { now.state = state; },
    at: (time) => (now.state?.time === time ? now.state : null),
  };
};

const snowNow = createSnowNow();

export { snowNow };
