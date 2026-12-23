/* @layer renderer-hud @kind types */
import type { HudTextFace, HudTextSpec, Size } from '@rotp/hud';

interface HudTextProps {
  spec: HudTextSpec;
  scope: Readonly<Record<string, number>>;
  scale: number;
  spritesBase: string;
  room?: Size;
}

interface SpriteGlyphsProps {
  text: string;
  face: Extract<HudTextFace, { from: 'sprite' }>;
  scale: number;
  spritesBase: string;
}

interface FontTextProps {
  text: string;
  spec: HudTextSpec;
  face: Extract<HudTextFace, { from: 'font' }>;
  scope: Readonly<Record<string, number>>;
  scale: number;
  wrap?: boolean;
  lines?: number;
}

interface SpriteLinesProps extends SpriteGlyphsProps {
  spec: HudTextSpec;
  room: number;
  lines?: number;
}

interface WrappedTextProps extends Omit<HudTextProps, 'room'> {
  text: string;
  room: Size;
}

export type {
  FontTextProps, HudTextProps, SpriteGlyphsProps, SpriteLinesProps, WrappedTextProps,
};
