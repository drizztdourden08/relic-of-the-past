/* @layer bridge-wasm @kind logic */
import { all, find } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { AREA_MATCH, ENTRANCE_MATCH, OUTDOOR_MATCH } from './overworld-screens.constants';
import type { FittingScreens, RoomWay } from './overworld-screens.type';
import { screenNeighbours } from './screen-neighbours';

const fittingScreens = ({ room, entrance, outdoors }: RoomWay): FittingScreens => {
  const screens = find('screen', ({ gameId }) => gameId.roomIndex === room && gameId.palaceIndex === undefined);
  const neighbours = screenNeighbours();
  const areaOf: ReadonlyMap<string, ScreenRecord['areaId']> = new Map(all('screen').map(({ id, areaId }) => [id, areaId] as const));
  const area = outdoors === undefined ? undefined : areaOf.get(outdoors);
  const placeScore = (id: string): number => {
    const near = neighbours.get(id) ?? [];
    if (outdoors !== undefined && near.includes(outdoors)) return OUTDOOR_MATCH;
    return area !== undefined && near.some((next) => areaOf.get(next) === area) ? AREA_MATCH : 0;
  };
  const scoreOf = ({ id, gameId }: ScreenRecord): number =>
    (gameId.entranceId === entrance ? ENTRANCE_MATCH : 0) + placeScore(id);
  const best = Math.max(0, ...screens.map(scoreOf));
  return { screens, fitting: screens.filter((screen) => scoreOf(screen) === best), isSure: best > 0 };
};

export { fittingScreens };
