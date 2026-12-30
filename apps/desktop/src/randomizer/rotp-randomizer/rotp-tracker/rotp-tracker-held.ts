/* @layer renderer-app @kind logic */
import { heldHearts } from '@rotp/randomizer';
import { getCurrentInventory, getHeldHearts } from '@app/game/tracker';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';

const rotpHeld = (): readonly string[] =>
  [...getCurrentInventory(), ...useBottleMarksStore.getState().marks, heldHearts.markOf(getHeldHearts())];

export { rotpHeld };
