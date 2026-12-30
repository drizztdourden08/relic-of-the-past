/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { ENTRY_COUNT, GROUND_SHARE } from './woods.constants';

const groundEntries = ({ entries, isInk }: AreaPixels, open: Uint8Array): Uint8Array => {
  const counts = new Uint32Array(ENTRY_COUNT);
  let all = 0;
  for (let at = 0; at < entries.length; at += 1) {
    const entry = entries[at] ?? 0, isOpen = open[at] ?? 0;
    counts[entry] = (counts[entry] ?? 0) + isOpen;
    all += isOpen;
  }
  return Uint8Array.from(counts, (count, entry) => (count > all * GROUND_SHARE && !isInk[entry] ? 1 : 0));
};

export { groundEntries };
