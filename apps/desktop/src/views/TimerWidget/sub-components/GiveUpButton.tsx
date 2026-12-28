/* @layer renderer-widgets @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { isLocked } from '@rotp/run-record';
import { giveUpRun } from '@app/game/run';
import { useRunStore } from '@app/stores/run-store';

const GiveUpButton = () => {
  const t = useT();
  const [armed, setArmed] = useState(false);
  const open = useRunStore((s) => s.run !== null && !isLocked(s.run));

  const handleClick = () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    giveUpRun();
  };

  return (
    <Button size="sm" variant={armed ? 'danger' : 'secondary'} disabled={!open} onClick={handleClick}>
      {armed ? t('widgets:timer.settings.giveUp.confirm') : t('widgets:timer.settings.giveUp.button')}
    </Button>
  );
};

export { GiveUpButton };
