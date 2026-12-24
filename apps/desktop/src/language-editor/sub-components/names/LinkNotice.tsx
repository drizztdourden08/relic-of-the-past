/* @layer renderer-components @kind component */
import { Button, Callout } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { LinkNoticeProps } from './names-pane.type';

const LinkNotice = ({ children, readOnly, onConvert }: LinkNoticeProps) => {
  const t = useT();

  return (
    <Callout
      tone="warning"
      action={readOnly ? undefined : (
        <Button variant="primary" size="sm" onClick={onConvert}>{t('language-editor:names.convert')}</Button>
      )}
    >
      {children}
    </Callout>
  );
};

export { LinkNotice };
