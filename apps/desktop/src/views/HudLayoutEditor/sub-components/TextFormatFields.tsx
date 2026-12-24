/* @layer renderer-components @kind component */
import { Box, Field, NumberInput, Select } from '@drizztdourden08/tessera/primitives';
import { PAD_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { PADS } from './TextContent.constants';
import type { HudTextPad } from '@rotp/hud';
import type { TextFormatFieldsProps } from './TextFormatFields.type';
import { useT } from '@drizztdourden08/brock-react';

const TextFormatFields = (props: TextFormatFieldsProps) => {
  const t = useT();
  const { spec, onChange } = props;

  return (
    <Box className="hud-inspect__row">
      <Field size="sm" label={t('hud-editor:text-format-fields.label.digits')} className="hud-inspect__extent">
        <NumberInput
          size="sm"
          aria-label={t('hud-editor:text-format-fields.aria.digits')}
          min={1}
          step={1}
          value={spec.format?.digits ?? 1}
          onChange={(digits) => onChange({ format: { ...spec.format, digits } })}
        />
      </Field>
      <Field size="sm" label={t('hud-editor:text-format-fields.label.pad')} className="hud-inspect__extent">
        <Select
          size="sm"
          value={spec.format?.pad ?? 'none'}
          options={namedOptions(PADS, PAD_NAMES, t)}
          onChange={(pad) => onChange({ format: { ...spec.format, pad: pad as HudTextPad } })}
        />
      </Field>
    </Box>
  );
};

export { TextFormatFields };
