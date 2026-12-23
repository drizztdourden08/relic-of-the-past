/* @layer shared-storage @kind logic */
import { nameCatalog } from '../messages/names';
import { declarationIssues } from './declaration-issues';
import {
  KEY_RE, MAX_DESCRIPTION_GLYPHS, MAX_NAMES, MAX_TITLE_GLYPHS, NAMES_PACK_FORMAT, PACK_FAMILIES,
} from './names-pack.constants';
import type { NamePack, NamePackIssue } from './names-pack.type';
import { isRecord, valueIssues } from './value-issues';

const isShortText = (value: unknown, max: number): boolean => typeof value === 'string' && value.length <= max;

const headerIssues = (pack: Record<string, unknown>): NamePackIssue[] => {
  const issues: NamePackIssue[] = [];
  const add = (path: string, message: string): void => { issues.push({ path, message }); };

  if (pack.format !== NAMES_PACK_FORMAT) add('format', 'this version of the app cannot read this names pack format');
  if (typeof pack.id !== 'string' || !KEY_RE.test(pack.id)) add('id', 'must be lower case letters, digits and hyphens');
  if (!isShortText(pack.title, MAX_TITLE_GLYPHS) || pack.title === '') add('title', 'missing or too long');
  if (!isShortText(pack.author, MAX_TITLE_GLYPHS)) add('author', 'missing or too long');
  if (!isShortText(pack.version, MAX_TITLE_GLYPHS)) add('version', 'missing or too long');
  if (!isShortText(pack.description, MAX_DESCRIPTION_GLYPHS)) add('description', 'missing or too long');
  if (pack.source !== undefined && !isShortText(pack.source, MAX_DESCRIPTION_GLYPHS)) add('source', 'not text or too long');
  return issues;
};

const declaredKeys = (declares: unknown): Set<string> => {
  const keys = new Set<string>();
  if (!Array.isArray(declares)) return keys;
  for (const declaration of declares) {
    if (isRecord(declaration) && typeof declaration.key === 'string') keys.add(declaration.key);
  }
  return keys;
};

const familyIssues = (names: unknown, family: string, known: Set<string>): NamePackIssue[] => {
  const path = `values.${family}`;
  if (!isRecord(names)) return [{ path, message: 'not a table of names' }];
  const entries = Object.entries(names);
  if (entries.length > MAX_NAMES) return [{ path, message: `more than ${MAX_NAMES} names` }];
  return entries.flatMap(([key, value]) => [
    ...(known.has(key) || nameCatalog.find(key) ? [] : [{ path: `${path}.${key}`, message: 'unknown name key' }]),
    ...valueIssues(value, `${path}.${key}`),
  ]);
};

const valuesIssues = (values: unknown, known: Set<string>): NamePackIssue[] => {
  if (!isRecord(values)) return [{ path: 'values', message: 'not a table of languages' }];
  return Object.entries(values).flatMap(([family, names]) => (
    (PACK_FAMILIES as readonly string[]).includes(family)
      ? familyIssues(names, family, known)
      : [{ path: `values.${family}`, message: 'unknown language family' }]
  ));
};

const validateNamesPack = (value: unknown): NamePackIssue[] => {
  if (!isRecord(value)) return [{ path: '', message: 'not a names pack' }];
  const declares = Array.isArray(value.declares) ? value.declares : null;
  return [
    ...headerIssues(value),
    ...(declares === null
      ? [{ path: 'declares', message: 'not a list' }]
      : declares.flatMap((declaration, at) => declarationIssues(declaration, `declares.${at}`))),
    ...((declares?.length ?? 0) > MAX_NAMES ? [{ path: 'declares', message: `more than ${MAX_NAMES} names` }] : []),
    ...valuesIssues(value.values, declaredKeys(value.declares)),
  ];
};

const isNamePack = (value: unknown): value is NamePack => validateNamesPack(value).length === 0;

export { isNamePack, validateNamesPack };
