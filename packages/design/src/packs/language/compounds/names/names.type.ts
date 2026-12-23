/* @layer renderer-components @kind types */
import type { NameCategory } from '@rotp/languages';

type NameRowState = 'original' | 'changed' | 'problem' | 'unused' | 'absent';

type NameFitTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

type NameListRow = {
  key: string;
  label: string;
  category: NameCategory;
  value: string;
  was: string | null;
  note?: string;
  menu: string | null;
  lines: number;
  slots: number;
  state: NameRowState;
};

export type { NameFitTone, NameListRow, NameRowState };
