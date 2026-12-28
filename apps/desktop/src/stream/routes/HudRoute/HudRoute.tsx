/* @layer renderer-app @kind component */
import { HudView } from '@app/hud';
import { isMainHudVisibleForMode } from '@app/hud/hud-visibility';
import { useHudRenderable } from '@app/views/GameOverlay/behavior/useHudRenderable';
import { HudLayoutPicture } from '@app/views/HudLayoutView/sub-components/HudLayoutPicture';
import '@app/views/GameLayer/GameLayer.css';
import '@app/views/GameOverlay/GameOverlay.css';
import { PictureSpace } from '../../parts/PictureSpace';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { useHudOnPicture } from './behavior/useHudOnPicture';
import { usePickedLayout } from './behavior/usePickedLayout';

const HudRoute = ({ options }: RoutePageProps) => {
  const mode = useStreamStore((s) => s.slices.hud?.values.game.mode);
  useHudOnPicture();
  const { spriteHudRenderable } = useHudRenderable();
  const isPicked = usePickedLayout(String(options.layout ?? ''));
  if (mode === undefined || !isMainHudVisibleForMode(mode, true)) return null;

  return (
    <PictureSpace scale={Number(options.scale ?? 0)}>
      {spriteHudRenderable && !isPicked ? <HudView /> : <HudLayoutPicture />}
    </PictureSpace>
  );
};

export { HudRoute };
