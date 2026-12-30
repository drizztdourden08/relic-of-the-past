/* @layer renderer-app @kind logic */
import { onCompletedChecksChanged, onEventStatusChanged, onInventoryChanged } from '@app/game/tracker';
import { onFiredLocation } from '@app/game/randomizer-client';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { useGameUIStore } from '@app/stores/game-ui-store';

const onPlaceEntered = (fn: () => void): (() => void) => useGameUIStore.subscribe(({ map }, { map: before }) => {
  if (map.palaceIndex !== before.palaceIndex || map.isIndoors !== before.isIndoors) fn();
});

const rotpSubscribe = (fn: () => void): (() => void) => {
  const stops = [
    onInventoryChanged(fn), onCompletedChecksChanged(fn), onEventStatusChanged(fn), onFiredLocation(fn),
    useBottleMarksStore.subscribe(fn), onPlaceEntered(fn),
  ];
  return () => stops.forEach((stop) => stop());
};

export { rotpSubscribe };
