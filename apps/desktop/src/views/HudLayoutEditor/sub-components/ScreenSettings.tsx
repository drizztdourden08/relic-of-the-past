/* @layer renderer-components @kind component */
import { HUD_TABLES } from '@rotp/hud';
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { isBag, withoutUnset } from '@app/hud-layout-editing/field-values';
import { valueAt, withLayoutValue } from '@app/hud-layout-editing/layout-roots';
import { settingsOf } from '@app/hud-layout-editing/layout-screens';
import { SchemaFields } from './SchemaFields';
import type { ScreensPanelProps } from './ScreensPanel.type';

const ScreenSettings = (props: ScreensPanelProps) => {
  const t = useT();
  const { editor } = props;
  const { layout, root, draft, sample } = editor;
  const target = settingsOf(root.picked);
  const value = target && valueAt(layout, target.path);

  if (!target || !isBag(value)) return <Text className="hud-editor__hint">{t('hud-editor:screen-settings.none')}</Text>;
  return (
    <SchemaFields
      key={root.picked}
      fields={HUD_TABLES[target.table]}
      value={value}
      onPatch={(patch) => draft.apply((current) => {
        const owner = valueAt(current, target.path);
        return isBag(owner) ? withLayoutValue(current, target.path, withoutUnset({ ...owner, ...patch })) : current;
      })}
      scope={sample.dataScope}
    />
  );
};

export { ScreenSettings };
