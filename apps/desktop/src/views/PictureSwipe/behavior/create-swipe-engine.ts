/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import type { SwipeRibbon, SwipeRun } from '../PictureSwipe.type';
import { FRAMES_TO_REST, LONGEST_STEP_SECONDS } from '../PictureSwipe.constants';
import { createOriginalPainter } from './create-original-painter';
import { createSwipeRibbon } from './create-swipe-ribbon';
import { edgeAt } from './edge-at';
import { fitSwipeRibbon } from './fit-swipe-ribbon';
import { isRunOver } from './is-run-over';
import { showSide } from './show-side';
import { stepRun } from './step-run';

const createSwipeEngine = ({ original, ribbon, look, isStill }: { original: HTMLCanvasElement; ribbon: HTMLCanvasElement; look: RibbonLook; isStill: boolean }) => {
  const painter = createOriginalPainter();
  let line: SwipeRibbon | null = null, run: SwipeRun | null = null;
  let before = 0, seconds = 0, resting = 0;

  const hide = (): boolean => {
    original.hidden = true;
    painter.rest();
    return false;
  };
  const end = (): boolean => {
    run = null;
    line?.clear();
    ribbon.hidden = true;
    usePictureSwipeStore.getState().settle();
    if (!usePictureSwipeStore.getState().hasRest) return hide();
    original.style.clipPath = 'none';
    resting = FRAMES_TO_REST;
    return true;
  };
  const move = (viewport: ViewportInfo, now: SwipeRun, step: number): boolean => {
    const { target } = usePictureSwipeStore.getState();
    run = isStill ? { ...now, share: target === now.to ? 1 : 0 } : stepRun(now, target, step);
    if (isRunOver(run, target)) return end();
    const view = { width: viewport.snesWidth, height: viewport.snesHeight }, edge = edgeAt(run.share, view.width);
    showSide(original, run, edge / view.width);
    fitSwipeRibbon(ribbon, look, viewport);
    line?.draw({ edge, isRight: target === run.to, view, seconds });
    return true;
  };

  return {
    frame: (game: HTMLCanvasElement, viewport: ViewportInfo, time: number): boolean => {
      const { target, isMoving } = usePictureSwipeStore.getState();
      const step = before > 0 ? Math.min(LONGEST_STEP_SECONDS, (time - before) / 1000) : 0;
      before = time;
      seconds += step;
      if (isMoving && !run) {
        run = { to: target, share: 0, frames: 0 };
        resting = 0;
        line ??= createSwipeRibbon(ribbon, look);
        ribbon.hidden = false;
      }
      const isPainted = painter.paint(original, game);
      if (run) {
        const goesOn = move(viewport, run, step);
        if (goesOn && isPainted) original.hidden = false;
        if (!goesOn) before = 0;
        return goesOn;
      }
      resting -= 1;
      if (resting > 0) return true;
      before = 0;
      return hide();
    },
    dispose: () => {
      line?.dispose();
      painter.rest();
      original.hidden = true;
      ribbon.hidden = true;
      if (usePictureSwipeStore.getState().isMoving) usePictureSwipeStore.getState().settle();
    },
  };
};

export { createSwipeEngine };
