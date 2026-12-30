/* @layer renderer-widgets @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Select, Toggle } from '@drizztdourden08/tessera/primitives';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { TRACKER_TELLS_HELP, TRACKER_TELLS_LABELS } from '@rotp/randomizer';
import { useTellsChoice } from '../behavior/useTellsChoice';
import { levelHint, tellsHint } from './ChecksWidgetSettings.constants';

const TellsRows = () => {
  const t = useT();
  const text = useText();
  const choice = useTellsChoice();
  if (choice === null) return null;
  const { isLocked, hides, level, levels, onHides, onLevel } = choice;
  const options = levels.map((value) => ({
    value, label: text(TRACKER_TELLS_LABELS[value]), description: text(TRACKER_TELLS_HELP[value]),
  }));

  return (
    <>
      <ControlMenuRow label={t('views-checks:tells.label')} hint={tellsHint(t)}>
        <Toggle checked={hides} disabled={isLocked} onChange={onHides} />
      </ControlMenuRow>
      <ControlMenuRow label={t('views-checks:tells.level.label')} hint={levelHint(t)}>
        <Select value={level} options={options} disabled={!hides} aria-label={t('views-checks:tells.level.label')} onChange={onLevel} />
      </ControlMenuRow>
    </>
  );
};

export { TellsRows };
