/* @layer renderer-components @kind component */
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import { toggleChange } from '../../../behavior/toggle-change';
import { useApplyChange } from '../../../behavior/useApplyChange';
import { STATE_KEYS } from '../ChecksTab.constants';
import type { CheckStateCellProps } from '../ChecksTab.type';

const CheckStateCell = ({ row, block, readOnly, change }: CheckStateCellProps) => {
  const t = useT();
  const { id, name, state, write } = row;
  const apply = useApplyChange({ change });

  return (
    <Checkbox
      checked={state === 'done'}
      disabled={readOnly || write !== 'writable'}
      ariaLabel={`${name}: ${t(STATE_KEYS[state])}`}
      onChange={(checked) => apply(toggleChange(getCheck(id), block, checked))}
    />
  );
};

export { CheckStateCell };
