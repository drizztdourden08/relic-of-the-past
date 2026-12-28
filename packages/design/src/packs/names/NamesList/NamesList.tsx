/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { DataTable } from '@drizztdourden08/tessera/composites';
import { namesSchema } from './behavior/names-schema';
import { nameRowState } from './behavior/name-row-state';
import { COMPACT_COLUMNS, FULL_COLUMNS } from './NamesList.constants';
import { NameCell } from './sub-components/NameCell';
import type { NameListRow } from '../names.type';
import type { NamesListProps } from './NamesList.type';
import './NamesList.css';

const getRowId = (row: NameListRow): string => row.key;

const NamesList = (props: NamesListProps) => {
  const { rows, words, selectedKey = null, compact = false, onSelect } = props;
  const schema = useMemo(() => namesSchema(words), [words]);
  const renderCell = useCallback((row: NameListRow, path: string) => (
    <NameCell row={row} path={path} words={words} selected={row.key === selectedKey} onSelect={onSelect} />
  ), [words, selectedKey, onSelect]);

  return (
    <Box className="names-list">
      <DataTable
        key={compact ? 'compact' : 'full'}
        rows={rows}
        schema={schema}
        getRowId={getRowId}
        fallbackColumns={compact ? COMPACT_COLUMNS : FULL_COLUMNS}
        rowHeight="size-56"
        selectedId={selectedKey}
        renderCell={renderCell}
        rowState={nameRowState}
        footer={false}
        emptyMessage={words.empty}
        onSelect={onSelect}
      />
    </Box>
  );
};

export { NamesList };
