/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Flex, SegmentedControl, Text } from '@drizztdourden08/tessera/primitives';
import { TIMINGS } from '../StreamViews.constants';
import type { StreamPartProps } from '../StreamViews.type';

const TimingRow = ({ model }: StreamPartProps) => {
  const t = useT();
  const { settings, change } = model;
  const label = t('stream-views:timing.label');
  const options = TIMINGS.map((value) => ({ value, label: t(`stream-views:timing.${value}`) }));

  return (
    <Flex align="center" justify="between" gap="md" wrap>
      <Text variant="caption" tone="dim">{t('stream-views:sound.note')} {t('stream-views:timing.note')}</Text>
      <Flex align="center" gap="md">
        <Text variant="label">{label}</Text>
        <SegmentedControl aria-label={label} size="sm" value={settings.timing} options={options} onChange={(timing) => change({ timing })} />
      </Flex>
    </Flex>
  );
};

export { TimingRow };
