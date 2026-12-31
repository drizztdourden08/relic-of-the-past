/* @layer renderer-hud @kind types */
import type { PauseHeadingWords } from '../../composites/PauseHeading';

interface PauseProgressPanelProps {
  pendants: number;
  crystals: number;
  showCrystals: boolean;
  headings?: PauseHeadingWords;
  headingOnFrame?: boolean;
  scale: number;
  spritesBase: string;
  className?: string;
}

export type { PauseProgressPanelProps };
