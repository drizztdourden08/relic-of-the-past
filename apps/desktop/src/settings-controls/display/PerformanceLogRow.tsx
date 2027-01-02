/* @layer renderer-app @kind component */
import { useState } from 'react';
import { hostApi, useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { Button, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const PerformanceLogRow = ({ settings, onChange, disabled }: ControlContext) => {
  const profile = useProfilesStore(s => s.active);
  const api = hostApi();
  const t = useT();
  const [failed, setFailed] = useState(false);
  const reveal = async () => {
    if (!profile || !api) return;
    try {
      const result = await api.openPerformanceLogFolder(profile.id);
      setFailed(!result.success);
    } catch {
      setFailed(true);
    }
  };
  return (
    <Stack gap="xs">
      <KeyedControlRow settingKey="performanceLogging" disabled={disabled || !api || !profile}
        input={{ kind: 'toggle', value: settings.performanceLogging, onChange: performanceLogging => onChange({ performanceLogging }) }} />
      {api && profile && <Button variant="ghost" size="sm" icon={<Icon name="folder-open" />} onClick={reveal}>
        {t('settings-picture:performance-log.open')}
      </Button>}
      {failed && <Text role="status">{t('settings-picture:performance-log.open-error')}</Text>}
    </Stack>
  );
};

export { PerformanceLogRow };
