/* @layer renderer-app @kind logic */
import { createLocalStorageCache, splitByCache } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ApRoomInfoPacket } from '@drizztdourden08/brock-randomizer/archipelago';
import { AP_GAME } from '@rotp/randomizer';
import type { RoomGames } from './room-seed.type';

const namesOfRoom = ({ games: named, datapackage_checksums: checksums }: ApRoomInfoPacket, heard: RoomGames): string | null => {
  const { cached } = splitByCache(createLocalStorageCache(), [...named, AP_GAME], checksums);
  const games: RoomGames = { ...cached, ...heard };
  return games[AP_GAME] === undefined ? null : JSON.stringify([{ cmd: 'DataPackage', data: { games } }]);
};

export { namesOfRoom };
