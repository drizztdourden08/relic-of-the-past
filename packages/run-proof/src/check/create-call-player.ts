/* @layer shared-run @kind logic */
import type { ProofCore } from '../core/proof-core.type';
import type { ProofPart } from '../log/proof-log.type';
import { repeatCall } from './repeat-call';

interface CallPlayer {
  upTo: (tick: number) => void;
  nextTick: () => number;
}

const createCallPlayer = (core: ProofCore, { calls, blobs }: ProofPart): CallPlayer => {
  let next = 0;
  const nextTick = (): number => calls[next]?.tick ?? Infinity;
  const upTo = (tick: number): void => {
    for (let call = calls[next]; call !== undefined && call.tick <= tick; call = calls[next]) {
      repeatCall(core, call, blobs);
      next += 1;
    }
  };
  return { upTo, nextTick };
};

export { createCallPlayer };
