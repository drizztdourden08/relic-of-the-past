/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { ALIKE_STEPS, BACKGROUND_ENTRIES, CHANNEL_SHIFTS, COLOR_MASK, COLORS_PER_ROW, LIKE_WATER } from './water-ground.constants';

const isAlike = (one: number, other: number): boolean =>
  CHANNEL_SHIFTS.every((shift) => Math.abs(((one >> shift) & CHANNEL_MASK) - ((other >> shift) & CHANNEL_MASK)) <= ALIKE_STEPS);

const likeWater = (classes: Uint8Array, palette: Uint16Array): Uint8Array => {
  const colorOf = (entry: number): number => (palette[entry] ?? 0) & COLOR_MASK;
  const known = [...classes.entries()].filter(([, kind]) => kind > 0).map(([entry, kind]) => ({ color: colorOf(entry), kind }));
  const isReadable = known.every(({ color }, at) => color > 0 && known.findIndex((other) => other.color === color) === at);
  if (!isReadable) return classes;
  return classes.map((kind, entry) => {
    if (kind > 0 || entry >= BACKGROUND_ENTRIES || entry % COLORS_PER_ROW === 0) return kind;
    const alike = known.find(({ color }) => isAlike(color, colorOf(entry)));
    return alike ? LIKE_WATER | alike.kind : 0;
  });
};

export { likeWater };
