/* @layer shared-storage @kind logic */
import { SUPPLEMENT_IDS, isCurrentBakeVersion } from '@rotp/asset-extraction';
import type { AssetSourceId } from '@rotp/asset-extraction';
import type { FileStore } from '@drizztdourden08/brock-core';
import { sidecarPath } from './sidecar-path';
import { supplementRomFile } from './supplement-rom-file';

const lostSupplements = async (files: FileStore, romFile: string): Promise<AssetSourceId[]> => {
  const lost: AssetSourceId[] = [];
  for (const id of SUPPLEMENT_IDS) {
    if (await supplementRomFile(files, id)) continue;
    const kept = await files.readBytes(sidecarPath(romFile, id));
    if (kept && kept.byteLength > 0 && !isCurrentBakeVersion(kept)) lost.push(id);
  }
  return lost;
};

export { lostSupplements };
