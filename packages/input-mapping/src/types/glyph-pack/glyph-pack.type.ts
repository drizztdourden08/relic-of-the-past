/* @layer shared-types @kind types */
import type { SdlAxisName, SdlButtonName } from '@rotp/game-data';

type GlyphSource = { kind: 'built-in'; assetPath: string } | { kind: 'custom'; fileKey: string };

type DpadArm = 'DPAD_UP' | 'DPAD_DOWN' | 'DPAD_LEFT' | 'DPAD_RIGHT';

interface GlyphPack {
  id: string; name: string; builtIn: boolean;
  glyphs: Partial<Record<SdlButtonName | SdlAxisName, GlyphSource>>;
  dpad?: GlyphSource;
  fallbackPack?: string;
}

interface DpadGlyph { rest: GlyphSource | null; arms: Partial<Record<DpadArm, GlyphSource>> }

export type { DpadArm, DpadGlyph, GlyphPack, GlyphSource };
