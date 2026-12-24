/* @layer renderer-components @kind types */
import type { useGlyphPacks } from './useGlyphPacks';

interface EditorPacksInput {
  glyphs: ReturnType<typeof useGlyphPacks>;
  packId: string;
  setGlyphPack: (glyphPack: string) => void;
}

export type { EditorPacksInput };
