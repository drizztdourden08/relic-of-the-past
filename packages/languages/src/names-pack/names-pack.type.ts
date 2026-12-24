/* @layer shared-storage @kind types */
import type { NameDeclaration, PackNameValue } from '../messages';
import type { LanguageFamily } from '../messages/names';

type FamilyNames = Record<string, PackNameValue>;

type PackLanguage = { key: string; label: string; family?: LanguageFamily };

type NamePack = {
  format: 1;
  id: string;
  title: string;
  author: string;
  version: string;
  description: string;
  source?: string;
  languages: PackLanguage[];
  declares: NameDeclaration[];
  values: Record<string, FamilyNames>;
};

type NamePackMeta = Pick<NamePack, 'id' | 'title' | 'author' | 'version' | 'description' | 'source'>;

type NamePackIssue = { path: string; message: string };

type NamePackFile = { pack: NamePack; license: string };

type PackScope = 'changed' | 'all';

export type { FamilyNames, NamePack, NamePackFile, NamePackIssue, NamePackMeta, PackLanguage, PackScope };
