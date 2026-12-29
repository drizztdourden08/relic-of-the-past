/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Card, Flex, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { all } from '@rotp/game-data';
import { nextHider } from '@rotp/play-modes';
import { RoundPoints } from '@app/compounds/RoundPoints';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { screenName } from '@app/game/record-text';
import { useHideStore } from '@app/stores/hide-store';
import { usePadPress } from '../behavior/usePadPress';
import type { RoundCardProps } from '../HideRound.type';

const nameOfScreen = (screenId: string | null): string | null => {
  const screen = all('screen').find(({ id }) => id === screenId);
  return screen === undefined ? null : screenName(screen);
};

const ResultCard = ({ game, me }: RoundCardProps) => {
  const t = useT();
  const ready = useHideStore((s) => s.table?.ready) ?? [];
  const revealed = nameOfScreen(useHideStore((s) => s.revealed));
  const { round, end } = game;
  const isReady = ready.includes(me);
  const go = (): void => hideAndSeek.ask(end === null ? 'ready' : 'leave');
  usePadPress(!isReady || end !== null, go);

  return (
    <Card className="hide-card__card hide-card__card--wide">
      <Stack gap="md">
        <Text as="h2" variant="title">{end === null ? t('hide-and-seek:over.title', { number: round.number }) : t('hide-and-seek:over.end')}</Text>
        {revealed !== null && <Text as="p">{t('hide-and-seek:over.where', { name: round.hider, place: revealed })}</Text>}
        <RoundPoints game={game} me={me} ready={end === null ? ready : []} />
        {end === null && <Text as="p" tone="faint">{t('hide-and-seek:over.next', { name: nextHider(game) ?? '' })}</Text>}
        <Flex gap="sm" justify="end" wrap>
          {end === null && <Button variant="ghost" onClick={() => hideAndSeek.ask('leave')}>{t('hide-and-seek:tool.leave')}</Button>}
          <Button variant="primary" autoFocus disabled={end === null && isReady} onClick={go}>
            {end === null ? t(isReady ? 'hide-and-seek:over.waiting' : 'hide-and-seek:over.ready') : t('hide-and-seek:over.back')}
          </Button>
        </Flex>
      </Stack>
    </Card>
  );
};

export { ResultCard };
