/* @layer renderer-lib @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import type { HiddenWay } from '@rotp/navigation';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathNewsFacts } from '@app/stores/path-guide-store';
import { arrivalGoal } from './arrival-goal';
import { confirmLeg } from './confirm-leg';
import { createArrival } from './create-arrival';
import { goalSecret } from './goal-secret';
import { hasRoomTurned } from './has-room-turned';
import { keepSecret } from './keep-secret';
import { newsOf } from './news-of';
import { refusalOf } from './refusal-of';
import type { LegDrawing, PathReply, PlaceWatch } from './path-guide.type';
import type { LegTeller, StandReading } from './read-stand.type';
import type { PathRoom } from './path-room.type';
import { readPathRoom } from './read-path-room';

const createLegTeller = (core: EmscriptenModule, drawing: LegDrawing, watch: PlaceWatch): LegTeller => {
  let secret: HiddenWay | null = null;
  let facts: PathNewsFacts | null = null;
  let goal: ReturnType<typeof arrivalGoal> = null;
  let shutIn: PathRoom | null = null;
  const arrival = createArrival();
  const { tell } = usePathGuideStore.getState();

  const refuse = (reply: PathReply, field: StandReading['field']): void => {
    drawing.leave();
    shutIn = null;
    arrival.aim(null, false);
    watch.refuse();
    tell(refusalOf(reply, field));
  };

  return {
    show: (reply: PathReply, { field }: StandReading, target: string, stopsAtHidden: boolean): void => {
      const room = readPathRoom(core);
      const found = reply.kind === 'leg' ? confirmLeg(field, reply.leg, room) : null;
      secret = goalSecret(core, target);
      if (!found) {
        refuse(reply, field);
        return;
      }
      const leg = keepSecret(found, secret);
      const { screens, lock, trick, landing, hiddenBy, step, key, workAt } = leg;
      shutIn = workAt === null ? null : room;
      const hasWay = drawing.show(leg, field.origin, stopsAtHidden);
      facts = { screens, palace: lock?.palace ?? null, trick, landing, hiddenBy, step: step ?? key?.kind ?? null, hasWay };
      goal = arrivalGoal(leg, field.origin, target);
      arrival.aim(goal, !hasWay);
      tell(newsOf(leg, stopsAtHidden), facts);
      if (!hasWay) watch.refuse();
    },
    hasAppeared: (target) => target !== null && watch.isTurn() && watch.isSettled()
      && (goalSecret(core, target) !== secret || (shutIn !== null && hasRoomTurned(core, shutIn))),
    walk: (feet, seconds) => {
      if (facts && arrival.reaches(feet, seconds)) tell('step', { ...facts, step: goal?.step ?? facts.step });
    },
    leave: arrival.forget,
  };
};

export { createLegTeller };
