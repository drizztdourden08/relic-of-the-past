/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Status, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import { STATE_TONES } from '../../NamesList.constants';
import type { NameRowProps } from '../../NamesList.type';

const NameRow = (props: NameRowProps) => {
  const { row, words, selected, onSelect } = props;
  const handleSelect = useCallback(() => onSelect?.(row.key), [onSelect, row.key]);
  const label = onSelect ? (
    <Button variant="quiet" size="sm" aria-pressed={selected} onClick={handleSelect}>{row.label}</Button>
  ) : (
    <Text as="span">{row.label}</Text>
  );
  return (
    <TableRow tone={selected ? 'accent' : undefined}>
      <TableCell>
        {label}
        <Text as="span" variant="caption" tone="faint" mono className="names-list__key">{row.key}</Text>
      </TableCell>
      <TableCell><Text as="span" variant="caption" tone="muted">{words.categories[row.category]}</Text></TableCell>
      <TableCell>
        <Text as="span">{row.value}</Text>
        {row.was === null ? null : (
          <Text as="span" variant="caption" tone="faint" className="names-list__was">{words.was(row.was)}</Text>
        )}
      </TableCell>
      <TableCell><Text as="span" mono>{row.menu ?? ''}</Text></TableCell>
      <TableCell><Text as="span" variant="caption" tone="muted">{words.usesOf(row.lines, row.slots)}</Text></TableCell>
      <TableCell><Status tone={STATE_TONES[row.state]}>{words.states[row.state]}</Status></TableCell>
    </TableRow>
  );
};

export { NameRow };
