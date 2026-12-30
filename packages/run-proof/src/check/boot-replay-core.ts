/* @layer shared-run @kind logic */
import { callCore } from '../core/call-core';
import type { ProofCore } from '../core/proof-core.type';
import { ASSETS_FILE, CONFIG_FILE, SAVE_FILE, SAVE_FOLDER } from './core-files.constants';
import type { ReplayInput } from './replay-part.type';

const bootReplayCore = async ({ part, makeCore, assets }: ReplayInput): Promise<ProofCore> => {
  const core = await makeCore();
  const { blobs, boot: { config, save, files } } = part;
  core.FS.writeFile(ASSETS_FILE, assets);
  core.FS.writeFile(CONFIG_FILE, config);
  core.FS.mkdir(SAVE_FOLDER);
  const saved = save === null ? undefined : blobs[save];
  if (saved !== undefined) core.FS.writeFile(SAVE_FILE, saved);
  files.forEach(([path, blob]) => { core.FS.writeFile(path, blobs[blob] ?? new Uint8Array()); });
  callCore(core, 'WasmReplayInit');
  return core;
};

export { bootReplayCore };
