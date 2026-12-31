/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import { probeSlotData } from '@app/boot/launch-connect/probe-slot-data';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { ROOM_REFUSED_TOAST_ID } from './room-refuses-start.constants';

/** An online game has its seed only from the room, so without the room the game must not start. */
const roomRefusesStart = async ({ mode, serverUrl, slotName, password }: NonNullable<Profile['randomizer']>): Promise<boolean> => {
  toast.dismiss(ROOM_REFUSED_TOAST_ID);
  if (mode !== 'online') return false;
  const probe = await probeSlotData({ url: serverUrl ?? '', slot: slotName ?? DEFAULT_SLOT_NAME, password: password ?? null });
  if (probe.ok) return false;
  const reason = textOf(probe.why ?? msg('views-game-session:toast.roomSilent'));
  log.error(`The online game did not start: ${probe.error}`);
  toast({ id: ROOM_REFUSED_TOAST_ID, message: textOf(msg('views-game-session:toast.notStarted', { reason })), variant: 'danger', duration: 0 });
  return true;
};

export { roomRefusesStart };
