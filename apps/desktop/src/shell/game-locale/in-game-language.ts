/* @layer renderer-app @kind logic */
import { readTextIn } from '@app/shell/text-bridge';
import { gameI18n } from './game-i18n';

const inGameLanguage = <T>(read: () => T): T => readTextIn(gameI18n.text, read);

export { inGameLanguage };
