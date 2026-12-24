/* @layer renderer-components @kind component */
import { Box, Field, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useEditorStep } from '@app/hud-layout-editing/editor-step';
import { LIMIT_NAMES } from '@app/hud-layout-editing/value-names';
import { ValueInput } from './ValueInput';
import { AXES } from './MinMaxField.constants';
import type { Value } from '@rotp/hud';
import type { Limits, MinMaxFieldProps } from './MinMaxField.type';
import { useT } from '@drizztdourden08/brock-react';

const compact = (next: { w?: Value; h?: Value }): Limits => {
  const out: { w?: Value; h?: Value } = {};
  if (next.w !== undefined) out.w = next.w;
  if (next.h !== undefined) out.h = next.h;
  return out.w === undefined && out.h === undefined ? undefined : out;
};

const MinMaxField = (props: MinMaxFieldProps) => {
  const t = useT();
  const { min, max, onMin, onMax, scope, insideRepeat } = props;
  const step = useEditorStep();

  const bounds = [
    { key: 'min', name: t(LIMIT_NAMES.min), value: min, set: onMin },
    { key: 'max', name: t(LIMIT_NAMES.max), value: max, set: onMax },
  ];

  return (
    <Field
      size="sm" label={t('hud-editor:min-max-field.label.limits')}
      hint={t('hud-editor:min-max-field.hint.leave-a-field-blank-for')}
    >
      <Stack gap="2xs">
        {AXES.map((axis) => (
          <Box key={axis} className="hud-minmax__row">
            <Text className="hud-minmax__cap">{axis}</Text>
            {bounds.map((bound) => (
              <ValueInput
                key={bound.key}
                className="hud-minmax__value"
                aria-label={t('hud-editor:min-max-field.aria', { bound: bound.name, axis })}
                placeholder={bound.name}
                value={bound.value?.[axis]}
                onChange={(next) => bound.set(compact({ ...bound.value, [axis]: next }))}
                onClear={() => bound.set(compact({ ...bound.value, [axis]: undefined }))}
                scope={scope}
                insideRepeat={insideRepeat}
                role="number"
                step={step}
              />
            ))}
          </Box>
        ))}
      </Stack>
    </Field>
  );
};

export { MinMaxField };
