/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { createRng } from '../../rng';
import { settingOfValues } from '../setting-pattern';
import { START_BLOCK } from './start-block.constants';
import { START_GEAR } from './start-gear.constants';
import type { PartialOptionValues } from '../options.type';
import type { StartGear } from './start-of-game.type';

const startGearOfSeed = (seed: string, values: PartialOptionValues): StartGear => {
  const { items, more, rupees, extra } = settingOfValues(START_BLOCK, values).common;
  const chosen = items.flatMap((id) => START_GEAR[id] ?? []);
  const rest = Object.values(START_GEAR).filter((item) => !chosen.includes(item));
  const drawn: ItemId[] = more === 0 ? [] : createRng(`${seed}:start-gear`).shuffle(rest).slice(0, more);
  return { items: [...chosen, ...drawn], rupees, extra, from: 'file' };
};

export { startGearOfSeed };
