/* @layer renderer-hud @kind logic */
import type { GlyphArtProps } from '../HudNodeArt.type';

const isGlyphQuiet = (slot: number | undefined, { content, dimmed }: Pick<GlyphArtProps, 'content' | 'dimmed'>): boolean => {
  const held = slot === undefined ? undefined : content.slots[slot];
  return dimmed || (held?.dimmed ?? false);
};

export { isGlyphQuiet };
