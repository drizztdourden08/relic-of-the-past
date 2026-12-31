/* @layer renderer-app @kind logic */
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { roomSocketFor } from '@app/home-link';
import { watchRaceRoom } from '@app/game/race-room/watch-race-room';
import { watchServerItems } from '@app/game/randomizer-client/server-gifts';
import { hearGreeting } from '@app/game/room-seed/hear-greeting';
import { replaySocket } from '@app/game/room-seed/replay-socket';
import { takeReplay } from '@app/game/room-seed/take-replay';
import { watchRoomHints } from '@app/game/told';
import { lobbyPlaceNow } from './lobby-place-now';

const rotpApSocket = (url: string): ArchipelagoSocket => {
  const kept = takeReplay();
  if (kept !== null) return replaySocket(kept);
  const socket = roomSocketFor(lobbyPlaceNow)(url);
  const keepGreeting = hearGreeting();
  const watch = watchServerItems();
  const hearHints = watchRoomHints(socket.send);
  const watchRace = watchRaceRoom(socket.send);
  return {
    ...socket,
    onMessage: (listener) => socket.onMessage((text) => {
      watch(text);
      hearHints(text);
      watchRace?.(text);
      keepGreeting(text);
      listener(text);
    }),
  };
};

export { rotpApSocket };
