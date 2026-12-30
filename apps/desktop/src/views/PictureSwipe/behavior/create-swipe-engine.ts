/* @layer renderer-components @kind logic */
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import type { SwipeRun } from '../PictureSwipe.type';
import { FRAMES_TO_REST, LONGEST_STEP_SECONDS } from '../PictureSwipe.constants';
import { createOriginalPainter } from './create-original-painter';
import { createSwipeRibbon } from './create-swipe-ribbon';
import { drawRun } from './draw-run';
import { isRunOver } from './is-run-over';
import { stepRun } from './step-run';

const createSwipeEngine = ({ original, ribbon, look, isStill }: { original: HTMLCanvasElement; ribbon: HTMLCanvasElement; look: RibbonLook; isStill: boolean }) => {
  const painter = createOriginalPainter(), line = createSwipeRibbon(ribbon, look);
  let run: SwipeRun | null = null;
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
    run = isStill ? { ...now, share: target === now.to ? 1 : 0 } : stepRun(now, target, wayIn(step));
    if (isRunOver(run, target)) return end();
    drawRun({ original, ribbon, look }, { run, line, viewport, isRight: target === run.to, seconds });
    return true;
  };

  return {
    prepare: (game: HTMLCanvasElement, viewport: ViewportInfo): void => {
      if (run || usePictureSwipeStore.getState().isMoving) return;
      painter.paint(original, game);
      drawRun({ original, ribbon, look }, { run: { to: 'original', share: 0.5, frames: 0 }, line, viewport, isRight: true, seconds: 0 });
      line?.clear();
      painter.rest();
    },
    frame: (game: HTMLCanvasElement, viewport: ViewportInfo, time: number): boolean => {
      const { target, isMoving } = usePictureSwipeStore.getState();
      const step = before > 0 ? Math.min(LONGEST_STEP_SECONDS, (time - before) / 1000) : 0;
      before = time;
      seconds += step;
      if (isMoving && !run) {
        run = { to: target, share: 0, frames: 0 };
        resting = 0;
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
