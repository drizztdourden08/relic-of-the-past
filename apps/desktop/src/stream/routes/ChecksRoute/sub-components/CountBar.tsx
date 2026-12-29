/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import { LEAST_SHARE } from '../ChecksRoute.constants';
import type { CountBarProps } from '../ChecksRoute.type';

const CountBar = ({ taken, total }: CountBarProps) => {
  const t = useT();
  const label = t('stream-views:route.checks');
  const shown = taken > 0 ? Math.max(taken, total * LEAST_SHARE) : 0;

  return (
    <Box className="stream-checks__count">
      <Text className="stream-checks__label">{label}</Text>
      <Text className="stream-checks__number" mono numeric>{`${taken} / ${total}`}</Text>
      <ProgressBar value={shown} max={total} tone="success" label={label} className="stream-checks__bar" />
    </Box>
  );
};

export { CountBar };
