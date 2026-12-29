/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Icon } from '@drizztdourden08/tessera/primitives';
import { isMobileHost } from '@app/platform/is-mobile-host';
import { useControllerOverlay } from '../behavior/useControllerOverlay';
import { useControllerPause } from '../behavior/useControllerPause';
import { MANUAL_PAUSE_NAME } from '../GameLayer.constants';
import { ControllerDisconnectOverlay } from './ControllerDisconnectOverlay';
import type { PauseLayerProps } from './PauseLayer.type';

const PauseLayer = (props: PauseLayerProps) => {
  const { status } = props;
  const t = useT();
  const touch = isMobileHost();
  const { controllerPaused, disconnectedName } = useControllerPause(status);
  const overlay = useControllerOverlay(controllerPaused);
  if (!controllerPaused || status !== 'running') return null;

  const isManualPause = !disconnectedName || disconnectedName === MANUAL_PAUSE_NAME;
  if (!isManualPause) {
    return (
      <ControllerDisconnectOverlay
        controllerName={disconnectedName}
        pauseMapping={overlay.pauseMapping}
        prevMapping={overlay.prevMapping}
        nextMapping={overlay.nextMapping}
        canSwitchProfile={overlay.canSwitchProfile}
        onResume={overlay.onResume}
      />
    );
  }

  return (
    <Box className="game-layer__pause-overlay" onClick={touch ? overlay.onResume : undefined}>
      <Box className="game-layer__pause-icon">
        <Box className="game-layer__pause-bar" />
        <Box className="game-layer__pause-bar" />
      </Box>
      {touch && <Button variant="primary" icon={<Icon name="play" />}>{t('views-game-layer:controller.resume')}</Button>}
    </Box>
  );
};

export { PauseLayer };
