/* @layer renderer-lib @kind logic */
import type { MapMark } from '@app/compounds/HudMap';
import { roomMarks } from './room-marks';
import type { FloorPlan } from './map-page.type';

const bossMark = ({ boss, floor }: FloorPlan): MapMark[] => (boss?.floor === floor ? [{ kind: 'boss', x: boss.x, y: boss.y }] : []);

const floorMarks = (plan: FloorPlan): MapMark[] => [
  ...plan.rooms.flatMap(({ view, corner }) => roomMarks(view, corner)), ...bossMark(plan),
];

export { floorMarks };
