/* @layer renderer-components @kind types */
import type { LanguageSetSummary, NamePack, PackLanguage } from '@rotp/languages';
import type { DefaultOf, PackEdit, PackRow } from '../../NamesPackPage.type';
import type { PackCells } from '../../behavior/pack-cells.type';

type PackTableProps = {
  pack: NamePack;
  rows: PackRow[];
  sets: LanguageSetSummary[];
  cells: PackCells;
  readOnly: boolean;
  onChange: (edit: PackEdit) => void;
};

type PackLabelCellProps = {
  row: PackRow;
  cells: PackCells;
  readOnly: boolean;
};

type PackCellProps = PackLabelCellProps & {
  path: string;
  languages: PackLanguage[];
  defaultOf: DefaultOf;
  onChange: (edit: PackEdit) => void;
};

type PackTextCellProps = {
  value: string;
  label: string;
  placeholder: string;
  issue: string | null;
  disabled: boolean;
  onCommit: (text: string) => void;
};

type PackValueCellProps = PackLabelCellProps & { language: PackLanguage; original: string };

type PackMenuCellProps = PackLabelCellProps & { language: PackLanguage; menu: string };

type PackRemoveCellProps = Pick<PackCellProps, 'row' | 'onChange'>;

export type {
  PackCellProps, PackLabelCellProps, PackMenuCellProps, PackRemoveCellProps, PackTableProps, PackTextCellProps,
  PackValueCellProps,
};
