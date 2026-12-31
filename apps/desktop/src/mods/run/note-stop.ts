/* @layer renderer-app @kind logic */
import { useModsStore } from '@app/stores/mods-store';
import type { ModStop } from '@app/stores/mods-store';

const noteStop = (modId: string, stop: ModStop): void => {
  useModsStore.setState(({ stops }) => ({ stops: { ...stops, [modId]: stop } }));
};

export { noteStop };
