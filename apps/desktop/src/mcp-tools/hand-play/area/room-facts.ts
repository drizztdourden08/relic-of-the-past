/* @layer renderer-app @kind logic */
import { devMemory, readLiveSprites, readPitRoom, readRoomSecrets } from '@rotp/game-core';
import type { DevCore, LiveTiles, Point } from '@rotp/game-core';
import { tilePixel } from '@rotp/navigation';
import type { FloorSwitch, RoomFacts } from '@rotp/navigation';
import { quarterObjects } from '../quarter-objects';
import { linkStatus } from '../link-status';
import { roomTorches } from './room-torches';
import { hasTool } from './has-tool';
import { BIG_KEYS_RAM, COVERS, FIRST_PALACE_BIT, NO_KEYS, PALACE_RAM, ROOM_TAGS_RAM, SECRET_SWITCH, SHELF_SPRITE, SMALL_KEYS_RAM, STATUE_SPRITE, SWITCH_KIND, TAG_COUNT } from './room-facts.constants';

const spritesOf = (core: DevCore, wanted: number): Point[] =>
  readLiveSprites(core).filter(({ type }) => type === wanted).map(({ world }) => world);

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
  const palace = devMemory.read(core, 'ram', PALACE_RAM);
  const smallKeys = devMemory.read(core, 'ram', SMALL_KEYS_RAM);
  return {
    smallKeys: smallKeys === NO_KEYS ? 0 : smallKeys,
    hasBigKey: (devMemory.read(core, 'ram', BIG_KEYS_RAM, 2) & (FIRST_PALACE_BIT >> (palace / 2))) !== 0,
    hasBombs: hasTool(core, 'Bombs') === true,
    hasSword: linkStatus(core).hasSword,
    tags: [...devMemory.readRange(core, 'ram', ROOM_TAGS_RAM, TAG_COUNT)], switches: [...seen, ...covered],
    pitRoom: readPitRoom(core),
    ...roomTorches(core, origin),
    weights: spritesOf(core, STATUE_SPRITE),
    shelves: spritesOf(core, SHELF_SPRITE),
  };
};

export { roomFacts };
