/* @layer renderer-hud @kind logic */
import { nameTableCache } from './name-table-cache';

const forgetNameTables = (): void => {
  nameTableCache.textByProfile.clear();
  nameTableCache.namesByText.clear();
};

export { forgetNameTables };
