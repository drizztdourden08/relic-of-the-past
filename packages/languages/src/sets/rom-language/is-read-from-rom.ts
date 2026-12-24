/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readPayloadMeta } from '../pack/read-payload-meta';
import { readSetMeta } from '../read/read-set-meta';

const hasRomOrigin = async (files: FileStore, id: string): Promise<boolean> =>
  (await readSetMeta(files, id))?.origin === 'rom';

const holdsOwnRomPayload = async (files: FileStore, id: string): Promise<boolean> =>
  (await readPayloadMeta(files, id))?.code === id;

const isReadFromRom = async (files: FileStore, id: string): Promise<boolean> =>
  await hasRomOrigin(files, id) && await holdsOwnRomPayload(files, id);

export { isReadFromRom };
