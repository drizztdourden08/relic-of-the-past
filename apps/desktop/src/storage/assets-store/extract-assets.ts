/* @layer renderer-lib @kind logic */
import type { ExtractResult } from '../asset-files';
import { bakeRom } from './bake-rom';
import { queueRom } from './queue-rom';

const extractAssets = (romFile: string): Promise<ExtractResult> => queueRom(romFile, () => bakeRom(romFile));

export { extractAssets };
