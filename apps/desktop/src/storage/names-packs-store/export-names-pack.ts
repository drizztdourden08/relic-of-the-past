/* @layer renderer-lib @kind logic */
import { exportNamesPack as exportStoredPack } from '@rotp/languages';
import { platformFiles } from '../platform-files';

const exportNamesPack = (id: string): Promise<Uint8Array> => exportStoredPack(platformFiles(), id);

export { exportNamesPack };
