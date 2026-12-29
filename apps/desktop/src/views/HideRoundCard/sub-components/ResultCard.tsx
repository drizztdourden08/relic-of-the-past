/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Card, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { nextHider } from '@rotp/play-modes';
import { PadButton } from '@app/compounds/PadButton';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useVerbControls, useVerbPress } from '@app/hooks/pad-verbs';
import { useHideStore } from '@app/stores/hide-store';
import { GO_VERBS } from '../HideRoundCard.constants';
import type { RoundCardProps } from '../HideRoundCard.type';
import { LeaveButton } from './LeaveButton';
import { ResultTexts } from './ResultTexts';

const ResultCard = ({ game, me }: RoundCardProps) => {
  const t = useT();
  const ready = useHideStore((s) => s.table?.ready) ?? [];
  const isLast = game.end !== null;
  const isWaiting = !isLast && ready.includes(me);
  const go = (): void => hideAndSeek.ask(isLast ? 'leave' : 'ready');
  const controls = useVerbControls(GO_VERBS);
  useVerbPress({ verbs: GO_VERBS, isOn: !isWaiting, onPress: go });
  const nextLabel = isWaiting ? t('hide-and-seek:over.waiting') : t('hide-and-seek:over.ready');

  return (
    <Card className="hide-card__card hide-card__card--wide">
      <Stack gap="md">
        <ResultTexts game={game} />
        <RoundPoints game={game} me={me} ready={isLast ? [] : ready} />
        {!isLast && <Text as="p" tone="faint">{t('hide-and-seek:over.next', { name: nextHider(game) ?? '' })}</Text>}
        <Flex gap="sm" justify="end" wrap>
          {!isLast && <LeaveButton />}
          <PadButton variant="primary" autoFocus disabled={isWaiting} label={isLast ? t('hide-and-seek:over.back') : nextLabel} controls={controls} onClick={go} />
        </Flex>
      </Stack>
    </Card>
  );
};

export { ResultCard };
