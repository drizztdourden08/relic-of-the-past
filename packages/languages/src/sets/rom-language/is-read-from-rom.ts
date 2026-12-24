/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readPayloadMeta } from '../pack/read-payload-meta';
import { readSetMeta } from '../read/read-set-meta';

// An imported pack can also carry the origin 'rom', but only a set read from a ROM here has a payload.
const isReadFromRom = async (files: FileStore, id: string): Promise<boolean> =>
  (await readSetMeta(files, id))?.origin === 'rom' && (await readPayloadMeta(files, id))?.code === id;

export { isReadFromRom };
