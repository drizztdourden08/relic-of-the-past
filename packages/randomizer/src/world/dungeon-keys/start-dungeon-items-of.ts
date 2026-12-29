/* @layer shared-game @kind logic */
import { modeOfDungeonItem } from '../dungeon-items/dungeon-item-modes';
import { dungeonsInPlay } from '../four-sword-palace';
import { dungeonItemsOf } from '../pool/build-item-pool/dungeon-items-of';
import { worldDungeonOf } from '../world-dungeon';
import type { ItemKey } from '../item-ids';
import type { StartDungeonItemsInput } from './start-dungeon-items-of.type';

const startDungeonItemsOf = ({
  given, keyDropShuffle, lockedScope, dungeonItems, dungeonKeys, fourSwordPalace,
}: StartDungeonItemsInput): readonly ItemKey[] => given ?? dungeonsInPlay(fourSwordPalace).flatMap((id) => {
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
