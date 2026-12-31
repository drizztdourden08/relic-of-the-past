/* @layer bridge-wasm @kind logic */
import { levelMeetsOf } from '@rotp/game-data';
import type { BorderFit } from '@rotp/game-data';
import { joinedLevelsOf } from '@rotp/game-data/light-data';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { MOST_STEP } from './level-slope.constants';
import type { LandSide, SideLifts } from './level-slope.type';

interface Beside {
  home: readonly [col: number, row: number];
  size: number;
  at: (col: number, row: number) => number | null;
}

const besideOf = (area: number): Beside | null => {
  const levels = joinedLevelsOf(area), [x, y] = areaHome(area);
  if (!levels) return null;
  const { size, cells } = levels;
  return {
    home: [x / TILE_PX, y / TILE_PX], size,
    at: (col, row) => {
      const level = col >= 0 && row >= 0 && col < size && row < size ? cells[row * size + col] : null;
      return typeof level === 'number' ? level : null;
    },
  };
};

const sideOf = ({ from, side }: BorderFit, area: number): LandSide => {
  if (side === 'right') return from === area ? 'right' : 'left';
  return from === area ? 'bottom' : 'top';
};

const layBorder = (lifts: SideLifts, fit: BorderFit, area: number): void => {
  const one = besideOf(fit.from), other = besideOf(fit.to), isRight = fit.side === 'right', own = lifts[sideOf(fit, area)];
  if (!one || !other) return;
  const along = isRight ? 1 : 0, start = Math.max(one.home[along], other.home[along]), first = (fit.from === area ? one : other).home[along];
  for (const [low, high] of fit.meets) {
    for (let cell = start + low; cell <= start + high; cell += 1) {
      const mine = cell - one.home[along], theirs = cell - other.home[along];
      const level = isRight ? one.at(one.size - 1, mine) : one.at(mine, one.size - 1), next = isRight ? other.at(0, theirs) : other.at(theirs, 0);
      if (level === null || next === null || Math.abs(next - level) > MOST_STEP) continue;
      own[cell - first] = (fit.from === area ? next - level : level - next) / 2;
    }
  }
};

const sideLifts = (area: number, size: number): SideLifts => {
  const side = (): (number | null)[] => Array.from({ length: size }, () => null), lifts: SideLifts = { left: side(), right: side(), top: side(), bottom: side() };
  for (const fit of levelMeetsOf(area)) layBorder(lifts, fit, area);
  return lifts;
};

export { sideLifts };
