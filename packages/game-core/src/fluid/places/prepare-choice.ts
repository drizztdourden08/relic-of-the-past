/* @layer bridge-wasm @kind logic */
import type { PlacesParts } from './create-places.type';
import type { PictureNow } from './places.type';

const prepareChoice = ({ pictures, flight }: PlacesParts, { place, story }: PictureNow): boolean => {
  const soon = flight.soon().filter((land) => land !== place);
  if (soon.length === 0) return false;
  pictures.want([], soon);
  return pictures.step(story);
};

export { prepareChoice };
