/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

interface PauseGridCell {
  slot: number;
  value: number;
}

interface PauseGridShape {
  innerCols: number;
  columns: number;
  inset: number;
}

interface PauseItemGridProps {
  items: number[];
  apart?: readonly PauseGridCell[];
  selectedIndex: number;
  staticSelection?: boolean;
  brackets?: boolean;
  headings?: PauseHeadingWords;
  scale: number;
  spritesBase: string;
  className?: string;
}

export type { PauseGridCell, PauseGridShape, PauseItemGridProps };
