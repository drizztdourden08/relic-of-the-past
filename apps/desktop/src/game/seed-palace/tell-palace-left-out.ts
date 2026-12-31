/* @layer renderer-lib @kind logic */
import { toast } from '@drizztdourden08/tessera/composites';
import { extraDungeonOn } from '@rotp/features';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { listSupplements } from '@app/storage/roms-store';
import { readSram } from '@app/storage/saves-store';
import { hasPalaceProgress } from './has-palace-progress';
import type { PalaceSettings } from './palace-here.type';
import { FILE_FILES_MISSING, PALACE_TOAST_ID } from './seed-palace.constants';

const tellPalaceLeftOut = async (profileId: string, settings: PalaceSettings): Promise<void> => {
  toast.dismiss(PALACE_TOAST_ID);
  if ((await listSupplements()).length > 0) return;
  if (!extraDungeonOn(settings) && !hasPalaceProgress(await readSram(profileId))) return;
  const message = textOf(FILE_FILES_MISSING);
  log.app(message, 'warn');
  toast({ id: PALACE_TOAST_ID, message, variant: 'warning', duration: 0 });
};

export { tellPalaceLeftOut };
