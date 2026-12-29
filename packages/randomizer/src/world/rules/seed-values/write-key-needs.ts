/* @layer shared-game @kind logic */
import { BIG_KEY_ITEMS } from '../../big-keys';
import { MOST_KEYS_ASKED, SMALL_KEY_ITEMS } from '../../small-keys';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeKeyNeeds = ({ options: { startItems = [] } }: World, table: SeedTable): void => {
  const inHand = (key: string): number => startItems.filter((item) => item === key).length;
  for (const key of BIG_KEY_ITEMS) table.set(seedKey.keysNeeded(key, 1), Math.max(0, 1 - inHand(key)));
  for (const key of SMALL_KEY_ITEMS) {
    for (let asked = 1; asked <= MOST_KEYS_ASKED; asked += 1) {
      table.set(seedKey.keysNeeded(key, asked), Math.max(0, asked - inHand(key)));
    }
  }
};

export { writeKeyNeeds };
