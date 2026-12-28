/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList } from '@drizztdourden08/tessera/composites';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useIsNarrow } from '@app/hooks/useIsNarrow';
import { CheckRunDialog } from '@app/views/CheckRunDialog';
import { RunCardDialog } from '@app/views/RunCardDialog';
import { SplitEditor } from '@app/views/SplitEditor';
import { useRunHistory } from './behavior/useRunHistory';
import { useShownRun } from './behavior/useShownRun';
import { ALL_COLUMNS_MIN_REM } from './RunHistory.constants';
import type { RunHistoryProps } from './RunHistory.type';
import { RunHistoryRow } from './sub-components/RunHistoryRow';
import { SeedCardButton } from './sub-components/SeedCardButton';
import './RunHistory.css';

const RunHistory = ({ profileId }: RunHistoryProps) => {
  const t = useT();
  const runs = useRunHistory(profileId);
  const { run: shown, show, close } = useShownRun(profileId);
  const rootRef = useRef<HTMLElement>(null);
  const narrow = useIsNarrow(rootRef, ALL_COLUMNS_MIN_REM);

  return (
    <Box ref={rootRef} as="section" className="home-tab__section">
      <Box className="run-history__head">
        <Text as="h3" className="home-tab__section-title">{t('profiles:home.runs.title')}</Text>
        <Box className="run-history__tools">
          <SeedCardButton profileId={profileId} />
          <CheckRunDialog />
          <SplitEditor />
        </Box>
      </Box>
      {runs.length === 0 ? (
        <Text as="p" className="home-tab__empty">{t('profiles:home.runs.empty')}</Text>
      ) : (
        <ListItemList label={t('profiles:home.runs.title')}>
          {runs.map((run) => <RunHistoryRow key={run.id} profileId={profileId} run={run} narrow={narrow} onShow={show} />)}
        </ListItemList>
      )}
      {shown !== null && <RunCardDialog key={shown.id} open onClose={close} run={shown} seed={null} />}
    </Box>
  );
};

export { RunHistory };
