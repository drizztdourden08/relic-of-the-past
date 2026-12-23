/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { rootOfProblem } from '../../behavior/root-of-problem';
import { NOTICES_MISSING_REASON, SHOWN_PROBLEMS } from '../../HudPacks.constants';
import type { ShipProblemsProps } from './ShipProblems.type';

const ShipProblems = (props: ShipProblemsProps) => {
  const { problems, onGoTo, onAddNotices } = props;
  const t = useT();
  const broken = problems.filter((problem) => problem.reason !== NOTICES_MISSING_REASON);

  return (
    <Stack gap="sm">
      {broken.length < problems.length && (
        <Callout
          tone="warning"
          title={t('hud-editor:packs.notices-title')}
          action={<Button size="sm" onClick={onAddNotices}>{t('hud-editor:packs.notices-add')}</Button>}
        >
          {t('hud-editor:packs.notices-text')}
        </Callout>
      )}
      {broken.slice(0, SHOWN_PROBLEMS).map((problem) => (
        <Callout
          key={`${problem.path}: ${problem.reason}`}
          tone="danger"
          title={t('hud-editor:packs.broken-title')}
          action={<Button size="sm" onClick={() => onGoTo(rootOfProblem(problem))}>{t('hud-editor:packs.go-there')}</Button>}
        >
          <Text variant="caption">{`${problem.path}: ${problem.reason}`}</Text>
        </Callout>
      ))}
    </Stack>
  );
};

export { ShipProblems };
