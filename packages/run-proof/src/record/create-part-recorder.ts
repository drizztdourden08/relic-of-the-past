/* @layer shared-run @kind logic */
import { callGroupOf } from '../calls/call-group-of';
import { readWords } from '../core/read-words';
import { CHECK_WORDS, REPLAY, RUN_WORDS } from '../core/replay-counters.constants';
import type { CallArg, ProofCall, ProofPart } from '../log/proof-log.type';
import { FIXED_TABLE_BYTES, FIXED_TABLE_OF } from './fixed-tables.constants';
import type { CallLogger, PartRecorder, PartRecorderInput } from './part-recorder.type';

const plainArg = (arg: unknown): CallArg => (typeof arg === 'number' || typeof arg === 'string' ? arg : null);

const createPartRecorder = ({ core, boot, store }: PartRecorderInput): PartRecorder => {
  const raw: CallLogger = core.ccall.bind(core);
  const ask = (what: number): number => Number(raw('WasmReplayGet', 'number', ['number'], [what]));
  const held = new Map<number, number>();
  const calls: ProofCall[] = [];
  const pauses: number[] = [];
  const state: Pick<ProofPart, 'startedAt' | 'setupCalls'> = { startedAt: null, setupCalls: 0 };

  const heapBlob = (at: number, length: number): number => store.idOf(core.HEAPU8.slice(at, at + length));
  const dataOf = (types: string[], args: unknown[]): ProofCall['data'] => args.flatMap((arg, at): ProofCall['data'] => {
    if (types[at] === 'array') return [[at, store.idOf(Uint8Array.from(arg as ArrayLike<number>))]];
    const length = typeof arg === 'number' ? held.get(arg) : undefined;
    return length === undefined ? [] : [[at, heapBlob(Number(arg), length)]];
  });
  const fixedOf = (name: string): ProofCall['fixed'] => {
    const table = FIXED_TABLE_OF.get(name);
    if (table === undefined) return [];
    const at = Number(raw(table, 'number', [], []));
    return [[at, heapBlob(at, FIXED_TABLE_BYTES)]];
  };
  const note = (name: string, returns: string | null, types: string[], args: unknown[]): ProofCall => {
    const call = { tick: ask(REPLAY.ticks), name, returns, types, args: args.map(plainArg), result: null, data: dataOf(types, args), fixed: fixedOf(name) };
    calls.push(call);
    return call;
  };
  const memory: CallLogger = (name, returns, types, args) => {
    const result = raw(name, returns, types, args);
    if (name === 'malloc') held.set(Number(result), Number(args[0]));
    else held.delete(Number(args[0]));
    return result;
  };

  core.ccall = (name, returns, types, args) => {
    const group = callGroupOf(name);
    if (group === 'memory') return memory(name, returns, types, args);
    if (name === 'WasmSetPaused' && args[0] === 1) pauses.push(ask(REPLAY.ticks));
    if (group === 'read' || group === 'pad' || group === 'quiet') return raw(name, returns, types, args);
    const call = note(name, returns, types, args);
    const result = raw(name, returns, types, args);
    call.result = typeof result === 'number' ? result : null;
    return result;
  };
  const write = core.FS.writeFile.bind(core.FS);
  core.FS.writeFile = (path, data) => {
    const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    calls.push({ tick: ask(REPLAY.ticks), name: 'writeFile', returns: null, types: ['string'], args: [path], result: null, data: [[1, store.idOf(bytes.slice())]], fixed: [] });
    write(path, data);
  };

  return {
    start: () => {
      if (state.startedAt !== null) return;
      state.startedAt = ask(REPLAY.ticks);
      state.setupCalls = calls.length;
    },
    isStarted: () => state.startedAt !== null,
    read: () => ({
      boot, blobs: [...store.blobs], calls: [...calls], pauses: [...pauses], free: [], ...state,
      runs: readWords(core, ask(REPLAY.runs), ask(REPLAY.runCount) * RUN_WORDS),
      checks: readWords(core, ask(REPLAY.checks), ask(REPLAY.checkCount) * CHECK_WORDS),
    }),
  };
};

export { createPartRecorder };
