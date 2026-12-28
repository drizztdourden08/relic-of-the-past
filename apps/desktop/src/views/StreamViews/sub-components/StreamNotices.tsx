/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { FAULT_KEYS } from '../StreamViews.constants';
import type { StreamPartProps } from '../StreamViews.type';

const StreamNotices = ({ model }: StreamPartProps) => {
  const t = useT();
  const { settings, status, phase, retry, newKey } = model;
  const networkAsked = settings.access === 'local-network';
  const soundAsked = settings.sound === 'stream';
  if (phase !== 'error' && !networkAsked && !soundAsked) return null;

  return (
    <Stack gap="sm">
      {phase === 'error' && (
        <Callout tone="danger" action={<Button variant="secondary" size="sm" onClick={retry}>{t('stream-views:retry')}</Button>}>
          {t(FAULT_KEYS[status.fault ?? 'server-stopped'])}
        </Callout>
      )}
      {networkAsked && (
        <Callout tone="warning" action={<Button variant="secondary" size="sm" onClick={newKey}>{t('stream-views:key.new')}</Button>}>
          {t('stream-views:key.note')} {t('stream-views:access.note')}
        </Callout>
      )}
      {soundAsked && <Text variant="caption" tone="dim">{t('stream-views:sound.note')}</Text>}
    </Stack>
  );
};

export { StreamNotices };
