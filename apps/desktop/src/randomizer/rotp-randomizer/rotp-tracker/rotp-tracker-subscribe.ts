/* @layer renderer-app @kind logic */
import { onCompletedChecksChanged, onEventStatusChanged, onInventoryChanged } from '@app/game/tracker';
import { onFiredLocation } from '@app/game/randomizer-client';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';

const rotpSubscribe = (fn: () => void): (() => void) => {
  const stops = [
    onInventoryChanged(fn), onCompletedChecksChanged(fn), onEventStatusChanged(fn), onFiredLocation(fn),
    useBottleMarksStore.subscribe(fn),
  ];
  return () => stops.forEach((stop) => stop());
};

export { rotpSubscribe };
