/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { getGroupValue } from '@rotp/game-data';
import { checkName, groupValueText } from '@app/game/record-text';
import { displayItemOf } from '../behavior/display-item';
import { pathPress } from '../behavior/path-press';
import type { TrackerCheckRowProps } from '../ChecksTracker.type';
import { CheckStatusIcon } from './CheckStatusIcon';
import { LeftOpenPill } from './LeftOpenPill';
import { NowPill } from './NowPill';
import { PathPrice } from './PathPrice';
import { PlaceName } from './PlaceName';
import { StepPill } from './StepPill';
import { SwapBadge } from './SwapBadge';
import './TrackerCheckRow.css';

const TrackerCheckRow = (props: TrackerCheckRowProps) => {
  const t = useT();
  const text = useText();
  const { check, status, detailed, item, foreignItem, kind, now, leftOpen, steps, tricks, tailAt, path } = props;
  const { shownId, name } = displayItemOf(item, foreignItem, kind);
  return (
    <Box className={`tracker-check tracker-check--${status}`} {...pathPress(path, check, status, tricks)}>
      <CheckStatusIcon status={status} size={11} />
      <Box className="tracker-check__text">
        <PlaceName className="tracker-check__name" name={checkName(check)} tailAt={tailAt} />
        <Box className="tracker-check__facts">
          {detailed && (
            <Text variant="caption" className="tracker-check__item" title={name}>{name ?? '-'}</Text>
          )}
          {tricks && (
            <Text variant="caption" className="tracker-check__trick" title={t('views-randomizer:tracker.trick.title', { tricks })}>{tricks}</Text>
          )}
          <Text variant="caption" className="tracker-check__type">{text(groupValueText('type', getGroupValue(check, 'type')))}</Text>
        </Box>
      </Box>
      <PathPrice path={path} checkId={check.id} />
      <NowPill now={now} status={status} />
      {leftOpen && <LeftOpenPill />}
      <StepPill steps={steps} />
      <SwapBadge check={check} shown={shownId} />
    </Box>
  );
};

export { TrackerCheckRow };
