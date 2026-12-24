/* @layer shared-hud @kind logic */
import { PLACEHOLDER, SOURCE_LANGUAGE } from './resolve-text.constants';
import type { HudMenuScope, HudWordsReader } from '../../menu/menu-data.type';
import type { HudWords } from '../../types/hud-interact';

const wordsOf = (words: HudWords, reader?: HudWordsReader): string => {
  if (typeof words === 'string') return words;
  if ('key' in words) return reader?.say(words.key) ?? '';
  return words.words[reader?.language ?? SOURCE_LANGUAGE] ?? words.words.en;
};

const printed = (name: string, scope: HudMenuScope): string => {
  const text = scope.texts[name];
  if (text !== undefined) return text;
  const number = scope.numbers[name];
  return number === undefined ? '' : String(Math.round(number));
};

const fillWords = (words: HudWords, scope: HudMenuScope, reader?: HudWordsReader): string => {
  const said = wordsOf(words, reader);
  return said.includes('{') ? said.replace(PLACEHOLDER, (_mark, name: string) => printed(name, scope)) : said;
};

export { fillWords };
