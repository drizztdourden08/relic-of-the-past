/* @layer renderer-hud @kind types */
import type { HudCap } from '@rotp/hud';
import type { GlyphSource } from '@rotp/input-mapping';
import type { GlyphArtProps } from '../HudNodeArt.type';

interface CapArgs extends Pick<GlyphArtProps, 'spec' | 'content' | 'dataScope'> { cap: HudCap; slot?: number; source: GlyphSource }

export type { CapArgs };
