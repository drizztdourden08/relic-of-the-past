/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout } from '@drizztdourden08/tessera/primitives';
import type { FirstProfileCalloutProps } from './FirstProfileCallout.type';

const FirstProfileCallout = ({ onCreate }: FirstProfileCalloutProps) => {
  const t = useT();
  return (
    <Callout
      tone="success"
      title={t('data-manager:rom-manager.first-profile.title')}
      action={<Button variant="primary" onClick={onCreate}>{t('data-manager:rom-manager.first-profile.create')}</Button>}
    >
      {t('data-manager:rom-manager.first-profile.message')}
    </Callout>
  );
};

export { FirstProfileCallout };
