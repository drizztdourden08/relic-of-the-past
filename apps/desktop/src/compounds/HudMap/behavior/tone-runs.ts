/* @layer renderer-hud @kind logic */
import { TONE_OF_SIGN } from '../HudMap.constants';
import type { ToneRun } from '../HudMap.type';

const runsOfRow = (row: string, y: number): ToneRun[] => {
  const runs: ToneRun[] = [];
  [...row].forEach((sign, x) => {
    const tone = TONE_OF_SIGN[sign];
    if (!tone) return;
    const last = runs.at(-1);
    if (last?.tone === tone && last.from + last.cells === x) last.cells += 1;
    else runs.push({ y, from: x, cells: 1, tone });
  });
  return runs;
};

const toneRuns = (rows: readonly string[]): ToneRun[] => rows.flatMap(runsOfRow);

export { toneRuns };
