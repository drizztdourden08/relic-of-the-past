/* @layer renderer-components @kind component */
import { Status, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SaveStatusBadge } from '../SaveStatusBadge';
import type { StudioStatusProps } from './studio-frame.type';
import { useBakeStatus } from './useBakeStatus';

const StudioStatus = (props: StudioStatusProps) => {
  const { exportStatus, check, nameIssues, unkept, ...save } = props;
  const t = useT();
  const { tone, text } = useBakeStatus(check, nameIssues);

  return (
    <>
      {exportStatus && <Text variant="caption" tone="muted">{exportStatus}</Text>}
      <Status tone={tone}>{check.pending && nameIssues.length === 0 ? t('language-editor:bake.checking') : text}</Status>
      {unkept && <Status tone="danger">{t('language-editor:save-status.not-kept')}</Status>}
      <SaveStatusBadge {...save} />
    </>
  );
};

export { StudioStatus };
