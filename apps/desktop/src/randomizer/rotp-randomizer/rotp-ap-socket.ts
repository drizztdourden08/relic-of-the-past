/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { roomSocketFor } from '@app/home-link';
import { watchRaceRoom } from '@app/game/race-room/watch-race-room';
import { watchServerItems } from '@app/game/randomizer-client/server-gifts';
import { watchRoomHints } from '@app/game/told';

const rotpApSocket = (url: string): ArchipelagoSocket => {
  const socket = roomSocketFor(useProfilesStore.getState().active?.raceLobby ?? null)(url);
  const watch = watchServerItems();
  const hearHints = watchRoomHints(socket.send);
  const watchRace = watchRaceRoom(socket.send);
  return {
    ...socket,
    onMessage: (listener) => socket.onMessage((text) => {
      watch(text);
      hearHints(text);
      watchRace?.(text);
      listener(text);
    }),
  };
};

export { rotpApSocket };
