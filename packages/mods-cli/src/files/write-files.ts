/* @layer packages @kind logic */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const writeFiles = async (root: string, files: ReadonlyMap<string, string | Uint8Array>): Promise<void> => {
  for (const [name, content] of files) {
    const path = join(root, name);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, { flag: 'wx' });
  }
};

export { writeFiles };
