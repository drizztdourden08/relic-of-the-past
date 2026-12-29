/* @layer bridge-wasm @kind logic */
import { isRoundRunning, restartPreparedRound, startPreparedRound } from '@app/game/prepared-round';
import type { BuiltRound, PreparedRound } from '@app/game/prepared-round';
import { hidePieces } from '@app/stores/hide-piece-feed';
import { HIDE_ROUND_AT_REST, useHideStore } from '@app/stores/hide-store';

const enterRound = async (round: PreparedRound, building?: Promise<BuiltRound>): Promise<boolean> => {
  hidePieces.set(null);
  useHideStore.setState({ ...HIDE_ROUND_AT_REST, isLoading: true, problem: null });
  const start = isRoundRunning()
    ? { ok: restartPreparedRound(), failure: 'state-refused' as const }
    : await startPreparedRound(round, building);
  useHideStore.setState({ isLoading: false, problem: start.ok ? null : start.failure });
  return start.ok;
};

export { enterRound };
