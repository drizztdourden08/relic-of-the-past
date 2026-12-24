/* @layer renderer-components @kind component */
import { useSettingsPages } from '@app/hud-layout-editing/settings-pages';
import { PickField } from '../../PickField';
import type { FieldControlProps } from '../SchemaFields.type';

const AppPageControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange } = props;
  const pages = useSettingsPages();

  return (
    <PickField
      label={label}
      hint={hint}
      value={typeof value === 'string' ? value : undefined}
      choices={pages}
      standard={typeof field.default === 'string' ? field.default : undefined}
      required={field.required}
      onChange={onChange}
    />
  );
};

export { AppPageControl };
