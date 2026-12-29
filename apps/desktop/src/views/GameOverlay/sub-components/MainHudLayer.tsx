/* @layer renderer-components @kind component */
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { HudLayoutView, HudView } from '../../../hud';
import { HudUnavailableNotice } from '../../HudUnavailableNotice';
import type { MainHudLayerProps } from '../GameOverlay.type';

const MainHudLayer = ({ spriteHudRenderable, enhancedRenderable, slide }: MainHudLayerProps) => {
  const picturesPending = useSpriteAvailabilityStore((s) => s.pending);
  if (spriteHudRenderable) {
    return (
      <HudView
        slideTransform={slide.menuVisible ? 'translateY(100%)' : 'translateY(0)'}
        slideTransition={slide.transition}
      />
    );
  }
  if (enhancedRenderable) return <HudLayoutView />;
  return picturesPending ? null : <HudUnavailableNotice />;
};

export { MainHudLayer };
