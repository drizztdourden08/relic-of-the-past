/* @layer renderer-lib @kind logic */
import { listNamesPacks as listStoredPacks } from '@rotp/languages';
import type { NamePackSummary } from '@rotp/languages';
import { isModPack } from '@rotp/mods';
import { platformFiles } from '../platform-files';

const listNamesPacks = async (): Promise<NamePackSummary[]> => (await listStoredPacks(platformFiles())).filter(({ id }) => !isModPack(id));

export { listNamesPacks };
