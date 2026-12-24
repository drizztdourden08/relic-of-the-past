/* @layer renderer-components @kind component */
import './FormulaMenu.css';
import { Anchored } from '@drizztdourden08/tessera/primitives';
import { FormulaMenuList } from './FormulaMenuList';
import type { FormulaMenuProps } from './FormulaMenu.type';

const FormulaMenu = (props: FormulaMenuProps) => {
  const { open, anchorRef, onClose, ...list } = props;

  if (!open) return null;

  return (
    <Anchored anchorRef={anchorRef} placement="bottom-start" layer="popover" className="hud-formula-menu" onDismiss={onClose}>
      <FormulaMenuList {...list} />
    </Anchored>
  );
};

export { FormulaMenu };
