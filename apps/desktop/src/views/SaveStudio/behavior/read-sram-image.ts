/* @layer renderer-components @kind logic */
import { readSram } from '@app/storage/saves-store';

const readSramImage = async (profileId: string): Promise<Uint8Array | null> => {
  const buffer = await readSram(profileId);
  return buffer === null ? null : new Uint8Array(buffer);
};

export { readSramImage };
