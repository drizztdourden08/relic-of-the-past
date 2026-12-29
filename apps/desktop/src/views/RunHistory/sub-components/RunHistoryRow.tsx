/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import type { ListItemColumn } from '@drizztdourden08/tessera/composites';
import { ButtonRow, Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { saveStoredRun } from '@app/storage/run-files';
import { runStatusNames } from '../RunHistory.constants';
import type { RunHistoryRowProps } from '../RunHistory.type';

const RunHistoryRow = ({ profileId, run, narrow, onShow }: RunHistoryRowProps) => {
  const t = useT();
  const streaming = useStreamerMode();
  const { id, status, seedName, race, startedAt, realMs, gameMs, code } = run;
  const seedText = streaming && seedName !== null ? t('views-game-layer:streamer.hidden') : seedName ?? t('profiles:home.runs.noSeed');
  const handleSave = useCallback(() => {
    void saveStoredRun(profileId, id);
  }, [profileId, id]);
  const handleShow = useCallback(() => onShow(id), [onShow, id]);
  const columns = useMemo<ListItemColumn[]>(() => {
    const real: ListItemColumn = { primary: formatRunTime(realMs), secondary: t('widgets:timer.real'), align: 'end' };
    if (narrow) return [real];
    return [
      real,
      { primary: formatRunTime(gameMs), secondary: t('widgets:timer.game'), align: 'end' },
      { primary: code ?? '-', secondary: t('profiles:home.runs.code'), align: 'end' },
    ];
  }, [realMs, gameMs, code, narrow, t]);

  return (
    <ListItemRow
      name={race === undefined ? seedText : t('race:history', { code: race })}
      meta={`${runStatusNames(t)[status]}, ${new Date(startedAt).toLocaleDateString()}`}
      columns={columns}
      action={(
        <ButtonRow gap="xs">
          <IconButton size="sm" variant="ghost" label={t('widgets:timer.actions.showCard')} onClick={handleShow}>
            <Icon name="eye" />
          </IconButton>
          <IconButton size="sm" variant="ghost" label={t('widgets:timer.actions.saveFile')} onClick={handleSave}>
            <Icon name="download" />
          </IconButton>
        </ButtonRow>
      )}
    />
  );
};

export { RunHistoryRow };
