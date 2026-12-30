/* @layer renderer-hud @kind constants */
import type { GlyphSource } from '@rotp/input-mapping';
import type { HudGlyphPosition } from '@rotp/hud';
import type { HudVitalsContent } from './HudNodeRenderer.type';

const DIMMED_GLYPH_OPACITY = 0.7;

const GROUP_GLYPH_ART: Partial<Record<HudGlyphPosition, GlyphSource>> = {
  DPAD: { kind: 'built-in', assetPath: 'buttons/generic/generic_dpad.svg' },
};

const ORIGIN = { x: 0, y: 0 };
const EMPTY_SCOPE: Readonly<Record<string, number>> = {};

const EMPTY_VITALS: HudVitalsContent = {
  healthCurrent: 0, healthCapacity: 0, heartMode: 'original', armor: 0, magic: 0, halfMagic: false, bombs: 0, maxBombs: 0, arrows: 0,
  maxArrows: 0, keys: 0, hasSilverArrows: false, rupees: 0, maxRupees: 0, showMaxInYellow: false,
};

export { DIMMED_GLYPH_OPACITY, EMPTY_SCOPE, EMPTY_VITALS, GROUP_GLYPH_ART, ORIGIN };
