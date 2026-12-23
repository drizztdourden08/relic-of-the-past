/* @layer renderer-components @kind types */
import type { LanguageFamily, NamePack } from '@rotp/languages';

type NamesPackViewerProps = {
  pack: NamePack;
};

type RenameRow = {
  key: string;
  label: string;
  value: string;
  original: string | null;
};

type RenameGroup = {
  family: LanguageFamily;
  rows: RenameRow[];
};

export type { NamesPackViewerProps, RenameGroup, RenameRow };
