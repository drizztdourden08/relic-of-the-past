/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import type { ListItemColumn } from '@drizztdourden08/tessera/composites';
import { Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import { saveStoredRun } from '@app/storage/run-files';
import { runStatusNames } from '../RunHistory.constants';
import type { RunHistoryRowProps } from '../RunHistory.type';

const RunHistoryRow = ({ profileId, run }: RunHistoryRowProps) => {
  const t = useT();
  const { id, status, seedName, startedAt, realMs, gameMs, code } = run;
  const handleSave = useCallback(() => {
    void saveStoredRun(profileId, id);
  }, [profileId, id]);
  const columns = useMemo<ListItemColumn[]>(() => [
    { primary: formatRunTime(realMs), secondary: t('widgets:timer.real'), align: 'end' },
    { primary: formatRunTime(gameMs), secondary: t('widgets:timer.game'), align: 'end' },
    { primary: code ?? '-', secondary: t('profiles:home.runs.code'), align: 'end' },
  ], [realMs, gameMs, code, t]);

  return (
    <ListItemRow
      name={seedName ?? t('profiles:home.runs.noSeed')}
      meta={`${runStatusNames(t)[status]}, ${new Date(startedAt).toLocaleDateString()}`}
      columns={columns}
      action={(
        <IconButton size="sm" variant="ghost" label={t('widgets:timer.actions.saveFile')} onClick={handleSave}>
          <Icon name="download" />
        </IconButton>
      )}
    />
  );
};

export { RunHistoryRow };
