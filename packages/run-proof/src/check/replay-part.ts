/* @layer shared-run @kind logic */
import { callCore } from '../core/call-core';
import { readWords } from '../core/read-words';
import { CHECK_WORDS, REPLAY, RUN_WORDS, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import { modsOfPart } from '../log/mods-of-part';
import { hashOfBytes } from '../log/hash-of-bytes';
import { bootReplayCore } from './boot-replay-core';
import { readSave } from './read-save';
import { repeatCall } from './repeat-call';
import type { ReplayedPart, ReplayInput } from './replay-part.type';

const replayPart = async (input: ReplayInput): Promise<ReplayedPart> => {
  const { part, rest, openMods } = input;
  const core = await bootReplayCore(input);
  const mods = modsOfPart(part);
  const opened = mods === null ? undefined : openMods?.(core, mods);
  const saves = new Set<number>();
  const noteSave = (): void => { saves.add(hashOfBytes(readSave(core))); };
  let tick = 0;
  let next = 0;
  const callsUpTo = (at: number): void => {
    for (let call = part.calls[next]; call !== undefined && call.tick <= at; call = part.calls[next]) {
      repeatCall(core, call, part.blobs);
      next += 1;
    }
  };
  noteSave();
  for (let run = 0; run < part.runs.length; run += RUN_WORDS) {
    const word = part.runs[run] ?? 0;
    const end = tick + (part.runs[run + 1] ?? 0);
    while (tick < end) {
      callsUpTo(tick);
      const stop = Math.min(end, part.calls[next]?.tick ?? end, tick - (tick % TICKS_PER_CHECK) + TICKS_PER_CHECK);
      callCore(core, 'WasmReplayTicks', word, stop - tick);
      tick = stop;
      if (tick % TICKS_PER_CHECK === 0) noteSave();
      if (rest !== undefined && tick % (TICKS_PER_CHECK * 60) === 0) await rest();
    }
  }
  callsUpTo(tick);
  noteSave();
  const checks = readWords(core, callCore(core, 'WasmReplayGet', REPLAY.checks), callCore(core, 'WasmReplayGet', REPLAY.checkCount) * CHECK_WORDS);
  return { checks, saves, frames: callCore(core, 'WasmGetFramesRun'), modFiles: opened?.files() ?? [] };
};

export { replayPart };
