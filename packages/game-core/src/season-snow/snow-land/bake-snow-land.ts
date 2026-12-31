/* @layer bridge-wasm @kind logic */
import { breakCrowns } from './break-crowns';
import { layDepths } from './lay-depths';
import { layLadders } from './lay-ladders';
import { layLooks } from './lay-looks';
import { layVeil } from './lay-veil';
import { measureWays } from './measure-ways';
import { meltWindows } from './melt-windows';
import { openDraft } from './open-draft';
import type { LandFacts, SnowLand } from './snow-land.type';
import { dressThings } from './snow-things';
import { sortCells } from './sort-cells';
import { trimCrests } from './trim-crests';

const bakeSnowLand = (facts: LandFacts): Pick<SnowLand, 'hold' | 'look'> => {
  const draft = openDraft(facts);
  sortCells(draft);
  breakCrowns(draft);
  meltWindows(draft);
  trimCrests(draft);
  measureWays(draft);
  dressThings(draft);
  layLadders(draft);
  const hold = layDepths(draft), look = layLooks(draft);
  if (facts.cover === 'ash') layVeil(draft, hold, look);
  return { hold, look };
};

export { bakeSnowLand };
