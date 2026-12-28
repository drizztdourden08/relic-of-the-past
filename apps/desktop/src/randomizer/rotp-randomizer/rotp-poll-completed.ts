/* @layer renderer-app @kind logic */
import { getModule } from '@rotp/game-core';
import { getSessionState } from '@app/game/randomizer-client/session-store/get-session-state';
import { spotsInSave } from '@app/game/randomizer-client/spots-in-save';
import { getCompletedChecks, pollRoomFlags } from '@app/game/tracker';
import { pollSync } from './poll-sync';

const rotpPollCompleted = (): ReadonlySet<string> => {
  if (!pollSync.rebaselinePending) return getCompletedChecks();
  pollSync.rebaselinePending = false;
  pollRoomFlags();
  const core = getModule();
  const { placement } = getSessionState();
  if (core === null || placement === null) return getCompletedChecks();
  return new Set<string>([...getCompletedChecks(), ...spotsInSave(core, placement)]);
};

export { rotpPollCompleted };
