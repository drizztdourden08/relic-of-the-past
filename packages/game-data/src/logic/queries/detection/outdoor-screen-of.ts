/* @layer shared-game @kind logic */
import type { MapState } from '../../../types/game-state/game-state.type';
import { SCREEN_PX, SCREENS_IN_ROW, SPECIAL_SCREEN_MIN } from './outdoor-screen.constants';

const farHalf = (position: number, line: number): number =>
  Number(Math.floor(position / SCREEN_PX) % SCREENS_IN_ROW > line);

const outdoorScreenOf = (
  { overworldScreenIndex: head, isLargeArea, linkX, linkY }: Pick<MapState, 'overworldScreenIndex' | 'isLargeArea' | 'linkX' | 'linkY'>,
): number => {
  if (!isLargeArea || head >= SPECIAL_SCREEN_MIN) return head;
  const [column, row] = [head % SCREENS_IN_ROW, Math.floor(head / SCREENS_IN_ROW) % SCREENS_IN_ROW];
  return head + farHalf(linkX, column) + farHalf(linkY, row) * SCREENS_IN_ROW;
};

export { outdoorScreenOf };
