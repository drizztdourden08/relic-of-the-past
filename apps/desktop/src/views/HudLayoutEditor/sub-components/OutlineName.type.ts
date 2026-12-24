/* @layer renderer-components @kind types */
import type { OutlineRowModel } from './OutlinePanel.type';

interface OutlineNameProps {
  row: OutlineRowModel;
  title: string;
  missingSlots: readonly number[];
  selected: boolean;
  onSelect: () => void;
}

export type { OutlineNameProps };
