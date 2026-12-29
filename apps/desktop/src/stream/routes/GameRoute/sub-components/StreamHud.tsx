/* @layer renderer-app @kind component */
import { HudView } from '@app/hud';
import { HudLayoutPicture } from '@app/views/HudLayoutView/sub-components/HudLayoutPicture';
import type { StreamHudProps } from '../GameRoute.type';

const StreamHud = ({ hud, slide }: StreamHudProps) => {
  if (!hud.spriteHudRenderable) return hud.enhancedRenderable ? <HudLayoutPicture /> : null;

  return (
    <HudView
      slideTransform={slide.menuVisible ? 'translateY(100%)' : 'translateY(0)'}
      slideTransition={slide.transition}
    />
  );
};

export { StreamHud };
