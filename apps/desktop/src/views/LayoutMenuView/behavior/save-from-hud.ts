/* @layer renderer-hud @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { getProfileId, saveHostMenu } from '@rotp/game-core';
import { isSeedMissing } from '@app/game/room-seed/is-seed-missing';
import { queueSramWrite } from '@app/game/sram-sync/queue-sram-write';
import { readCoreSram } from '@app/game/sram-sync/read-core-sram';
import { textOf } from '@app/shell/text-bridge';
import { writeSramChecked } from '@app/storage/sram-backups/write-sram-checked';

let saving = false;

const saveFromHud = async (): Promise<void> => {
  if (saving) return;
  saving = true;
  let saved = false;
  try {
    const profile = getProfileId();
    if (profile && !isSeedMissing() && saveHostMenu()) {
      const image = readCoreSram();
      if (image) saved = await queueSramWrite(() => writeSramChecked(profile, image));
    }
  } finally {
    saving = false;
    toast({
      message: textOf(saved ? msg('hud:save.done') : msg('hud:save.failed')),
      variant: saved ? 'success' : 'danger',
    });
  }
};

export { saveFromHud };
