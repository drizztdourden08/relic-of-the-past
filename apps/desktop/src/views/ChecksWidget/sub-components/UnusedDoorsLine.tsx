/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { UnusedDoorsLineProps } from './UnusedDoorsLine.type';
import './UnusedDoorsLine.css';

const UnusedDoorsLine = ({ count }: UnusedDoorsLineProps) => {
  const t = useT();
  if (count === 0) return null;

  return (
    <Box className="unused-doors-line">
      <Text className="unused-doors-line__text">{t('views-checks:doors.unused', { count })}</Text>
    </Box>
  );
};

export { UnusedDoorsLine };
