/* @layer renderer-lib @kind logic */
import type { MsuResult } from '@app/ipc/msu-contract';
import { installMsuTracks } from './install-msu-tracks';

const importMsuFile = (pack: string, file: File): Promise<MsuResult> =>
  installMsuTracks(pack, () => Promise.resolve({ file, name: file.name }));

export { importMsuFile };
