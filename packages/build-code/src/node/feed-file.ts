/* @layer packages @kind logic */
import type { Hash } from 'node:crypto';
import { join } from 'node:path';
import type { ByteRange } from '../challenge.type';
import type { ProgramFolder } from './node.type';
import { READ_BYTES } from './node.constants';

const feedFile = async (hash: Hash, { root, fs }: ProgramFolder, { file, from, to }: ByteRange): Promise<void> => {
  const buffer = Buffer.allocUnsafe(READ_BYTES);
  const handle = await fs.promises.open(join(root, file), 'r');
  try {
    for (let at = from; at < to;) {
      const { bytesRead } = await handle.read(buffer, 0, Math.min(buffer.length, to - at), at);
      if (bytesRead === 0) return;
      hash.update(buffer.subarray(0, bytesRead));
      at += bytesRead;
    }
  } finally {
    await handle.close();
  }
};

export { feedFile };
