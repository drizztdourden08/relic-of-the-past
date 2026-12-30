/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';
import type { HudTextFace, HudTextSpec, HudWordsReader, Size } from '@rotp/hud';

interface HudTextProps {
  spec: HudTextSpec;
  scope: Readonly<Record<string, number>>;
  scale: number;
  spritesBase: string;
  words?: HudWordsReader;
  room?: Size;
}

interface SpriteGlyphsProps {
  text: string;
  face: Extract<HudTextFace, { from: 'sprite' }>;
  scale: number;
  spritesBase: string;
}

interface LettersProps { text: string; even?: boolean }

interface FontTextProps {
  text: string;
  spec: HudTextSpec;
  face: Extract<HudTextFace, { from: 'font' }>;
  scope: Readonly<Record<string, number>>;
  scale: number;
  breaks?: CSSProperties;
  lines?: number;
}

interface SpriteLinesProps extends SpriteGlyphsProps {
  spec: HudTextSpec;
  room: number;
  lines?: number;
}

interface WrappedTextProps extends Omit<HudTextProps, 'room' | 'words'> {
  text: string;
  room: Size;
}

interface UnderlineRoom { scale: number; isWrapped: boolean }

export type { FontTextProps, HudTextProps, LettersProps, SpriteGlyphsProps, SpriteLinesProps, UnderlineRoom, WrappedTextProps };
