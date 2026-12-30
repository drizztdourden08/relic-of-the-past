/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { useCallback, useMemo, useRef } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { GroupTree } from '@drizztdourden08/tessera/composites';
import { groupValueText } from '@app/game/record-text';
import { checkEntriesOf } from '../behavior/check-entries-of';
import { checkRowsOf } from '../behavior/check-rows-of';
import { groupDepth } from '../behavior/group-depth';
import { treeNodeOf } from '../behavior/tree-node-of';
import { useNameTails } from '../behavior/useNameTails';
import { useTrackerShape } from '../behavior/useTrackerShape';
import type { CheckRow, TrackerGroupTreeProps } from '../ChecksTracker.type';
import { CheckRowView } from './CheckRowView';
import { GroupCounts } from './GroupCounts';
import './TrackerGroupTree.css';

const dimensionOf = (key: string): string => key.slice(0, Math.max(key.indexOf(':'), 0));

const rowKey = (row: CheckRow): string => row.key;

const toggledKeys = (before: readonly string[], after: readonly string[]): string[] => [
  ...after.filter((key) => !before.includes(key)),
  ...before.filter((key) => !after.includes(key)),
];

const TrackerGroupTree = (props: TrackerGroupTreeProps) => {
  const t = useT();
  const text = useText();
  const { node, statuses, eventStatus, viewMode, run, expandedGroups, onToggleGroup, path } = props;
  const listRef = useRef<HTMLElement>(null);
  const { narrow, short, columns } = useTrackerShape(listRef, groupDepth(node));
  const cards = viewMode === 'visual';
  const perRow = cards ? columns : 1;
  const tails = useNameTails(node);

  const root = useMemo(() => treeNodeOf(node, {
    labelOf: ({ key, label }) => text(groupValueText(dimensionOf(key), label)),
    metaOf: ({ stats }) => <GroupCounts stats={stats} short={short} hidesReach={run?.hidesPlaces} />,
    rowsOf: (checks) => checkRowsOf(checkEntriesOf(checks, run, viewMode !== 'compact'), perRow),
  }), [node, text, run, viewMode, perRow, short]);
  const renderItem = useCallback(
    (row: CheckRow) => (
      <CheckRowView row={row} columns={perRow} statuses={statuses} eventStatus={eventStatus} viewMode={viewMode} run={run} tails={tails} path={path} />
    ),
    [perRow, statuses, eventStatus, viewMode, run, tails, path],
  );
  const handleExpanded = useCallback((next: readonly string[]) => {
    toggledKeys(expandedGroups ?? [], next).forEach((key) => onToggleGroup?.(key));
  }, [expandedGroups, onToggleGroup]);

  return (
    <Box ref={listRef} className="tracker-groups" data-narrow={narrow ? 'yes' : 'no'}>
      <GroupTree
        root={root}
        getItemKey={rowKey}
        renderItem={renderItem}
        showCounts={false}
        metaPlacement={narrow ? 'below' : 'trail'}
        rowSize={cards || narrow ? 'tall' : 'normal'}
        emptyLabel={t('compounds:tracker.tree.empty')}
        expandedKeys={expandedGroups}
        onExpandedChange={expandedGroups === undefined ? undefined : handleExpanded}
      />
    </Box>
  );
};

export { TrackerGroupTree };
