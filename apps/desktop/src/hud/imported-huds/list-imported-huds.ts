/* @layer renderer-lib @kind logic */
import { listHudPacks } from '@rotp/packs';
import type { InstalledHudPack } from '@rotp/packs';
import { showsPack } from '@app/mods/content/shows-pack';
import { platformFiles } from '@app/storage/platform-files';

const listImportedHuds = async (): Promise<InstalledHudPack[]> => (await listHudPacks(platformFiles())).filter(({ summary }) => showsPack(summary.id));

export { listImportedHuds };
