/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { ALIGN_SELF_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { ChoiceSlot } from './ChoiceSlot';
import { ALIGN_SELF } from './PlacementSection.constants';
import type { HudAlignSelf } from '@rotp/hud';
import type { AlignSelfFieldProps } from './AlignSelfField.type';

const AlignSelfField = (props: AlignSelfFieldProps) => {
  const t = useT();
  const { label, placeholder, value, onChange } = props;

  return (
    <ChoiceSlot label={label} value={value} choices={ALIGN_SELF} onChange={onChange}>
      <Field size="sm" label={label} className="hud-inspect__extent">
        <Select
          size="sm"
          value={value ?? ''}
          placeholder={placeholder}
          options={namedOptions(ALIGN_SELF, ALIGN_SELF_NAMES, t)}
          onChange={(next) => onChange((next || undefined) as HudAlignSelf | undefined)}
        />
      </Field>
    </ChoiceSlot>
  );
};

export { AlignSelfField };
