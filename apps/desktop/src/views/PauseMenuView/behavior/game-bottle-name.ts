/* @layer renderer-hud @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { defaultPauseNames } from '@rotp/languages';
import { inGameLanguage } from '@app/shell/game-locale';
import { textOf } from '@app/shell/text-bridge';
import { BOTTLE_MESSAGES, ENGLISH, PLAIN_BOTTLE, PLAIN_BOTTLE_RECORD } from '../PauseMenuView.constants';
import { gameItemName } from './game-item-name';

const gameBottleName = (content: number, locale: string): string => {
  if (locale === ENGLISH) return defaultPauseNames.bottles[content] ?? '';
  if (content === PLAIN_BOTTLE) return gameItemName(PLAIN_BOTTLE_RECORD, 1, locale);
  const message = BOTTLE_MESSAGES[content];
  return message ? inGameLanguage(() => textOf(msg(message))) : '';
};

export { gameBottleName };
