/* @layer renderer-app @kind logic */
import { onCompletedChecksChanged, onEventStatusChanged, onInventoryChanged } from '@app/game/tracker';
import { onFiredLocation } from '@app/game/randomizer-client';
import { onGiftsChanged } from '@app/game/randomizer-client/server-gifts';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';

const rotpSubscribe = (fn: () => void): (() => void) => {
  const stops = [
    onInventoryChanged(fn), onCompletedChecksChanged(fn), onEventStatusChanged(fn), onFiredLocation(fn), onGiftsChanged(fn),
    useBottleMarksStore.subscribe(fn),
  ];
  return () => stops.forEach((stop) => stop());
};

export { rotpSubscribe };
