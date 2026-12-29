/* @layer renderer-lib @kind logic */
import type { MapMark } from '@app/compounds/HudMap';
import { roomMarks } from './room-marks';
import { BOSS_BEATEN } from './map-view.constants';
import type { FloorPlan } from './map-page.type';
import type { MapSignGroup } from './map-view.type';

const bossMark = ({ map, facts, rooms }: FloorPlan): MapMark[] => {
  const at = rooms.find(({ id }) => id === map.bossRoom);
  if (!at || !facts.itemsOf(map.palaceIndex).compass || (facts.save.roomWord(at.id) & BOSS_BEATEN) !== 0) return [];
  return [{ kind: 'boss', x: at.box.x + at.box.w / 2, y: at.box.y + at.box.h / 2 }];
};

const floorMarks = (plan: FloorPlan): MapMark[] => [
  ...plan.rooms.flatMap(({ view, corner }) => roomMarks(view, corner)), ...bossMark(plan),
];

export { floorMarks };
