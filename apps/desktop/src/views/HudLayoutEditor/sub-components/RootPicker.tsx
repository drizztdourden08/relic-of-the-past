/* @layer renderer-components @kind component */
import { Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { RootPickerProps } from './RootPicker.type';

const RootPicker = (props: RootPickerProps) => {
  const t = useT();
  const { root } = props;
  if (root.roots.length < 2) return null;

  return (
    <Select
      size="sm"
      aria-label={t('hud-editor:root.aria')}
      value={root.key}
      options={root.roots.map(({ key, label, name }) => ({ value: key, label: t(label, { name }) }))}
      onChange={root.open}
    />
  );
};

export { RootPicker };
