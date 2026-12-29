/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { StatusBar } from '@drizztdourden08/tessera/composites';
import { Flex, Text } from '@drizztdourden08/tessera/primitives';
import type { StreamPartProps } from '../StreamViews.type';

const StreamFooter = ({ model }: StreamPartProps) => {
  const t = useT();
  const { clients } = model.status;
  const local = clients.filter(({ from }) => from === 'this-computer').length;
  const items = [
    { id: 'this-computer', label: t('stream-views:from.this-computer'), value: t('stream-views:pages-open', { count: local }) },
    { id: 'network', label: t('stream-views:from.network'), value: t('stream-views:pages-open', { count: clients.length - local }) },
  ];

  return (
    <Flex align="center" justify="between" gap="md" wrap>
      <StatusBar label={t('stream-views:footer.label')} items={items} />
      <Text variant="caption" tone="dim">{t('stream-views:footer.read-only')}</Text>
    </Flex>
  );
};

export { StreamFooter };
