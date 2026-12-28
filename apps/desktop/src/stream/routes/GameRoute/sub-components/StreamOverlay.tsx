/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { QuickMenuLayer } from '@app/hud';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { TitleView } from '@app/title';
import { DeliveryQueueIndicator } from '@app/views/DeliveryQueueIndicator';
import { DialogView } from '@app/views/DialogView';
import { useHudRenderable } from '@app/views/GameOverlay/behavior/useHudRenderable';
import { useMenuSlide } from '@app/views/GameOverlay/behavior/useMenuSlide';
import { PauseLayer } from '@app/views/GameOverlay/sub-components/PauseLayer';
import { LocationNotification } from '@app/views/LocationNotification';
import '@app/views/GameOverlay/GameOverlay.css';
import type { StreamOverlaysProps } from '../GameRoute.type';
import { StreamHud } from './StreamHud';

const StreamOverlay = ({ width, height, withHud }: StreamOverlaysProps) => {
  const hud = useHudRenderable();
  const enhancedDialogBox = useDialogSettingsStore((s) => s.box) === 'enhanced';
  const reimaginedTitle = useTitleSettingsStore((s) => s.screen) === 'reimagined';
  const slide = useMenuSlide(hud.enhancedHudMode && hud.spriteHudRenderable);

  return (
    <Box className="game-layer__picture game-overlay" style={{ width, height }}>
      {hud.showPauseMenu && <PauseLayer enhancedRenderable={hud.enhancedRenderable} slide={slide} />}
      {withHud && hud.showMainSlot && <StreamHud hud={hud} slide={slide} />}
      {hud.showMainSlot && hud.enhancedRenderable && <QuickMenuLayer />}
      {reimaginedTitle && hud.gameMode === 'title' && <TitleView profileId={null} />}
      {enhancedDialogBox && <DialogView />}
      <LocationNotification height={height} />
      <DeliveryQueueIndicator />
    </Box>
  );
};

export { StreamOverlay };
