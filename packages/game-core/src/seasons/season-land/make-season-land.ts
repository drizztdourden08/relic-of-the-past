/* @layer bridge-wasm @kind logic */
import { kindsInSteps } from '../../hd-ground/ground-kinds';
import type { GroundKinds } from '../../hd-ground/ground-kinds';
import { readAreaPixels, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { findObjects } from '../../shadow-casting/object-finding';
import type { FoundObject } from '../../shadow-casting/object-finding';
import { layGrass } from './lay-grass';
import { layObject } from './lay-object';
import { MARK_CHANNELS } from './season-land.constants';
import type { LandDraft, SeasonLand, SeasonOrder } from './season-land.type';

const allKinds = (tiles: AreaTiles): GroundKinds => {
  const next = kindsInSteps(tiles);
  let kinds = next();
  while (!kinds) kinds = next();
  return kinds;
};

const objectsOf = ({ tiles, objects, screen }: SeasonOrder): FoundObject[] => {
  const ignored = new Set(screen.ignored);
  const placed = screen.placed.flatMap(({ id, object: name, x, y, isMirrored }) => {
    const object = objects.find((known) => known.id === name);
    return object ? [{ key: id, object, x, y, isMirrored }] : [];
  });
  const footOf = ({ object, y }: FoundObject): number => y + object.rows * TILE_PX;
  return [...findObjects(objects, readAreaPixels(tiles)).filter(({ key }) => !ignored.has(key)), ...placed].sort((a, b) => footOf(a) - footOf(b));
};

const makeSeasonLand = (order: SeasonOrder): SeasonLand => {
  const { area, tiles } = order, width = tiles.cols * TILE_PX, height = tiles.rows * TILE_PX;
  const kinds = allKinds(tiles), draft: LandDraft = { home: areaHome(area), width, height, entries: kinds.entries, marks: new Uint8Array(width * height * MARK_CHANNELS) };
  for (const found of objectsOf(order)) layObject(draft, found);
  layGrass(draft, kinds);
  return { area, width, height, marks: draft.marks };
};

export { makeSeasonLand };
