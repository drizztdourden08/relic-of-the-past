/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import type { ReactNode } from 'react';
import { DataTable, FilterBar } from '@drizztdourden08/tessera/composites';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { useCheckRows } from './behavior/useCheckRows';
import { CHECKS_COLUMNS, NAME_PATH, STATE_PATH, WRITE_PATH } from './ChecksTab.constants';
import type { CheckRowModel } from './ChecksTab.type';
import { CheckNameCell } from './sub-components/CheckNameCell';
import { ChecksBulkBar } from './sub-components/ChecksBulkBar';
import { CheckStateCell } from './sub-components/CheckStateCell';
import { CheckWriteCell } from './sub-components/CheckWriteCell';
import './ChecksTab.css';

const getRowId = (row: CheckRowModel): string => row.id;

const rowState = ({ write }: CheckRowModel) => (write === 'writable' ? undefined : 'muted');

const ChecksTab = ({ block, readOnly, change, onGoTo }: StudioTabProps) => {
  const t = useT();
  const { schema, clauses, setClauses, search, setSearch, rows } = useCheckRows(block);
  const renderCell = useCallback((row: CheckRowModel, path: string): ReactNode | undefined => {
    if (path === STATE_PATH) return <CheckStateCell row={row} block={block} readOnly={readOnly} change={change} />;
    if (path === NAME_PATH) return <CheckNameCell row={row} />;
    if (path === WRITE_PATH) return <CheckWriteCell row={row} onGoTo={onGoTo} />;
    return undefined;
  }, [block, readOnly, change, onGoTo]);

  return (
    <Box className="save-studio__checks">
      <FilterBar
        schema={schema}
        clauses={clauses}
        onChange={setClauses}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={t('save-studio-checks:search.placeholder')}
        searchLabel={t('save-studio-checks:search.placeholder')}
      />
      <ChecksBulkBar rows={rows} block={block} readOnly={readOnly} change={change} />
      <DataTable
        rows={rows}
        schema={schema}
        getRowId={getRowId}
        fallbackColumns={CHECKS_COLUMNS}
        countLabel={[t('save-studio-checks:count.one'), t('save-studio-checks:count.other')]}
        emptyMessage={t('save-studio-checks:empty')}
        renderCell={renderCell}
        rowState={rowState}
      />
    </Box>
  );
};

export { ChecksTab };
