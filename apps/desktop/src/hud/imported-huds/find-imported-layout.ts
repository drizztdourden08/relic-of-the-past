/* @layer renderer-lib @kind logic */
import { getHudPack, hudPackIdOfLayout } from '@rotp/packs';
import type { HudLayout } from '@rotp/hud';
import { showsPack } from '@app/mods/content/shows-pack';
import { platformFiles } from '@app/storage/platform-files';

const findImportedLayout = async (layoutId: string): Promise<HudLayout | null> => {
  const packId = hudPackIdOfLayout(layoutId);
  if (packId === null || !showsPack(packId)) return null;
  return (await getHudPack(platformFiles(), packId))?.layout ?? null;
};

export { findImportedLayout };
