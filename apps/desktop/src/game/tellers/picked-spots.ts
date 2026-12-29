/* @layer bridge-wasm @kind logic */
import type { TellerChoice } from '@rotp/randomizer';
import type { FoundWay, PickedSpots, TellerSpot } from './tellers.type';

const nearestFirst = (ways: readonly FoundWay[]): readonly TellerSpot[] =>
  [...ways].sort((first, second) => first.screens - second.screens).map(({ spot }) => spot);

const pickedSpots = (choice: TellerChoice, spots: readonly TellerSpot[], ways: readonly FoundWay[]): PickedSpots => {
  const led = choice === 'nearest' ? nearestFirst(ways) : ways.map(({ spot }) => spot);
  const told = choice === 'by-seed' ? spots : [...led, ...spots.filter(({ isOpen }) => isOpen), ...spots];
  return { told: told[0] ?? null, way: led[0] ?? null };
};

export { pickedSpots };
