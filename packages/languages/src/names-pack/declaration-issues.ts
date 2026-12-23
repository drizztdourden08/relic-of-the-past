/* @layer shared-storage @kind logic */
import { KEY_RE, MAX_TITLE_GLYPHS, NAME_CATEGORIES } from './names-pack.constants';
import type { NamePackIssue } from './names-pack.type';
import { isRecord } from './value-issues';

const isStringList = (value: unknown): boolean =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

const isRecordLinks = (value: unknown): boolean =>
  Array.isArray(value)
  && value.every((link) => isRecord(link) && typeof link.kind === 'string' && typeof link.id === 'string');

const declarationIssues = (declaration: unknown, path: string): NamePackIssue[] => {
  if (!isRecord(declaration)) return [{ path, message: 'not a name declaration' }];
  const issues: NamePackIssue[] = [];
  const add = (message: string): void => { issues.push({ path, message }); };

  const { key, label } = declaration;
  if (typeof key !== 'string' || !KEY_RE.test(key)) add('key must be lower case letters, digits and hyphens');
  if (!NAME_CATEGORIES.includes(declaration.category as string)) add('unknown category');
  if (typeof label !== 'string' || label.length === 0 || label.length > MAX_TITLE_GLYPHS) add('label is missing or too long');
  if (declaration.origin !== 'builtin' && declaration.origin !== 'user') add('unknown origin');
  if (!isStringList(declaration.menuSlots)) add('menuSlots is not a list of slot keys');
  if (!isRecordLinks(declaration.records)) add('records is not a list of record links');
  return issues;
};

export { declarationIssues };
