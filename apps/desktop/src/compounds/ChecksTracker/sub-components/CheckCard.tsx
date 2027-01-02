/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Image, Text } from '@drizztdourden08/tessera/primitives';
import { checkName } from '@app/game/record-text';
import { readTextIn } from '@app/shell/text-bridge';
import { cardSpriteOf } from '../behavior/card-sprite';
import { displayItemOf } from '../behavior/display-item';
import { pathPress } from '../behavior/path-press';
import type { CheckCardProps } from '../ChecksTracker.type';
import { CardSpritePlaceholder } from './CardSpritePlaceholder';
import { LeftOpenPill } from './LeftOpenPill';
import { NowPill } from './NowPill';
import { PathPrice } from './PathPrice';
import { PlaceName } from './PlaceName';
import { StepPill } from './StepPill';
import { TrickPill } from './TrickPill';
import { SwapBadge } from './SwapBadge';
import './CheckCard.css';

const CheckCard = ({ check, status, item, foreignItem, picture, kind, now, leftOpen, steps, tricks, tailAt, path }: CheckCardProps) => {
  const t = useT();
  const isEvent = check.kind === 'event';
  const text = useText();
  const place = readTextIn(text, () => checkName(check));
  const { shownId, name } = readTextIn(text, () => displayItemOf(item, foreignItem, kind));
  const sprite = cardSpriteOf(isEvent, shownId, foreignItem === undefined ? undefined : picture);

  return (
    <Box className={`tracker-card tracker-card--${status}${isEvent ? ' tracker-card--event' : ''}`} title={place} {...pathPress(path, check, status, tricks)}>
      {sprite
        ? <Image className="tracker-card__sprite" src={sprite} alt={name ?? ''} draggable={false} fallback={<CardSpritePlaceholder />} />
        : <CardSpritePlaceholder />}
      <Box className="tracker-card__text">
        {isEvent ? <PlaceName className="tracker-card__item-name" name={place} tailAt={tailAt} /> : <Text className="tracker-card__item-name">{name ?? '???'}</Text>}
        {isEvent ? <Text className="tracker-card__check-name">{t('compounds:tracker.event')}</Text> : <PlaceName className="tracker-card__check-name" name={place} tailAt={tailAt} />}
      </Box>
      <PathPrice path={path} checkId={check.id} />
      <NowPill className="tracker-card__now" now={now} status={status} />
      {leftOpen && <LeftOpenPill className="tracker-card__now" />}
      <StepPill className="tracker-card__now" steps={steps} />
      <TrickPill className="tracker-card__now" tricks={tricks} />
      <SwapBadge check={check} shown={shownId} />
    </Box>
  );
};

export { CheckCard };
