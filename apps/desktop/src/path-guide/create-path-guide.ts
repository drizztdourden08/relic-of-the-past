/* @layer renderer-lib @kind logic */
import { readPathCover, setPathView } from '@rotp/game-core';
import type { EmscriptenModule, RibbonCover, ViewportInfo } from '@rotp/game-core';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { confirmLeg } from './confirm-leg';
import { createLegDrawing } from './create-leg-drawing';
import { createPathFinder } from './create-path-finder';
import { createPlaceWatch } from './create-place-watch';
import { dropWhenTaken } from './drop-when-taken';
import { newsOf } from './news-of';
import { FEET_DOWN, FEET_RIGHT } from './path-guide.constants';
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

  const showLeg = (reply: PathReply, { field }: StandReading): void => {
    const leg = reply.kind === 'leg' ? confirmLeg(field, reply.leg) : null;
    if (!leg) {
      drawing.leave();
      if (reply.kind === 'leg') watch.refuse();
      store.getState().tell(reply.kind === 'leg' ? 'not-yet' : reply.kind);
      return;
    }
    const { screens, lock, trick, landing, hiddenBy } = leg;
    store.getState().tell(newsOf(leg, stopsAtHidden), { screens, palace: lock?.palace ?? null, trick, landing, hiddenBy });
    drawing.show(leg, field.origin, stopsAtHidden);
  };

  const look = async (target: string): Promise<void> => {
    const reading = readStand(core);
    isDue = reading === null && watch.wait();
    if (!reading) return;
    isBusy = true;
    const cover = readPathCover(core);
    setCover(cover && { ...cover, origin: reading.field.origin });
    const place = watch.place();
    const reply = await finder.ask({ ...reading.order, target });
    isBusy = false;
    if (store.getState().target !== target) return;
    if (place === watch.place()) showLeg(reply, reading);
    else isDue = true;
  };

  const mark = (): void => { isDue = true; };
  const stops = [onInventoryChanged(mark), onCompletedChecksChanged(mark)];
  setPathView(core, true);

  return {
    frame: ({ viewport, seconds, hidden }) => {
      stopsAtHidden = hidden === 'say';
      dropWhenTaken();
      const { target, asked: now } = store.getState();
      const hasMoved = watch.look(viewport);
      if (hasMoved || target === null) drawing.leave();
      const isLost = drawing.move(feetOf(viewport), seconds);
      isDue ||= [now !== asked, hasMoved, isLost, watch.hasLeftRefusal()].includes(true);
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
