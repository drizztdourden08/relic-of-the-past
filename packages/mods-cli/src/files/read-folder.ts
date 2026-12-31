/* @layer packages @kind logic */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isLeftOut } from '@rotp/mods';

const readFolder = async (root: string, inside = ''): Promise<Map<string, Uint8Array>> => {
  const files = new Map<string, Uint8Array>();
  const entries = await readdir(join(root, inside), { withFileTypes: true });
  for (const entry of entries.sort((one, other) => (one.name < other.name ? -1 : 1))) {
    const path = inside === '' ? entry.name : `${inside}/${entry.name}`;
    if (isLeftOut(entry.isDirectory() ? `${path}/` : path)) continue;
    if (entry.isDirectory()) for (const [name, bytes] of await readFolder(root, path)) files.set(name, bytes);
    else if (entry.isFile()) files.set(path, new Uint8Array(await readFile(join(root, path))));
  }
  return files;
};

export { readFolder };
