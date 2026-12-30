/* @layer renderer-lib @kind logic */
import type { RunProof } from '@rotp/run-record';
import { log } from '@app/log-bus';
import { precompiledCore } from '../wasm-warmup';
import { liveProof } from './live-proof';
import { logSoFar } from './log-so-far';
import { proofLine } from './proof-line';
import { CORE_GLUE } from './race-proof.constants';
import { runCheckWorker } from './run-check-worker';

const checkRaceProof = async (): Promise<RunProof | null> => {
  const { current } = liveProof;
  if (current === null) return null;
  await liveProof.job;
  const proof = logSoFar();
  if (proof === null) return null;
  const answer = await runCheckWorker({ log: proof, assets: current.assets, glue: new URL(CORE_GLUE, window.location.href).href, core: await precompiledCore() });
  log.app(proofLine(answer), answer.ok && answer.result.state === 'confirmed' ? undefined : 'warn');
  if (!answer.ok) return { state: 'incomplete', first: null };
  const [first] = answer.result.findings;
  return { state: answer.result.state, first: first === undefined ? null : { kind: first.kind, part: first.part, from: first.from, to: first.to } };
};

export { checkRaceProof };
