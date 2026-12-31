/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

interface PauseCell {
  slot: number;
  value: number;
}

interface GridShape {
  columns: number;
  innerCols: number;
  left: number;
  outset: number;
}

interface PauseItemGridProps {
  cells: readonly PauseCell[];
  split?: boolean;
  selectedIndex: number;
  staticSelection?: boolean;
  headings?: PauseHeadingWords;
  scale: number;
  spritesBase: string;
  className?: string;
}

export type { GridShape, PauseCell, PauseItemGridProps };
