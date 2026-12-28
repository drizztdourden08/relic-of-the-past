/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { getGroupValue } from '@rotp/game-data';
import { checkName, groupValueText } from '@app/game/record-text';
import { displayItemOf } from '../behavior/display-item';
import type { TrackerCheckRowProps } from '../ChecksTracker.type';
import { CheckStatusIcon } from './CheckStatusIcon';
import { NowPill } from './NowPill';
import { SwapBadge } from './SwapBadge';
import './TrackerCheckRow.css';

const TrackerCheckRow = (props: TrackerCheckRowProps) => {
  const text = useText();
  const { check, status, detailed, item, foreignItem, now } = props;
  const { shownId, name } = displayItemOf(item, foreignItem);
  const place = checkName(check);
  return (
    <Box className={`tracker-check tracker-check--${status}`}>
      <CheckStatusIcon status={status} size={11} />
      <Box className="tracker-check__text">
        <Text className="tracker-check__name" title={place}>{place}</Text>
        <Box className="tracker-check__facts">
          {detailed && (
            <Text variant="caption" className="tracker-check__item" title={name}>{name ?? '-'}</Text>
          )}
          <Text variant="caption" className="tracker-check__type">{text(groupValueText('type', getGroupValue(check, 'type')))}</Text>
        </Box>
      </Box>
      <NowPill now={now} status={status} />
      <SwapBadge check={check} shown={shownId} />
    </Box>
  );
};

export { TrackerCheckRow };
