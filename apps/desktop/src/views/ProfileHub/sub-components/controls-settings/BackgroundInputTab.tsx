/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { SettingsSection } from '@drizztdourden08/tessera/composites';
import { Toggle } from '@drizztdourden08/tessera/primitives';
import type { BackgroundInputTabProps } from './background-input-tab.type';

const BackgroundInputTab = ({ inputWhileUnfocused, onChange }: BackgroundInputTabProps) => {
  const t = useT();
  const handleChange = useCallback((checked: boolean) => onChange({ inputWhileUnfocused: checked }), [onChange]);
  return (
    <SettingsSection title={t('profiles:controls.background.title')}>
      <Toggle
        label={t('profiles:controls.background.unfocused.label')}
        description={t('profiles:controls.background.unfocused.description')}
        checked={inputWhileUnfocused}
        onChange={handleChange}
      />
    </SettingsSection>
  );
};

export { BackgroundInputTab };
