/* @layer renderer-lib @kind logic */
import { listNamesPacks as listStoredPacks } from '@rotp/languages';
import type { NamePackSummary } from '@rotp/languages';
import { platformFiles } from '../platform-files';

const listNamesPacks = (): Promise<NamePackSummary[]> => listStoredPacks(platformFiles());

export { listNamesPacks };
