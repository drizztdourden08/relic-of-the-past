/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { SPRITE_PACK_TEXT_LIMITS } from '@rotp/hub-contracts';
import { LicenseSelect } from './LicenseSelect';
import type { PackTextField, PackTextFieldsProps } from './PackTextFields.type';

const PackTextFields = <F extends PackTextField>({ fields, values, onChange }: PackTextFieldsProps<F>) => {
  const t = useT();
  const paired = fields.some((field) => field === 'version');
  const labelOf = (field: PackTextField): string => t(`views-sprite-studio:field.${field}`);
  const isWide = (field: F): boolean => field === 'name' || field === 'author' || !paired;

  return (
    <Box className="sprite-studio__fields">
      {fields.map((field) => (
        <Field key={field} label={labelOf(field)} className={isWide(field) ? 'sprite-studio__field-wide' : undefined}>
          {field === 'license' ? (
            <LicenseSelect value={values[field]} aria-label={t('views-sprite-studio:field.license')} onChange={(license) => onChange(field, license)} />
          ) : (
            <TextInput
              value={values[field]}
              maxLength={SPRITE_PACK_TEXT_LIMITS.short}
              invalid={field !== 'version' && values[field].trim() === ''}
              onChange={(event) => onChange(field, event.currentTarget.value)}
            />
          )}
        </Field>
      ))}
    </Box>
  );
};

export { PackTextFields };
