/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { ENTRY_COUNT, GROUND_SHARE, HOME_SHARE, IS_GROUND, IS_HOME_GROUND } from './woods.constants';

const groundKinds = ({ entries, isInk, palette }: AreaPixels, open: Uint8Array, leastOpen = 0): Uint8Array => {
  const counts = new Uint32Array(ENTRY_COUNT), openCounts = new Uint32Array(ENTRY_COUNT);
  for (let at = 0; at < entries.length; at += 1) {
    const entry = entries[at] ?? 0;
    counts[entry] = (counts[entry] ?? 0) + 1;
    openCounts[entry] = (openCounts[entry] ?? 0) + (open[at] ?? 0);
  }
  const byColor = (list: Uint32Array, entry: number): number =>
    list.reduce((sum, count, other) => (palette[other] === palette[entry] ? sum + count : sum), 0);
  const allOpen = openCounts.reduce((sum, count) => sum + count, 0);
  return Uint8Array.from(counts, (count, entry) => {
    if (count === 0 || isInk[entry]) return 0;
    const inOpen = byColor(openCounts, entry), all = byColor(counts, entry);
    if (inOpen > all * HOME_SHARE) return IS_HOME_GROUND;
    return inOpen > Math.max(allOpen * GROUND_SHARE, all * leastOpen) ? IS_GROUND : 0;
  });
};

export { groundKinds };
