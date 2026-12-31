/* @layer electron-main @kind logic */
import { handle } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { fetchForMod } from '../mods/fetch-for-mod';

const modsHandlers: HandlerGroup = {
  id: 'mods',
  register: () => {
    handle('mods:fetch', (_event, modId, request) => fetchForMod(modId, request));
  },
};

export { modsHandlers };
