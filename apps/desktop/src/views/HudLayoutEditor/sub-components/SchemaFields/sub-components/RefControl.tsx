/* @layer renderer-components @kind component */
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { PickField } from '../../PickField';
import type { FieldControlProps } from '../SchemaFields.type';

const RefControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange } = props;
  const { nodes, pages, panels } = useLayoutRefs();
  const named = { page: pages, panel: panels }[field.type as string] ?? nodes;

  return (
    <PickField
      label={label}
      hint={hint}
      value={typeof value === 'string' ? value : undefined}
      choices={named.map(({ id, name }) => ({ value: id, label: name, description: id }))}
      required={field.required}
      onChange={onChange}
    />
  );
};

export { RefControl };
