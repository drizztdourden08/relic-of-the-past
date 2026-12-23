/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button } from '@drizztdourden08/tessera/primitives';
import type { ShapeButtonProps } from './VariablePopover.type';

const ShapeButton = (props: ShapeButtonProps) => {
  const { option, active, onPick } = props;
  const handleClick = useCallback(() => onPick(option.id), [onPick, option.id]);
  return (
    <Button variant={active ? 'secondary' : 'quiet'} size="xs" aria-pressed={active} onClick={handleClick}>
      {option.label}
    </Button>
  );
};

export { ShapeButton };
