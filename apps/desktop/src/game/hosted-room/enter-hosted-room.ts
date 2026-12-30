/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { startSession } from '@drizztdourden08/brock-randomizer/renderer';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import { rotpCoreSignal } from '@app/randomizer/rotp-randomizer/rotp-core-signal';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { setPendingBoot } from '../randomizer-client/session-store/set-pending-boot';
import { LIVE_CORE } from './hosted-room.constants';

const enterHostedRoom = (slotName: string): void => {
  const { active } = useProfilesStore.getState();
  if (active?.randomizer === undefined) return;
  onlineSlotName.current = slotName;
  if (getSessionState().session !== null) return;
  const pending = { profileId: active.id, mode: 'online' as const, config: active.randomizer };
  if (LIVE_CORE.has(rotpCoreSignal.state().status)) void startSession(pending);
  else setPendingBoot(pending);
};

export { enterHostedRoom };
