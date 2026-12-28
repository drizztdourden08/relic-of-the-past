/* @layer renderer-components @kind component */
import { Field, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { FieldControlProps } from '../SchemaFields.type';

const StepControl = (props: FieldControlProps) => {
  const t = useT();
  const { label, hint, value, onChange } = props;

  return (
    <Field size="sm" label={label} hint={hint}>
      <SegmentedControl
        size="sm"
        aria-label={label}
        value={value === -1 ? 'back' : 'on'}
        options={[
          { value: 'on', label: t('hud-editor:step.next') },
          { value: 'back', label: t('hud-editor:step.before') },
        ]}
        onChange={(way) => onChange(way === 'back' ? -1 : 1)}
      />
    </Field>
  );
};

export { StepControl };
