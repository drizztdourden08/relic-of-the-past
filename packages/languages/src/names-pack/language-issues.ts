/* @layer shared-storage @kind logic */
import { isRecord } from './is-record';
import { FAMILIES, KEY_RE, MAX_TITLE_GLYPHS } from './names-pack.constants';
import type { NamePackIssue } from './names-pack.type';

const isKey = (value: unknown): value is string => typeof value === 'string' && KEY_RE.test(value);

const isLabel = (value: unknown): boolean =>
  typeof value === 'string' && value.trim() !== '' && value.length <= MAX_TITLE_GLYPHS;

const isFamily = (value: unknown): boolean => value === undefined || (FAMILIES as readonly unknown[]).includes(value);

const languageIssues = (languages: unknown): NamePackIssue[] => {
  if (!Array.isArray(languages)) return [{ path: 'languages', message: 'not a list' }];
  const seen = new Set<string>();
  const issues: NamePackIssue[] = [];
  languages.forEach((language: unknown, at) => {
    const add = (message: string): void => { issues.push({ path: `languages.${at}`, message }); };
    if (!isRecord(language)) { add('not a language'); return; }
    if (!isKey(language.key)) add('key must be lower case letters, digits and hyphens');
    else if (seen.has(language.key)) add(`"${language.key}" is listed twice`);
    else seen.add(language.key);
    if (!isLabel(language.label)) add('label is missing or too long');
    if (!isFamily(language.family)) add('unknown language family');
  });
  return issues;
};

export { languageIssues };
