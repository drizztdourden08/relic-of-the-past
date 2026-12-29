/* @layer shared-game @kind logic */
import { KEY_SHOPS } from '../../universal-keys';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeKeyShelves = ({ options: { universalKeys } }: World, table: SeedTable): void => {
  for (const { id } of KEY_SHOPS) {
    const shelf = universalKeys?.shelves.find(({ shop }) => shop === id);
    table.set(seedKey.sellsKeys(id), shelf !== undefined);
    table.set(seedKey.keyPrice(id), shelf?.price ?? 0);
  }
};

export { writeKeyShelves };
