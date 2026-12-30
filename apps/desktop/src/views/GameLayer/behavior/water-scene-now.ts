/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import type { LiveWater, WaterParts, WaterScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { landGoesOn } from './land-goes-on';
import { FIRST_LINE } from './useHdWater.constants';

const waterSceneNow = (live: LiveWater, parts: WaterParts, time: number): WaterScene | null => {
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { blackLeft, blackTop, blackRight, blackBottom } = viewport, { width, height } = core.mask;
  return live.follow({
    project: useLightStudioStore.getState().project, core, parts, colors, left: viewLeft, top: viewTop + FIRST_LINE, time,
    drawnBox: [blackLeft, blackTop, width - blackRight, height - blackBottom], goesOn: landGoesOn(),
  });
};

export { waterSceneNow };
