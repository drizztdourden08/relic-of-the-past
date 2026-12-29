/* @layer renderer-lib @kind logic */
import type { DoorView, MapDoor, MapRoomView } from '@rotp/game-data';
import type { MapDoorway, MapDoorwayKind } from '@app/compounds/HudMap';
import { isUnlocked } from './door-lock';
import { doorPoint } from './door-point';
import type { CellPoint, MapSignGroup } from './map-view.type';

const DRAWN_AS: Readonly<Record<MapDoor['kind'], MapDoorwayKind>> = {
  open: 'open', exit: 'open', 'small-key': 'small-key', 'big-key': 'big-key', shutter: 'shutter', trap: 'shutter',
  bombable: 'broken', dash: 'broken', exploding: 'broken',
};

const doorwayOf = ({ door, kindKnown }: DoorView, word: number): MapDoorway => ({
  kind: kindKnown && !isUnlocked(door, word) ? DRAWN_AS[door.kind] : 'open',
  along: door.side === 'north' || door.side === 'south' ? 'x' : 'y',
  ...doorPoint(door),
});

const roomDoorways = (view: MapRoomView, word: number, corner: CellPoint, signs: ReadonlySet<MapSignGroup>): MapDoorway[] => [
  ...(signs.has('doors') ? view.doors.filter(({ door }) => !door.stairs).map((door) => doorwayOf(door, word)) : []),
  ...(signs.has('stairs') ? view.stairs.map(({ at: [x, y] }): MapDoorway => ({ kind: 'stairs', along: 'x', x: x + 1, y: y + 1 })) : []),
].map((doorway) => ({ ...doorway, x: doorway.x + corner.x, y: doorway.y + corner.y }));

export { roomDoorways };
