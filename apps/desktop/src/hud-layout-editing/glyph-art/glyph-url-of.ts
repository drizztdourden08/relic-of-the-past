/* @layer renderer-components @kind logic */
import { buttonPictureUrl } from '@app/input/tessera-pictures';
import { customGlyphUrl } from '@app/hud/custom-glyph-store';
import type { GlyphSource } from '@rotp/input-mapping';

const glyphUrlOf = (source: GlyphSource | null): string | undefined => {
  if (!source) return undefined;
  return source.kind === 'built-in' ? buttonPictureUrl(source.assetPath) : customGlyphUrl(source.fileKey) ?? undefined;
};

export { glyphUrlOf };
