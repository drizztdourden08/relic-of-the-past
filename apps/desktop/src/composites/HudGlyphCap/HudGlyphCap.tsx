/* @layer renderer-hud @kind component */
import { drawCap } from '@app/hud/glyph-cap';
import { dotsOf } from '@app/hud/whole-dots';
import { glyphUrlOf } from '@app/hud-layout-editing/glyph-art/glyph-url-of';
import { HudCanvas } from '../../primitives/HudCanvas';
import { GLYPH_SIZE, HudGlyph } from '../HudGlyph';
import type { HudGlyphCapProps } from './HudGlyphCap.type';
import { useCapPicture } from './behavior/useCapPicture';

const HudGlyphCap = (props: HudGlyphCapProps) => {
  const { source, scale, size = GLYPH_SIZE, look } = props;
  const picture = useCapPicture(glyphUrlOf(source) ?? null, source.kind === 'built-in');
  const dots = dotsOf(size * scale);

  if (picture === null) return <HudGlyph source={source} scale={scale} size={size} />;
  return <HudCanvas dots={dots} picture={picture ? drawCap(picture, dots, look) : null} />;
};

export { HudGlyphCap };
