/* @layer renderer-lib @kind logic */
import type { ChestView, DoorView, MapRoomView } from '@rotp/game-data';
import type { MapMark, MapMarkKind } from '@app/compounds/HudMap';
import { doorPoint } from './door-point';
import type { CellPoint, MapSignGroup } from './map-view.type';

const LOCKS: Readonly<Record<string, MapMarkKind | undefined>> = { 'small-key': 'small-key-door', 'big-key': 'big-key-door' };

const doorMark = ({ door, kindKnown }: DoorView): MapMark => (
  { kind: (kindKnown ? LOCKS[door.kind] : undefined) ?? 'door', ...doorPoint(door) }
);

const chestMark = ({ chest: { at: [x, y], size }, opened }: ChestView): MapMark => {
  const isBig = size === 'big';
  const kind = isBig ? 'big-chest' : 'chest';
  return { kind: opened ? `${kind}-open` : kind, x: x + (isBig ? 2 : 1), y: y + 1 };
};

const roomMarks = (view: MapRoomView, corner: CellPoint, signs: ReadonlySet<MapSignGroup>): MapMark[] => [
  ...(signs.has('doors') ? view.doors.map(doorMark) : []),
  ...(signs.has('stairs') ? view.stairs.map(({ at: [x, y] }): MapMark => ({ kind: 'stairs', x: x + 1, y: y + 1 })) : []),
  ...(signs.has('chests') ? view.chests.map(chestMark) : []),
].map((mark) => ({ ...mark, x: mark.x + corner.x, y: mark.y + corner.y }));

export { roomMarks };
