/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListDetailLayout } from '@drizztdourden08/tessera/composites';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useStreamViews } from './behavior/useStreamViews';
import { PriorityRow } from './sub-components/PriorityRow';
import { RouteDetail } from './sub-components/RouteDetail';
import { RouteGroupList } from './sub-components/RouteGroupList';
import { StreamFooter } from './sub-components/StreamFooter';
import { StreamHeader } from './sub-components/StreamHeader';
import { StreamNotices } from './sub-components/StreamNotices';
import { LAYOUT_STORAGE_KEY, LIST_WIDTH, ROUTE_GROUPS } from './StreamViews.constants';
import './StreamViews.css';

const StreamViews = () => {
  const t = useT();
  const model = useStreamViews();
  const listContainers = ROUTE_GROUPS.map((group) => ({
    title: t(`stream-views:group.${group.id}`),
    content: <RouteGroupList group={group} model={model} />,
  }));

  return (
    <Box className="stream-views">
      <StreamHeader model={model} />
      <PriorityRow model={model} />
      <StreamNotices model={model} />
      <Box className="stream-views__body">
        <ListDetailLayout
          listContainers={listContainers}
          detail={model.selected === null ? undefined : <RouteDetail model={model} route={model.selected} />}
          listLabel={t('stream-views:list.label')}
          detailLabel={t('stream-views:detail.label')}
          storageKey={LAYOUT_STORAGE_KEY}
          listWidth={LIST_WIDTH}
          listScroll
          detailScroll
          className="stream-views__layout"
        />
      </Box>
      <StreamFooter model={model} />
    </Box>
  );
};

export { StreamViews };
