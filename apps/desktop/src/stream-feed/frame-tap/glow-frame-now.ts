/* @layer renderer-lib @kind logic */
import { wasmGetViewportInfo, wasmStreamCleanFrame } from '@rotp/game-core';
import type { StreamPicture } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { glowViewportFlags } from '@app/views/GameLayer/behavior/glow-viewport-flags';

const glowFrameNow = (): StreamPicture | null => {
  if (liveSettingsNow()?.overworldEdgeEffect !== true) return null;
  const viewport = wasmGetViewportInfo();
  if (!viewport?.isGameplay || !glowViewportFlags(viewport).isOverworld) return null;
  return wasmStreamCleanFrame();
};

export { glowFrameNow };
