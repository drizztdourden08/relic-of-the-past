/* @layer renderer-widgets @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { TELLS_EVERYTHING, TRACKER_TELLS_HELP, TRACKER_TELLS_LABELS } from '@rotp/randomizer';
import { useTellsChoice } from '../behavior/useTellsChoice';
import './TellsSwitch.css';

const TellsSwitch = () => {
  const t = useT();
  const text = useText();
  const choice = useTellsChoice();
  if (choice === null) return null;
  const { allowed, tells, isLocked, hides, onHides } = choice;
  const line = tells === TELLS_EVERYTHING ? t('views-checks:tells.all') : text(TRACKER_TELLS_HELP[tells]);

  return (
    <Box className="tells-switch" title={t('views-checks:tells.revealed')}>
      <Toggle size="sm" label={t('views-checks:tells.label')} checked={hides} disabled={isLocked} onChange={onHides} />
      <Text variant="caption" className="tells-switch__line">
        {isLocked && tells === allowed ? t('views-checks:tells.locked', { level: text(TRACKER_TELLS_LABELS[allowed]) }) : line}
      </Text>
    </Box>
  );
};

export { TellsSwitch };
