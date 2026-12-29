/* @layer packages @kind logic */
import type { Hash } from 'node:crypto';
import { join } from 'node:path';
import type { ProgramFolder } from './node.type';
import { READ_BYTES } from './node.constants';

const feedFile = async (hash: Hash, { root, fs }: ProgramFolder, file: string): Promise<void> => {
  const buffer = Buffer.allocUnsafe(READ_BYTES);
  const handle = await fs.promises.open(join(root, file), 'r');
  try {
    for (let at = 0; ;) {
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, at);
      if (bytesRead === 0) return;
      hash.update(buffer.subarray(0, bytesRead));
      at += bytesRead;
    }
  } finally {
    await handle.close();
  }
};

export { feedFile };
