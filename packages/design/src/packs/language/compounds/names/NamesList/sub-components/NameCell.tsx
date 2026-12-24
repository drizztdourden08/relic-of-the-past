/* @layer renderer-components @kind component */
import { Status, Text } from '@drizztdourden08/tessera/primitives';
import { STATE_TONES } from '../NamesList.constants';
import { NameLabelCell } from './NameLabelCell';
import { NameValueCell } from './NameValueCell';
import type { NameCellProps } from '../NamesList.type';

const NameCell = (props: NameCellProps) => {
  const { row, path, words, selected, onSelect } = props;

  if (path === 'label') return <NameLabelCell row={row} selected={selected} onSelect={onSelect} />;
  if (path === 'value') return <NameValueCell row={row} words={words} />;
  if (path === 'menu') return <Text as="span" mono title={row.menu ?? ''}>{row.menu ?? ''}</Text>;
  if (path === 'state') return <Status tone={STATE_TONES[row.state]}>{words.states[row.state]}</Status>;

  const text = path === 'category' ? words.categories[row.category] : words.usesOf(row.lines, row.slots);
  return <Text as="span" variant="caption" tone="muted" title={text}>{text}</Text>;
};

export { NameCell };
