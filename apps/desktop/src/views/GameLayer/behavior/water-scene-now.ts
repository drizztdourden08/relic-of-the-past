/* @layer renderer-components @kind logic */
import { readCoreColors, readCoreLight, viewOrigin } from '@rotp/game-core';
import type { LiveWater, WaterScene } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';

const waterSceneNow = (live: LiveWater, time: number): WaterScene | null => {
  const core = readCoreLight(), colors = readCoreColors(), viewport = wasmGetViewportInfo();
  if (!core || !colors || !viewport) return null;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  return live.follow({ core, colors, left: viewLeft, top: viewTop, time });
};

export { waterSceneNow };
