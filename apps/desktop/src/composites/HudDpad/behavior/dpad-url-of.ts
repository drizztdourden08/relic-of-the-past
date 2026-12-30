/* @layer renderer-hud @kind logic */
import { dpadPictureUrl } from '@app/input/tessera-pictures';
import { glyphUrlOf } from '@app/hud-layout-editing/glyph-art/glyph-url-of';
import type { GlyphSource } from '@rotp/input-mapping';

const dpadUrlOf = (source: GlyphSource | null): string | undefined => (
  source?.kind === 'built-in' ? dpadPictureUrl(source.assetPath) : glyphUrlOf(source)
);

export { dpadUrlOf };
