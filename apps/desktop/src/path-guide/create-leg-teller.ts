/* @layer renderer-lib @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import type { HiddenWay } from '@rotp/navigation';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { confirmLeg } from './confirm-leg';
import { goalSecret } from './goal-secret';
import { keepSecret } from './keep-secret';
import { newsOf } from './news-of';
import type { LegDrawing, PathReply, PlaceWatch } from './path-guide.type';
import type { LegTeller, StandReading } from './read-stand.type';

const createLegTeller = (core: EmscriptenModule, drawing: LegDrawing, watch: PlaceWatch): LegTeller => {
  let secret: HiddenWay | null = null;
  const { tell } = usePathGuideStore.getState();

  const refuse = ({ kind }: PathReply): void => {
    drawing.leave();
    watch.refuse();
    tell(kind === 'leg' ? 'not-yet' : kind);
  };

  return {
    show: (reply: PathReply, { field }: StandReading, target: string, stopsAtHidden: boolean): void => {
      const found = reply.kind === 'leg' ? confirmLeg(field, reply.leg) : null;
      secret = goalSecret(core, target);
      if (!found) {
        refuse(reply);
        return;
      }
      const leg = keepSecret(found, secret);
      const { screens, lock, trick, landing, hiddenBy, step } = leg;
      const hasWay = drawing.show(leg, field.origin, stopsAtHidden);
      tell(newsOf(leg, stopsAtHidden), { screens, palace: lock?.palace ?? null, trick, landing, hiddenBy, step, hasWay });
      if (!hasWay) watch.refuse();
    },
    hasAppeared: (target) => target !== null && watch.isTurn() && watch.isSettled() && goalSecret(core, target) !== secret,
  };
};

export { createLegTeller };
