/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { followRoomTrouble, ROOM_SILENT } from '@app/game/room-seed';
import { NOT_STARTED_TOAST_ID } from '@app/game/start-check/start-check.constants';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { useRoomReasonStore } from '@app/stores/room-reason-store';
import { localizeNotice } from '@app/views/CheckToasts/behavior/localize-notice';

const tellStopped = (reason: string): void => {
  const { active } = useProfilesStore.getState();
  if (active !== null) useRoomReasonStore.getState().setReason(active.id, reason);
  log.error(`The game stopped: ${reason}`);
  toast({ id: NOT_STARTED_TOAST_ID, message: textOf(msg('views-game-session:roomSeed.stopped', { reason })), variant: 'danger', duration: 0 });
};

const useRoomTrouble = (stop: () => Promise<void>): void => {
  useEffect(() => {
    const stopFor = (reason: string): void => {
      void stop().then(() => tellStopped(reason));
    };
    return followRoomTrouble({
      onRefused: (notice) => stopFor(localizeNotice(notice, { text: textOf, streaming: false }).text),
      onNoSeed: () => stopFor(textOf(ROOM_SILENT)),
    });
  }, [stop]);
};

export { useRoomTrouble };
