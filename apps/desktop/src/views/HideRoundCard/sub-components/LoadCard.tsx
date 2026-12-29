/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Card, Spinner, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { problemText } from '@app/hide-draft';
import type { RoundProblem } from '@app/stores/hide-store';
import { LeaveButton } from './LeaveButton';

const LoadCard = ({ problem }: { problem: RoundProblem | null }) => {
  const t = useT();
  return (
    <Card className="hide-card__card">
      <Stack gap="md" align="center">
        {problem === null ? <Spinner /> : null}
        <Text as="p">{problem === null ? t('hide-and-seek:wait.loading') : problemText(problem, t)}</Text>
        {problem !== null && <LeaveButton />}
      </Stack>
    </Card>
  );
};

export { LoadCard };
