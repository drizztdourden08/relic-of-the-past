/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Callout, Icon } from '@drizztdourden08/tessera/primitives';
import type { PackNoticeProps } from '../PackHeader.type';

const PackNotice = ({ pack, builtin, onCopy }: PackNoticeProps) => {
  const t = useT();
  const action = (
    <Button variant="primary" size="sm" icon={<Icon name="copy" />} onClick={() => onCopy(pack)}>
      {t('language-names:page.copy')}
    </Button>
  );

  return (
    <Callout tone="info" action={action}>
      {builtin ? t('language-names:page.builtin') : t('language-names:page.installed')}
    </Callout>
  );
};

export { PackNotice };
