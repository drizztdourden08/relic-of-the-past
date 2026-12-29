/* @layer renderer-app @kind component */
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { findFunctionMapping } from '@app/views/GameLayer/behavior/find-function-mapping';
import { ControllerDisconnectOverlay } from '@app/views/GameLayer/sub-components/ControllerDisconnectOverlay';
import { PauseMark } from '@app/views/GameLayer/sub-components/PauseMark';
import { useStreamStore } from '../../../store/useStreamStore';
import { DO_NOTHING, NO_FUNCTIONS } from '../../../stream.constants';

const StreamPause = () => {
  const pause = useStreamStore((s) => s.slices.overlays?.pause ?? 'none');
  const lost = useStreamStore((s) => s.slices.menus?.lostController ?? null);
  const functions = useFedCoreStore((s) => s.fed?.functions) ?? NO_FUNCTIONS;
  if (pause === 'none') return null;
  if (pause === 'manual' || lost === null) return <PauseMark />;

  return (
    <ControllerDisconnectOverlay
      controllerName={lost.name}
      pauseMapping={findFunctionMapping(functions, 'pause')}
      prevMapping={findFunctionMapping(functions, 'profile-prev')}
      nextMapping={findFunctionMapping(functions, 'profile-next')}
      canSwitchProfile={lost.canSwitchProfile}
      onResume={DO_NOTHING}
    />
  );
};

export { StreamPause };
