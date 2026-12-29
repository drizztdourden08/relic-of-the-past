/* @layer shared-game @kind logic */
import { dungeonsInPlay } from '../four-sword-palace';
import { worldDungeonOf } from '../world-dungeon';
import type { WorldDungeon } from '../region.type';
import type { WorldOptions } from '../world.type';

const worldDungeonsOf = ({ fourSwordPalace }: WorldOptions): Map<string, WorldDungeon> =>
  new Map(dungeonsInPlay(fourSwordPalace).map(worldDungeonOf).map((dungeon) => [dungeon.name, dungeon]));

export { worldDungeonsOf };
