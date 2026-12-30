/* @layer bridge-wasm @kind logic */
import { CROSSING_MS } from '../renderer/renderer.constants';

const createCrossing = (): { isOver: (isSettled: boolean, time: number) => boolean } => {
  let from: number | null = null;
  return {
    isOver: (isSettled, time) => {
      from = isSettled ? from ?? time : null;
      return from !== null && time - from > CROSSING_MS;
    },
  };
};

export { createCrossing };
