/* @layer shared-game @kind constants */
import type { Flying } from './flying.type';

const ORIGINAL_FLYING: Flying = {
  bothWorlds: false, crossesOnceBeen: false, needsPearl: true, rabbitCalls: false,
  light: { landings: [1, 2, 3, 4, 5, 6, 7, 8], onlyBeen: false },
  dark: { landings: [], onlyBeen: false },
};

export { ORIGINAL_FLYING };
