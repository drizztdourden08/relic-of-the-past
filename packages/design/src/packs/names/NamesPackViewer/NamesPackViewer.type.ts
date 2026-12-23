/* @layer renderer-components @kind types */
import type { NamePack, PackLanguage } from '@rotp/languages';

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
  language: PackLanguage;
  rows: RenameRow[];
};

export type { NamesPackViewerProps, RenameGroup };
