/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PadButton } from '@app/compounds/PadButton';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useVerbControls } from '@app/hooks/pad-verbs';
import { HIDDEN_VERBS } from '@app/input/pad-verbs';

const HiddenButton = () => {
  const t = useT();
  const controls = useVerbControls(HIDDEN_VERBS);
  return (
    <PadButton
      className="hide-round__done" variant="primary" size="sm" isHeld
      label={t('hide-and-seek:tool.hidden')} controls={controls} onClick={() => hideAndSeek.ask('hidden')}
    />
  );
};

export { HiddenButton };
