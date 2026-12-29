/* @layer renderer-app @kind logic */
import { getCurrentInventory } from '@app/game/tracker';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';

const rotpHeld = (): readonly string[] => [...getCurrentInventory(), ...useBottleMarksStore.getState().marks];

export { rotpHeld };
