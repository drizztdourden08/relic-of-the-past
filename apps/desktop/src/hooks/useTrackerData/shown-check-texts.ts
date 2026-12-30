/* @layer renderer-lib @kind logic */
import { getDungeon, getItem, getScreen } from '@rotp/game-data';
import type { CheckRecord, ItemId } from '@rotp/game-data';
import { apNameOfCheck } from '@rotp/randomizer';
import { checkName, namesOfRecord } from '@app/game/record-text';

const shownCheckTexts = (check: CheckRecord, items: readonly ItemId[]): readonly string[] => {
  const { screenId, dungeonId } = check;
  return [
    checkName(check),
    ...namesOfRecord('check', check),
    apNameOfCheck(check.id) ?? '',
    ...items.flatMap((id) => namesOfRecord('item', getItem(id))),
    ...(screenId ? namesOfRecord('screen', getScreen(screenId)) : []),
    ...(dungeonId ? namesOfRecord('place', getDungeon(dungeonId)) : []),
  ];
};

export { shownCheckTexts };
