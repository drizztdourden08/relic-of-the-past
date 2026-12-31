/* @layer renderer-components @kind component */
import { useSettings } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useHandheldSleep } from '../behavior/useHandheldSleep';
import { useProfileSwitcher } from '../behavior/useProfileSwitcher';
import { useWayShown } from '../behavior/useWayShown';
import { CheckToasts } from '../../CheckToasts';
import { GameOverlay } from '../../GameOverlay';
import { PathRibbon } from '../../PathRibbon';
import { PictureSwipe } from '../../PictureSwipe';
import type { GameLayerOverlaysProps } from './GameLayerOverlays.type';
import { NavigationOverlay } from './NavigationOverlay';
import { PauseLayer } from './PauseLayer';
import { ProfileSwitcherOverlay } from './ProfileSwitcherOverlay';
import { SleepCover } from './SleepCover';

const GameLayerOverlays = (props: GameLayerOverlaysProps) => {
  const { status, gameCanvasRef, width, height, profileId } = props;
  const running = status === 'running';
  const profileSwitcher = useProfileSwitcher(running);
  const { settings } = useSettings<AppSettings>();
  const showsWay = useWayShown(settings);
  const isAsleep = useHandheldSleep(running);

  return (
    <>
      {running && <PictureSwipe gameCanvasRef={gameCanvasRef} width={width} height={height} />}
      <PauseLayer status={status} />
      {running && (
        <ProfileSwitcherOverlay
          open={profileSwitcher.open}
          profiles={profileSwitcher.profiles}
          activeId={profileSwitcher.activeId}
          prevMapping={profileSwitcher.prevMapping}
          nextMapping={profileSwitcher.nextMapping}
        />
      )}
      {running && showsWay && <PathRibbon width={width} height={height} />}
      {running && <NavigationOverlay width={width} height={height} gameRunning={running} />}
      {running && <GameOverlay width={width} height={height} profileId={profileId} />}
      {running && <CheckToasts width={width} height={height} />}
      {isAsleep && <SleepCover />}
    </>
  );
};

export { GameLayerOverlays };
