/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { assets } from '@rotp/roms';
import { markAssetsBaked } from '@app/stores/game-assets-store';
import { readBakeInputs, storeAssetSet } from '../asset-files';
import type { AssetsResult, ExtractResult } from '../asset-files';
import { runExtractStep } from '../extraction-client';
import { platformFiles } from '../platform-files';
import { storePalacePictures } from '../sprites-store';
import { errorText } from '../localized-error';

const bakeRom = async (romFile: string): Promise<ExtractResult> => {
  try {
    const marks = await assets.rebuildMarks(platformFiles(), romFile);
    const inputs = await readBakeInputs(platformFiles(), romFile);
    if (!inputs) return { success: false, error: msg('errors:rom.notFound', { file: romFile }) };
    const { romBytes, supplementRoms, languages } = inputs;
    const result = await runExtractStep<'assets', AssetsResult>({
      step: 'assets', title: msg('data-manager:jobs.build-assets'), subject: romFile, romBytes, input: { supplementRoms, languages },
    });
    const stored = await storeAssetSet(platformFiles(), romFile, inputs.supplementRoms, result);
    await storePalacePictures(romFile);
    await assets.clearRebuildMarks(platformFiles(), romFile, marks);
    markAssetsBaked();
    return stored;
  } catch (err) {
    return { success: false, error: errorText(err) };
  }
};

export { bakeRom };
