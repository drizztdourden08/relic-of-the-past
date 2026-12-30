/* @layer shared-game @kind logic */
import { BOSS_ARENAS } from '../../boss-arenas';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeArenas = ({ options: { bossArenas } }: World, table: SeedTable): void => {
  for (const { id, usual } of BOSS_ARENAS) table.set(seedKey.arenaBoss(id), bossArenas?.[id] ?? usual);
};

export { writeArenas };
