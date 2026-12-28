/* @layer renderer-components @kind types */
type PackTextField = 'name' | 'author' | 'version' | 'license';

type PackTextFieldsProps<F extends PackTextField> = {
  fields: readonly F[];
  values: Readonly<Record<F, string>>;
  onChange: (field: F, value: string) => void;
};

export type { PackTextField, PackTextFieldsProps };
