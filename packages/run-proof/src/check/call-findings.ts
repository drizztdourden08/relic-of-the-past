/* @layer shared-run @kind logic */
import { callGroupOf } from '../calls/call-group-of';
import type { ProofCall, ProofPart } from '../log/proof-log.type';
import { frameOfTick } from './frame-of-tick';
import type { ProofFinding } from './proof-result.type';

const slotOf = ({ name, args }: ProofCall): string => (args.length > 1 ? `${name} ${String(args[0])}` : name);

const valueOf = ({ args, data }: ProofCall, free: number): string =>
  JSON.stringify([args.map((arg, at) => (at === args.length - 1 && typeof arg === 'number' ? arg & ~free : arg)), data]);

const callFindings = (part: ProofPart, index: number): ProofFinding[] => {
  const last = new Map<string, string>();
  const free = new Map(part.free);
  const setup = part.startedAt === null ? Infinity : part.setupCalls;
  return part.calls.flatMap((call, order): ProofFinding[] => {
    const group = callGroupOf(call.name);
    const frame = frameOfTick(part.runs, call.tick);
    const at = { part: index, from: frame, to: frame };
    if (group === 'never') return order >= setup ? [{ ...at, kind: 'forbidden', detail: call.name }] : [];
    if (group !== 'setup') return [];
    const slot = slotOf(call);
    const before = last.get(slot);
    const value = valueOf(call, free.get(slot) ?? 0);
    last.set(slot, value);
    return order >= setup && before !== value ? [{ ...at, kind: 'settings', detail: slot }] : [];
  });
};

export { callFindings };
