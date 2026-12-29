/* @layer renderer-lib @kind logic */
import type { MapMark } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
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

const entranceMark = ({ map, rooms }: FloorPlan, { entrance }: PagePlace): MapMark[] => {
  const used = map.entrances.find((one) => one.entrance === entrance);
  const at = rooms.find(({ id }) => id === used?.room);
  return used && at ? [{ kind: 'way-in', x: at.corner.x + used.at[0] + 1, y: at.corner.y + used.at[1] + 1 }] : [];
};

const floorMarks = (plan: FloorPlan, place: PagePlace): MapMark[] => [
  ...onePerSpot(plan.rooms.flatMap(({ view, corner }) => roomMarks(view, corner, PAGE_SIGNS))).filter(({ kind }) => kind !== 'door'),
  ...entranceMark(plan, place),
  ...bossMark(plan),
];

export { floorMarks };
