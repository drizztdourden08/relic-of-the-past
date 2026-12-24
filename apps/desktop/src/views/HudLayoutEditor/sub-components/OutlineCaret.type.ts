/* @layer renderer-components @kind types */
import type { OutlineRowModel } from './OutlinePanel.type';

interface OutlineCaretProps {
  row: OutlineRowModel;
  title: string;
  springing: boolean;
  onToggle: () => void;
}

export type { OutlineCaretProps };
