/* @layer renderer-components @kind component */
import { Inline, Text } from '@drizztdourden08/tessera/primitives';
import type { NameRowProps } from '../NamesPackViewer.type';
import { rowNote } from '../behavior/row-note';

const NameRow = ({ row, words }: NameRowProps) => (
  <Inline gap="sm" align="center">
    <Text as="strong">{row.value}</Text>
    <Text as="span" variant="caption" tone="muted">{rowNote(row, words)}</Text>
  </Inline>
);

export { NameRow };
