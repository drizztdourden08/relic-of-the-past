/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Status, TableCell, TableRow, Text } from '@drizztdourden08/tessera/primitives';
import type { FitReportRowProps } from '../FitReport.type';

const FitReportLine = (props: FitReportRowProps) => {
  const { row, words, onOpen } = props;
  const { entryId } = row;
  const handleOpen = useCallback(() => {
    if (entryId !== null) onOpen?.(entryId);
  }, [entryId, onOpen]);
  return (
    <TableRow>
      <TableCell><Text as="span">{row.where}</Text></TableCell>
      <TableCell><Status tone={row.tone}>{row.problem}</Status></TableCell>
      <TableCell><Text as="span" variant="caption" tone="muted">{row.names}</Text></TableCell>
      <TableCell align="right">
        {entryId === null || !onOpen ? null : (
          <Button variant="quiet" size="sm" onClick={handleOpen}>{words.open}</Button>
        )}
      </TableCell>
    </TableRow>
  );
};

export { FitReportLine };
