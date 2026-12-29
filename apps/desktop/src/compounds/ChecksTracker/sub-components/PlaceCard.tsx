/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Image, Text } from '@drizztdourden08/tessera/primitives';
import { sharedPlaceName } from '@app/game/record-text';
import { readTextIn } from '@app/shell/text-bridge';
import { cardSpriteOf } from '../behavior/card-sprite';
import { gatheredItemsOf } from '../behavior/gathered-items-of';
import type { PlaceCardProps } from '../ChecksTracker.type';
import { CardSpritePlaceholder } from './CardSpritePlaceholder';
import { PlaceCountPill } from './PlaceCountPill';
import { PlaceName } from './PlaceName';

const PlaceCard = ({ gathered, run }: PlaceCardProps) => {
  const text = useText();
  const { count } = gathered;
  const place = readTextIn(text, () => sharedPlaceName(gathered.place));
  const { shownId, name } = readTextIn(text, () => gatheredItemsOf(gathered, run));
  const sprite = cardSpriteOf(false, shownId);

  return (
    <Box className={`tracker-card tracker-card--${count.status}`} title={name === undefined ? place : `${place}\n${name}`}>
      {sprite
        ? <Image className="tracker-card__sprite" src={sprite} alt="" draggable={false} fallback={<CardSpritePlaceholder />} />
        : <CardSpritePlaceholder />}
      <Box className="tracker-card__text">
        <PlaceName className="tracker-card__item-name" name={place} />
        <Text className="tracker-card__check-name">{name ?? '???'}</Text>
      </Box>
      <PlaceCountPill className="tracker-card__now" count={count} />
    </Box>
  );
};

export { PlaceCard };
