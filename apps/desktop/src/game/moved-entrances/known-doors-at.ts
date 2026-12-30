/* @layer bridge-wasm @kind logic */
import { entrancesNow } from './entrances-now';

const knownDoorsAt = (place: string): string => {
  const moved = entrancesNow.known();
  if (moved.length === 0) return '';
  return [place, ...moved.filter(({ isUnknown }) => isUnknown !== true).map(({ door }) => door)].join();
};

export { knownDoorsAt };
