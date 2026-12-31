/* @layer renderer-app @kind component */
import { I18nProvider, useSettings, useShowFlags } from '@drizztdourden08/brock-react';
import { experimentalFeaturesEnabled } from '@rotp/features';
import { useBuildInfoAtStart } from '@app/build-code';
import { GameSessionContext } from '@app/contexts/game-session-context';
import { useLiveAspect } from '@app/hooks/useLiveAspect';
import { useLeaveGuard } from '@app/language-editor/behavior/persistence/useLeaveGuard';
import type { AppSettings } from '@app/settings.type';
import { usePackReviewNotice } from '@app/pack-reviews';
import { useOrientationLock } from '@app/hooks/useOrientationLock';
import { isMobileHost } from '@app/platform/is-mobile-host';
import { gameI18n } from '@app/shell/game-locale';
import { MobileShell } from '@app/views/MobileShell';
import { TouchControls } from '@app/views/TouchControls';
import { GameSessionOverlays } from './GameSessionOverlays';
import { useGameLocale } from '../behavior/useGameLocale';
import { useGameSessionValue } from '../behavior/useGameSessionValue';
import { useMarkedRebuilds } from '../behavior/useMarkedRebuilds';
import { useHostedRoom } from '@app/shell/useHostedRoom';
import { useRaceLobbyLink } from '@app/shell/useRaceLobbyLink';
import { useRaceRoomLink } from '@app/shell/useRaceRoomLink';
import type { GameSessionProps } from '../GameSession.type';

const MainWindowSession = (props: GameSessionProps) => {
  const { children } = props;
  const { settings } = useSettings<AppSettings>();
  useShowFlags({ experimental: experimentalFeaturesEnabled(settings) });
  useOrientationLock();
  useLiveAspect();
  useMarkedRebuilds();
  useLeaveGuard();
  useRaceLobbyLink();
  useHostedRoom();
  useRaceRoomLink();
  useBuildInfoAtStart();
  const value = useGameSessionValue();
  useGameLocale(value.profileMgmt.activeProfile?.language);
  usePackReviewNotice(value.profileMgmt.loadingProfile !== null);
  return (
    <GameSessionContext.Provider value={value}>
      {children}
      <GameSessionOverlays />
      {isMobileHost() && (
        <I18nProvider i18n={gameI18n} document={false}>
          <TouchControls />
        </I18nProvider>
      )}
      {isMobileHost() && <MobileShell />}
    </GameSessionContext.Provider>
  );
};

export { MainWindowSession };
