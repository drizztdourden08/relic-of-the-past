/* @layer renderer-components @kind component */
import { Status, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SaveStatusBadge } from '../SaveStatusBadge';
import type { StudioStatusProps } from './studio-frame.type';

const StudioStatus = (props: StudioStatusProps) => {
  const { exportStatus, blocking, checking, unkept, ...save } = props;
  const t = useT();
  const bake = blocking === 0
    ? t('language-editor:bake.ready')
    : t('language-editor:bake.problems', { count: blocking });

  return (
    <>
      {exportStatus && <Text variant="caption" tone="muted">{exportStatus}</Text>}
      <Status tone={blocking === 0 ? 'success' : 'warning'}>
        {checking ? t('language-editor:bake.checking') : bake}
      </Status>
      {unkept && <Status tone="danger">{t('language-editor:save-status.not-kept')}</Status>}
      <SaveStatusBadge {...save} />
    </>
  );
};

export { StudioStatus };
