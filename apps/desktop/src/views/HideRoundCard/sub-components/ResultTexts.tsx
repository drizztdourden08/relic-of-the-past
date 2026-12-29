/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { all } from '@rotp/game-data';
import type { HideGame } from '@rotp/play-modes';
import { screenName } from '@app/game/record-text';
import { useHideStore } from '@app/stores/hide-store';

const ResultTexts = ({ game: { round, end } }: { game: HideGame }) => {
  const t = useT();
  const revealed = useHideStore((s) => s.revealed);
  const place = all('screen').find(({ id }) => id === revealed);
  return (
    <>
      <Text as="h2" variant="title">{end === null ? t('hide-and-seek:over.title', { number: round.number }) : t('hide-and-seek:over.end')}</Text>
      {place !== undefined && <Text as="p">{t('hide-and-seek:over.where', { name: round.hider, place: screenName(place) })}</Text>}
    </>
  );
};

export { ResultTexts };
