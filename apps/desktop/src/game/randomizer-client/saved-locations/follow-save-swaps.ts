/* @layer bridge-wasm @kind logic */
import { forgetFired } from '@rotp/randomizer';
import { pollRoomFlags } from '../../tracker';
import { onSaveSwap } from '../file-in-play';
import { syncCountedLocations } from './sync-counted-locations';

const followSaveSwaps = (): (() => void) => onSaveSwap(() => {
  forgetFired();
  syncCountedLocations();
  pollRoomFlags(true);
});

export { followSaveSwaps };
