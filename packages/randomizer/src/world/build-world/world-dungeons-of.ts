/* @layer shared-game @kind logic */
import { DUNGEON_ORDER } from '../fill/dungeon-order.constants';
import { PALACE_DUNGEON } from '../four-sword-palace';
import { worldDungeonOf } from '../world-dungeon';
import type { WorldDungeon } from '../region.type';
import type { WorldOptions } from '../world.type';

const worldDungeonsOf = (options: WorldOptions): Map<string, WorldDungeon> => {
  const ids = options.fourSwordPalace === true ? [...DUNGEON_ORDER, PALACE_DUNGEON] : DUNGEON_ORDER;
  return new Map(ids.map(worldDungeonOf).map((dungeon) => [dungeon.name, dungeon]));
};

export { worldDungeonsOf };
