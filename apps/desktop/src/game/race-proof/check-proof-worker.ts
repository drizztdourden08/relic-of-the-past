/* @layer renderer-lib @kind logic */
import { checkProof } from '@rotp/run-proof';
import { makeWorkerCore } from './make-worker-core';
import { openModsWith } from './open-mods-with';
import type { ProofAnswer, ProofJob } from './race-proof.type';

const answer = async ({ log, here, setups, assets, rules, ...source }: ProofJob): Promise<ProofAnswer> => {
  Reflect.set(globalThis, 'window', {});
  try {
    return { ok: true, result: await checkProof({ log, here, setups, assets, openMods: openModsWith(rules), makeCore: () => makeWorkerCore(source), now: () => performance.now() }) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
};

self.onmessage = ({ data }: MessageEvent<ProofJob>): void => {
  void answer(data).then((result) => { self.postMessage(result); });
};
