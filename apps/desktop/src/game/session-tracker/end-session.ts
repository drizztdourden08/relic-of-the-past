/* @layer bridge-wasm @kind logic */
import type { PlaySession } from '@rotp/game-core';
import { log } from '../../log-bus';
import { saveSession } from '../../storage/profile-data-store';
import { sessionTrackerState } from '@rotp/game-core';
import { stopPlayClock } from './stop-play-clock';

const endSession = async (): Promise<PlaySession | null> => {
  const { activeSession } = sessionTrackerState;
  if (!activeSession) return null;

  const now = Date.now();
  const session: PlaySession = {
    id: activeSession.id,
    profileId: activeSession.profileId,
    startedAt: activeSession.startedAt,
    endedAt: now,
    durationMs: now - activeSession.startedAt,
    stats: {},
  };

  log.app(`[Session] Ended session ${session.id} (${Math.round(session.durationMs / 1000)}s)`);
  sessionTrackerState.activeSession = null;
  const counted = stopPlayClock();

  try {
    await saveSession(session.profileId, session);
  } catch {
    log.error('[Session] Failed to persist session');
  }
  await counted;

  return session;
};

export { endSession };
