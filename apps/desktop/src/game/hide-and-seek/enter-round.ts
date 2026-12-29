/* @layer bridge-wasm @kind logic */
import type { HideRules } from '@rotp/play-modes';
import { isRoundRunning, restartPreparedRound, startPreparedRound } from '@app/game/prepared-round';
import { HIDE_ROUND_AT_REST, useHideStore } from '@app/stores/hide-store';
import { START_PLACE } from './hide-and-seek.constants';

const enterRound = async (playerName: string, rules: HideRules): Promise<boolean> => {
  useHideStore.setState({ ...HIDE_ROUND_AT_REST, isLoading: true, problem: null });
  const start = isRoundRunning()
    ? { ok: restartPreparedRound(), failure: 'state-refused' as const }
    : await startPreparedRound({ playerName, place: START_PLACE, rules });
  useHideStore.setState({ isLoading: false, problem: start.ok ? null : start.failure });
  return start.ok;
};

export { enterRound };
