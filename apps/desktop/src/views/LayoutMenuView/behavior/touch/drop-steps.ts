/* @layer renderer-hud @kind logic */
import type { HudTouchTarget } from '@rotp/hud';
import type { MenuEventOf } from '../../LayoutMenuView.type';
import { touchEvents } from './touch-events';

const dropSteps = (from: string, target: HudTouchTarget | null): MenuEventOf[] => {
  const { point, leavePanel, confirmIf, pickUp, onSlot, letGo } = touchEvents;
  if (target?.kind === 'slot') return [letGo, leavePanel(from), point(from), pickUp, onSlot(target.slot), letGo];
  if (target?.kind !== 'node' || target.at === from) return [leavePanel(from), point(from)];
  return [
    letGo, leavePanel(from), point(from), confirmIf((act) => act === 'carry'),
    point(target.at), confirmIf((act, { picked }) => picked !== null && act === 'place'), letGo,
  ];
};

export { dropSteps };
