/* @layer shared-game @kind logic */
import { DUNGEON_ORDER } from '../fill/dungeon-order.constants';
import { modeOfDungeonItem } from '../dungeon-items/dungeon-item-modes';
import { dungeonItemsOf } from '../pool/build-item-pool/dungeon-items-of';
import { worldDungeonOf } from '../world-dungeon';
import type { ItemKey } from '../item-ids';
import type { StartDungeonItemsInput } from './start-dungeon-items-of.type';

const startDungeonItemsOf = ({
  given, keyDropShuffle, lockedScope, dungeonItems, dungeonKeys,
}: StartDungeonItemsInput): readonly ItemKey[] => given ?? DUNGEON_ORDER.flatMap((id) => {
  const dungeon = worldDungeonOf(id);
  let keysLeft = dungeonKeys.start.get(id) ?? 0;
  return dungeonItemsOf(dungeon, keyDropShuffle, lockedScope).filter((item) => {
    if (modeOfDungeonItem(dungeonItems, item) === 'start_with') return true;
    if (item !== dungeon.smallKey || keysLeft === 0) return false;
    keysLeft -= 1;
    return true;
  });
});

export { startDungeonItemsOf };
