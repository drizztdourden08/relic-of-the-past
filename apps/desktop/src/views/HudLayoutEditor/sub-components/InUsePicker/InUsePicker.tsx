/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text, Tooltip } from '@drizztdourden08/tessera/primitives';
import { HudLayoutPicker } from '@app/compounds/HudLayoutPicker';
import { useImportedHuds } from '@app/hud-layout-editing/useImportedHuds';
import './InUsePicker.css';
import type { InUsePickerProps } from './InUsePicker.type';

const InUsePicker = (props: InUsePickerProps) => {
  const t = useT();
  const { inUse, layouts } = props;
  const { layoutId, schemeName, choose } = inUse;
  const { describe } = useImportedHuds(layouts);
  const tip = schemeName === null
    ? t('hud-editor:in-use.no-scheme')
    : t('hud-editor:in-use.tip', { scheme: schemeName });

  return (
    <Tooltip content={tip}>
      <Box className="hud-in-use">
        <Text className="hud-in-use__label">{t('hud-editor:in-use.label')}</Text>
        <HudLayoutPicker
          label={t('hud-editor:in-use.label')}
          value={layoutId ?? ''}
          layouts={layouts}
          describe={describe}
          disabled={layoutId === null}
          onChange={choose}
        />
      </Box>
    </Tooltip>
  );
};

export { InUsePicker };
