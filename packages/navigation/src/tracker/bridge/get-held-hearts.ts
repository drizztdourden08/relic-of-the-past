/* @layer bridge-wasm @kind logic */
import { trackerState } from './tracker-state';

const getHeldHearts = (): number => trackerState.heartsHeld;

export { getHeldHearts };
