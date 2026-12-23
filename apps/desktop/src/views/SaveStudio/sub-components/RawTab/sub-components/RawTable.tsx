/* @layer renderer-components @kind component */
import { useCallback, useEffect, useRef } from 'react';
import { VirtualList } from '@drizztdourden08/tessera/composites';
import type { VirtualListHandle } from '@drizztdourden08/tessera/composites';
import { Box, EmptyState } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { RawEntry, RawTableProps } from '../RawTab.type';
import { RawTableHead } from './RawTableHead';
import { RawTableRow } from './RawTableRow';

const keyOf = ({ key }: RawEntry): string => key;

/** The catalogue as a table: one line per named field and per unnamed byte, drawn only where in view. */
const RawTable = ({ entries, block, base, marked, current, onPick }: RawTableProps) => {
  const t = useT();
  const list = useRef<VirtualListHandle>(null);

  useEffect(() => {
    const index = entries.findIndex(({ key }) => key === current);
    if (index >= 0) list.current?.scrollToIndex(index, 'nearest');
  }, [entries, current]);

  const draw = useCallback((entry: RawEntry) => (
    <RawTableRow entry={entry} block={block} base={base} flagged={marked.has(entry.offset)} />
  ), [block, base, marked]);

  const pick = useCallback((index: number) => {
    const entry = entries[index];
    if (entry !== undefined) onPick(entry);
  }, [entries, onPick]);

  return (
    <Box className="save-studio__raw-table">
      <RawTableHead />
      <Box className="save-studio__raw-rows">
        {entries.length === 0 && <EmptyState title={t('save-studio-raw:table.empty')} />}
        {entries.length > 0 && (
          <VirtualList
            ref={list}
            label={t('save-studio-raw:table.label')}
            items={entries}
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

export { RawTable };
