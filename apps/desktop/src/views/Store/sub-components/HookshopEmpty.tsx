/* @layer renderer-components @kind component */
import { nav, useT } from '@drizztdourden08/brock-react';
import { Button, EmptyState, Icon } from '@drizztdourden08/tessera/primitives';
import { HOOKSHOP_ROUTES } from '../Store.constants';
import type { HookshopEmptyProps } from '../Store.type';

const HookshopEmpty = ({ message, kind }: HookshopEmptyProps) => {
  const t = useT();

  return (
    <EmptyState
      size="sm"
      message={message}
      action={(
        <Button variant="secondary" icon={<Icon name="package" />} onClick={() => nav.open(HOOKSHOP_ROUTES[kind])}>
          {t('views-store:open-hookshop')}
        </Button>
      )}
    />
  );
};

export { HookshopEmpty };
