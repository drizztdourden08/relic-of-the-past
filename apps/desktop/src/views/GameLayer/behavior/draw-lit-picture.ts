/* @layer renderer-components @kind logic */
import { readCoreLight, viewOrigin } from '@rotp/game-core';
import type { LitWhere } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { clockNow } from './clock-now';
import { flameNow } from './flame-now';
import { landGoesOn } from './land-goes-on';
import { litSize } from './lit-size';
import { FIRST_GROUND_ROW, PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitFrame } from './useShadowCastingLoop.type';

const drawLitPicture = ({ lit, project, picture, isClean, roomWater, step, time }: LitFrame): LitWhere => {
  const core = readCoreLight();
  const viewport = wasmGetViewportInfo();
  const pictureStep = PICTURE_STEPS[step];
  if (!core || !viewport || !pictureStep) return 'none';
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { blackLeft, blackTop, blackRight, blackBottom } = viewport;
  const { width: across, height: down } = core.mask;
  if (across === 0 || down === 0) return 'none';
  const { width, height } = litSize(picture, pictureStep.longestSide);
  lit.renderer.resize(width, height);
  lit.renderer.setQuality(pictureStep.quality);
  return lit.live.draw({
    project, core, time, clock: clockNow(), flame: flameNow(), sword: lit.sword.now(),
    view: {
      picture: roomWater?.() ?? picture, isClean, waterOver: roomWater, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, width: across, height: down,
      drawnBox: [blackLeft, blackTop, across - blackRight, down - blackBottom], goesOn: landGoesOn(),
    },
  });
};

export { drawLitPicture };
