/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { tintSummary } from '@app/hud-layout-editing/appearance-summary';
import { usePaintSwatch } from '@app/hud-layout-editing/palette';
import { TINT_MODE_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { HUD_WHITE } from '../HudLayoutEditor.constants';
import { TINT_MODES } from './AppearanceSection.constants';
import { ChoiceSlot } from './ChoiceSlot';
import { PaintField } from './PaintField';
import { SubsectionGroup } from './SubsectionGroup';
import { ValueField } from './ValueField';
import type { HudTintMode } from '@rotp/hud';
import type { StyleGroupProps } from './StyleGroup.type';
import { useT } from '@drizztdourden08/brock-react';

const TintGroup = (props: StyleGroupProps) => {
  const t = useT();
  const swatchOf = usePaintSwatch();
  const { style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { tint } = style;

  return (
    <SubsectionGroup
      title={t('hud-editor:tint-group.title.tint')} summary={tintSummary(tint, t)} swatch={swatchOf(tint?.color)}
      open={open} onToggle={onToggle} enabled={tint !== undefined}
      onEnabledChange={(on) => onEnable(on, { tint: on ? { color: HUD_WHITE } : undefined })}
    >
      {tint && (
        <>
          <PaintField
            label={t('hud-editor:tint-group.label.colour')} value={tint.color}
            onChange={(color) => setStyle({ tint: { ...tint, color } })}
            scope={scope} insideRepeat={insideRepeat}
          />
          <ChoiceSlot
            label={t('hud-editor:tint-group.label.mode')} value={tint.mode ?? 'multiply'} choices={TINT_MODES}
            onChange={(mode) => setStyle({ tint: { ...tint, mode } })}
          >
            <Field size="sm" label={t('hud-editor:tint-group.label.mode')}>
              <Select
                size="sm" value={tint.mode ?? 'multiply'} options={namedOptions(TINT_MODES, TINT_MODE_NAMES, t)}
                onChange={(mode) => setStyle({ tint: { ...tint, mode: mode as HudTintMode } })}
              />
            </Field>
          </ChoiceSlot>
          <ValueField
            label={t('hud-editor:tint-group.label.amount')} value={tint.amount ?? 1}
            onChange={(amount) => setStyle({ tint: { ...tint, amount } })}
            scope={scope} insideRepeat={insideRepeat} min={0} max={1} step={0.05}
          />
        </>
      )}
    </SubsectionGroup>
  );
};

export { TintGroup };
