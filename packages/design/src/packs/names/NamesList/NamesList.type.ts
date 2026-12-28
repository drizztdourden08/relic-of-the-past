/* @layer renderer-components @kind types */
import type { NameCategory } from '@rotp/languages';
import type { NameListRow, NameRowState } from '../names.type';

type NamesListWords = {
  name: string;
  category: string;
  value: string;
  menu: string;
  uses: string;
  state: string;
  empty: string;
  categories: Record<NameCategory, string>;
  states: Record<NameRowState, string>;
  was: (text: string) => string;
  usesOf: (lines: number, slots: number) => string;
};

type NamesListProps = {
  rows: NameListRow[];
  words: NamesListWords;
  selectedKey?: string | null;
  compact?: boolean;
  onSelect?: (key: string) => void;
};

type NameCellProps = {
  row: NameListRow;
  path: string;
  words: NamesListWords;
  selected: boolean;
  onSelect?: (key: string) => void;
};

type NameLabelCellProps = Omit<NameCellProps, 'path' | 'words'>;

export type { NameCellProps, NameLabelCellProps, NamesListProps, NamesListWords };
