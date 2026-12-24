/* @layer renderer-components @kind types */
import type { NamePack, PackLanguage } from '@rotp/languages';

type NamesPackViewerWords = {
  list: string;
  language: string;
  empty: string;
  same: string;
  added: (label: string) => string;
  changed: (original: string) => string;
  menuOnly: (original: string) => string;
};

type NamesPackViewerProps = {
  pack: NamePack;
  words?: NamesPackViewerWords;
};

type RenameRow = {
  key: string;
  label: string;
  value: string;
  menuOnly: boolean;
  original: string | null;
  isNew: boolean;
};

type RenameGroup = {
  language: PackLanguage;
  rows: RenameRow[];
};

type NameRowProps = { row: RenameRow; words: NamesPackViewerWords };

export type { NameRowProps, NamesPackViewerProps, NamesPackViewerWords, RenameGroup, RenameRow };
