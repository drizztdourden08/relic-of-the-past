/* @layer bridge-wasm @kind logic */
import { leftOpenChecks } from '@rotp/navigation';
import { collectedLocations, virtualCheckIdOf } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';
import { useLeftOpenStore } from '@app/stores/left-open-store';
import { isFileInPlay } from '../file-in-play';

const slotsLeft = (counted: ReadonlySet<LocationKey>): string[] =>
  collectedLocations().filter((location) => !counted.has(location)).map(virtualCheckIdOf);

const syncLeftOpen = (counted: ReadonlySet<LocationKey>): void => {
  useLeftOpenStore.getState().setCheckIds(isFileInPlay() ? [...leftOpenChecks(), ...slotsLeft(counted)] : []);
};

export { syncLeftOpen };
