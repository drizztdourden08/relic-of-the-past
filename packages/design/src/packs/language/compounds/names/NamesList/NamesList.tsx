/* @layer renderer-components @kind component */
import { Box, EmptyState, Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { NameRow } from './sub-components/NameRow';
import type { NamesListProps } from './NamesList.type';
import './NamesList.css';

const NamesList = (props: NamesListProps) => {
  const { rows, words, selectedKey = null, onSelect } = props;
  if (rows.length === 0) return <EmptyState message={words.empty} size="sm" />;
  return (
    <Box className="names-list">
      <Table>
        <TableSection head>
          <TableRow>
            <TableCell header width="fill">{words.name}</TableCell>
            <TableCell header>{words.category}</TableCell>
            <TableCell header width="fill">{words.value}</TableCell>
            <TableCell header>{words.menu}</TableCell>
            <TableCell header>{words.uses}</TableCell>
            <TableCell header>{words.state}</TableCell>
          </TableRow>
        </TableSection>
        <TableSection>
          {rows.map((row) => (
            <NameRow key={row.key} row={row} words={words} selected={row.key === selectedKey} onSelect={onSelect} />
          ))}
        </TableSection>
      </Table>
    </Box>
  );
};

export { NamesList };
