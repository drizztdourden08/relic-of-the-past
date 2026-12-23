/* @layer shared-storage @kind logic */
import { nameCatalog } from '../messages/names';
import { declarationIssues } from './declaration-issues';
import { isRecord } from './is-record';
import { languageIssues } from './language-issues';
import { listedKeys } from './listed-keys';
import { KEY_RE, MAX_DESCRIPTION_GLYPHS, MAX_TITLE_GLYPHS, NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePackIssue } from './names-pack.type';
import { valueIssues } from './value-issues';

const isShortText = (value: unknown, max: number): boolean => typeof value === 'string' && value.length <= max;

const isPackKey = (value: unknown): boolean => typeof value === 'string' && KEY_RE.test(value);

const headerIssues = (pack: Record<string, unknown>): NamePackIssue[] => {
  const issues: NamePackIssue[] = [];
  const add = (path: string, message: string): void => { issues.push({ path, message }); };

  if (pack.format !== NAMES_PACK_FORMAT) add('format', 'this version of the app cannot read this names pack format');
  if (!isPackKey(pack.id)) add('id', 'must be lower case letters, digits and hyphens');
  if (!isShortText(pack.title, MAX_TITLE_GLYPHS) || pack.title === '') add('title', 'missing or too long');
  if (!isShortText(pack.author, MAX_TITLE_GLYPHS)) add('author', 'missing or too long');
  if (!isShortText(pack.version, MAX_TITLE_GLYPHS)) add('version', 'missing or too long');
  if (!isShortText(pack.description, MAX_DESCRIPTION_GLYPHS)) add('description', 'missing or too long');
  if (pack.source !== undefined && !isShortText(pack.source, MAX_DESCRIPTION_GLYPHS)) add('source', 'not text or too long');
  return issues;
};

const columnIssues = (names: unknown, language: string, known: Set<string>): NamePackIssue[] => {
  const path = `values.${language}`;
  if (!isRecord(names)) return [{ path, message: 'not a table of names' }];
  return Object.entries(names).flatMap(([key, value]) => {
    const issues = valueIssues(value, `${path}.${key}`);
    return known.has(key) || nameCatalog.find(key) ? issues : [{ path: `${path}.${key}`, message: 'unknown name key' }, ...issues];
  });
};

const valuesIssues = (values: unknown, languages: Set<string>, known: Set<string>): NamePackIssue[] => {
  if (!isRecord(values)) return [{ path: 'values', message: 'not a table of languages' }];
  return Object.entries(values).flatMap(([language, names]) => (
    languages.has(language)
      ? columnIssues(names, language, known)
      : [{ path: `values.${language}`, message: 'this language is not in the pack\'s list' }]
  ));
};

const validateNamesPack = (value: unknown): NamePackIssue[] => {
  if (!isRecord(value)) return [{ path: '', message: 'not a names pack' }];
  const { declares, languages, values } = value;
  return [
    ...headerIssues(value),
    ...languageIssues(languages),
    ...(Array.isArray(declares)
      ? declares.flatMap((declaration: unknown, at) => declarationIssues(declaration, `declares.${at}`))
      : [{ path: 'declares', message: 'not a list' }]),
    ...valuesIssues(values, listedKeys(languages), listedKeys(declares)),
  ];
};

export { validateNamesPack };
