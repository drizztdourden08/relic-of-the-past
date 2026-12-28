/* @layer renderer-components @kind component */
import './ValueInput.css';
import { wholeMark } from '@app/hud-layout-editing/part-edits';
import { InputSlot } from '../InputSlot';
import { ValueInputBody } from './sub-components/ValueInputBody';
import { GATE_KINDS, VALUE_KINDS } from './ValueInput.constants';
import type { HudInputKind, HudInputValue, Value } from '@rotp/hud';
import type { ValueInputProps } from './ValueInput.type';

const ValueInput = (props: ValueInputProps) => {
  const { label, value, onChange, role, readOnly = false, 'aria-label': ariaLabel } = props;
  const isGate = role === 'gate';
  const expr = typeof value === 'object' ? value.expr : null;
  const slotted = expr !== null && (isGate || wholeMark(expr) !== null) ? expr : value;
  const set = (next: HudInputValue, kind: HudInputKind): void =>
    onChange((kind === 'expression' ? { from: 'data', expr: String(next) } : next) as Value);

  if (readOnly) return <ValueInputBody {...props} />;
  return (
    <InputSlot
      kinds={isGate ? GATE_KINDS : VALUE_KINDS} label={label ?? ariaLabel ?? ''} value={slotted} onChange={set}
    >
      <ValueInputBody {...props} />
    </InputSlot>
  );
};

export { ValueInput };
