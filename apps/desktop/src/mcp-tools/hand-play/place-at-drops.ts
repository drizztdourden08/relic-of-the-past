/* @layer renderer-app @kind logic */
import type { DropRun, PlaceRound } from './collect-drops.type';
import { dropHalt } from './drop-halt';
import { fetchByPlace } from './fetch-by-place';

const placeAtDrops = async (run: DropRun): Promise<PlaceRound> => {
  const { watch } = run;
  watch.method = 'placed';
  for (const item of [...watch.cases]) {
    const halt = dropHalt(run);
    if (halt) return { halt, stranded: null };
    if (item.fate !== 'ground') continue;
    if (watch.pad.isOutOfTime()) return { halt: 'time-limit', stranded: null };
    const stranded = await fetchByPlace(run, item);
    if (stranded) return { halt: dropHalt(run) ?? 'not-in-play', stranded };
  }
  return { halt: dropHalt(run), stranded: null };
};

export { placeAtDrops };
