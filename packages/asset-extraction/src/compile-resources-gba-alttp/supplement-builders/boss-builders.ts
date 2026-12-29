/* @layer shared-asset-extraction @kind logic */
import { GBA_BOSS_TABLES } from './boss-tables.constants';
import type { SupplementBuilders, SupplementContext } from './supplement-builders.type';

const bossBuilders = (context: SupplementContext): SupplementBuilders => {
  const { assets, rom } = context;
  return {
    kGbaPalaceBossTables: () => assets.addPacked('kGbaPalaceBossTables', GBA_BOSS_TABLES.map(table => rom.romSlice(table.address, table.size))),
  };
};

export { bossBuilders };
