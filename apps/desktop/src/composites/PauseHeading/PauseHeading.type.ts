/* @layer renderer-hud @kind types */
type PauseHeadingWords = Readonly<Partial<Record<string, string>>>;

interface PauseHeadingProps {
  name: string;
  tiles: number;
  word?: string;
  fit: number;
  isOnFrame?: boolean;
  scale: number;
  spritesBase: string;
}

export type { PauseHeadingProps, PauseHeadingWords };
