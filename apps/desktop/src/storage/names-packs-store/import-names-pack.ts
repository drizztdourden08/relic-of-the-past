/* @layer renderer-lib @kind logic */
import { importNamesPack as importStoredPack } from '@rotp/languages';
import { platformFiles } from '../platform-files';

const importNamesPack = (bytes: Uint8Array): Promise<{ id: string }> => importStoredPack(platformFiles(), bytes);

export { importNamesPack };
