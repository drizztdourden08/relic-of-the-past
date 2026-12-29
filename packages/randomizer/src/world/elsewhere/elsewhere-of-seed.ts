/* @layer shared-game @kind logic */
import { all } from '@rotp/game-data';
import { createRng } from '../../rng';
import { FAMILY_BY_CHOICE } from '../dungeon-items/dungeon-item-choices.constants';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { ELSEWHERE_BLOCK } from './elsewhere-block.constants';
import { EVERY } from './elsewhere.constants';
import { isAnyElsewhere } from './is-any-elsewhere';
import type { PartialOptionValues } from '../options.type';
import type { ElsewhereDungeons } from './elsewhere.type';

const elsewhereOfSeed = (seed: string, values: PartialOptionValues): ElsewhereDungeons => {
  if (!isAnyElsewhere(values)) return {};
  const setting = settingOfValues(ELSEWHERE_BLOCK, values);
  return Object.fromEntries(ELSEWHERE_BLOCK.places.flatMap(({ id }) => {
    const family = FAMILY_BY_CHOICE[id];
    const { share } = settingOfPlace(setting, id);
    if (family === undefined || share === EVERY) return [];
    const dungeons = all('dungeon').filter(({ items }) => items[family] !== null).map((dungeon) => dungeon.id);
    const count = Math.round((dungeons.length * share) / EVERY);
    return [[family, new Set(createRng(`${seed}:elsewhere:${id}`).shuffle(dungeons).slice(0, count))]];
  }));
};

export { elsewhereOfSeed };
