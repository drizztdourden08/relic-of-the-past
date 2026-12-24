/* @layer renderer-components @kind component */
import { Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { HINT_KEYS } from '../LiveApplyBar.constants';
import type { LockCalloutProps } from '../LiveApplyBar.type';

const LockCallout = ({ offer }: LockCalloutProps) => {
  const t = useT();
  const hintKey = HINT_KEYS[offer];

  return (
    <Callout tone="warning" title={t('save-studio:lock.title')}>
      <Stack gap="xs">
        <Text>{t('save-studio:lock.message')}</Text>
        {hintKey !== undefined && <Text>{t(hintKey)}</Text>}
      </Stack>
    </Callout>
  );
};

export { LockCallout };
