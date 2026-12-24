/* @layer renderer-app @kind component */
import { useSettings, useShowFlags } from '@drizztdourden08/brock-react';
import { experimentalFeaturesEnabled } from '@rotp/features';
import { GameSessionContext } from '@app/contexts/game-session-context';
import { useLiveAspect } from '@app/hooks/useLiveAspect';
import { useLeaveGuard } from '@app/language-editor/behavior/persistence/useLeaveGuard';
import type { AppSettings } from '@app/settings.type';
import { useOrientationLock } from '@app/hooks/useOrientationLock';
import { isMobileHost } from '@app/platform/is-mobile-host';
import { MobileShell } from '@app/views/MobileShell';
import { TouchControls } from '@app/views/TouchControls';
import { GameSessionOverlays } from './GameSessionOverlays';
import { useGameSessionValue } from '../behavior/useGameSessionValue';
import { useMarkedRebuilds } from '../behavior/useMarkedRebuilds';
import type { GameSessionProps } from '../GameSession.type';

const MainWindowSession = (props: GameSessionProps) => {
  const { children } = props;
  const { settings } = useSettings<AppSettings>();
  useShowFlags({ experimental: experimentalFeaturesEnabled(settings) });
  useOrientationLock();
  useLiveAspect();
  useMarkedRebuilds();
  useLeaveGuard();
  const value = useGameSessionValue();
  return (
    <GameSessionContext.Provider value={value}>
      {children}
      <GameSessionOverlays />
      {isMobileHost() && <TouchControls />}
      {isMobileHost() && <MobileShell />}
    </GameSessionContext.Provider>
  );
};

export { MainWindowSession };
