/* @layer renderer-components @kind logic */
import { readCoreLight, viewOrigin, windNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';

const stepWind = (time: number): void => {
  const light = readCoreLight(), viewport = wasmGetViewportInfo();
  if (!light?.isFresh || !viewport) return;
  const { viewLeft, viewTop } = viewOrigin(viewport), { mask: { width, height }, mainModule } = light;
  windNow.step({ time, mainModule, middle: [viewLeft + width / 2, viewTop + height / 2] });
};

export { stepWind };
