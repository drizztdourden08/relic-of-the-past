/* @layer packages @kind logic */
import type { ModFiles } from '../read/read-mod.type';
import { MODS_DIR } from '../read/read-mod.constants';

const filesIn = (id: string, files: ReadonlyMap<string, Uint8Array>): ModFiles => {
  const root = `${MODS_DIR}/${id}/`;
  const at = (path: string): Uint8Array | undefined => (path.startsWith(root) ? files.get(path.slice(root.length)) : undefined);
  return {
    exists: (path) => Promise.resolve(at(path) !== undefined),
    readBytes: (path) => Promise.resolve(at(path) ?? null),
    readText: (path) => {
      const bytes = at(path);
      return Promise.resolve(bytes === undefined ? null : new TextDecoder().decode(bytes));
    },
  };
};

export { filesIn };
