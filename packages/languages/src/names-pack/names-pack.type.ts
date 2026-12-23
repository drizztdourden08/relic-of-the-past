/* @layer shared-storage @kind types */
import type { NameDeclaration, NameValue } from '../messages';
import type { LanguageFamily } from '../messages/names';

type FamilyNames = Record<string, NameValue>;

type NamePack = {
  format: 1;
  id: string;
  title: string;
  author: string;
  version: string;
  description: string;
  source?: string;
  declares: NameDeclaration[];
  values: Partial<Record<LanguageFamily, FamilyNames>>;
};

type NamePackMeta = Pick<NamePack, 'id' | 'title' | 'author' | 'version' | 'description' | 'source'>;

type NamePackIssue = { path: string; message: string };

type NamePackFile = { pack: NamePack; license: string };

type PackScope = 'changed' | 'all';

export type { FamilyNames, NamePack, NamePackFile, NamePackIssue, NamePackMeta, PackScope };
