/* @layer bridge-wasm @kind logic */
import { areaInPicture } from './area-in-picture';
import { areasIn } from './areas-in';
import type { Neighbours } from './create-neighbours.type';
import type { PlacesParts } from './create-places.type';
import { handOverGround } from './hand-over-ground';
import { overlap } from './overlap';
import { AHEAD, ROOM_PLACES } from './places.constants';
import type { PictureNow, Rect } from './places.type';

const grown = ({ x, y, width, height }: Rect, by: number): Rect => ({ x: x - by, y: y - by, width: width + 2 * by, height: height + 2 * by });

const createNeighbours = ({ core, seconds, pictures, sleepers, isOpen, flight }: PlacesParts): Neighbours => {
  const rooms: { before: number | null } = { before: null };

  const roomAround = (picture: PictureNow): readonly number[] => {
    const { before } = rooms;
    return before !== null && overlap(picture.rect, areaInPicture(before)) !== null && sleepers.at(before) ? [before] : [];
  };

  const around = (picture: PictureNow, by: number): readonly number[] =>
    picture.place >= ROOM_PLACES ? roomAround(picture) : areasIn(grown(picture.rect, by), picture.place).filter((next) => picture.shown > 0 || isOpen(picture.place, next));

  const load = (place: number, needed: readonly number[], picture: PictureNow): boolean => {
    const sleeper = sleepers.copy(place, needed, picture.frame);
    if (sleeper === null) return false;
    if (sleeper.core.call('WasmFluidSleepInArea', place, picture.viewX, picture.viewY) !== 0) {
      sleepers.release(place);
      return false;
    }
    handOverGround(core, sleeper);
    return true;
  };

  const prepare = (picture: PictureNow, covering: number | null): boolean => {
    if (picture.shown > 0) {
      pictures.want(flight.ahead(picture));
      return pictures.step(picture.story);
    }
    if (picture.isBusy) return false;
    const all = around(picture, AHEAD), needed = all.slice(0, seconds.length - 1), missing = needed.find((place) => sleepers.at(place) === undefined);
    if (missing !== undefined) return load(missing, covering === null ? needed : [...needed, covering], picture);
    if (picture.place < ROOM_PLACES) pictures.want(all.filter((place) => sleepers.at(place) === undefined));
    return pictures.step(picture.story);
  };

  return { around, prepare, roomBefore: (place) => { rooms.before = place; } };
};

export { createNeighbours };
