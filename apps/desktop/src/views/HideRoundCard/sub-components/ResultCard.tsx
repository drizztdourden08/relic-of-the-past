/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Card, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { nextHider } from '@rotp/play-modes';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useHideStore } from '@app/stores/hide-store';
import { usePadPress } from '../behavior/usePadPress';
import type { RoundCardProps } from '../HideRoundCard.type';
import { ResultTexts } from './ResultTexts';

const ResultCard = ({ game, me }: RoundCardProps) => {
  const t = useT();
  const ready = useHideStore((s) => s.table?.ready) ?? [];
  const isLast = game.end !== null;
  const isWaiting = !isLast && ready.includes(me);
  const go = (): void => hideAndSeek.ask(isLast ? 'leave' : 'ready');
  usePadPress(!isWaiting, go);
  const nextLabel = isWaiting ? t('hide-and-seek:over.waiting') : t('hide-and-seek:over.ready');

  return (
    <Card className="hide-card__card hide-card__card--wide">
      <Stack gap="md">
        <ResultTexts game={game} />
        <RoundPoints game={game} me={me} ready={isLast ? [] : ready} />
        {!isLast && <Text as="p" tone="faint">{t('hide-and-seek:over.next', { name: nextHider(game) ?? '' })}</Text>}
        <Flex gap="sm" justify="end" wrap>
          {!isLast && <Button variant="ghost" onClick={() => hideAndSeek.ask('leave')}>{t('hide-and-seek:tool.leave')}</Button>}
          <Button variant="primary" autoFocus disabled={isWaiting} onClick={go}>{isLast ? t('hide-and-seek:over.back') : nextLabel}</Button>
        </Flex>
      </Stack>
    </Card>
  );
};

export { ResultCard };
