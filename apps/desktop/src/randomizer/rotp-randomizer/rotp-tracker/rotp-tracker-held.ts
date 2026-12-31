/* @layer renderer-app @kind logic */
import { liveHoldings } from '@rotp/navigation';
import { heldBottles, heldGifts, heldHearts } from '@rotp/randomizer';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';

const rotpHeld = (): readonly string[] => {
  const { inventory, hearts, bottles, gifts } = liveHoldings();
  return [
    ...inventory, ...useBottleMarksStore.getState().marks,
    heldHearts.markOf(hearts), heldBottles.markOf(bottles), ...heldGifts.marksOf(gifts),
  ];
};

export { rotpHeld };
