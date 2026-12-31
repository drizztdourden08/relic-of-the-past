/* @layer renderer-lib @kind logic */
import { readPathCover, setPathView } from '@rotp/game-core';
import type { EmscriptenModule, RibbonCover, ViewportInfo } from '@rotp/game-core';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { createLegDrawing } from './create-leg-drawing';
import { createLegTeller } from './create-leg-teller';
import { createPathFinder } from './create-path-finder';
import { createPlaceWatch } from './create-place-watch';
import { dropWhenTaken } from './drop-when-taken';
import { FEET_DOWN, FEET_RIGHT, PATIENT_LOOKS } from './path-guide.constants';
import type { PathGuide } from './path-guide.type';
import { readStand } from './read-stand';

const feetOf = ({ linkX, linkY }: ViewportInfo) => ({ x: linkX + FEET_RIGHT, y: linkY + FEET_DOWN });

const createPathGuide = (core: EmscriptenModule, setCover: (cover: RibbonCover | null) => void): PathGuide => {
  const finder = createPathFinder();
  const drawing = createLegDrawing();
  const watch = createPlaceWatch();
  const teller = createLegTeller(core, drawing, watch);
  const store = usePathGuideStore;
  let asked = store.getState().asked;
  let isDue = false;
  let isBusy = false;
  let stopsAtHidden = true;
  let missed = 0;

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
    if (place === watch.place()) teller.show(reply, reading, target, stopsAtHidden);
    else isDue = true;
  };

  const leave = (isOver: boolean, isAskedAnew: boolean): void => {
    if (isOver) drawing.leave();
    if (isOver || isAskedAnew) teller.leave();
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
      leave(hasMoved || target === null, now !== asked);
      const isLost = drawing.move(feetOf(viewport), seconds);
      if (watch.isSettled()) teller.walk(feetOf(viewport), seconds);
      isDue ||= [now !== asked, hasMoved, isLost, didStop !== stopsAtHidden, teller.hasAppeared(target), watch.hasLeftRefusal()].includes(true);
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
