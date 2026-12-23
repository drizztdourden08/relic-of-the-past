/* @layer renderer-components @kind component */
import { readField } from '@rotp/game-core';
import { Box } from '@drizztdourden08/tessera/primitives';
import { hexText } from '../behavior/hex-text';
import type { FlagsListRowProps } from '../FlagsTab.type';

/** One line of a list: the id, the name with its dungeon or world, and the value in hex. A changed value is underlined. */
const FlagsListRow = ({ row, block, base }: FlagsListRowProps) => {
  const { field, bits, id, name, place } = row;
  const value = readField(block, field);

  return (
    <Box className="save-studio__flags-row" data-empty={value === 0 || undefined} data-changed={value !== readField(base, field) || undefined}>
      <Box className="save-studio__flags-cell save-studio__flags-cell--mono">{id}</Box>
      <Box className="save-studio__flags-cell">{name}</Box>
      <Box className="save-studio__flags-cell save-studio__flags-cell--faint">{place}</Box>
      <Box className="save-studio__flags-cell save-studio__flags-cell--mono save-studio__flags-cell--value">{hexText(value, bits)}</Box>
    </Box>
  );
};

export { FlagsListRow };
