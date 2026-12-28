/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import type { CountBarProps } from '../ChecksRoute.type';

const CountBar = ({ taken, total }: CountBarProps) => {
  const t = useT();
  const label = t('stream-views:route.checks');

  return (
    <Box className="stream-checks__count" data-started={taken > 0 || undefined}>
      <Text className="stream-checks__label">{label}</Text>
      <Text className="stream-checks__number" mono numeric>{`${taken} / ${total}`}</Text>
      <ProgressBar value={taken} max={total} tone="success" label={label} className="stream-checks__bar" />
    </Box>
  );
};

export { CountBar };
