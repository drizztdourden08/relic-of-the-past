/* @layer bridge-wasm @kind logic */
import { hasTiles, placeSources } from '../place-tiles';
import type { Flight } from '../flight';
import type { Neighbours } from './create-neighbours.type';
import type { PlacesParts } from './create-places.type';
import { pictureNow } from './picture-now';

const tellPlaceSources = ({ core, sleepers, isOpen }: PlacesParts, neighbours: Neighbours, flight: Flight): void => {
  placeSources.live = (area) => sleepers.at(area)?.core ?? null;
  placeSources.isOpen = isOpen;
  placeSources.view = () => {
    const { x, y, width, height } = pictureNow(core).rect;
    return { left: x, top: y, right: x + width, bottom: y + height };
  };
  placeSources.ahead = () => flight.lands();
  placeSources.soon = () => flight.soon();
  placeSources.around = (by) => {
    const picture = pictureNow(core), near = neighbours.around(picture, by);
    if (by === 0 || picture.shown > 0 || picture.isBusy) return near;
    return [...near, ...neighbours.exits(picture.place).filter((area) => !near.includes(area) && hasTiles(area))];
  };
};

export { tellPlaceSources };
