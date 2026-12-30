/* @layer renderer-components @kind component */
import { QuickMenuLayer } from '@app/hud';
import { ValueBox } from '@app/primitives/ValueBox';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { TitleView } from '@app/title';
import { DeliveryQueueIndicator } from '../../DeliveryQueueIndicator';
import { DialogView } from '../../DialogView';
import { FileSelectView } from '../../FileSelectView';
import { GoalCountPicture } from '../../HudLayoutView';
import { LocationNotification } from '../../LocationNotification';
import { useHudRenderable } from '../behavior/useHudRenderable';
import { useShowsGoalCount } from '../behavior/useShowsGoalCount';
import { useMenuSlide } from '../behavior/useMenuSlide';
import type { PictureLayersProps } from '../GameOverlay.type';
import { PauseLayer } from './PauseLayer';

const PictureLayers = ({ width, height, profileId, mainHud, children }: PictureLayersProps) => {
  const hud = useHudRenderable();
  const enhancedDialogBox = useDialogSettingsStore((s) => s.box) === 'enhanced';
  const reimaginedTitle = useTitleSettingsStore((s) => s.screen) === 'reimagined';
  const showsGoalCount = useShowsGoalCount(hud);
  const slide = useMenuSlide(hud.enhancedHudMode && hud.spriteHudRenderable);

  return (
    <ValueBox className="game-layer__picture game-overlay" values={{ width, height }}>
      {children}
      {hud.showPauseMenu && <PauseLayer enhancedRenderable={hud.enhancedRenderable} slide={slide} />}
      {hud.showMainSlot && mainHud(hud, slide)}
      {showsGoalCount && <GoalCountPicture />}
      {hud.showMainSlot && hud.enhancedRenderable && <QuickMenuLayer />}
      {reimaginedTitle && hud.gameMode === 'title' && <TitleView profileId={profileId} />}
      {enhancedDialogBox && <DialogView />}
      <FileSelectView />
      <LocationNotification height={height} />
      <DeliveryQueueIndicator />
    </ValueBox>
  );
};

export { PictureLayers };
