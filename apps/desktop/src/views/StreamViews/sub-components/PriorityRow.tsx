/* @layer renderer-components @kind component */
import { usePlatform, useT } from '@drizztdourden08/brock-react';
import { Flex, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { PRIORITY_SYSTEMS } from '../StreamViews.constants';
import type { StreamPartProps } from '../StreamViews.type';

const PriorityRow = ({ model }: StreamPartProps) => {
  const t = useT();
  const { os } = usePlatform().info;
  const { settings, change } = model;
  if (!PRIORITY_SYSTEMS.includes(os)) return null;

  return (
    <Flex align="center" gap="md" wrap>
      <Toggle
        label={t('stream-views:priority.switch')}
        checked={settings.raisePriority}
        onChange={() => change({ raisePriority: !settings.raisePriority })}
      />
      <Text variant="caption" tone="dim">{t('stream-views:priority.note')}</Text>
    </Flex>
  );
};

export { PriorityRow };
