/* @layer renderer-hud @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getItem } from '@rotp/game-data';
import { defaultPauseNames } from '@rotp/languages';
import { itemName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { textOf } from '@app/shell/text-bridge';
import { ENGLISH, TIER_NAME_RECORDS, TOOL_NAME_MESSAGES, TRAILING_NOTE } from '../PauseMenuView.constants';

const gameItemName = (recordId: string, tier: number, locale: string): string => {
  const key = `${recordId}-${tier}`;
  const { items } = defaultPauseNames;
  const english = items[key] ?? items[`${recordId}-1`];
  if (locale === ENGLISH && english) return english;
  return inGameLanguage(() => {
    const message = TOOL_NAME_MESSAGES[key];
    if (message) return textOf(msg(message));
    return itemName(getItem(TIER_NAME_RECORDS[key] ?? recordId)).replace(TRAILING_NOTE, '');
  });
};

export { gameItemName };
