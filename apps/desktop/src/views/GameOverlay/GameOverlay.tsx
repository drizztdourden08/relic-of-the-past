/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useLocationNotification } from '../../hooks/useLocationNotification';
import { useDeliveryQueueSync } from './behavior/useDeliveryQueueSync';
import { useEnhancedAspectWatch } from './behavior/useEnhancedAspectWatch';
import { HideRoundLayer } from '../HideRoundLayer';
import { ModHud } from '../ModHud';
import { PlayerNames } from '../PlayerNames';
import { MainHudLayer } from './sub-components/MainHudLayer';
import { PictureLayers } from './sub-components/PictureLayers';
import type { GameOverlayProps, PictureLayersProps } from './GameOverlay.type';
import './GameOverlay.css';

const GameOverlay = ({ width, height, profileId }: GameOverlayProps) => {
  useLocationNotification();
  useEnhancedAspectWatch();
  useDeliveryQueueSync();

  const mainHud: PictureLayersProps['mainHud'] = useCallback(({ spriteHudRenderable, enhancedRenderable }, slide) => (
    <MainHudLayer spriteHudRenderable={spriteHudRenderable} enhancedRenderable={enhancedRenderable} slide={slide} />
  ), []);

  return (
    <PictureLayers width={width} height={height} profileId={profileId ?? null} mainHud={mainHud}>
      <PlayerNames width={width} height={height} />
      <HideRoundLayer height={height} />
      <ModHud />
    </PictureLayers>
  );
};

export { GameOverlay };
