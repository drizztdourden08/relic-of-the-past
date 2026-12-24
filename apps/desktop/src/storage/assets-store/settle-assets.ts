/* @layer renderer-lib @kind logic */
import type { ExtractResult } from '../asset-files';
import { bakeRom } from './bake-rom';
import { checkAssets } from './check-assets';
import { checkAssetsStale } from './check-assets-stale';
import { queueRom } from './queue-rom';

const settleAssets = (romFile: string): Promise<ExtractResult> => queueRom(romFile, async () => {
  const current = await checkAssets(romFile) && !(await checkAssetsStale(romFile));
  return current ? { success: true } : bakeRom(romFile);
});

export { settleAssets };
