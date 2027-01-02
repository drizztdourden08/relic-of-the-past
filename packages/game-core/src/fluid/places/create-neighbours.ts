/* @layer bridge-wasm @kind logic */
import { areaRect } from './area-rect';
import { areasIn } from './areas-in';
import type { Neighbours } from './create-neighbours.type';
import type { PlacesParts } from './create-places.type';
import { handOverGround } from './hand-over-ground';
import { AHEAD, SPECIAL_PLACES } from './places.constants';
import { prepareChoice } from './prepare-choice';
import { prepareFlight } from './prepare-flight';
import type { PictureNow, Rect } from './places.type';

const grown = ({ x, y, width, height }: Rect, by: number): Rect => ({ x: x - by, y: y - by, width: width + 2 * by, height: height + 2 * by });

const createNeighbours = (parts: PlacesParts): Neighbours => {
  const { core, seconds, pictures, sleepers, isOpen } = parts;

  const around = ({ rect, place, shown }: PictureNow, by: number): readonly number[] =>
    place < 0 ? [] : areasIn(grown(rect, by), place).filter((next) => shown > 0 || isOpen(place, next));

  let from = -1, borders: readonly number[] = [];
  const exits = (place: number): readonly number[] => {
    if (place < 0 || place >= SPECIAL_PLACES) return [];
    if (place !== from) {
      from = place;
      borders = areasIn(grown(areaRect(place), 1), place);
    }
    return borders.filter((next) => isOpen(place, next));
  };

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
    if (picture.shown > 0) return prepareFlight(parts, picture);
    if (picture.isBusy) return prepareChoice(parts, picture);
    const all = around(picture, AHEAD), needed = all.slice(0, seconds.length - 1), missing = needed.find((place) => sleepers.at(place) === undefined);
    if (missing !== undefined) return load(missing, covering === null ? needed : [...needed, covering], picture);
    const needsPicture = (area: number): boolean => sleepers.at(area) === undefined;
    const nearby = around(picture, AHEAD + AHEAD);
    const candidates = [...new Set([...nearby, ...exits(picture.place)])].filter(needsPicture);
    pictures.want(all.filter(needsPicture), candidates);
    return pictures.step(picture.story);
  };

  return { around, prepare, exits };
};

export { createNeighbours };
