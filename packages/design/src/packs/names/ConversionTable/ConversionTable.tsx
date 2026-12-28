/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box, EmptyState, SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import { VirtualList } from '@drizztdourden08/tessera/composites';
import { CONVERSION_FILTERS } from './ConversionTable.constants';
import { itemKey } from './behavior/item-key';
import { listItems } from './behavior/list-items';
import { ownsKey } from './behavior/owns-key';
import { useOpenGroups } from './behavior/useOpenGroups';
import { GroupHeading } from './sub-components/GroupHeading';
import { MatchRow } from './sub-components/MatchRow';
import type { ConversionItem, ConversionTableProps } from './ConversionTable.type';
import './ConversionTable.css';

const ConversionTable = (props: ConversionTableProps) => {
  const { groups, filter, forms, words, onFilterChange, onAccept, onFormChange } = props;
  const options = useMemo(
    () => CONVERSION_FILTERS.map((value) => ({ value, label: words.filters[value] })),
    [words],
  );
  const { isOpen, toggle } = useOpenGroups(filter);
  const items = useMemo(() => listItems(groups, isOpen), [groups, isOpen]);

  const renderItem = useCallback((item: ConversionItem) => (item.kind === 'heading'
    ? <GroupHeading group={item.group} open={item.open} words={words} onToggle={toggle} onAccept={onAccept} />
    : <MatchRow row={item.row} forms={forms} words={words} onAccept={onAccept} onFormChange={onFormChange} />
  ), [forms, words, toggle, onAccept, onFormChange]);

  return (
    <Stack gap="sm">
      <SegmentedControl options={options} value={filter} aria-label={words.filterLabel} onChange={onFilterChange} />
      {groups.length === 0 ? <EmptyState message={words.empty} size="sm" /> : (
        <Box className="conversion-table">
          <VirtualList items={items} getKey={itemKey} label={words.list} ownsKey={ownsKey} renderItem={renderItem} />
        </Box>
      )}
    </Stack>
  );
};

export { ConversionTable };
