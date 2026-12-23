/* @layer renderer-components @kind component */
import { useCallback, useEffect, useRef } from 'react';
import { VirtualList } from '@drizztdourden08/tessera/composites';
import type { VirtualListHandle } from '@drizztdourden08/tessera/composites';
import { Box, EmptyState } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { FlagRow, FlagsListProps } from '../FlagsTab.type';
import { FlagsListRow } from './FlagsListRow';

const keyOf = ({ key }: FlagRow): string => key;

/** The lines of one list as a table, drawn only where in view. A click or an arrow key picks a line. */
const FlagsList = ({ rows, block, base, current, onPick }: FlagsListProps) => {
  const t = useT();
  const list = useRef<VirtualListHandle>(null);

  useEffect(() => {
    const index = rows.findIndex(({ key }) => key === current);
    if (index >= 0) list.current?.scrollToIndex(index, 'nearest');
  }, [rows, current]);

  const draw = useCallback((row: FlagRow) => <FlagsListRow row={row} block={block} base={base} />, [block, base]);

  const pick = useCallback((index: number) => {
    const row = rows[index];
    if (row !== undefined) onPick(row);
  }, [rows, onPick]);

  return (
    <Box className="save-studio__flags-list">
      <Box className="save-studio__flags-row save-studio__flags-row--head">
        <Box className="save-studio__flags-cell">{t('save-studio-flags:list.id')}</Box>
        <Box className="save-studio__flags-cell">{t('save-studio-flags:list.name')}</Box>
        <Box className="save-studio__flags-cell">{t('save-studio-flags:list.place')}</Box>
        <Box className="save-studio__flags-cell">{t('save-studio-flags:list.value')}</Box>
      </Box>
      <Box className="save-studio__flags-rows">
        {rows.length === 0 && <EmptyState title={t('save-studio-flags:list.empty')} />}
        {rows.length > 0 && (
          <VirtualList
            ref={list}
            label={t('save-studio-flags:list.label')}
            items={rows}
            getKey={keyOf}
            rowSize="compact"
            current={current ?? undefined}
            renderItem={draw}
            onPick={pick}
            onActiveChange={pick}
          />
        )}
      </Box>
    </Box>
  );
};

export { FlagsList };
