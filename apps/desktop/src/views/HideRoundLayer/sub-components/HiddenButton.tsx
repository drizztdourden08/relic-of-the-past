/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { PadButton } from '@app/compounds/PadButton';
import { hideAndSeek } from '@app/game/hide-and-seek';
import { useVerbControls } from '@app/hooks/pad-verbs';
import { HIDDEN_VERBS } from '@app/input/pad-verbs';
import { useHideStore } from '@app/stores/hide-store';

const HiddenButton = () => {
  const t = useT();
  const isBadPlace = useHideStore(({ fault }) => fault !== null);
  const controls = useVerbControls(HIDDEN_VERBS);
  return (
    <PadButton
      className="hide-round__done" variant="primary" size="sm" isHeld disabled={isBadPlace}
      label={t('hide-and-seek:tool.hidden')} controls={controls} onClick={() => hideAndSeek.ask('hidden')}
    />
  );
};

export { HiddenButton };
