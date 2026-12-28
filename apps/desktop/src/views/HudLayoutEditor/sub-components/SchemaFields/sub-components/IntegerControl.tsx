/* @layer renderer-components @kind component */
import { Button, Field, Flex, NumberInput } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { FieldControlProps } from '../SchemaFields.type';

const IntegerControl = (props: FieldControlProps) => {
  const t = useT();
  const { field, label, hint, value, onChange } = props;
  const isSet = typeof value === 'number';

  return (
    <Field size="sm" label={label} hint={hint}>
      <Flex gap="2xs" align="center">
        {isSet || field.required ? (
          <NumberInput
            size="sm"
            aria-label={label}
            value={isSet ? value : Number(field.default ?? 0)}
            min={field.min}
            max={field.max}
            step={1}
            onChange={(next) => onChange(Math.round(next))}
          />
        ) : (
          <Button size="sm" variant="ghost" onClick={() => onChange(field.default ?? field.min ?? 0)}>
            {t('hud-editor:field.set')}
          </Button>
        )}
        {isSet && !field.required && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{t('hud-editor:field.clear')}</Button>
        )}
      </Flex>
    </Field>
  );
};

export { IntegerControl };
