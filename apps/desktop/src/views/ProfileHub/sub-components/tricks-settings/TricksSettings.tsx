/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { SettingsSection } from '@drizztdourden08/tessera/composites';
import { useT, useText } from '@drizztdourden08/brock-react';
import { trickSections } from './behavior/trick-sections';
import { TrickRow } from './TrickRow';
import type { TricksSettingsProps } from './tricks-settings.type';
import './TricksSettings.css';

const TricksSettings = (props: TricksSettingsProps) => {
  const { settings } = props;
  const t = useT();
  const text = useText();
  const sections = useMemo(() => trickSections({ settings, t, text }), [settings, t, text]);
  return (
    <Stack gap="lg" align="stretch" className="tricks-settings">
      <Text>{t('tricks:intro')}</Text>
      {sections.map(({ group, title, lines }) => (
        <SettingsSection key={group} title={title}>
          {lines.map((line) => <TrickRow key={line.id} line={line} />)}
        </SettingsSection>
      ))}
    </Stack>
  );
};

export { TricksSettings };
