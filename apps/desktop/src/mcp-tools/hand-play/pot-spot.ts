/* @layer renderer-app @kind logic */
import { readRoomSecrets } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { SECRET_KEY } from './area/room-facts.constants';
import { floorSpot } from './floor-spot';
import { SCREEN_TILES } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { POT_FACES } from './screen-checks.constants';
import type { CheckSpot } from './screen-checks.type';

const potSpot = (core: DevCore, { kind, gameId }: CheckRecord, { screen, ground }: LiveScreen): CheckSpot | null => {
  if ((kind !== 'keyDrop' && kind !== 'potItem') || !screen.indoors || gameId.roomId !== screen.screenIndex) return null;
  const pot = readRoomSecrets(core).find(({ item }) => item === SECRET_KEY);
  if (!pot) return null;
  const { row, col, floor } = pot;
  const fronts = POT_FACES.map((face) => ({ row: row + face.row, col: col + face.col }));
  return {
    ...floorSpot(screen.origin, { row: row + floor * SCREEN_TILES, col }),
    fronts,
    reachable: fronts.some((front) => ground.routes.nodeAt(front.row, front.col, floor) !== null),
    note: 'under the pot here',
  };
};

export { potSpot };
