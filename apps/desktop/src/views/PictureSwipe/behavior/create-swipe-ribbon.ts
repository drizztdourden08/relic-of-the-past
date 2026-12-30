/* @layer renderer-components @kind logic */
import { buildRibbonMesh, createRibbonRenderer } from '@rotp/game-core';
import type { RibbonLook, RibbonMesh, RibbonPoint } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { ribbonColours } from '@app/path-guide';
import type { SwipeRibbon } from '../PictureSwipe.type';
import { NO_BLACK } from './create-swipe-ribbon.constants';
import { DIM_LIGHT, FULL_LIGHT, LEAN, RIBBON_TAIL, WHOLE_LINE } from '../PictureSwipe.constants';

const leaning = (height: number): RibbonMesh => {
  const at = (y: number): RibbonPoint => ({ x: LEAN * (height / 2 - y), y });
  return buildRibbonMesh([at(-RIBBON_TAIL), at(height + RIBBON_TAIL)], []);
};

const createSwipeRibbon = (canvas: HTMLCanvasElement, look: RibbonLook): SwipeRibbon | null => {
  const renderer = createRibbonRenderer(canvas, look);
  if (!renderer) return null;
  let line: { height: number; mesh: RibbonMesh } | null = null;
  const base = { black: NO_BLACK, hudAt: { x: -WHOLE_LINE, y: -WHOLE_LINE }, light: FULL_LIGHT, moves: true };
  return {
    draw: ({ edge, isRight, view, seconds }) => {
      const settings = liveSettingsNow();
      if (!settings) return;
      if (line?.height !== view.height) line = { height: view.height, mesh: leaning(view.height) };
      renderer.draw({
        ...base, view: { left: -edge, top: 0, ...view }, ways: [{ mesh: line.mesh, from: 0, grown: WHOLE_LINE, fade: 1 }],
        seconds, colours: ribbonColours(settings), strength: settings.dimFlashes ? DIM_LIGHT : FULL_LIGHT, trail: isRight ? 1 : -1,
      });
    },
    clear: () => renderer.draw({ ...base, view: { left: 0, top: 0, width: 1, height: 1 }, ways: [], seconds: 0, colours: [[0, 0, 0], [0, 0, 0]], strength: 0 }),
    dispose: renderer.dispose,
  };
};

export { createSwipeRibbon };
