/* @layer renderer-app @kind logic */
import { listMods } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import { useModsStore } from '@app/stores/mods-store';

const readMods = async (): Promise<void> => {
  const found = await listMods(platformFiles());
  useModsStore.setState({ found, read: true });
};

export { readMods };
