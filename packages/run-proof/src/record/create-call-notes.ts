/* @layer shared-run @kind logic */
import type { CallArg, ProofCall } from '../log/proof-log.type';
import { FIXED_TABLE_BYTES, FIXED_TABLE_OF } from './fixed-tables.constants';
import type { CallNotes, CallNotesInput } from './part-recorder.type';

const plainArg = (arg: unknown): CallArg => (typeof arg === 'number' || typeof arg === 'string' ? arg : null);

const createCallNotes = ({ core, raw, store, tickNow }: CallNotesInput): CallNotes => {
  const held = new Map<number, number>();
  const calls: ProofCall[] = [];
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
  const keep = (call: ProofCall): ProofCall => {
    calls.push(call);
    return call;
  };
  return {
    calls,
    call: (name, returns, types, args) => {
      const kept = keep({ tick: tickNow(), name, returns, types, args: args.map(plainArg), result: null, data: dataOf(types, args), fixed: fixedOf(name) });
      const result = raw(name, returns, types, args);
      kept.result = typeof result === 'number' ? result : null;
      return result;
    },
    memory: (name, returns, types, args) => {
      const result = raw(name, returns, types, args);
      if (name === 'malloc') held.set(Number(result), Number(args[0]));
      else held.delete(Number(args[0]));
      return result;
    },
    file: (path, data) => {
      const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data.slice();
      keep({ tick: tickNow(), name: 'writeFile', returns: null, types: ['string'], args: [path], result: null, data: [[1, store.idOf(bytes)]], fixed: [] });
    },
  };
};

export { createCallNotes };
