/* @layer renderer-lib @kind logic */
import { getNamesPack } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { platformFiles } from '../platform-files';

const readNamesPack = (id: string): Promise<NamePack | null> => getNamesPack(platformFiles(), id);

export { readNamesPack };
