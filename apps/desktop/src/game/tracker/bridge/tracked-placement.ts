/* @layer bridge-wasm @kind logic */
import { normalPlacement } from '@rotp/navigation';
import type { Placement } from '@rotp/randomizer';
import { palaceOn } from '../../live-settings';
import { getSessionState } from '../../randomizer-client/session-store/get-session-state';

const trackedPlacement = (): Placement | null => {
  const { session, placement } = getSessionState();
  if (placement !== null) return placement;
  return session === null ? normalPlacement(palaceOn()) : null;
};

export { trackedPlacement };
