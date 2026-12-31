/* @layer renderer-app @kind logic */
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import type { ClientEvent } from '@drizztdourden08/brock-randomizer/archipelago';
import { subscribeGameState } from '@rotp/game-core';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import type { RoomTrouble } from './follow-room-trouble.type';
import { isSeedMissing } from './is-seed-missing';
import { SEED_WAIT_MS } from './room-seed.constants';

const followRoomTrouble = ({ onRefused, onNoSeed }: RoomTrouble): (() => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const hear = (event: ClientEvent): void => {
    if (event.type !== 'notice' || event.notice.kind !== 'connection') return;
    const { notice } = event;
    queueMicrotask(() => {
      if (getSessionState().session?.status === 'error') onRefused(notice);
    });
  };
  const stopEvents = onlineEvents.add(hear);
  const stopGame = subscribeGameState(({ status }) => {
    clearTimeout(timer);
    if (status !== 'running') return;
    timer = setTimeout(() => {
      if (isSeedMissing() && getSessionState().session !== null) onNoSeed();
    }, SEED_WAIT_MS);
  });
  return () => {
    clearTimeout(timer);
    stopEvents();
    stopGame();
  };
};

export { followRoomTrouble };
