/* @layer bridge-wasm @kind logic */
import { allKinds } from '../../hd-ground/ground-kinds/all-kinds';
import type { SeasonOrder } from '../../seasons/season-land/season-land.type';
import type { ScreenShadowData } from '../../shadow-casting-types';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import { screenObjects, wholeScene } from '../../shadow-casting/height-scene';
import { FIRST_SPECIAL_AREA } from '../../shadow-casting/core-frame/core-frame.constants';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { artLight } from './art-light';
import { breakCrowns } from './break-crowns';
import { coverOf } from './cover-of';
import { layDepths } from './lay-depths';
import { layLooks } from './lay-looks';
import { layVeil } from './lay-veil';
import { measureWays } from './measure-ways';
import { meltWindows } from './melt-windows';
import { openDraft } from './open-draft';
import { dressThings } from './snow-things';
import type { LandFacts, SnowLand } from './snow-land.type';
import { sortCells } from './sort-cells';
import { trimCrests } from './trim-crests';

const readFacts = ({ area, tiles, project }: SeasonOrder, screen: ScreenShadowData): LandFacts => {
  const pixels = readAreaPixels(tiles), { width, height, cols, attributes } = pixels, { kinds, entries } = allKinds(tiles), palette = tiles.cgram;
  return {
    cover: coverOf(area), isSpecial: area >= FIRST_SPECIAL_AREA, home: areaHome(area), width, height, cols, attributes, kinds, entries, palette, light: artLight(entries, palette),
    scene: wholeScene(project, screen, pixels), found: screenObjects(project, screen, pixels),
  };
};

const bakeSnowLand = (facts: LandFacts): Pick<SnowLand, 'hold' | 'look'> => {
  const draft = openDraft(facts);
  sortCells(draft);
  breakCrowns(draft);
  meltWindows(draft);
  trimCrests(draft);
  measureWays(draft);
  dressThings(draft);
  const hold = layDepths(draft), look = layLooks(draft);
  if (facts.cover === 'ash') layVeil(draft, hold, look);
  return { hold, look };
};

const makeSnowLand = (order: SeasonOrder): SnowLand | null => {
  const { area, project } = order, screen = project.screens[area];
  if (!screen) return null;
  const facts = readFacts(order, screen), { cover, width, height } = facts;
  return { area, cover, width, height, ...bakeSnowLand(facts) };
};

export { bakeSnowLand, makeSnowLand };
