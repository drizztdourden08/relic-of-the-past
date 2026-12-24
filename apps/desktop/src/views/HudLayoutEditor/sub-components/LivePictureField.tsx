/* @layer renderer-components @kind component */
import { Select } from '@drizztdourden08/tessera/primitives';
import { useText } from '@drizztdourden08/brock-react';
import type { LivePictureFieldProps } from './PictureField.type';

const LivePictureField = (props: LivePictureFieldProps) => {
  const text = useText();
  const { label, bound, live, onChange } = props;

  return (
    <Select
      size="sm"
      aria-label={label}
      value={bound}
      options={live.map(({ name, note }) => ({ value: name, label: `{${name}}`, description: text(note) }))}
      onChange={(name) => onChange({ from: 'data', name })}
    />
  );
};

export { LivePictureField };
