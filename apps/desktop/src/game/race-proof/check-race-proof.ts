/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { raceCode } from '@rotp/run-record';
import type { RunProof } from '@rotp/run-record';
import { log } from '@app/log-bus';
import { ruleEngine } from '@app/mods/rules/rule-engine';
import { loadWasmBytes } from '../wasm-warmup/load-wasm-bytes';
import { precompiledCore } from '../wasm-warmup';
import { bytesDigest } from './bytes-digest';
import { liveProof } from './live-proof';
import { logSoFar } from './log-so-far';
import { proofLine } from './proof-line';
import { proofOfResult } from './proof-of-result';
import { CORE_GLUE } from './race-proof.constants';
import { setupsOfLog } from './race-setup-link/setups-of-log';
import { runCheckWorker } from './run-check-worker';

const checkRaceProof = async (): Promise<RunProof | null> => {
  const { current } = liveProof;
  const profile = useProfilesStore.getState().profiles.find(({ id }) => id === current?.profileId);
  if (current === null || profile?.race === undefined) return null;
  await liveProof.job;
  const proof = logSoFar();
  if (proof === null) return null;
  const { assets } = current;
  const setups = await setupsOfLog(proof, { profile, assets, core: await loadWasmBytes() });
  const here = { race: raceCode(profile.race), core: await bytesDigest(await loadWasmBytes()), assets: await bytesDigest(assets.slice()) };
  const rules = proof.parts.some(({ mods }) => mods !== undefined) ? await ruleEngine() : null;
  const answer = await runCheckWorker({ rules, log: proof, here, setups, assets, glue: new URL(CORE_GLUE, window.location.href).href, core: await precompiledCore() });
  log.app(proofLine(answer), answer.ok && answer.result.state === 'confirmed' ? undefined : 'warn');
  return proofOfResult(answer);
};

export { checkRaceProof };
