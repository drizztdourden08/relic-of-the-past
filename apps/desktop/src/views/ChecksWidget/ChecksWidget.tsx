/* @layer renderer-widgets @kind component */
import { useEffect } from 'react';
import { ChecksTracker } from '@app/compounds/ChecksTracker';
import { useTrackerPresenceStore } from '@app/stores/tracker-presence-store';
import { useTrackerData } from '../../hooks/useTrackerData';
import { useStickyHeader } from './behavior/useStickyHeader';
import { useTrackerPath } from './behavior/useTrackerPath';

const ChecksWidgetContent = () => {
  const {
    eventStatus,
    viewMode, setViewMode, grouping, setGrouping, filter, setFilter, snapshot, stats, groupTree, run,
    panels, setPanels, expandedGroups, toggleGroup,
  } = useTrackerData({ prefKey: 'checks', gathersPlaces: true });
  const [stickyHeader] = useStickyHeader();
  const path = useTrackerPath(run?.tricks);
  const setOpen = useTrackerPresenceStore((s) => s.setOpen);
  useEffect(() => {
    setOpen(true);
    return () => setOpen(false);
  }, [setOpen]);

  return (
    <ChecksTracker
      className="checks-widget-content"
      stats={stats}
      filter={filter}
      onFilterChange={setFilter}
      grouping={grouping}
      onGroupingChange={setGrouping}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      groupTree={groupTree}
      statuses={snapshot}
      eventStatus={eventStatus}
      run={run}
      panels={panels}
      onPanelsChange={setPanels}
      expandedGroups={expandedGroups}
      onToggleGroup={toggleGroup}
      stickyHeader={stickyHeader}
      path={path}
    />
  );
};

export { ChecksWidgetContent };
