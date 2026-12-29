/* @layer renderer-hud @kind logic */
import type { HudTouchTarget } from '@rotp/hud';
import type { MenuEventOf } from '../../LayoutMenuView.type';
import { ACTS_AT_ONCE, ACTS_WHEN_HELD } from './menu-touch.constants';
import { touchEvents } from './touch-events';

const tapSteps = (target: HudTouchTarget, focus: string | null): MenuEventOf[] => {
  switch (target.kind) {
    case 'press': return [() => ({ kind: 'press', on: target.on })];
    case 'page': return [() => ({ kind: 'page', to: target.to })];
    case 'slot': return [touchEvents.onSlot(target.slot), touchEvents.letGo];
    case 'node': return [
      touchEvents.leavePanel(target.at),
      touchEvents.point(target.at),
      touchEvents.confirmIf((act, { picked }) => (
        target.at === focus || ACTS_AT_ONCE.has(act) || (picked !== null && ACTS_WHEN_HELD.has(act))
      )),
    ];
  }
};

export { tapSteps };
