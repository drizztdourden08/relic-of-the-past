/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import type { NameNavToggleProps } from './NameCategoryNav.type';

const NameNavToggleRow = (props: NameNavToggleProps) => {
  const { toggle, onToggle } = props;
  const handleChange = useCallback((checked: boolean) => onToggle(toggle.id, checked), [onToggle, toggle.id]);
  return <Checkbox checked={toggle.checked} label={toggle.label} onChange={handleChange} />;
};

export { NameNavToggleRow };
