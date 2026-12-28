/* @layer renderer-lib @kind logic */
import type { SessionKind, StreamSlices } from '@rotp/stream-views';
import type { RunKind } from '@rotp/game-data';
import { getSessionState, runKindOfSession } from '@app/game/randomizer-client';

const KIND_OF_RUN: Readonly<Record<RunKind, SessionKind>> = { normal: 'none', seed: 'local', online: 'online' };

const readStreamSession = (): StreamSlices['session'] => {
  const state = getSessionState();
  const kind = KIND_OF_RUN[runKindOfSession(state)];
  return { kind, seedLabel: kind === 'local' ? (state.placement?.seed ?? null) : null };
};

export { readStreamSession };
