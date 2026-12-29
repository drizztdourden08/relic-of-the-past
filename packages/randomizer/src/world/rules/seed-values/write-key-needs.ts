/* @layer shared-game @kind logic */
import { BIG_KEY_ITEMS } from '../../big-keys';
import { MOST_KEYS_ASKED, SMALL_KEY_ITEMS } from '../../small-keys';
import { isSharedKey } from '../../universal-keys';
import { seedKey } from '../seeded-price';
import { NEVER_ENOUGH } from './write-key-needs.constants';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeKeyNeeds = ({ options }: World, table: SeedTable): void => {
  const { startItems = [] } = options;
  const inHand = (key: string): number => startItems.filter((item) => item === key).length;
  for (const key of BIG_KEY_ITEMS) table.set(seedKey.keysNeeded(key, 1), Math.max(0, 1 - inHand(key)));
  for (const key of SMALL_KEY_ITEMS) {
    for (let asked = 1; asked <= MOST_KEYS_ASKED; asked += 1) {
      table.set(seedKey.keysNeeded(key, asked), isSharedKey(key, options) ? NEVER_ENOUGH : Math.max(0, asked - inHand(key)));
    }
  }
};

export { writeKeyNeeds };
