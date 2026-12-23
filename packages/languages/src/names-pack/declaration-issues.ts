/* @layer shared-storage @kind logic */
import { KEY_RE, MAX_TITLE_GLYPHS, NAME_CATEGORIES } from './names-pack.constants';
import type { NamePackIssue } from './names-pack.type';
import { isRecord } from './is-record';

const isStringList = (value: unknown): boolean =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

const isRecordLinks = (value: unknown): boolean =>
  Array.isArray(value)
  && value.every((link) => isRecord(link) && typeof link.kind === 'string' && typeof link.id === 'string');

const isKey = (value: unknown): boolean => typeof value === 'string' && KEY_RE.test(value);

const isLabel = (value: unknown): boolean =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_TITLE_GLYPHS;

const isOrigin = (value: unknown): boolean => value === 'builtin' || value === 'user';

const declarationIssues = (declaration: unknown, path: string): NamePackIssue[] => {
  if (!isRecord(declaration)) return [{ path, message: 'not a name declaration' }];
  const issues: NamePackIssue[] = [];
  const add = (message: string): void => { issues.push({ path, message }); };

  if (!isKey(declaration.key)) add('key must be lower case letters, digits and hyphens');
  if (!NAME_CATEGORIES.includes(declaration.category as string)) add('unknown category');
  if (!isLabel(declaration.label)) add('label is missing or too long');
  if (!isOrigin(declaration.origin)) add('unknown origin');
  if (!isStringList(declaration.menuSlots)) add('menuSlots is not a list of slot keys');
  if (!isRecordLinks(declaration.records)) add('records is not a list of record links');
  return issues;
};

export { declarationIssues };
