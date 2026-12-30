/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { ENTRY_COUNT, GROUND_SHARE } from './woods.constants';

const groundEntries = ({ entries, isInk, palette }: AreaPixels, open: Uint8Array): Uint8Array => {
  const counts = new Uint32Array(ENTRY_COUNT), byColor = new Map<number, number>();
  let all = 0;
  for (let at = 0; at < entries.length; at += 1) {
    const entry = entries[at] ?? 0, isOpen = open[at] ?? 0;
    counts[entry] = (counts[entry] ?? 0) + isOpen;
    all += isOpen;
  }
  const colorOf = (entry: number): number => palette[entry] ?? 0;
  for (const [entry, count] of counts.entries()) byColor.set(colorOf(entry), (byColor.get(colorOf(entry)) ?? 0) + count);
  return Uint8Array.from(counts, (_, entry) => ((byColor.get(colorOf(entry)) ?? 0) > all * GROUND_SHARE && !isInk[entry] ? 1 : 0));
};

export { groundEntries };
