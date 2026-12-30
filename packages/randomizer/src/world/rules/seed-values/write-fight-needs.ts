/* @layer shared-game @kind logic */
import { ORIGINAL_PERCENT } from '../../enemy-numbers';
import { STARTING_HEARTS } from '../../difficulty/difficulty';
import { HEART_PLACES, LIMITED_KINDS, USUAL_NEEDS, fightKey } from '../fight-rules';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeFightNeeds = ({ options: { enemyNumbers } }: World, table: SeedTable): void => {
  const { small, soldiers, large, bosses } = enemyNumbers?.health
    ?? { small: ORIGINAL_PERCENT, soldiers: ORIGINAL_PERCENT, large: ORIGINAL_PERCENT, bosses: ORIGINAL_PERCENT };
  const percents = { foes: Math.max(small, soldiers, large), bosses };
  for (const side of ['foes', 'bosses'] as const) {
    const percent = Math.max(ORIGINAL_PERCENT, percents[side]);
    table.set(fightKey.isTough(side), percent > ORIGINAL_PERCENT);
    for (const kind of LIMITED_KINDS) {
      for (const usual of USUAL_NEEDS[side][kind]) {
        table.set(fightKey.needed(side, kind, usual), Math.ceil(usual * percent / ORIGINAL_PERCENT));
      }
    }
  }
  for (const place of HEART_PLACES) table.set(fightKey.hearts(place), enemyNumbers?.hearts[place] ?? STARTING_HEARTS);
};

export { writeFightNeeds };
