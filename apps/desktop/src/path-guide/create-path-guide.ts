/* @layer renderer-lib @kind logic */
import { readPathCover, setPathView } from '@rotp/game-core';
import type { EmscriptenModule, RibbonCover, ViewportInfo } from '@rotp/game-core';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { createLegDrawing } from './create-leg-drawing';
import { createPathFinder } from './create-path-finder';
import { createPlaceWatch } from './create-place-watch';
import { dropWhenTaken } from './drop-when-taken';
import { legConfirmed } from './leg-confirmed';
import { newsOf } from './news-of';
import { FEET_DOWN, FEET_RIGHT } from './path-guide.constants';
import type { PathGuide, PathReply } from './path-guide.type';
import { readStand } from './read-stand';
import type { StandReading } from './read-stand.type';
import { withOpenWork } from './with-open-work';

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
    if (reply.kind !== 'leg' || !legConfirmed(field, reply.leg)) {
      drawing.leave();
      store.getState().tell(reply.kind === 'leg' ? 'not-yet' : reply.kind);
      return;
    }
    const leg = withOpenWork(field, reply.leg);
    store.getState().tell(newsOf(leg, stopsAtHidden), { screens: leg.screens, palace: leg.lock?.palace ?? null });
    drawing.show(leg, field.origin, stopsAtHidden);
  };

  const look = async (target: string): Promise<void> => {
    isDue = false;
    const reading = readStand(core);
    if (!reading) {
      isDue = true;
      watch.wait();
      return;
    }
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
      const isNew = now !== asked;
      asked = now;
      const hasMoved = watch.look(viewport);
      if (hasMoved || target === null) drawing.leave();
      const isLost = drawing.move(feetOf(viewport), seconds);
      isDue ||= isNew || hasMoved || isLost;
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
