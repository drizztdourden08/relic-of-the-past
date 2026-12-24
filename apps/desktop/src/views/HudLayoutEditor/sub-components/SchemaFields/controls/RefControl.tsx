/* @layer renderer-components @kind component */
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { PickField } from '../../PickField';
import type { FieldControlProps } from '../SchemaFields.type';

const RefControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange } = props;
  const { nodes, pages } = useLayoutRefs();

  return (
    <PickField
      label={label}
      hint={hint}
      value={typeof value === 'string' ? value : undefined}
      choices={(field.type === 'page' ? pages : nodes).map(({ id, name }) => ({ value: id, label: name, description: id }))}
      required={field.required}
      onChange={onChange}
    />
  );
};

export { RefControl };
