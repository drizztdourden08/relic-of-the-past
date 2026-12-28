/* @layer renderer-components @kind types */
import type { LanguageSetSummary, NamePack } from '@rotp/languages';
import type { PackEdit } from '../../NamesPackPage.type';

type LanguageMenuProps = {
  pack: NamePack;
  sets: LanguageSetSummary[];
  onChange: (edit: PackEdit) => void;
  onNew: () => void;
};

export type { LanguageMenuProps };
