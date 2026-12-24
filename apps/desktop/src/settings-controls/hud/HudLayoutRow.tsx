/* @layer renderer-app @kind component */
import { useNavigation, useT } from '@drizztdourden08/brock-react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { experimentalFeaturesEnabled } from '@rotp/features';
import { enhancedAspectAllowed } from '@rotp/game-core';
import { HudLayoutPicker } from '@app/compounds/HudLayoutPicker';
import { useImportedHuds } from '@app/hud-layout-editing/useImportedHuds';
import { useHudLayoutSetting } from '@app/hud-layout-editing/useHudLayoutSetting';
import { KeyedControlRow } from '../KeyedControlRow';
import { HUD_LAYOUT_SCREEN } from './hud-controls.constants';
import './HudLayoutRow.css';
import type { ControlContext } from '../settings-controls.type';

const HudLayoutRow = (props: ControlContext) => {
  const { settings, disabled } = props;
  const t = useT();
  const nav = useNavigation();
  const { inUse, layouts } = useHudLayoutSetting();
  const { describe } = useImportedHuds(layouts);
  const canEdit = experimentalFeaturesEnabled(settings);
  const modernOffered = experimentalFeaturesEnabled(settings) && enhancedAspectAllowed(settings);

  if (!modernOffered) return null;

  const control = (
    <Box className="hud-layout-row">
      <HudLayoutPicker
        label={t('settings-hud:hud-layout.label')}
        value={inUse.layoutId ?? ''}
        layouts={layouts}
        describe={describe}
        disabled={disabled || inUse.layoutId === null}
        onChange={inUse.choose}
      />
      {canEdit && (
        <Button variant="secondary" size="sm" onClick={() => nav.open(HUD_LAYOUT_SCREEN)}>
          {t('settings-controls:hud.layout.edit')}
        </Button>
      )}
    </Box>
  );
  return <KeyedControlRow settingKey="hudLayout" input={{ kind: 'custom', control }} disabled={disabled} />;
};

export { HudLayoutRow };
