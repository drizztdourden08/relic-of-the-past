/* @layer renderer-app @kind logic */
import { isModPack } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';

const showsPack = (packId: string): boolean => !isModPack(packId) || useModsStore.getState().packsOn.includes(packId);

export { showsPack };
