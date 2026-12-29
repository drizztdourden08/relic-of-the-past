/* @layer renderer-hud @kind component */
import { TILE } from '@rotp/hud';
import { HudDpad } from '../../../../../composites/HudDpad';
import type { GlyphArtProps } from '../HudNodeArt.type';
import { litArms } from '../behavior/lit-arms';

const DpadArt = ({ content, dataScope, scale }: Pick<GlyphArtProps, 'content' | 'dataScope' | 'scale'>) => (
  content.dpad ? <HudDpad glyph={content.dpad} held={litArms(content, dataScope)} scale={scale} size={TILE} /> : null
);

export { DpadArt };
