/* @layer bridge-wasm @kind logic */
import type { LandOrder } from '../../land-builder';
import { flatPlace } from './flat-place';
import type { PlaceShelf } from './live-scene.type';

const standIn = (shelf: PlaceShelf, order: LandOrder): boolean => {
  const last = shelf.shown().at(-1);
  if (last?.isFlat === true && last.area === order.area && last.project === order.project) return true;
  const place = flatPlace(order);
  if (place) shelf.arrive(place, false);
  return place !== null;
};

export { standIn };
