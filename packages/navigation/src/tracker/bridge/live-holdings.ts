/* @layer bridge-wasm @kind logic */
import type { LiveHoldings } from './bridge.type';
import { trackerState } from './tracker-state';

const liveHoldings = (): LiveHoldings => ({
  inventory: trackerState.currentInventory,
  hearts: trackerState.heartsHeld,
  bottles: trackerState.bottlesHeld,
  gifts: trackerState.gifts,
});

export { liveHoldings };
