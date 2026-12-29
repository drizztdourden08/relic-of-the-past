/* @layer renderer-hud @kind types */
import type { CapLook } from '@app/hud/glyph-cap';
import type { HudGlyphProps } from '../HudGlyph';

interface HudGlyphCapProps extends HudGlyphProps { look: CapLook }

export type { HudGlyphCapProps };
