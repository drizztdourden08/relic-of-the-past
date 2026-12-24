/* @layer shared-storage @kind logic */
import { languageFamily } from '../../messages/names';
import { MAX_TITLE_GLYPHS } from '../names-pack.constants';
import type { PackLanguage } from '../names-pack.type';
import { languageOfCode } from './language-of-code';
import type { SetIdentity } from './pack-language-of.type';

const ownLanguage = ({ id, name, base }: SetIdentity): PackLanguage => {
  const family = languageFamily(base);
  return { key: id, label: name.trim().slice(0, MAX_TITLE_GLYPHS) || id, ...(family === null ? {} : { family }) };
};

const packLanguageOf = (set: SetIdentity, taken: ReadonlySet<string> = new Set()): PackLanguage | null => {
  const { base, origin } = set;
  const shared = languageOfCode(languageFamily(base) ?? base);
  const choices = [shared, ...(origin === 'custom' ? [] : [languageOfCode(base)]), ownLanguage(set)];
  return choices.find(({ key }) => !taken.has(key)) ?? null;
};

export { packLanguageOf };
