/* @layer shared-hud @kind logic */
import { checkKeys, isRecord, nonEmptyText } from '../validate-box';
import { checkPlaceholders } from './check-placeholders';
import type { HudWords, HudWordsByLanguage } from '../../types';
import type { FieldSite } from './validate-fields.type';

const LANGUAGE = /^[a-z]{2}(-[A-Za-z]{2,4})?$/;

const byLanguageAt = (raw: unknown, { path, ctx }: FieldSite): HudWordsByLanguage | undefined => {
  const { issues, context } = ctx;
  if (!isRecord(raw)) { issues.push(`${path}: expected one text per language, { en, fr? }`); return undefined; }
  if (typeof raw.en !== 'string') { issues.push(`${path}.en: the English text is needed`); return undefined; }
  const entries = Object.entries(raw).flatMap(([language, text]) => {
    if (!LANGUAGE.test(language)) { issues.push(`${path}.${language}: expected a language code such as en or fr`); return []; }
    if (typeof text !== 'string') { issues.push(`${path}.${language}: expected a text`); return []; }
    checkPlaceholders(text, `${path}.${language}`, issues, context);
    return [[language, text] as const];
  });
  return { ...Object.fromEntries(entries), en: raw.en };
};

const wordsAt = (raw: unknown, site: FieldSite): HudWords | undefined => {
  const { path, ctx: { issues, context } } = site;
  if (typeof raw === 'string') { checkPlaceholders(raw, path, issues, context); return raw; }
  if (!isRecord(raw) || (raw.key === undefined && raw.words === undefined)) {
    issues.push(`${path}: expected a text, { key } or { words }`);
    return undefined;
  }
  if (raw.words !== undefined) {
    checkKeys(raw, ['words'], path, issues);
    const words = byLanguageAt(raw.words, { ...site, path: `${path}.words` });
    return words && { words };
  }
  checkKeys(raw, ['key'], path, issues);
  const key = nonEmptyText(raw.key);
  if (key) return { key };
  issues.push(`${path}.key: expected the key of a text`);
  return undefined;
};

export { wordsAt };
