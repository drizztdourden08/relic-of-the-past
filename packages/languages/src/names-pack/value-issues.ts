/* @layer shared-storage @kind logic */
import { MAX_FORMS, MAX_NAME_GLYPHS } from './names-pack.constants';
import type { NamePackIssue } from './names-pack.type';

const GENDERS: readonly unknown[] = ['m', 'f', 'n'];
const NUMBERS: readonly unknown[] = ['sg', 'pl'];
const BAD_TEXT = `empty, not text, or over ${MAX_NAME_GLYPHS} glyphs`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isNameText = (value: unknown): boolean =>
  typeof value === 'string' && value.length > 0 && [...value].length <= MAX_NAME_GLYPHS;

const grammarIssues = (grammar: unknown, path: string): NamePackIssue[] => {
  if (grammar === undefined) return [];
  if (!isRecord(grammar)) return [{ path, message: 'grammar is not an object' }];
  const issues: NamePackIssue[] = [];
  if (grammar.gender !== undefined && !GENDERS.includes(grammar.gender)) issues.push({ path, message: 'unknown gender' });
  if (grammar.number !== undefined && !NUMBERS.includes(grammar.number)) issues.push({ path, message: 'unknown number' });
  const { elides } = grammar;
  if (elides !== undefined && typeof elides !== 'boolean') issues.push({ path, message: 'elides is not a flag' });
  return issues;
};

const formIssues = (forms: unknown, path: string): NamePackIssue[] => {
  if (forms === undefined) return [];
  if (!isRecord(forms)) return [{ path, message: 'forms is not an object' }];
  const entries = Object.entries(forms);
  if (entries.length > MAX_FORMS) return [{ path, message: `more than ${MAX_FORMS} forms` }];
  return entries
    .filter(([, text]) => !isNameText(text))
    .map(([form]) => ({ path: `${path}.${form}`, message: BAD_TEXT }));
};

const valueIssues = (value: unknown, path: string): NamePackIssue[] => {
  if (!isRecord(value)) return [{ path, message: 'not a name value' }];
  return [
    ...(isNameText(value.base) ? [] : [{ path: `${path}.base`, message: BAD_TEXT }]),
    ...grammarIssues(value.grammar, `${path}.grammar`),
    ...formIssues(value.forms, `${path}.forms`),
  ];
};

export { isRecord, valueIssues };
