/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { sharedPlaceName } from '@app/game/record-text';
import { readTextIn } from '@app/shell/text-bridge';
import { gatheredItemsOf } from '../behavior/gathered-items-of';
import type { PlaceRowProps } from '../ChecksTracker.type';
import { CheckStatusIcon } from './CheckStatusIcon';
import { PlaceCountPill } from './PlaceCountPill';
import { PlaceName } from './PlaceName';

const PlaceRow = ({ gathered, run, detailed }: PlaceRowProps) => {
  const text = useText();
  const { place, count } = gathered;
  const { name } = readTextIn(text, () => gatheredItemsOf(gathered, run));
  return (
    <Box className={`tracker-check tracker-check--${count.status}`}>
      <CheckStatusIcon status={count.status} size={11} />
      <Box className="tracker-check__text">
        <PlaceName className="tracker-check__name" name={readTextIn(text, () => sharedPlaceName(place))} />
        {detailed && (
          <Box className="tracker-check__facts">
            <Text variant="caption" className="tracker-check__item" title={name}>{name ?? '-'}</Text>
          </Box>
        )}
      </Box>
      <PlaceCountPill count={count} />
    </Box>
  );
};

export { PlaceRow };
