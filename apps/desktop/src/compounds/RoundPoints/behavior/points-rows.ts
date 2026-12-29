/* @layer renderer-components @kind logic */
import { standings } from '@rotp/play-modes';
import type { HideGame } from '@rotp/play-modes';
import { formatRunTime } from '@rotp/run-record';
import type { PointsRow } from '../RoundPoints.type';

const pointsRows = (game: HideGame): PointsRow[] => {
  const last = game.results.at(-1);
  return standings(game).map(({ player, place, points }) => {
    const finding = last?.found.find((one) => one.player === player);
    const isHider = last?.hider === player;
    const since = last?.since ?? null;
    return {
      player,
      place,
      points,
      gained: last?.points[player] ?? null,
      found: finding === undefined || since === null ? null : formatRunTime(finding.at - since),
      isHider,
    };
  });
};

export { pointsRows };
