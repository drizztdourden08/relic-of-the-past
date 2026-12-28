/* @layer renderer-components @kind component */
import { EmptyState, Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { FitReportLine } from './sub-components/FitReportLine';
import type { FitReportProps } from './FitReport.type';

const FitReport = (props: FitReportProps) => {
  const { rows, words, onOpen } = props;
  if (rows.length === 0) return <EmptyState message={words.empty} size="sm" />;
  return (
    <Table>
      <TableSection head>
        <TableRow>
          <TableCell header>{words.where}</TableCell>
          <TableCell header width="fill">{words.problem}</TableCell>
          <TableCell header>{words.names}</TableCell>
          <TableCell header width="sm" />
        </TableRow>
      </TableSection>
      <TableSection>
        {rows.map((row) => <FitReportLine key={row.id} row={row} words={words} onOpen={onOpen} />)}
      </TableSection>
    </Table>
  );
};

export { FitReport };
