/* @layer bridge-wasm @kind logic */
import { MOST_CARRIED, NO_PLANT } from '../carried-plants';
import type { CarriedPlant } from '../carried-plants';
import { LIST_CHANNELS } from './season-paint.constants';

const plantLists = (plants: readonly CarriedPlant[]): Record<'u_plants' | 'u_plantOwn', Float32Array> => {
  const size = MOST_CARRIED * LIST_CHANNELS, places = new Float32Array(size).fill(NO_PLANT), owns = new Float32Array(size);
  for (const [at, { number, left, top, own }] of plants.entries()) {
    places.set([number, left, top], at * LIST_CHANNELS);
    owns.set(own, at * LIST_CHANNELS);
  }
  return { u_plants: places, u_plantOwn: owns };
};

export { plantLists };
