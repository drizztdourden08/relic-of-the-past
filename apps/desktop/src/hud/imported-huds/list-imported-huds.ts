/* @layer renderer-lib @kind logic */
import { listHudPacks } from '@rotp/packs';
import type { InstalledHudPack } from '@rotp/packs';
import { platformFiles } from '@app/storage/platform-files';

const listImportedHuds = (): Promise<InstalledHudPack[]> => listHudPacks(platformFiles());

export { listImportedHuds };
