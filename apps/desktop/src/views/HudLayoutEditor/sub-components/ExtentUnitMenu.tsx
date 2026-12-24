/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { DropdownMenu } from '@drizztdourden08/tessera/composites';
import { EXTENT_UNITS } from './ExtentField.constants';
import type { ExtentUnitMenuProps } from './ExtentUnitMenu.type';

const ExtentUnitMenu = (props: ExtentUnitMenuProps) => {
  const { anchorRef, unit, onPick, onClose } = props;
  const text = useText();
  const items = EXTENT_UNITS.map((entry) => ({
    id: entry.mode,
    label: text(entry.label),
    kind: 'radio' as const,
    checked: entry.mode === unit,
    onSelect: () => onPick(entry.mode),
  }));

  return <DropdownMenu anchorRef={anchorRef} align="end" onClose={onClose} groups={[{ id: 'modes', items }]} />;
};

export { ExtentUnitMenu };
