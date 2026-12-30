/* @layer renderer-components @kind logic */
import { buildRibbonMesh, createRibbonRenderer } from '@rotp/game-core';
import type { RibbonFrame, RibbonLook, RibbonMesh } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { ribbonColours } from '@app/path-guide';
import type { SwipeRibbon } from '../PictureSwipe.type';
import { DIM_LIGHT, FULL_LIGHT, RIBBON_SCALE, RIBBON_TAIL, WHOLE_LINE } from '../PictureSwipe.constants';

const NO_BLACK: RibbonFrame['black'] = { left: 0, top: 0, right: 0, bottom: 0 };

const upright = (height: number): RibbonMesh => buildRibbonMesh([{ x: 0, y: -RIBBON_TAIL }, { x: 0, y: height + RIBBON_TAIL }], []);

const createSwipeRibbon = (canvas: HTMLCanvasElement, look: RibbonLook): SwipeRibbon | null => {
  const renderer = createRibbonRenderer(canvas, look);
  if (!renderer) return null;
  let line: { height: number; mesh: RibbonMesh } | null = null;
  const base = { black: NO_BLACK, hudAt: { x: -WHOLE_LINE, y: -WHOLE_LINE }, light: FULL_LIGHT, moves: true };
  return {
    draw: ({ edge, isRight, view, seconds }) => {
      const settings = liveSettingsNow();
      if (!settings) return;
      const [width, height] = [view.width / RIBBON_SCALE, view.height / RIBBON_SCALE];
      if (line?.height !== height) line = { height, mesh: upright(height) };
      renderer.draw({
        ...base, view: { left: -edge / RIBBON_SCALE, top: 0, width, height }, ways: [{ mesh: line.mesh, from: 0, grown: WHOLE_LINE, fade: 1 }],
        seconds, colours: ribbonColours(settings), strength: settings.dimFlashes ? DIM_LIGHT : FULL_LIGHT, blownUp: { grain: RIBBON_SCALE, trail: isRight ? 1 : -1 },
      });
    },
    clear: () => renderer.draw({ ...base, view: { left: 0, top: 0, width: 1, height: 1 }, ways: [], seconds: 0, colours: [[0, 0, 0], [0, 0, 0]], strength: 0 }),
    dispose: renderer.dispose,
  };
};

export { createSwipeRibbon };
