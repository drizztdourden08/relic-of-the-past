/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { StarterRole } from '@app/hud-layout-editing/formula-starters';

interface FormulaMenuListProps {
  filter: string;
  role: StarterRole;
  insideRepeat: boolean;
  extraNames?: readonly string[];
  scope: Readonly<Record<string, number>>;
  onInsert: (snippet: string, select?: string) => void;
}

interface FormulaMenuProps extends FormulaMenuListProps {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  onClose: () => void;
}

export type { FormulaMenuListProps, FormulaMenuProps };
