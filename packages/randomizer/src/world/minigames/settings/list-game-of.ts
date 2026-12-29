/* @layer shared-game @kind logic */
import type { ChestSetting, DiggingSetting, ListValues } from '../blocks/block-fields.type';
import { CHESTS_IN_ROOM } from '../minigame-games.constants';
import type { WinWay } from '../minigame.type';
import type { ListGameId, ListGameSettings } from './minigame-settings.type';

const listGameOf = (game: ListGameId, values: ListValues & Partial<ChestSetting & DiggingSetting>): ListGameSettings | undefined => {
  const { way, items, percent, at, latest, contents, chests = 1, seconds = 0 } = values;
  if (way === 'original') return undefined;
  return {
    win: { way: way as WinWay, items, percent, places: at, latest },
    contents,
    chests: Math.min(chests, CHESTS_IN_ROOM[game] ?? chests),
    seconds,
  };
};

export { listGameOf };
