/* @layer shared-input @kind logic */
import { BUILT_IN_GLYPH_PACKS, findGlyphPack } from './built-in-packs';
import { DPAD_ARMS, SAME_CROSS } from './resolve-dpad.constants';
import type { DpadGlyph, GlyphPack } from '../types/glyph-pack';

const drawsDpad = ({ builtIn, dpad, glyphs }: GlyphPack): boolean => (
  dpad !== undefined || (!builtIn && DPAD_ARMS.every((arm) => glyphs[arm]))
);

const armsOf = ({ id, glyphs }: GlyphPack): DpadGlyph['arms'] => {
  const drawn = findGlyphPack(SAME_CROSS[id] ?? id)?.glyphs ?? glyphs;
  return Object.fromEntries(DPAD_ARMS.flatMap((arm) => (drawn[arm] ? [[arm, drawn[arm]]] : [])));
};

const resolveDpad = (packId: string, packs: readonly GlyphPack[] = BUILT_IN_GLYPH_PACKS): DpadGlyph | null => {
  const seen = new Set<string>();
  let pack = findGlyphPack(packId, packs);
  while (pack && !drawsDpad(pack)) {
    seen.add(pack.id);
    const next: string | undefined = pack.fallbackPack;
    pack = next && !seen.has(next) ? findGlyphPack(next, packs) : null;
  }
  return pack && { rest: pack.dpad ?? null, arms: armsOf(pack) };
};

export { resolveDpad };
