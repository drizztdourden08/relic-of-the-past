/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { borderSummary } from '@app/hud-layout-editing/appearance-summary';
import { usePaintSwatch } from '@app/hud-layout-editing/palette';
import { BORDER_STYLE_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { HUD_WHITE } from '../HudLayoutEditor.constants';
import { BORDER_STYLES } from './AppearanceSection.constants';
import { ChoiceSlot } from './ChoiceSlot';
import { PaintField } from './PaintField';
import { SidesField } from './SidesField';
import { SubsectionGroup } from './SubsectionGroup';
import { ValueField } from './ValueField';
import type { HudBorderStyle } from '@rotp/hud';
import type { StyleGroupProps } from './StyleGroup.type';
import { useT } from '@drizztdourden08/brock-react';

const BorderGroup = (props: StyleGroupProps) => {
  const t = useT();
  const swatchOf = usePaintSwatch();
  const { style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { border } = style;

  return (
    <SubsectionGroup
      title={t('hud-editor:border-group.title.border')} summary={borderSummary(border, t)}
      swatch={swatchOf(border?.color)} open={open} onToggle={onToggle} enabled={border !== undefined}
      onEnabledChange={(on) => onEnable(on, { border: on ? { width: 1, color: HUD_WHITE } : undefined })}
    >
      {border && (
        <>
          <ValueField
            label={t('hud-editor:border-group.label.width')} value={border.width}
            onChange={(width) => setStyle({ border: { ...border, width } })}
            scope={scope} insideRepeat={insideRepeat} min={0}
          />
          <PaintField
            label={t('hud-editor:border-group.label.colour')} value={border.color}
            onChange={(color) => setStyle({ border: { ...border, color } })}
            scope={scope} insideRepeat={insideRepeat}
          />
          <ChoiceSlot
            label={t('hud-editor:border-group.label.style')} value={border.style ?? 'solid'} choices={BORDER_STYLES}
            onChange={(next) => setStyle({ border: { ...border, style: next } })}
          >
            <Field size="sm" label={t('hud-editor:border-group.label.style')}>
              <Select
                size="sm" value={border.style ?? 'solid'} options={namedOptions(BORDER_STYLES, BORDER_STYLE_NAMES, t)}
                onChange={(v) => setStyle({ border: { ...border, style: v as HudBorderStyle } })}
              />
            </Field>
          </ChoiceSlot>
          <SidesField
            label={t('hud-editor:border-group.label.sides')} value={border.sides}
            onChange={(sides) => setStyle({ border: { ...border, sides } })}
          />
        </>
      )}
    </SubsectionGroup>
  );
};

export { BorderGroup };
