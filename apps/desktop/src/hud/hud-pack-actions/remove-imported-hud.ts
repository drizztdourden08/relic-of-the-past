/* @layer renderer-lib @kind logic */
import { removeHudPack, repointHudLayout } from '@rotp/packs';
import type { InstalledHudPack } from '@rotp/packs';
import { platformFiles } from '@app/storage/platform-files';
import { listProfiles } from '@app/storage/profile-store';
import { afterHudRemoved } from './after-hud-removed';

const removeImportedHud = async (hud: InstalledHudPack): Promise<void> => {
  const { id, layoutId } = hud.summary;
  const files = platformFiles();
  const profiles = await listProfiles();
  await Promise.all(profiles.map((profile) => repointHudLayout(files, profile.id, layoutId, null)));
  await removeHudPack(files, id);
  await afterHudRemoved(hud);
};

export { removeImportedHud };
