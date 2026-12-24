/* @layer renderer-components @kind component */
import { Box, Field, NumberInput, Select } from '@drizztdourden08/tessera/primitives';
import { PAD_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { ChoiceSlot } from './ChoiceSlot';
import { PADS } from './TextContent.constants';
import type { HudTextPad } from '@rotp/hud';
import type { TextFormatFieldsProps } from './TextFormatFields.type';
import { useT } from '@drizztdourden08/brock-react';

const TextFormatFields = (props: TextFormatFieldsProps) => {
  const t = useT();
  const { spec, onChange } = props;
  const { pad = 'none' } = spec.format ?? {};
  const setPad = (next: HudTextPad): void => onChange({ format: { ...spec.format, pad: next } });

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
      <ChoiceSlot
        label={t('hud-editor:text-format-fields.label.pad')} value={pad} choices={PADS} onChange={setPad}
      >
        <Field size="sm" label={t('hud-editor:text-format-fields.label.pad')} className="hud-inspect__extent">
          <Select
            size="sm"
            value={pad}
            options={namedOptions(PADS, PAD_NAMES, t)}
            onChange={(next) => setPad(next as HudTextPad)}
          />
        </Field>
      </ChoiceSlot>
    </Box>
  );
};

export { TextFormatFields };
