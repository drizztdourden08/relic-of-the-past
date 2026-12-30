/* @layer bridge-wasm @kind logic */
import { BEDS } from './rain-sound.constants';
import type { RainNodes } from './rain-sound.type';

const stopBeds = (nodes: RainNodes | null): void => {
  for (const bed of BEDS) {
    nodes?.beds[bed]?.source.stop();
    nodes?.beds[bed]?.gain.disconnect();
  }
};

export { stopBeds };
