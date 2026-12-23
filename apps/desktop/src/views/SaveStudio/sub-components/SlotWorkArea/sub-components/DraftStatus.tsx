/* @layer renderer-components @kind component */
import { Flex, Status, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { DraftStatusProps } from '../SlotWorkArea.type';

const DraftStatus = ({ pending, warnings, notice }: DraftStatusProps) => {
  const t = useT();

  return (
    <Flex gap="sm" align="center" wrap>
      {pending > 0 && <Status tone="info">{t('save-studio-changes:status.pending', { count: pending })}</Status>}
      {warnings > 0 && <Status tone="warning">{t('save-studio-changes:status.warnings', { count: warnings })}</Status>}
      {notice && <Text variant="caption" tone={notice.ok ? 'muted' : 'danger'} role="status">{notice.message}</Text>}
    </Flex>
  );
};

export { DraftStatus };
