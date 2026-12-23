/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import {
  Box, EmptyState, SegmentedControl, Stack, Table, TableCell, TableRow, TableSection,
} from '@drizztdourden08/tessera/primitives';
import { CONVERSION_FILTERS } from './ConversionTable.constants';
import { MatchRow } from './sub-components/MatchRow';
import type { ConversionTableProps } from './ConversionTable.type';
import './ConversionTable.css';

const ConversionTable = (props: ConversionTableProps) => {
  const { rows, filter, forms, words, onFilterChange, onAccept, onFormChange } = props;
  const options = useMemo(
    () => CONVERSION_FILTERS.map((value) => ({ value, label: words.filters[value] })),
    [words],
  );
  return (
    <Stack gap="sm">
      <SegmentedControl options={options} value={filter} aria-label={words.filterLabel} onChange={onFilterChange} />
      {rows.length === 0 ? <EmptyState message={words.empty} size="sm" /> : (
        <Box className="conversion-table">
          <Table>
            <TableSection head>
              <TableRow>
                <TableCell header width="xs">{words.use}</TableCell>
                <TableCell header>{words.line}</TableCell>
                <TableCell header width="fill">{words.text}</TableCell>
                <TableCell header>{words.becomes}</TableCell>
                <TableCell header>{words.why}</TableCell>
                <TableCell header>{words.form}</TableCell>
              </TableRow>
            </TableSection>
            <TableSection>
              {rows.map((row) => (
                <MatchRow
                  key={row.id}
                  row={row}
                  forms={forms}
                  words={words}
                  onAccept={onAccept}
                  onFormChange={onFormChange}
                />
              ))}
            </TableSection>
          </Table>
        </Box>
      )}
    </Stack>
  );
};

export { ConversionTable };
