/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { saveKeptSets } from '@app/language-editor/behavior/persistence/save-kept-sets';
import { textOf } from '@app/shell/text-bridge';
import * as assetsStore from '@app/storage/assets-store';
import { renewRomLanguages } from '@app/storage/languages-store';

const ensureProfileAssets = async (romFile: string): Promise<ArrayBuffer | null> => {
  const unsaved = await saveKeptSets();
  await renewRomLanguages();
  const settled = await assetsStore.settleAssets(romFile);
  const reason = settled.success ? unsaved : textOf(settled.error ?? '');
  if (reason !== null) log.error(`The newest text for ${romFile} could not be used: ${reason}`);

  const buffer = await assetsStore.loadAssets(romFile);
  if (!buffer) {
    log.error('Failed to load assets after extraction');
    return null;
  }
  if (reason !== null) {
    toast({ message: textOf(msg('views-game-session:toast.oldText', { reason })), variant: 'danger', duration: 0 });
  }
  if (await assetsStore.isCartridgeLost(romFile)) {
    toast({ message: textOf(msg('views-game-session:toast.cartridgeGone')), variant: 'warning', duration: 0 });
  }
  log.app(`Loaded assets (${(buffer.byteLength / 1024).toFixed(0)} KB)`);
  return buffer;
};

export { ensureProfileAssets };
