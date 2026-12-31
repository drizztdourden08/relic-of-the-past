/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { TELLS_EVERYTHING } from '@rotp/randomizer';
import { ChecksTracker } from '@app/compounds/ChecksTracker';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { useTrackerData } from '../../../hooks/useTrackerData';
import { SpoilerHint } from './SpoilerHint';
import { SPOILER_DIMENSIONS } from './SpoilerPanel.constants';
import './SpoilerPanel.css';

const SpoilerPanel = () => {
  const t = useT();
  const streaming = useStreamerMode();
  const {
    viewMode, setViewMode, grouping, setGrouping, filter, setFilter,
    snapshot, stats, groupTree, run, placement, placementView, telling,
  } = useTrackerData({ initialGrouping: ['sphere'], initialViewMode: 'detailed', tellsAll: true });

  const unplacedNotice = useMemo(() => {
    const { unmatchedLocations, unmatchedItems } = placementView;
    if (unmatchedLocations.length === 0 && unmatchedItems.length === 0) return null;
    const locations = unmatchedLocations.length;
    const items = unmatchedItems.length;
    let notice: string;
    if (items === 0) notice = t('views-randomizer:spoiler.unplaced.locations', { count: locations });
    else if (locations === 0) notice = t('views-randomizer:spoiler.unplaced.items', { count: items });
    else notice = t('views-randomizer:spoiler.unplaced.both', { locations, items });
    return (
      <Text
        className="randomizer-page__hint"
        title={[...unmatchedLocations, ...unmatchedItems].join('\n')}
      >
        {notice}
      </Text>
    );
  }, [placementView, t]);

  if (!placement) return <SpoilerHint text={t('views-randomizer:spoiler.noPlacement')} />;
  if (streaming) return <SpoilerHint text={t('views-game-layer:streamer.spoiler')} />;

  if (telling.allowed !== TELLS_EVERYTHING) return <SpoilerHint text={t('views-randomizer:spoiler.locked')} />;

  return (
    <ChecksTracker
      className="spoiler-tracker"
      stats={stats}
      filter={filter}
      onFilterChange={setFilter}
      grouping={grouping}
      onGroupingChange={setGrouping}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      groupTree={groupTree}
      statuses={snapshot}
      run={run}
      dimensions={SPOILER_DIMENSIONS}
      notice={unplacedNotice}
    />
  );
};

export { SpoilerPanel };
