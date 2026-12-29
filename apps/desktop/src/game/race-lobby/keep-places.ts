/* @layer renderer-lib @kind logic */
import { membersOver } from '@rotp/race-lobby';
import type { RaceLobbyState } from '@rotp/race-lobby';
import { FULL_REASON } from './race-lobby.constants';
import type { LiveLink } from './race-lobby.type';

const keepPlaces = ({ isHost, status, members, phase }: RaceLobbyState, { session, places }: LiveLink): void => {
  if (!isHost || status !== 'joined' || phase === 'finished') return;
  for (const member of membersOver(members, places)) session?.host.removeMember(member, FULL_REASON);
};

export { keepPlaces };
