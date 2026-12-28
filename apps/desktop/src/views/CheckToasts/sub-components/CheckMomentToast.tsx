/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { shownItemOf } from '@rotp/game-data';
import { CheckCard } from '@app/compounds/ChecksTracker';
import { momentLines } from '../behavior/moment-lines';
import type { CheckMomentToastProps } from '../CheckToasts.type';

const CheckMomentToast = ({ moment, run }: CheckMomentToastProps) => {
  const { check, paid } = moment;
  return (
    <Box className="check-toast">
      <CheckCard
        check={check} status="completed" item={shownItemOf({ check, run, receipt: paid })}
        foreignItem={run.foreignItems?.get(check.id)}
      />
      {momentLines(moment).map((line) => <Text key={line} className="check-toast__more">{line}</Text>)}
    </Box>
  );
};

export { CheckMomentToast };
