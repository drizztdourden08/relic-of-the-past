/* @layer bridge-wasm @kind logic */
import { GOAL_CHECK, GOAL_REACHED } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { isFileInPlay } from '../randomizer-client/file-in-play';
import { seedGoalInPlay } from '../seed-goal';
import { getCompletedChecks, getEventStatus, onCompletedChecksChanged, onEventStatusChanged } from '../tracker';

const watchOpened = (): readonly (() => void)[] => {
  const look = (): void => {
    if (!isFileInPlay()) return;
    const opened = getCompletedChecks();
    const goal = seedGoalInPlay() === undefined ? GOAL_CHECK : GOAL_REACHED;
    useToldStore.getState().add({ named: [...opened], isFinished: opened.has(goal) || getEventStatus().get(goal) === true });
  };
  return [onCompletedChecksChanged(look), onEventStatusChanged(look)];
};

export { watchOpened };
