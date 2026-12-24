/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { NO_PLACE } from '../ChecksTab.constants';
import type { CheckNameCellProps } from '../ChecksTab.type';

const CheckNameCell = ({ row }: CheckNameCellProps) => {
  const { name, region, dungeon } = row;
  const place = region === NO_PLACE ? dungeon : region;

  return (
    <Box className="save-studio__checks-name">
      <Text leading="16" className="save-studio__checks-line">{name}</Text>
      {place !== NO_PLACE && <Text variant="caption" leading="16" tone="faint" className="save-studio__checks-line">{place}</Text>}
    </Box>
  );
};

export { CheckNameCell };
