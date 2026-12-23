/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Checkbox, Select, Status, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import type { MatchRowProps } from '../../ConversionTable.type';

const MatchRow = (props: MatchRowProps) => {
  const { row, forms, words, onAccept, onFormChange } = props;
  const handleAccept = useCallback((checked: boolean) => onAccept(row.id, checked), [onAccept, row.id]);
  const handleForm = useCallback((form: string) => onFormChange(row.id, form), [onFormChange, row.id]);
  return (
    <TableRow tone={row.sure ? undefined : 'warning'}>
      <TableCell><Checkbox checked={row.accepted} aria-label={words.use} onChange={handleAccept} /></TableCell>
      <TableCell><Text as="span" variant="caption" tone="muted">{row.line}</Text></TableCell>
      <TableCell>
        <Text as="span" tone="muted">{row.before}</Text>
        <Text as="strong" className="conversion-table__found">{row.found}</Text>
        <Text as="span" tone="muted">{row.after}</Text>
      </TableCell>
      <TableCell><Text as="span" mono>{row.becomes}</Text></TableCell>
      <TableCell>
        <Status tone={row.sure ? 'success' : 'warning'}>{row.reason ?? words.sure}</Status>
      </TableCell>
      <TableCell><Select options={forms} value={row.form} aria-label={words.form} onChange={handleForm} /></TableCell>
    </TableRow>
  );
};

export { MatchRow };
