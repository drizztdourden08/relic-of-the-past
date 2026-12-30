/* @layer renderer-app @kind component */
import { useNavigationStore } from '@drizztdourden08/brock-react';
import { useGameSession } from '@app/hooks/useGameSession';
import { useTouchControlsSettings } from '@app/hooks/useTouchControlsSettings';
import { useInputPaused } from '@app/input/touch-pad/useInputPaused';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useTouchControlsStore }from '@app/stores/touch-controls-store';
import { TouchSurface } from './sub-components/TouchSurface';
import './TouchControls.css';

const TouchControls = () => {
  const { touch, updateLayout } = useTouchControlsSettings();
  const { game } = useGameSession();
  const screenOpen = useNavigationStore((s) => s.active !== null);
  const inputPaused = useInputPaused();
  const touchProfileActive = useTouchProfileActive();
  const editing = useTouchControlsStore((s) => s.editing);
  const covered = useTouchControlsStore((s) => s.covers > 0);
  const inCredits = useGameUIStore((s) => s.mode === 'credits');
  const isCovered = screenOpen || inputPaused || covered || inCredits;

  if (!editing && (!game.isRunning || isCovered || !touchProfileActive)) return null;
  return <TouchSurface touch={touch} updateLayout={updateLayout} />;
};

export { TouchControls };
