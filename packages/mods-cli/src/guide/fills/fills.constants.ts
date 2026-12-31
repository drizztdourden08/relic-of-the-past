/* @layer packages @kind constants */
import { REFUSED_SPRITES } from '@rotp/mod-rules/reference';
import { FILE_ENDINGS, LEFT_OUT_FILES, LEFT_OUT_FOLDERS, MOD_API_VERSION, MOD_LANGUAGES, MOD_LOOK_TOKENS, MOD_NET_KEPT_HEADERS, MOD_NET_METHODS, MOD_SETTINGS_PAGES, PRIZES, SELLERS, SHELF_GOODS, TRIAL_FRAMES } from '@rotp/mods/reference';
import { APP_VERSION } from '../../facts/app-facts.constants';
import { hexOf } from '../../reference/hex-of';
import { typesText } from '../../reference/types-text';
import { aboutKinds } from './about-kinds';
import { callsText } from './calls-text';
import { eventsText } from './events-text';
import { fieldsTable } from './fields-table';
import { hudTypesText } from './hud-text';
import { kindsText } from './kinds-text';
import { limitText } from './limit-text';
import { limitsText } from './limits-text';
import { messagesText } from './messages-text';
import { numbersText } from './numbers-text';
import { patternsText } from './patterns-text';

const codes = (names: Iterable<string>): string => [...names].map((name) => `\`${name}\``).join(', ');

const LISTS = new Map<string, () => string>([
  ['settings-pages', () => codes(MOD_SETTINGS_PAGES)],
  ['languages', () => codes(MOD_LANGUAGES)],
  ['endings', () => codes(FILE_ENDINGS)],
  ['left-out', () => codes([...[...LEFT_OUT_FOLDERS].map((name) => `${name}/`), ...LEFT_OUT_FILES])],
  ['look', () => codes(MOD_LOOK_TOKENS)],
  ['methods', () => codes(MOD_NET_METHODS)],
  ['kept-headers', () => codes(MOD_NET_KEPT_HEADERS)],
  ['prices', () => codes([...Object.keys(SHELF_GOODS), ...Object.keys(SELLERS)])],
  ['prizes', () => codes(PRIZES)],
  ['refused-sprites', () => codes(REFUSED_SPRITES.map(hexOf))],
]);

const listText = (name: string): string => {
  const read = LISTS.get(name);
  if (read === undefined) throw new Error(`There is no list "${name}".`);
  return read();
};

const FILLS: ReadonlyMap<string, (about: string) => string> = new Map<string, (about: string) => string>([
  ['version', () => APP_VERSION],
  ['api', () => MOD_API_VERSION],
  ['trial-frames', () => String(TRIAL_FRAMES)],
  ['fields', fieldsTable],
  ['patterns', patternsText],
  ['calls', callsText],
  ['events', eventsText],
  ['types', () => `\`\`\`ts\n${typesText().trim()}\n\`\`\``],
  ['messages', messagesText],
  ['numbers', numbersText],
  ['limit', limitText],
  ['limits', limitsText],
  ['list', listText],
  ['kinds', aboutKinds],
  ['examples', kindsText],
  ['hud-types', hudTypesText],
]);

export { FILLS };
