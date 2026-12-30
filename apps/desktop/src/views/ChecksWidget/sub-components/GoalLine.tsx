/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Status, Text } from '@drizztdourden08/tessera/primitives';
import { goalStepsOf, seedGoalInPlay } from '@app/game/seed-goal';
import { useGameUIStore } from '@app/stores/game-ui-store';
import './GoalLine.css';

const GoalLine = () => {
  const t = useT();
  const progress = useGameUIStore((s) => s.goal);
  const dungeonProgress = useGameUIStore((s) => s.dungeonProgress);
  const goal = seedGoalInPlay();
  if (goal === undefined) return null;
  const { conditions, needs } = goal;

  return (
    <Box className="goal-line">
      <Text className="goal-line__title">
        {needs < conditions.length ? t('views-checks:goal.some', { count: needs }) : t('views-checks:goal.all')}
      </Text>
      {goalStepsOf(goal, { goal: progress, dungeonProgress }).map(({ condition, have, need, isMet }) => (
        <Status key={condition} tone={isMet ? 'success' : 'neutral'} dot>
          {t(`randomizer-world:block.goal.${condition}`)}{need > 0 ? ` ${have}/${need}` : ''}
        </Status>
      ))}
    </Box>
  );
};

export { GoalLine };
