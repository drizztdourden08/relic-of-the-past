/* @layer renderer-lib @kind logic */
import type { ChestView, MapRoomView } from '@rotp/game-data';
import { raceShowsChecks } from '@app/game/race/race-shows-checks';
import type { MapMark } from '@app/compounds/HudMap';
import type { CellPoint } from './map-view.type';

const chestMark = ({ chest: { at: [x, y], size }, opened }: ChestView): MapMark => {
  const isBig = size === 'big';
  const kind = isBig ? 'big-chest' : 'chest';
  return { kind: opened ? `${kind}-open` : kind, x: x + (isBig ? 2 : 1), y: y + 1 };
};

const roomMarks = ({ chests }: MapRoomView, corner: CellPoint): MapMark[] => (raceShowsChecks() ? chests : [])
  .map(chestMark)
  .map((mark) => ({ ...mark, x: mark.x + corner.x, y: mark.y + corner.y }));

export { roomMarks };
