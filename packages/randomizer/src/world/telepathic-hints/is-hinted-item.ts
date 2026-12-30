/* @layer shared-game @kind logic */
import { familyOfDungeonItem } from '../dungeon-items/dungeon-item-modes';
import { ITEM } from '../item-ids';
import { isProgressionUnder } from '../pool/progression-class';
import { HINTED_KEY_MODES } from './telepathic-hints.constants';
import type { FillWorld } from '../fill/fill-world.type';
import type { ItemKey } from '../item-ids';

const isHintedItem = ({ capacity, dungeonItems }: FillWorld) => {
  const isProgression = isProgressionUnder(capacity);
  const mails: ReadonlySet<ItemKey> = new Set([ITEM.blueMail, ITEM.redMail, ITEM.progressiveMail]);
  return (item: ItemKey): boolean => {
    if (item === ITEM.activatedFlute || item === ITEM.triforcePiece) return false;
    const family = familyOfDungeonItem(item);
    if (family !== undefined && !HINTED_KEY_MODES.has(dungeonItems[family])) return false;
    return mails.has(item) || isProgression(item);
  };
};

export { isHintedItem };
