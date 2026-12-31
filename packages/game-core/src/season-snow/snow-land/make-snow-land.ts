/* @layer bridge-wasm @kind logic */
import { allKinds } from '../../hd-ground/ground-kinds/all-kinds';
import { makeRimmedLand, objectsWithRim } from '../../land-builder/rimmed-land';
import type { SeasonOrder } from '../../seasons/season-land/season-land.type';
import type { ScreenShadowData } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import { FIRST_SPECIAL_AREA } from '../../shadow-casting/core-frame/core-frame.constants';
import { screenObjects, wholeScene } from '../../shadow-casting/height-scene';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { artLight } from './art-light';
import { bakeSnowLand } from './bake-snow-land';
import { coverOf } from './cover-of';
import { noGround } from './no-ground';
import type { LandFacts, SnowLand } from './snow-land.type';

const readFacts = (order: SeasonOrder, screen: ScreenShadowData): LandFacts => {
  const { area, tiles, project, beside } = order, rimmed = beside && makeRimmedLand({ area, tiles, project, beside });
  const pixels = readAreaPixels(tiles), { width, height, cols, attributes } = pixels, { kinds, entries } = allKinds(tiles), palette = tiles.cgram;
  return {
    cover: coverOf(area), isSpecial: area >= FIRST_SPECIAL_AREA, home: areaHome(area), width, height, cols, attributes, kinds, entries, palette, light: artLight(entries, palette), air: noGround(screen, pixels),
    scene: rimmed?.scene ?? wholeScene(project, screen, pixels), found: beside ? objectsWithRim({ area, tiles, project, beside }) : screenObjects(project, screen, pixels),
  };
};

const makeSnowLand = (order: SeasonOrder): SnowLand | null => {
  const { area, project } = order, screen = project.screens[area];
  if (!screen) return null;
  const facts = readFacts(order, screen), { cover, width, height } = facts;
  return { area, cover, width, height, ...bakeSnowLand(facts) };
};

export { makeSnowLand };
