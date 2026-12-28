/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList } from '@drizztdourden08/tessera/composites';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { CheckRunDialog } from '@app/views/CheckRunDialog';
import { SplitEditor } from '@app/views/SplitEditor';
import { useRunHistory } from './behavior/useRunHistory';
import type { RunHistoryProps } from './RunHistory.type';
import { RunHistoryRow } from './sub-components/RunHistoryRow';
import './RunHistory.css';

const RunHistory = ({ profileId }: RunHistoryProps) => {
  const t = useT();
  const runs = useRunHistory(profileId);

  return (
    <Box as="section" className="home-tab__section">
      <Box className="run-history__head">
        <Text as="h3" className="home-tab__section-title">{t('profiles:home.runs.title')}</Text>
        <Box className="run-history__tools">
          <CheckRunDialog />
          <SplitEditor />
        </Box>
      </Box>
      {runs.length === 0 ? (
        <Text as="p" className="home-tab__empty">{t('profiles:home.runs.empty')}</Text>
      ) : (
        <ListItemList label={t('profiles:home.runs.title')}>
          {runs.map((run) => <RunHistoryRow key={run.id} profileId={profileId} run={run} />)}
        </ListItemList>
      )}
    </Box>
  );
};

export { RunHistory };
