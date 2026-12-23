/* @layer renderer-hud @kind types */
type PauseMarkId =
  | 'acute' | 'grave' | 'circumflex' | 'caron' | 'diaeresis' | 'tilde' | 'ring' | 'dot'
  | 'cedilla' | 'ogonek' | 'stroke';

interface PauseMark {
  raised: boolean;
  pixels: readonly (readonly [number, number])[];
}

interface PauseGlyph {
  stem: string | null;
  columns: number;
  mark: PauseMarkId | null;
}

interface PauseTextProps {
  text: string;
  scale: number;
  size?: number;
  fit?: number;
  stacked?: boolean;
  dim?: boolean;
  spritesBase: string;
}

interface PauseWordProps {
  word: string;
  px: number;
  spritesBase: string;
}

export type { PauseGlyph, PauseMark, PauseMarkId, PauseTextProps, PauseWordProps };
