/* @layer shared-run @kind logic */
import type { SortedCall } from '../calls/call-group.type';
import { callGroupOf } from '../calls/call-group-of';
import { createBlobStore } from '../log/create-blob-store';
import type { ProofPart } from '../log/proof-log.type';
import { createCallReader } from '../setup/create-call-reader';
import type { RaceSetupCalls } from '../setup/race-setup-calls.type';
import { frameOfTick } from './frame-of-tick';
import type { ProofFinding } from './proof-result.type';

const callFindings = (part: ProofPart, index: number, setup: RaceSetupCalls | null): ProofFinding[] => {
  const reader = createCallReader(setup?.free ?? [], createBlobStore([]));
  const last = new Map<string, string>();
  const isForbidden = (group: SortedCall): boolean => group === 'never' || (group === 'grant' && setup !== null);
  const first = part.startedAt === null ? Infinity : part.setupCalls;
  return part.calls.flatMap((call, order): ProofFinding[] => {
    const group = callGroupOf(call.name);
    const isLate = order >= first;
    const frame = isLate ? frameOfTick(part.runs, call.tick) : 0;
    const at = { part: index, from: frame, to: frame };
    if (isForbidden(group)) return isLate ? [{ ...at, kind: 'forbidden', detail: call.name }] : [];
    if (group !== 'setup') return [];
    const slot = reader.slotOf(call);
    const before = last.get(slot);
    const value = reader.valueOf(call, part.blobs);
    last.set(slot, value);
    return isLate && before !== value ? [{ ...at, kind: 'settings', detail: slot }] : [];
  });
};

export { callFindings };
