/* @layer renderer-components @kind types */
import type { LanguageSetSummary, NamePack, PackLanguage } from '@rotp/languages';
import type { DefaultOf, PackEdit, PackRow } from '../../NamesPackPage.type';

type PackTableProps = {
  pack: NamePack;
  rows: PackRow[];
  sets: LanguageSetSummary[];
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

type PackLabelCellProps = {
  row: PackRow;
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

type PackCellProps = PackLabelCellProps & {
  path: string;
  languages: PackLanguage[];
  defaultOf: DefaultOf;
};

type PackValueCellProps = PackLabelCellProps & { language: PackLanguage; original: string };

type PackRemoveCellProps = Pick<PackLabelCellProps, 'row' | 'onChange'>;

export type { PackCellProps, PackLabelCellProps, PackRemoveCellProps, PackTableProps, PackValueCellProps };
