/* @layer renderer-components @kind component */
import { Box, Button, Field, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { bagsOf, blankOf, swapped, withoutUnset } from '@app/hud-layout-editing/field-values';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { EntryRow } from './EntryRow';
import type { FieldControlProps } from '../SchemaFields.type';

const EntriesControl = (props: FieldControlProps) => {
  const t = useT();
  const { field, label, hint, value, onChange, scope, insideRepeat, Fields } = props;
  const refs = useLayoutRefs();
  const entries = bagsOf(value);
  const { of: table } = field;
  const mayEmpty = field.type !== 'lists';
  const set = (next: readonly unknown[]): void => onChange(next.length === 0 && !field.required ? undefined : next);

  if (!table) return null;
  return (
    <Field size="sm" label={label} hint={hint}>
      <Box className="hud-case-list">
        {entries.length === 0 && <Text className="hud-editor__hint">{t('hud-editor:entries.empty')}</Text>}
        {entries.map((entry, index) => (
          <EntryRow
            key={index}
            table={table}
            entry={entry}
            index={index}
            count={entries.length}
            onChange={(patch) => set(entries.map((old, at) => (at === index ? withoutUnset({ ...old, ...patch }) : old)))}
            onMove={(to) => set(swapped(entries, index, to))}
            onRemove={mayEmpty || entries.length > 1 ? () => set(entries.filter((_unused, at) => at !== index)) : undefined}
            scope={scope}
            insideRepeat={insideRepeat}
            Fields={Fields}
          />
        ))}
        <Button
          size="sm"
          variant="secondary"
          onClick={() => set([...entries, blankOf(table, refs, entries.map((entry) => String(entry.id)))])}
        >{t('hud-editor:entries.add')}</Button>
      </Box>
    </Field>
  );
};

export { EntriesControl };
