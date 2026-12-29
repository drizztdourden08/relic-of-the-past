/* @layer renderer-lib @kind logic */
import type { MapDoorway } from '@app/compounds/HudMap';
import { onePerDoor } from './one-per-door';
import { roomDoorways } from './room-doorways';
import { PAGE_SIGNS } from './map-view.constants';
import type { FloorPlan, PagePlace } from './map-page.type';

const entranceDoor = ({ map, rooms }: FloorPlan, { entrance }: PagePlace): MapDoorway[] => {
  const used = map.entrances.find((one) => one.entrance === entrance);
  const at = rooms.find(({ id }) => id === used?.room);
  return used && at ? [{ kind: 'entry', along: 'x', x: at.corner.x + used.at[0] + 1, y: at.corner.y + used.at[1] + 1 }] : [];
};

const floorDoors = (plan: FloorPlan, place: PagePlace): MapDoorway[] => onePerDoor([
  ...entranceDoor(plan, place),
  ...plan.rooms.flatMap(({ id, view, corner }) => roomDoorways(view, plan.facts.save.roomWord(id), corner, PAGE_SIGNS)),
]);

export { floorDoors };
