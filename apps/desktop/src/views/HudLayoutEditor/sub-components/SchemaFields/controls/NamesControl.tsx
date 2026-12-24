/* @layer renderer-components @kind component */
import { Field } from '@drizztdourden08/tessera/primitives';
import { TagInput } from '@drizztdourden08/tessera/composites';
import { LIST_IDS } from '@app/hud-layout-editing/list-ids';
import type { HudListName } from '@rotp/hud';
import type { FieldControlProps } from '../SchemaFields.type';

const NamesControl = (props: FieldControlProps) => {
  const { label, hint, value, onChange, siblings } = props;
  const known = LIST_IDS[siblings.from as HudListName] ?? [];
  const names = Array.isArray(value) ? value.map(String) : [];

  return (
    <Field size="sm" label={label} hint={hint}>
      <TagInput
        size="sm"
        label={label}
        value={names}
        suggestions={known}
        maxSuggestions={known.length}
        onChange={(next) => onChange(next.length === 0 ? undefined : [...next])}
      />
    </Field>
  );
};

export { NamesControl };
