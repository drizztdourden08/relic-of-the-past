/* @layer renderer-components @kind logic */
import { armLightScene, readCoreLight } from '@rotp/game-core';
import type { RibbonRenderer } from '@rotp/game-core';
import { LAYER_USER } from '../PathRibbon.constants';
import type { LayerWatch } from '../PathRibbon.type';

const createLayerWatch = ({ setLayers }: Pick<RibbonRenderer, 'setLayers'>): LayerWatch => {
  let isArmed = false;
  const arm = (isShown: boolean): void => {
    if (isShown !== isArmed) armLightScene(LAYER_USER, isShown ? 'record' : 'off');
    isArmed = isShown;
  };

  return {
    look: (isShown) => {
      arm(isShown);
      const core = isShown ? readCoreLight() : null;
      const mask = core?.isFresh ? core.mask : null;
      setLayers(mask);
      return mask !== null;
    },
    stop: () => arm(false),
  };
};

export { createLayerWatch };
