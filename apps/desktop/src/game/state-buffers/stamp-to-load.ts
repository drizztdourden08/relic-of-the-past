/* @layer bridge-wasm @kind logic */
import { checkLoadable } from '@rotp/game-core';
import type { StateStamp } from '@rotp/game-core';
import { log } from '../../log-bus';
import { refusesPalaceState } from '../seed-palace';

const stampToLoad = (state: ArrayBuffer, what: string): StateStamp | null => {
  const verdict = checkLoadable(state);
  if (!verdict.ok) {
    log.error(`[LoadState] Refusing ${what}: ${verdict.message}`);
    return null;
  }
  return refusesPalaceState(state) ? null : verdict.stamp;
};

export { stampToLoad };
