/* @layer renderer-lib @kind logic */
import { createBlobStore, createPartRecorder } from '@rotp/run-proof';
import type { ProofLog } from '@rotp/run-proof';
import { liveSettingsNow } from '@rotp/game-core';
import { raceCode } from '@rotp/run-record';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { proofStore } from '@app/storage/proof-store';
import { appVersion } from '../run/app-version';
import { loadWasmBytes } from '../wasm-warmup/load-wasm-bytes';
import { bytesDigest } from './bytes-digest';
import { liveProof } from './live-proof';
import { followMarks } from './marks/follow-marks';
import { PROOF_SAVE_MS } from './race-proof.constants';
import type { ProofBootInput } from './race-proof.type';
import { saveProof } from './save-proof';

const completeHead = async (log: ProofLog, profileId: string, assets: Uint8Array): Promise<void> => {
  const before = await proofStore.load(profileId);
  if (before?.race === log.race) {
    log.parts = before.parts;
    log.seen = before.seen;
  }
  log.app = await appVersion();
  log.core = await bytesDigest(await loadWasmBytes());
  log.assets = await bytesDigest(assets.slice());
};

const beginProof = ({ module, assets, config, save, files }: ProofBootInput): void => {
  const { active } = useProfilesStore.getState();
  if (active?.race === undefined) return;
  const { id: profileId, race } = active;
  const store = createBlobStore([]);
  const boot = {
    config,
    save: save === null ? null : store.idOf(save),
    files: Object.entries(files).map(([path, bytes]): [string, number] => [path, store.idOf(bytes)]),
  };
  const log: ProofLog = { v: 2, race: raceCode(race), app: '', core: '', assets: '', parts: [], seen: [] };
  liveProof.current = {
    profileId, log, assets,
    recorder: createPartRecorder({ core: module, boot, store, own: { ...liveSettingsNow() } }),
    isArmed: race.items === 'original',
    mark: null,
    timers: [setInterval(() => { void saveProof(); }, PROOF_SAVE_MS), followMarks()],
  };
  liveProof.job = liveProof.job.then(() => completeHead(log, profileId, assets));
};

export { beginProof };
