/* @layer renderer-components @kind component */
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import { checksChange } from '../../../behavior/checks-change';
import { useApplyChange } from '../../../behavior/useApplyChange';
import { MARK_DONE_KEY, MARK_OPEN_KEY } from '../ChecksTab.constants';
import type { ChecksBulkBarProps } from '../ChecksTab.type';

const ChecksBulkBar = ({ rows, block, readOnly, change }: ChecksBulkBarProps) => {
  const t = useT();
  const apply = useApplyChange({ change });
  const refused = rows.filter(({ write }) => write !== 'writable').length;
  const count = rows.length - refused;
  const mark = (done: boolean): void => {
    const checks = rows.map(({ id }) => getCheck(id));
    apply(checksChange({ checks, done, block, labelKey: done ? MARK_DONE_KEY : MARK_OPEN_KEY, labelArgs: { count } }));
  };

  return (
    <Flex gap="sm" align="center" wrap>
      <Button variant="secondary" size="sm" disabled={readOnly || count === 0} onClick={() => mark(true)}>
        {t('save-studio-checks:bulk.mark-done')}
      </Button>
      <Button variant="ghost" size="sm" disabled={readOnly || count === 0} onClick={() => mark(false)}>
        {t('save-studio-checks:bulk.mark-open')}
      </Button>
      <Text variant="caption" tone="muted">
        {t(refused === 0 ? 'save-studio-checks:bulk.scope' : 'save-studio-checks:bulk.scope-refused', { count, refused })}
      </Text>
    </Flex>
  );
};

export { ChecksBulkBar };
