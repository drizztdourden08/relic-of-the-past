/* @layer packages @kind logic */
import { join } from 'node:path';
import type { BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ProgramFolder } from './node.type';

const readRange = async ({ root, fs }: ProgramFolder, { file, offset, length }: BuildRange): Promise<Uint8Array> => {
  const bytes = new Uint8Array(length);
  const handle = await fs.promises.open(join(root, file), 'r');
  try {
    let read = 0;
    while (read < length) {
      const { bytesRead } = await handle.read(bytes, read, length - read, offset + read);
      if (bytesRead === 0) return bytes.subarray(0, read);
      read += bytesRead;
    }
    return bytes;
  } finally {
    await handle.close();
  }
};

export { readRange };
