/* @layer renderer-components @kind logic */
import { readCoreLight, viewOrigin } from '@rotp/game-core';
import type { ShadowCastingProject } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { litSize } from './lit-size';
import { PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPicture } from './useShadowCastingLoop.type';

interface LitFrame {
  lit: LitPicture;
  project: ShadowCastingProject;
  picture: HTMLCanvasElement;
  canvas: HTMLCanvasElement;
  step: number;
  time: number;
}

const drawLitPicture = ({ lit, project, picture, canvas, step, time }: LitFrame): boolean => {
  const core = readCoreLight();
  const viewport = wasmGetViewportInfo();
  const pictureStep = PICTURE_STEPS[step];
  if (!core || !viewport || !pictureStep) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { width, height } = litSize(canvas, pictureStep.longestSide);
  lit.renderer.resize(width, height);
  lit.renderer.setQuality(pictureStep.quality);
  return lit.live.draw({
    project, core, time,
    view: { picture, left: viewLeft, top: viewTop, width: core.mask.width, height: core.mask.height },
  });
};

export { drawLitPicture };
