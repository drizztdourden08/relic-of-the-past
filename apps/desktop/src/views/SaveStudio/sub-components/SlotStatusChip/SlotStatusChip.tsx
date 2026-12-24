/* @layer renderer-components @kind component */
import { Status } from '@drizztdourden08/tessera/primitives';
import { useText } from '@drizztdourden08/brock-react';
import { SLOT_STATUS } from '../../SaveStudio.constants';
import type { SlotStatusChipProps } from './SlotStatusChip.type';

const SlotStatusChip = ({ status }: SlotStatusChipProps) => {
  const text = useText();
  const { tone, label } = SLOT_STATUS[status];

  return <Status tone={tone} variant="pill" size="sm">{text(label)}</Status>;
};

export { SlotStatusChip };
