/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Card, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { roundClock } from '@app/hide-draft';
import type { RoundCardProps } from '../HideRoundCard.type';
import { LeaveButton } from './LeaveButton';

const WaitCard = ({ game }: Pick<RoundCardProps, 'game'>) => {
  const t = useT();
  const { round, rules } = game;
  const note = rules.picture.kind === 'words' ? 'hide-and-seek:wait.note-words' : 'hide-and-seek:wait.note';
  return (
    <Card className="hide-card__card">
      <Stack gap="md" align="center">
        <Text variant="overline" tone="faint">{t('hide-and-seek:round.number', { number: round.number })}</Text>
        <Text as="h2" variant="title">{t('hide-and-seek:wait.title', { name: round.hider })}</Text>
        <Text className="hide-card__clock" role="timer" mono numeric>{roundClock(game)}</Text>
        <Text as="p" variant="caption" tone="faint">{t(note)}</Text>
        <LeaveButton />
      </Stack>
    </Card>
  );
};

export { WaitCard };
