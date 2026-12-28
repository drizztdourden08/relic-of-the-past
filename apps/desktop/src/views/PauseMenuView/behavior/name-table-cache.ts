/* @layer renderer-hud @kind logic */
import type { SetPauseNames } from '../PauseMenuView.type';
import type { ProfileText } from './load-name-table.type';

const nameTableCache = {
  textByProfile: new Map<string, Promise<ProfileText | null>>(),
  namesByText: new Map<string, Promise<SetPauseNames | null>>(),
};

export { nameTableCache };
