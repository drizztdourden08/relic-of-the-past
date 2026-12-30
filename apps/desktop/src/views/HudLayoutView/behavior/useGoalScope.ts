/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';

const useGoalScope = (): Record<string, number> => {
  const have = useGameUIStore((s) => s.goal.have);
  const need = useGameUIStore((s) => s.goal.need);

  return useMemo(() => ({ goal_have: have, goal_need: need }), [have, need]);
};

export { useGoalScope };
