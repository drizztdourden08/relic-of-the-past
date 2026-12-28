/* @layer renderer-hud @kind types */
import type { HudElementSpec, HudWordsReader, PlacedNode, Size } from '@rotp/hud';
import type { StyleScope } from '../../behavior/hud-node-style.type';
import type { HudMenuDrawing } from '../../behavior/hud-menu-drawing.type';
import type { HudNodeContent } from '../../HudNodeRenderer.type';

interface HudNodeArtProps {
  placed: PlacedNode;
  scale: number;
  content: HudNodeContent;
  spritesBase: string;
  dataScope: StyleScope;
  words?: HudWordsReader;
  pressGlyph?: HudMenuDrawing['pressGlyph'];
  room?: Size;
}

interface GlyphArtProps {
  spec: Extract<HudElementSpec, { type: 'glyph' }>;
  content: HudNodeContent;
  dataScope: StyleScope;
  pressGlyph?: HudMenuDrawing['pressGlyph'];
  dimmed: boolean;
  scale: number;
}

interface SlotArtProps {
  spec: Extract<HudElementSpec, { type: 'slot' }>;
  content: HudNodeContent;
  dataScope: StyleScope;
  dimmed: boolean;
  tile: number;
  scale: number;
  spritesBase: string;
}

interface SpriteArtProps {
  spec: Extract<HudElementSpec, { type: 'sprite' }>;
  rect: PlacedNode['rect'];
  displayScale: number;
  scale: number;
  spritesBase: string;
}

interface SlotGlyphsProps { content: HudNodeContent; scale: number }

export type { GlyphArtProps, HudNodeArtProps, SlotArtProps, SlotGlyphsProps, SpriteArtProps };
