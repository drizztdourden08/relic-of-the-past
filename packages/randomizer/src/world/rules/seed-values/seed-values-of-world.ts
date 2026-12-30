/* @layer shared-game @kind logic */
import { writeBunnyGrounds } from './write-bunny-grounds';
import { writeArenas } from './write-arenas';
import { writeFlying } from './write-flying';
import { writeShopPrices } from './write-shop-prices';
import { writeMinigamePrices } from './write-minigame-prices';
import { writePondPrices } from './write-pond-prices';
import { writeGoal } from './write-goal';
import { writeKeyShelves } from './write-key-shelves';
import { writeKeyNeeds } from './write-key-needs';
import { writeKeyOrder } from './write-key-order';
import { writeSellerPrices } from './write-seller-prices';
import { writePondDemands } from './write-pond-demands';
import { writeFightNeeds } from './write-fight-needs';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const seedValuesOfWorld = (world: World): SeedTable => {
  const table: SeedTable = new Map();
  writeShopPrices(world, table);
  writeSellerPrices(world, table);
  writeKeyNeeds(world, table);
  writeKeyOrder(world, table);
  writeGoal(world, table);
  writeKeyShelves(world, table);
  writePondPrices(world, table);
  writePondDemands(world, table);
  writeMinigamePrices(world, table);
  writeFightNeeds(world, table);
  writeFlying(world, table);
  writeBunnyGrounds(world, table);
  writeArenas(world, table);
  return table;
};

export { seedValuesOfWorld };
