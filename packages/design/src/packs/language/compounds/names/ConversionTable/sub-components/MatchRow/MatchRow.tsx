/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Box, Checkbox, Select, Status, Text } from '@drizztdourden08/tessera/primitives';
import type { MatchRowProps } from '../../ConversionTable.type';

const MatchRow = (props: MatchRowProps) => {
  const { row, forms, words, onAccept, onFormChange } = props;
  const handleAccept = useCallback((checked: boolean) => onAccept([row.id], checked), [onAccept, row.id]);
  const handleForm = useCallback((form: string) => onFormChange(row.id, form), [onFormChange, row.id]);
  return (
    <Box className="conversion-table__row">
      <Checkbox checked={row.accepted} ariaLabel={`${words.use}: ${row.line}`} onChange={handleAccept} />
      <Text as="span" variant="caption" tone="muted">{row.line}</Text>
      <Box className="conversion-table__text">
        <Text as="span" tone="muted">{row.before}</Text>
        <Text as="strong" className="conversion-table__found">{row.found}</Text>
        <Text as="span" tone="muted">{row.after}</Text>
      </Box>
      <Text as="span" mono className="conversion-table__becomes">{row.becomes}</Text>
      <Status tone={row.sure ? 'success' : 'warning'}>{row.reason ?? words.sure}</Status>
      <Select options={forms} value={row.form} size="sm" aria-label={words.form} onChange={handleForm} />
    </Box>
  );
};

export { MatchRow };
