/* @layer bridge-wasm @kind logic */
import { kindsInSteps } from '../../hd-ground/ground-kinds';
import type { GroundKinds } from '../../hd-ground/ground-kinds';
import { readAreaPixels, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels, AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { screenObjects } from '../../shadow-casting/height-scene';
import type { ScreenShadowData } from '../../shadow-casting-types';
import { makeLeafLand } from '../leaf-land';
import { growingObjects } from './growing-objects';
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

const marksOf = ({ area, tiles, project }: SeasonOrder, pixels: AreaPixels, screen: ScreenShadowData): Uint8Array => {
  const width = tiles.cols * TILE_PX, height = tiles.rows * TILE_PX, kinds = allKinds(tiles);
  const draft: LandDraft = { home: areaHome(area), width, height, entries: kinds.entries, marks: new Uint8Array(width * height * MARK_CHANNELS) };
  for (const found of screenObjects({ ...project, objects: [...growingObjects(project.objects)] }, screen, pixels)) layObject(draft, found);
  layGrass(draft, kinds);
  return draft.marks;
};

const makeSeasonLand = (order: SeasonOrder): SeasonLand | null => {
  const { area, tiles, project, hasLeaves } = order, screen = project.screens[area];
  if (!screen) return null;
  const pixels = readAreaPixels(tiles), { width, height } = pixels;
  return { area, width, height, marks: marksOf(order, pixels, screen), leaves: hasLeaves ? makeLeafLand(area, pixels, project, screen) : null };
};

export { makeSeasonLand };
