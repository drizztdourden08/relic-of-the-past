/* @layer bridge-wasm @kind logic */
import { BACKGROUND_ENTRIES, COLOR_MASK, COLORS_PER_ROW, LIKE_WATER } from './water-ground.constants';

const likeWater = (classes: Uint8Array, palette: Uint16Array): Uint8Array => {
  const colorOf = (entry: number): number => (palette[entry] ?? 0) & COLOR_MASK;
  const known = new Map<number, number>();
  for (const [entry, kind] of classes.entries()) if (kind > 0) known.set(colorOf(entry), kind);
  const isReadable = !known.has(0) && known.size === classes.filter((kind) => kind > 0).length;
  if (!isReadable) return classes;
  return classes.map((kind, entry) => {
    if (kind > 0 || entry >= BACKGROUND_ENTRIES || entry % COLORS_PER_ROW === 0) return kind;
    const alike = known.get(colorOf(entry));
    return alike === undefined ? 0 : LIKE_WATER | alike;
  });
};

export { likeWater };
