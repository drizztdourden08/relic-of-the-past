/* @layer shared-run @kind logic */
import { callCore } from '../core/call-core';
import { readWords } from '../core/read-words';
import { CHECK_WORDS, REPLAY, RUN_WORDS, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import { hashOfBytes } from '../log/hash-of-bytes';
import { bootReplayCore } from './boot-replay-core';
import { createCallPlayer } from './create-call-player';
import { openModsOfPart } from './open-mods-of-part';
import { readSave } from './read-save';
import type { ReplayedPart, ReplayInput } from './replay-part.type';

const replayPart = async (input: ReplayInput): Promise<ReplayedPart> => {
  const { part, rest } = input;
  const core = await bootReplayCore(input);
  const modFiles = openModsOfPart(core, input);
  const saves = new Set<number>();
  const noteSave = (): void => { saves.add(hashOfBytes(readSave(core))); };
  let tick = 0;
  const calls = createCallPlayer(core, part);
  noteSave();
  for (let run = 0; run < part.runs.length; run += RUN_WORDS) {
    const word = part.runs[run] ?? 0;
    const end = tick + (part.runs[run + 1] ?? 0);
    while (tick < end) {
      calls.upTo(tick);
      const stop = Math.min(end, calls.nextTick(), tick - (tick % TICKS_PER_CHECK) + TICKS_PER_CHECK);
      callCore(core, 'WasmReplayTicks', word, stop - tick);
      tick = stop;
      if (tick % TICKS_PER_CHECK === 0) noteSave();
      if (rest !== undefined && tick % (TICKS_PER_CHECK * 60) === 0) await rest();
    }
  }
  calls.upTo(tick);
  noteSave();
  const checks = readWords(core, callCore(core, 'WasmReplayGet', REPLAY.checks), callCore(core, 'WasmReplayGet', REPLAY.checkCount) * CHECK_WORDS);
  return { checks, saves, frames: callCore(core, 'WasmGetFramesRun'), modFiles: modFiles() };
};

export { replayPart };
