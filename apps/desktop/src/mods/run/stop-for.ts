/* @layer renderer-app @kind logic */
import type { ModStop } from '@app/stores/mods-store';
import { noteStop } from './note-stop';
import { stopMod } from './stop-mod';

const stopFor = (modId: string, stop: ModStop): void => {
  stopMod(modId);
  noteStop(modId, stop);
};

export { stopFor };
