/* @layer renderer-components @kind component */
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import { toggleChange } from '../../../behavior/toggle-change';
import { STATE_KEYS } from '../ChecksTab.constants';
import type { CheckStateCellProps } from '../ChecksTab.type';

/** The done box of one check. A refused check shows its state and cannot be ticked. */
const CheckStateCell = ({ row, block, readOnly, change }: CheckStateCellProps) => {
  const t = useT();
  const { id, name, state, write } = row;
  const onChange = (checked: boolean): void => {
    const next = toggleChange(getCheck(id), block, checked);
    if (next !== null) change(next);
  };

  return (
    <Checkbox
      checked={state === 'done'}
      disabled={readOnly || write !== 'writable'}
      ariaLabel={`${name}: ${t(STATE_KEYS[state])}`}
      onChange={onChange}
    />
  );
};

export { CheckStateCell };
