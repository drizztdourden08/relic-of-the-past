/* @layer renderer-components @kind component */
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { FieldEditProps } from '../../../behavior/studio-tab.type';
import { useApplyChange } from '../../../behavior/useApplyChange';
import { clearChange } from '../behavior/clear-change';
import { fillChange } from '../behavior/fill-change';
import { maxChange } from '../behavior/max-change';
import { CLEAR_KEY, FILL_KEY, MAX_KEY } from '../ItemsTab.constants';

const BulkBar = ({ block, readOnly, change }: FieldEditProps) => {
  const t = useT();
  const apply = useApplyChange({ change });

  return (
    <Flex gap="sm" align="center" wrap>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => apply(fillChange(block))}>{t(FILL_KEY)}</Button>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => apply(clearChange(block))}>{t(CLEAR_KEY)}</Button>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={() => apply(maxChange(block))}>{t(MAX_KEY)}</Button>
      <Text variant="caption" tone="muted">{t('save-studio-items:bulk.hint')}</Text>
    </Flex>
  );
};

export { BulkBar };
