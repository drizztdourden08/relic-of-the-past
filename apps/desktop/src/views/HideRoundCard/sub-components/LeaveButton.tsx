/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PadButton } from '@app/compounds/PadButton';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useVerbControls, useVerbPress } from '@app/hooks/pad-verbs';
import { LEAVE_HELD_MS, LEAVE_VERBS } from '../HideRoundCard.constants';

const LeaveButton = () => {
  const t = useT();
  const controls = useVerbControls(LEAVE_VERBS);
  const leave = (): void => hideAndSeek.ask('leave');
  useVerbPress({ verbs: LEAVE_VERBS, holdMs: LEAVE_HELD_MS, isOn: true, onPress: leave });
  return <PadButton variant="ghost" isHeld label={t('hide-and-seek:tool.leave')} controls={controls} onClick={leave} />;
};

export { LeaveButton };
