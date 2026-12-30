/* @layer bridge-wasm @kind logic */
import { kindsInSteps } from '../../hd-ground/ground-kinds';
import type { GroundKinds } from '../../hd-ground/ground-kinds';
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { screenObjects, wholeScene } from '../../shadow-casting/height-scene';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { artLight } from './art-light';
import { breakCrowns } from './break-crowns';
import { layDepths } from './lay-depths';
import { layLooks } from './lay-looks';
import { layVeil } from './lay-veil';
import { measureWays } from './measure-ways';
import { meltWindows } from './melt-windows';
import { openDraft } from './open-draft';
import { dressThings } from './snow-things';
import type { LandFacts, SnowLand, SnowOrder } from './snow-land.type';
import { sortCells } from './sort-cells';
import { trimCrests } from './trim-crests';

const allKinds = (tiles: AreaTiles): GroundKinds => {
  const next = kindsInSteps(tiles);
  let kinds = next();
  while (!kinds) kinds = next();
  return kinds;
};

const readFacts = ({ area, tiles, project, screen, cover }: SnowOrder): LandFacts => {
  const pixels = readAreaPixels(tiles), { width, height, cols, attributes } = pixels, { kinds, entries } = allKinds(tiles), palette = tiles.cgram;
  return {
    cover, home: areaHome(area), width, height, cols, attributes, kinds, entries, palette, light: artLight(entries, palette),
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

const makeSnowLand = (order: SnowOrder): SnowLand => {
  const facts = readFacts(order), { width, height } = facts;
  return { area: order.area, cover: order.cover, width, height, ...bakeSnowLand(facts) };
};

export { bakeSnowLand, makeSnowLand };
