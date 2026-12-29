/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { LocationNotification } from '../LocationNotification';
import { DeliveryQueueIndicator } from '../DeliveryQueueIndicator';
import { DialogView } from '../DialogView';
import { PlayerNames } from '../PlayerNames';
import { useLocationNotification } from '../../hooks/useLocationNotification';
import { useDialogSettingsStore } from '../../stores/dialog-settings-store';
import { useTitleSettingsStore } from '../../stores/title-settings-store';
import { QuickMenuLayer } from '../../hud';
import { TitleView } from '../../title';
import { useDeliveryQueueSync } from './behavior/useDeliveryQueueSync';
import { useEnhancedAspectWatch } from './behavior/useEnhancedAspectWatch';
import { useHudRenderable } from './behavior/useHudRenderable';
import { useMenuSlide } from './behavior/useMenuSlide';
import { MainHudLayer } from './sub-components/MainHudLayer';
import { PauseLayer } from './sub-components/PauseLayer';
import type { GameOverlayProps } from './GameOverlay.type';
import './GameOverlay.css';

const GameOverlay = ({ width, height, profileId }: GameOverlayProps) => {
  const hud = useHudRenderable();
  const enhancedDialogBox = useDialogSettingsStore((s) => s.box) === 'enhanced';
  const reimaginedTitle = useTitleSettingsStore((s) => s.screen) === 'reimagined';
  const slide = useMenuSlide(hud.enhancedHudMode && hud.spriteHudRenderable);

  useLocationNotification();
  useEnhancedAspectWatch();
  useDeliveryQueueSync();

  return (
    <Box className="game-layer__picture game-overlay" style={{ width, height }}>
      <PlayerNames width={width} height={height} />
      {hud.showPauseMenu && <PauseLayer enhancedRenderable={hud.enhancedRenderable} slide={slide} />}
      {hud.showMainSlot && (
        <MainHudLayer
          spriteHudRenderable={hud.spriteHudRenderable}
          enhancedRenderable={hud.enhancedRenderable}
          slide={slide}
        />
      )}
      {hud.showMainSlot && hud.enhancedRenderable && <QuickMenuLayer />}
      {reimaginedTitle && hud.gameMode === 'title' && <TitleView profileId={profileId ?? null} />}
      {enhancedDialogBox && <DialogView />}
      <LocationNotification height={height} />
      <DeliveryQueueIndicator />
    </Box>
  );
};

export { GameOverlay };
