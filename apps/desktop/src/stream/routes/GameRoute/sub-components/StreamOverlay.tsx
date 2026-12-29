/* @layer renderer-app @kind component */
import { useCallback } from 'react';
import type { PictureLayersProps } from '@app/views/GameOverlay/GameOverlay.type';
import { PictureLayers } from '@app/views/GameOverlay/sub-components/PictureLayers';
import type { StreamOverlaysProps } from '../GameRoute.type';
import { StreamHud } from './StreamHud';

const StreamOverlay = ({ width, height, withHud }: StreamOverlaysProps) => {
  const mainHud: PictureLayersProps['mainHud'] = useCallback(
    (hud, slide) => (withHud ? <StreamHud hud={hud} slide={slide} /> : null), [withHud],
  );

  return <PictureLayers width={width} height={height} profileId={null} mainHud={mainHud} />;
};

export { StreamOverlay };
