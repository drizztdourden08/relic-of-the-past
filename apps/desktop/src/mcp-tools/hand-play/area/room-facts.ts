/* @layer renderer-app @kind logic */
import { devMemory, readRoomSecrets } from '@rotp/game-core';
import type { DevCore, LiveTiles, Point } from '@rotp/game-core';
import { tilePixel } from '@rotp/navigation';
import type { FloorSwitch, RoomFacts } from '@rotp/navigation';
import { quarterObjects } from '../quarter-objects';
import { COVERS, ROOM_TAGS_RAM, SECRET_SWITCH, SWITCH_KIND, TAG_COUNT } from './room-facts.constants';

const roomFacts = (core: DevCore, tiles: LiveTiles, origin: Point): RoomFacts => {
  const objects = quarterObjects(tiles);
  const seen: FloorSwitch[] = objects
    .filter(({ found }) => found.kind === SWITCH_KIND)
    .map(({ tile }) => ({ position: tilePixel(origin, tile), under: null }));
  const covered = readRoomSecrets(core)
    .filter(({ item }) => item === SECRET_SWITCH)
    .flatMap(({ row, col, floor }): FloorSwitch[] => {
      const cover = objects.find(({ tile, floor: on, found }) =>
        COVERS.includes(found.kind) && on === floor && tile.row === row && tile.col === col);
      return cover ? [{ position: tilePixel(origin, { row, col }), under: cover.found.kind }] : [];
    });
  return { tags: [...devMemory.readRange(core, 'ram', ROOM_TAGS_RAM, TAG_COUNT)], switches: [...seen, ...covered] };
};

export { roomFacts };
