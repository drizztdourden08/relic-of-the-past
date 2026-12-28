/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { DataTable } from '@drizztdourden08/tessera/composites';
import { Box } from '@drizztdourden08/tessera/primitives';
import { usePackDefaults } from '../../behavior/usePackDefaults';
import type { PackRow } from '../../NamesPackPage.type';
import { keepEnterInField } from './behavior/keep-enter-in-field';
import { packColumns } from './behavior/pack-columns';
import { usePackSchema } from './behavior/usePackSchema';
import type { PackTableProps } from './PackTable.type';
import { PackCell } from './sub-components/PackCell';
import './PackTable.css';

const getRowId = (row: PackRow): string => row.key;

const PackTable = ({ pack, rows, sets, cells, readOnly, onChange }: PackTableProps) => {
  const { languages, declares } = pack;
  const t = useT();
  const hasTools = !readOnly && declares.length > 0;
  const schema = usePackSchema(languages);
  const columns = useMemo(() => packColumns(languages, hasTools), [languages, hasTools]);
  const defaultOf = usePackDefaults(languages, sets);
  const renderCell = useCallback((row: PackRow, path: string) => (
    <PackCell row={row} path={path} languages={languages} defaultOf={defaultOf} cells={cells} readOnly={readOnly} onChange={onChange} />
  ), [languages, defaultOf, cells, readOnly, onChange]);
  const rowTone = useCallback((row: PackRow) => (cells.marked.has(row.key) ? 'danger' : undefined), [cells]);

  return (
    <Box className="pack-table" onKeyDown={keepEnterInField}>
      <DataTable
        key={columns.map(({ path }) => path).join(' ')}
        rows={rows}
        schema={schema}
        getRowId={getRowId}
        fallbackColumns={columns}
        rowHeight="size-56"
        renderCell={renderCell}
        rowTone={rowTone}
        footer={false}
        emptyMessage={t('language-editor:names.empty')}
      />
    </Box>
  );
};

export { PackTable };
