/* @layer renderer-lib @kind logic */
import type { MapDoorway, MapMark } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
import { roomDoorways } from './room-doorways';
import { roomMarks } from './room-marks';
import type { FloorPlan, PagePlace } from './map-page.type';
import type { MapSignGroup } from './map-view.type';

const PAGE_SIGNS: ReadonlySet<MapSignGroup> = new Set(['doors', 'stairs', 'chests']);

const BOSS_BEATEN = 0x800;

const bossMark = ({ map, facts, rooms }: FloorPlan): MapMark[] => {
  const at = rooms.find(({ id }) => id === map.bossRoom);
  if (!at || !facts.itemsOf(map.palaceIndex).compass || (facts.save.roomWord(at.id) & BOSS_BEATEN) !== 0) return [];
  return [{ kind: 'boss', x: at.box.x + at.box.w / 2, y: at.box.y + at.box.h / 2 }];
};

const entranceDoor = ({ map, rooms }: FloorPlan, { entrance }: PagePlace): MapDoorway[] => {
  const used = map.entrances.find((one) => one.entrance === entrance);
  const at = rooms.find(({ id }) => id === used?.room);
  return used && at ? [{ kind: 'entry', along: 'x', x: at.corner.x + used.at[0] + 1, y: at.corner.y + used.at[1] + 1 }] : [];
};

const floorMarks = (plan: FloorPlan): MapMark[] => [
  ...plan.rooms.flatMap(({ view, corner }) => roomMarks(view, corner)), ...bossMark(plan),
];

const floorDoors = (plan: FloorPlan, place: PagePlace): MapDoorway[] => onePerSpot([
  ...entranceDoor(plan, place),
  ...plan.rooms.flatMap(({ id, view, corner }) => roomDoorways(view, plan.facts.save.roomWord(id), corner, PAGE_SIGNS)),
], 'open');

export { floorDoors, floorMarks };
