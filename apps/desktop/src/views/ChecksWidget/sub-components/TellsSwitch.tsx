/* @layer renderer-widgets @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TELLS_HELP, TRACKER_TELLS_LABELS } from '@rotp/randomizer';
import { useTellsChoice } from '../behavior/useTellsChoice';
import './TellsSwitch.css';

const TellsSwitch = () => {
  const t = useT();
  const text = useText();
  const choice = useTellsChoice();
  if (choice === null) return null;
  const { allowed, tells, isLocked, hides, onHides } = choice;

  return (
    <Box className="tells-switch" title={t('views-checks:tells.revealed')}>
      <Toggle size="sm" label={t('views-checks:tells.label')} checked={hides} disabled={isLocked} onChange={onHides} />
      <Text variant="caption" className="tells-switch__line">
        {isLocked && tells === allowed ? t('views-checks:tells.locked', { level: text(TRACKER_TELLS_LABELS[allowed]) }) : text(TRACKER_TELLS_HELP[tells])}
      </Text>
    </Box>
  );
};

export { TellsSwitch };
