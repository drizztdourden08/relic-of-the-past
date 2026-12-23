/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { dynamicText } from '../../../behavior/dynamic-text';
import { hexOffset } from '../../../behavior/hex-offset';
import { rowChanged } from '../behavior/row-changed';
import { rowValue } from '../behavior/row-value';
import { OWNER_KEY } from '../RawTab.constants';
import type { RawTableRowProps } from '../RawTab.type';

/** One line of the catalogue: where it sits, what it is called, its group, what it holds and who owns it. */
const RawTableRow = ({ entry, block, base, flagged }: RawTableRowProps) => {
  const { offset, name, group, field } = entry;
  const changed = rowChanged(entry, { block, base });

  return (
    <Box
      className="save-studio__raw-row"
      data-changed={changed ? 'true' : undefined}
      data-flagged={flagged ? 'true' : undefined}
      data-unnamed={field === null ? 'true' : undefined}
    >
      <Box className="save-studio__raw-cell save-studio__raw-cell--mono">{hexOffset(offset)}</Box>
      <Box className="save-studio__raw-cell">{name}</Box>
      <Box className="save-studio__raw-cell">{group}</Box>
      <Box className="save-studio__raw-cell save-studio__raw-cell--mono save-studio__raw-cell--value">{rowValue(entry, block)}</Box>
      <Box className="save-studio__raw-cell">{field === null ? '' : dynamicText(OWNER_KEY[field.owner])}</Box>
    </Box>
  );
};

export { RawTableRow };
