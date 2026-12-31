/* @layer renderer-app @kind logic */
import type { ModContent } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';

const setPacksOn = (contents: readonly ModContent[]): void => {
  const packsOn = contents.flatMap(({ packs }) => packs.map(({ id }) => id));
  if (packsOn.join() !== useModsStore.getState().packsOn.join()) useModsStore.setState({ packsOn });
};

export { setPacksOn };
