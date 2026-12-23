/* @layer electron-main @kind logic */
import { isCatalogItemId } from '@drizztdourden08/brock-catalog/main';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { StoreDuplicateResult } from '@app/ipc';
import type { BasedOn } from '@rotp/game-data';
import type { InstalledPack } from '@rotp/hub-contracts';
import { selectDuplicate } from '@rotp/packs';
import { recompileAllAssets } from '../assets/compile-rom-assets';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';
import { copyRefusalText } from './copy-refusal-text';
import { installedPacks, isInstalling } from './hookshop';
import { orPackError } from './or-pack-error';
import { storeFiles } from './store-files';

const basedOnOf = (pack: InstalledPack): BasedOn => {
  const { itemId, semver, origin } = pack;
  return { itemId, name: origin.name, author: origin.author.displayName, license: origin.license, semver };
};

const duplicateInstalled = async (itemId: string): Promise<StoreDuplicateResult> => {
  if (!isCatalogItemId(itemId)) throw new Error(mainText(msg('main:store.notHookshopItem')));
  const pack = (await installedPacks()).find((one) => one.itemId === itemId);
  if (!pack) throw new Error(mainText(msg('main:store.notInstalled')));
  if (isInstalling(itemId)) throw new Error(mainText(msg('main:store.installRunning')));
  const refusal = copyRefusalText(pack.origin.license);
  if (refusal) throw new Error(refusal);

  const { name } = await orPackError(
    msg('main:store.duplicateFailed', { name: pack.origin.name }),
    () => selectDuplicate(pack.kind)(storeFiles, pack.installedName, basedOnOf(pack)),
  );
  if (pack.kind === 'language') await recompileAllAssets();
  logToRenderer('app', 'info', `[Hookshop] Duplicated ${pack.kind} "${pack.installedName}" as "${name}"`);
  return { kind: pack.kind, name };
};

export { duplicateInstalled };
