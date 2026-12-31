/* @layer renderer-components @kind logic */
import { armLightScene, floorBelow, givesWay, quartersShown, readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import type { HoleScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { effectsRest } from '@app/game/picture-swap';
import { HOLES_USER } from './useFluidHoles.constants';
import type { HoleFrame } from './useFluidHoles.type';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';

const paintHoles = ({ renderer, live, picture, time }: HoleFrame): HoleScene | null => {
  const isResting = effectsRest();
  armLightScene(HOLES_USER, isResting ? 'off' : 'recordAllWithEntries');
  if (isResting || givesWay()) {
    live.hide();
    return null;
  }
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { blackLeft, blackTop, blackRight, blackBottom } = viewport, { width, height } = core.mask;
  const scene = live.follow({
    core, colors, left: viewLeft, top: viewTop + FIRST_GROUND_ROW, time, below: floorBelow(),
    quarters: quartersShown(), drawnBox: [blackLeft, blackTop, width - blackRight, height - blackBottom],
  });
  return scene && renderer.render(picture, scene) ? scene : null;
};

export { paintHoles };
