/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Card, Spinner, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { problemText } from '@app/hide-draft';
import type { RoundProblem } from '@app/stores/hide-store';

const LoadCard = ({ problem }: { problem: RoundProblem | null }) => {
  const t = useT();
  return (
    <Card className="hide-card__card">
      <Stack gap="md" align="center">
        {problem === null ? <Spinner /> : null}
        <Text as="p">{problem === null ? t('hide-and-seek:wait.loading') : problemText(problem, t)}</Text>
        {problem !== null && <Button variant="primary" autoFocus onClick={() => hideAndSeek.ask('leave')}>{t('hide-and-seek:tool.leave')}</Button>}
      </Stack>
    </Card>
  );
};

export { LoadCard };
