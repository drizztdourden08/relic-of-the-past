/* @layer electron-main @kind logic */
import { isCatalogItemId } from '@drizztdourden08/brock-catalog/main';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { StoreDuplicateResult } from '@app/ipc';
import { basedOnOfPack, copyRefusal } from '@rotp/hub-contracts';
import { selectDuplicate } from '@rotp/packs';
import { recompileAllAssets } from '../assets/compile-rom-assets';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';
import { installedPacks, isInstalling } from './hookshop';
import { storeFiles } from './store-files';

const duplicateInstalled = async (itemId: string): Promise<StoreDuplicateResult> => {
  if (!isCatalogItemId(itemId)) throw new Error(mainText(msg('main:store.notHookshopItem')));
  const pack = (await installedPacks()).find((one) => one.itemId === itemId);
  if (!pack) throw new Error(mainText(msg('main:store.notInstalled')));
  if (isInstalling(itemId)) throw new Error(mainText(msg('main:store.installRunning')));
  const refusal = copyRefusal(pack.origin.license);
  if (refusal) throw new Error(mainText(refusal));

  const { name } = await selectDuplicate(pack.kind)(storeFiles, pack.installedName, basedOnOfPack(pack));
  if (pack.kind === 'language') await recompileAllAssets();
  logToRenderer('app', 'info', `[Hookshop] Duplicated ${pack.kind} "${pack.installedName}" as "${name}"`);
  return { kind: pack.kind, name };
};

export { duplicateInstalled };
