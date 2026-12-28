/* @layer bridge-wasm @kind logic */
import * as assetsStore from '../../storage/assets-store';
import { bootBuilderCore } from '../save-studio-build';
import { openPreview } from './open-preview';
import { previewSram } from './preview-sram';
import type { PreviewRequest, PreviewResult } from './sprite-preview.type';

const startSpritePreview = async (request: PreviewRequest): Promise<PreviewResult> => {
  const assets = await assetsStore.loadAssets(request.romFile).catch(() => null);
  if (!assets) return { ok: false, failure: 'no-assets' };
  const sram = previewSram();
  if (!sram) return { ok: false, failure: 'empty-file' };
  try {
    const core = await bootBuilderCore(new Uint8Array(assets), sram);
    const opened = await openPreview(core, request).catch((error: unknown) => {
      core.stop();
      throw error;
    });
    if (!opened.ok) core.stop();
    return opened;
  } catch (error) {
    return { ok: false, failure: 'core-failed', detail: error instanceof Error ? error.message : String(error) };
  }
};

export { startSpritePreview };
