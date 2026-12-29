/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Flex, SegmentedControl, Select, Status, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { soundChoiceOf } from '../behavior/sound-choice-of';
import { PHASE_TONES, SOUND_CHOICES, SOUND_SETTINGS } from '../StreamViews.constants';
import type { StreamPartProps } from '../StreamViews.type';

const StreamHeader = ({ model }: StreamPartProps) => {
  const t = useT();
  const { settings, status, phase, toggle, change } = model;
  const accessOptions = [
    { value: 'this-computer', label: t('stream-views:access.this-computer') },
    { value: 'local-network', label: t('stream-views:access.local-network') },
  ];
  const soundOptions = SOUND_CHOICES.map((value) => ({ value, label: t(`stream-views:sound.${value}`) }));

  return (
    <Flex className="stream-views__header" align="center" justify="between" gap="lg" wrap>
      <Flex align="center" gap="md">
        <Toggle label={t('stream-views:server.switch')} checked={settings.enabled} onChange={toggle} />
        <Status tone={PHASE_TONES[phase]} pulse={phase === 'starting'} variant="pill" dot>{t(`stream-views:phase.${phase}`)}</Status>
        <Text variant="caption" tone="dim">{t('stream-views:pages-open', { count: status.clients.length })}</Text>
      </Flex>
      <Flex align="center" gap="md" wrap>
        <Text variant="label">{t('stream-views:access.label')}</Text>
        <Select
          aria-label={t('stream-views:access.label')}
          value={settings.access}
          options={accessOptions}
          onChange={(value) => change({ access: value === 'local-network' ? 'local-network' : 'this-computer' })}
        />
        <Text variant="label">{t('stream-views:sound.label')}</Text>
        <SegmentedControl
          aria-label={t('stream-views:sound.label')}
          size="sm"
          value={soundChoiceOf(settings)}
          options={soundOptions}
          onChange={(choice) => change(SOUND_SETTINGS[choice])}
        />
      </Flex>
    </Flex>
  );
};

export { StreamHeader };
