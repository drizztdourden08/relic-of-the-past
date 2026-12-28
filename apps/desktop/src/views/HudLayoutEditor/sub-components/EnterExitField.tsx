/* @layer renderer-components @kind component */
import { Box, Field, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { MS_STEP } from '../HudLayoutEditor.constants';
import { EasingPicker } from './EasingPicker';
import { DEFAULT_MS, OPTIONS, SCALE_FROM_MAX, SCALE_FROM_STEP } from './EnterExitEditor.constants';
import { SlideFields } from './SlideFields';
import { ValueField } from './ValueField';
import { ValueInput } from './ValueInput';
import type { HudEnterExitTransition } from '@rotp/hud';
import type { EnterExitFieldProps } from './EnterExitField.type';

const EnterExitField = (props: EnterExitFieldProps) => {
  const t = useT();
  const text = useText();
  const { label, value, onChange, scope, insideRepeat } = props;
  const base: HudEnterExitTransition = value ?? { properties: [], duration: DEFAULT_MS };
  const set = (patch: Partial<HudEnterExitTransition>): void => onChange(withoutUnset({ ...base, ...patch }));

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={label}>
        <ToggleGroup
          value={[...base.properties]}
          options={OPTIONS.map((option) => ({ ...option, label: text(option.label) }))}
          onChange={(properties) => (properties.length === 0 ? onChange(undefined) : set({ properties }))}
        />
      </Field>
      {value && (
        <>
          <ValueField
            label={t('hud-editor:enter-exit.duration', { label })}
            value={value.duration}
            onChange={(duration) => set({ duration })}
            scope={scope}
            insideRepeat={insideRepeat}
            min={0}
            step={MS_STEP}
          />
          {value.properties.includes('scale') && (
            <ValueInput
              label={t('hud-editor:enter-exit.scale-from', { label })}
              hint={t('hud-editor:enter-exit.scale-from.hint')}
              value={value.scaleFrom}
              onChange={(scaleFrom) => set({ scaleFrom })}
              onClear={() => set({ scaleFrom: undefined })}
              scope={scope}
              insideRepeat={insideRepeat}
              min={0}
              max={SCALE_FROM_MAX}
              step={SCALE_FROM_STEP}
            />
          )}
          {value.properties.includes('position') && (
            <SlideFields value={value} onChange={set} scope={scope} insideRepeat={insideRepeat} />
          )}
          <EasingPicker
            label={t('hud-editor:enter-exit.easing', { label })}
            unsetHint={t('hud-editor:enter-exit-editor.unsetHint.ease-out-the-renderer-s')}
            value={value.easing}
            onChange={(easing) => set({ easing })}
          />
        </>
      )}
    </Box>
  );
};

export { EnterExitField };
