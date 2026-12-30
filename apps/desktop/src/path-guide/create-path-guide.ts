/* @layer renderer-lib @kind logic */
import { readPathCover, setPathView } from '@rotp/game-core';
import type { EmscriptenModule, RibbonCover, ViewportInfo } from '@rotp/game-core';
import type { HiddenWay } from '@rotp/navigation';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { confirmLeg } from './confirm-leg';
import { createLegDrawing } from './create-leg-drawing';
import { createPathFinder } from './create-path-finder';
import { createPlaceWatch } from './create-place-watch';
import { dropWhenTaken } from './drop-when-taken';
import { goalSecret } from './goal-secret';
import { keepSecret } from './keep-secret';
import { newsOf } from './news-of';
import { FEET_DOWN, FEET_RIGHT, PATIENT_LOOKS } from './path-guide.constants';
import type { PathGuide, PathReply } from './path-guide.type';
import { readStand } from './read-stand';
import type { StandReading } from './read-stand.type';

const feetOf = ({ linkX, linkY }: ViewportInfo) => ({ x: linkX + FEET_RIGHT, y: linkY + FEET_DOWN });

const createPathGuide = (core: EmscriptenModule, setCover: (cover: RibbonCover | null) => void): PathGuide => {
  const finder = createPathFinder();
  const drawing = createLegDrawing();
  const watch = createPlaceWatch();
  const store = usePathGuideStore;
  let asked = store.getState().asked;
  let isDue = false;
  let isBusy = false;
  let stopsAtHidden = true;
  let secret: HiddenWay | null = null;
  let missed = 0;

  const showLeg = (reply: PathReply, { field }: StandReading, target: string): void => {
    const found = reply.kind === 'leg' ? confirmLeg(field, reply.leg) : null;
    secret = goalSecret(core, target);
    const leg = found && keepSecret(found, secret);
    if (!leg) {
      drawing.leave();
      if (reply.kind === 'leg') watch.refuse();
      store.getState().tell(reply.kind === 'leg' ? 'not-yet' : reply.kind);
      return;
    }
    const { screens, lock, trick, landing, hiddenBy } = leg;
    const hasWay = drawing.show(leg, field.origin, stopsAtHidden);
    store.getState().tell(newsOf(leg, stopsAtHidden), { screens, palace: lock?.palace ?? null, trick, landing, hiddenBy, hasWay });
  };

  const look = async (target: string): Promise<void> => {
    const reading = readStand(core);
    isDue = reading === null && watch.wait();
    missed = reading === null ? missed + 1 : 0;
    if (missed >= PATIENT_LOOKS && !drawing.isShown()) store.getState().tell('no-stand');
    if (!reading) return;
    isBusy = true;
    const cover = readPathCover(core);
    setCover(cover && { ...cover, origin: reading.field.origin });
    const place = watch.place();
    const reply = await finder.ask({ ...reading.order, target });
    isBusy = false;
    if (store.getState().target !== target) return;
    if (place === watch.place()) showLeg(reply, reading, target);
    else isDue = true;
  };

  const mark = (): void => { isDue = true; };
  const stops = [onInventoryChanged(mark), onCompletedChecksChanged(mark)];
  setPathView(core, true);

  return {
    frame: ({ viewport, seconds, hidden }) => {
      const didStop = stopsAtHidden;
      stopsAtHidden = hidden !== 'show';
      dropWhenTaken();
      const { target, asked: now } = store.getState();
      const hasMoved = watch.look(viewport);
      if (hasMoved || target === null) drawing.leave();
      const isLost = drawing.move(feetOf(viewport), seconds);
      const hasAppeared = target !== null && watch.isTurn() && watch.isSettled() && goalSecret(core, target) !== secret;
      isDue ||= [now !== asked, hasMoved, isLost, didStop !== stopsAtHidden, hasAppeared, watch.hasLeftRefusal()].includes(true);
      asked = now;
      if (target !== null && isDue && !isBusy && watch.isSettled()) void look(target);
      return drawing.shown();
    },
    stop: () => {
      stops.forEach((stop) => stop());
      finder.stop();
      setPathView(core, false);
      setCover(null);
    },
  };
};

export { createPathGuide };
