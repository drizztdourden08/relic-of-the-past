/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../shadow-casting/object-finding';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { GUESS_SHARE } from './rimmed-land.constants';

const placeOf = ({ object, x, y }: FoundObject): string => `${object.id} ${String(x)} ${String(y)}`;

const isBeside = (one: FoundObject, other: FoundObject): boolean => {
  const { cols, rows } = one.object, across = Math.abs(one.x - other.x), down = Math.abs(one.y - other.y);
  return one.object.id === other.object.id && across + down > 0 && across < cols * TILE_PX * GUESS_SHARE && down < rows * TILE_PX * GUESS_SHARE;
};

const trueObjects = (whole: readonly FoundObject[], cut: readonly FoundObject[]): readonly FoundObject[] => {
  const places = new Set<string>();
  return [...whole, ...cut.filter((guess) => !whole.some((found) => isBeside(guess, found)))].filter((found) => {
    const place = placeOf(found), isNew = !places.has(place);
    places.add(place);
    return isNew;
  });
};

export { trueObjects };
