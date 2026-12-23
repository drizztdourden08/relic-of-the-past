/* @layer renderer-components @kind component */
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { LockCallout } from './sub-components/LockCallout';
import { OutcomeLine } from './sub-components/OutcomeLine';
import type { LiveApplyBarProps } from './LiveApplyBar.type';

/**
 * The bar over a file of a running profile. The file in play, with the game ready for it, gets the
 * apply button; any other file gets the read only notice.
 */
const LiveApplyBar = ({ locked, live }: LiveApplyBarProps) => {
  const t = useT();
  const { offer, bytes, outcome, apply } = live;
  if (!locked) return null;
  if (offer !== 'ready') return <LockCallout offer={offer} />;

  const action = (
    <Button variant="primary" size="sm" disabled={bytes === 0} onClick={apply}>
      {t('save-studio-live:apply')}
    </Button>
  );

  return (
    <Callout tone="info" title={t('save-studio-live:ready.title')} action={action}>
      <Stack gap="xs">
        <Text>{t('save-studio-live:ready.message')}</Text>
        <OutcomeLine bytes={bytes} outcome={outcome} />
      </Stack>
    </Callout>
  );
};

export { LiveApplyBar };
