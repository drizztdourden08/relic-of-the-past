/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { UIMode } from '@rotp/game-data';
import { isMainHudVisibleForMode } from '@app/hud/hud-visibility';
import { PauseMark } from '@app/views/GameLayer/sub-components/PauseMark';
import { HudLayoutPicture } from '@app/views/HudLayoutView/sub-components/HudLayoutPicture';
import '@app/views/GameOverlay/GameOverlay.css';
import { NoticeList } from '../../../parts/NoticeList';
import { StreamDialog } from '../../../parts/StreamDialog';
import { useStreamStore } from '../../../store/useStreamStore';
import type { StreamOverlaysProps } from '../GameRoute.type';
import { LocationBanner } from './LocationBanner';

const StreamOverlays = ({ width, height, withHud }: StreamOverlaysProps) => {
  const overlays = useStreamStore((s) => s.slices.overlays);
  const hasHud = useStreamStore((s) => s.slices.hud !== undefined);
  if (!overlays) return null;
  const hudShown = withHud && hasHud && isMainHudVisibleForMode(overlays.gameMode as UIMode, true);

  return (
    <>
      {overlays.pause === 'manual' && <PauseMark />}
      <Box className="game-layer__picture game-overlay" style={{ width, height }}>
        {hudShown && <HudLayoutPicture />}
        {overlays.dialogBox === 'enhanced' && <StreamDialog />}
        <LocationBanner text={overlays.location?.text ?? null} />
      </Box>
      <Box className="game-layer__picture check-toasts" style={{ width, height }}>
        <NoticeList notices={overlays.toasts} />
      </Box>
    </>
  );
};

export { StreamOverlays };
