/* @layer renderer-app @kind component */
import { useSanctuaryBugReport } from '@app/hooks/useSanctuaryBugReport';
import { useOpenedMods } from '@app/mods/install/useOpenedMods';
import { ModQuestion } from '@app/views/ModQuestion';

const GameSessionOverlays = () => {
  useSanctuaryBugReport();
  useOpenedMods();
  return <ModQuestion />;
};

export { GameSessionOverlays };
