/* @layer renderer-components @kind component */
import { HUD_TABLES } from '@rotp/hud';
import { blankOf, isBag, withoutUnset } from '@app/hud-layout-editing/field-values';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { OptionalGroup } from '../../OptionalGroup';
import { useEntrySummary } from '../behavior/useEntrySummary';
import type { FieldControlProps } from '../SchemaFields.type';

const GroupControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, scope, insideRepeat, Fields } = props;
  const refs = useLayoutRefs();
  const summaryOf = useEntrySummary();
  const bag = isBag(value) ? value : {};
  const { of: table } = field;

  if (!table) return null;
  return (
    <OptionalGroup
      title={label}
      hint={hint}
      summary={summaryOf(table, bag)}
      isSet={isBag(value)}
      required={field.required}
      onSet={(on) => onChange(on ? blankOf(table, refs) : undefined)}
    >
      <Fields
        fields={HUD_TABLES[table]}
        value={bag}
        onPatch={(patch) => onChange(withoutUnset({ ...bag, ...patch }))}
        scope={scope}
        insideRepeat={insideRepeat}
      />
    </OptionalGroup>
  );
};

export { GroupControl };
