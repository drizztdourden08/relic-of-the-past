/* @layer shared-run @kind logic */
import { callGroupOf } from '../calls/call-group-of';
import { UNLOGGED_GROUPS } from '../calls/call-groups.constants';
import { readWords } from '../core/read-words';
import { CHECK_WORDS, REPLAY, RUN_WORDS } from '../core/replay-counters.constants';
import type { ProofPart } from '../log/proof-log.type';
import { createCallNotes } from './create-call-notes';
import type { CallLogger, PartRecorder, PartRecorderInput } from './part-recorder.type';

const createPartRecorder = ({ core, boot, store }: PartRecorderInput): PartRecorder => {
  const raw: CallLogger = core.ccall.bind(core);
  const write = core.FS.writeFile.bind(core.FS);
  const ask = (what: number): number => Number(raw('WasmReplayGet', 'number', ['number'], [what]));
  const notes = createCallNotes({ core, raw, store, tickNow: () => ask(REPLAY.ticks) });
  const pauses: number[] = [];
  const state: Pick<ProofPart, 'startedAt' | 'setupCalls'> = { startedAt: null, setupCalls: 0 };

  core.ccall = (name, returns, types, args) => {
    const group = callGroupOf(name);
    if (group === 'memory') return notes.memory(name, returns, types, args);
    if (name === 'WasmSetPaused' && args[0] === 1) pauses.push(ask(REPLAY.ticks));
    return (UNLOGGED_GROUPS.has(group) ? raw : notes.call)(name, returns, types, args);
  };
  core.FS.writeFile = (path, data) => {
    notes.file(path, data);
    write(path, data);
  };

  return {
    start: () => {
      if (state.startedAt !== null) return;
      state.startedAt = ask(REPLAY.ticks);
      state.setupCalls = notes.calls.length;
    },
    isStarted: () => state.startedAt !== null,
    read: () => ({
      ...state, boot, blobs: [...store.blobs], calls: [...notes.calls], pauses: [...pauses], free: [],
      runs: readWords(core, ask(REPLAY.runs), ask(REPLAY.runCount) * RUN_WORDS),
      checks: readWords(core, ask(REPLAY.checks), ask(REPLAY.checkCount) * CHECK_WORDS),
    }),
  };
};

export { createPartRecorder };
