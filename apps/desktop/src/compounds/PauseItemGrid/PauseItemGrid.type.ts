/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

interface PauseItemGridProps {
  items: number[];
  selectedIndex: number;
  staticSelection?: boolean;
  headings?: PauseHeadingWords;
  scale: number;
  spritesBase: string;
  className?: string;
}

export type { PauseItemGridProps };
