/* @layer renderer-components @kind component */
import { Box, Field, Select } from '@drizztdourden08/tessera/primitives';
import { HUD_ACTIONS, actionOf } from '@rotp/hud';
import { useText } from '@drizztdourden08/brock-react';
import { isBag, withoutUnset } from '@app/hud-layout-editing/field-values';
import type { FieldControlProps } from '../SchemaFields.type';
import { useActionStart } from '../behavior/useActionStart';

const ActionControl = (props: FieldControlProps) => {
  const text = useText();
  const { label, hint, value, onChange, scope, insideRepeat, Fields } = props;
  const startOf = useActionStart();
  const bag = isBag(value) ? value : {};
  const action = actionOf(bag.do);
  const note = action?.note ? text(action.note) : hint;

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={label} hint={note}>
        <Select
          size="sm"
          searchable
          aria-label={label}
          value={action?.do ?? ''}
          options={HUD_ACTIONS.map((entry) => ({ value: entry.do, label: text(entry.label) }))}
          onChange={(next) => onChange(startOf(next))}
        />
      </Field>
      {action && action.fields.length > 0 && (
        <Fields
          fields={action.fields}
          value={bag}
          onPatch={(patch) => onChange(withoutUnset({ ...bag, ...patch }))}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
    </Box>
  );
};

export { ActionControl };
