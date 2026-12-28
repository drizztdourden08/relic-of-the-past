/* @layer renderer-app @kind component */
import type { UIMode } from '@rotp/game-data';
import { isMainHudVisibleForMode } from '@app/hud/hud-visibility';
import { HudLayoutPicture } from '@app/views/HudLayoutView/sub-components/HudLayoutPicture';
import '@app/views/GameLayer/GameLayer.css';
import '@app/views/GameOverlay/GameOverlay.css';
import { PictureSpace } from '../../parts/PictureSpace';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';

const HudRoute = ({ options }: RoutePageProps) => {
  const hasHud = useStreamStore((s) => s.slices.hud !== undefined);
  const gameMode = useStreamStore((s) => s.slices.overlays?.gameMode);
  if (!hasHud || !isMainHudVisibleForMode((gameMode ?? 'gameplay') as UIMode, true)) return null;

  return (
    <PictureSpace scale={Number(options.scale ?? 0)}>
      <HudLayoutPicture />
    </PictureSpace>
  );
};

export { HudRoute };
