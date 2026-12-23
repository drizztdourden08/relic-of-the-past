/* @layer renderer-components @kind types */
import type { NameCategory } from '@rotp/languages';

type NameRowState = 'original' | 'changed' | 'problem' | 'unused';

type NameFitTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

type NameListRow = {
  key: string;
  label: string;
  category: NameCategory;
  value: string;
  was: string | null;
  menu: string | null;
  lines: number;
  slots: number;
  state: NameRowState;
};

type NameCategoryFilter = 'all' | NameCategory;

export type { NameCategoryFilter, NameFitTone, NameListRow, NameRowState };
