/* @layer renderer-app @kind logic */
import { asksMore, earlierMod } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { useModsStore } from '@app/stores/mods-store';
import { askForRmod } from './ask-for-rmod';
import { putInPlace } from './put-in-place';

const goBackMod = async (id: string, version: string): Promise<void> => {
  const opened = await earlierMod(platformFiles(), id, version);
  if (asksMore(opened.mod.manifest, useModsStore.getState().about[id])) await askForRmod(opened);
  else await putInPlace(opened);
};

export { goBackMod };
