/* @layer renderer-app @kind component */
import { NavigationOverlay } from '@app/views/GameLayer/sub-components/NavigationOverlay';
import { useStreamStore } from '../../../store/useStreamStore';
import type { StreamOverlaysProps } from '../GameRoute.type';
import { StreamOverlay } from './StreamOverlay';
import { StreamPause } from './StreamPause';
import { StreamToasts } from './StreamToasts';

const StreamOverlays = ({ width, height, withHud }: StreamOverlaysProps) => {
  const ready = useStreamStore(({ slices }) => slices.overlays !== undefined && slices.look !== undefined && slices.hud !== undefined);
  if (!ready) return null;

  return (
    <>
      <StreamPause />
      <NavigationOverlay width={width} height={height} gameRunning />
      <StreamOverlay width={width} height={height} withHud={withHud} />
      <StreamToasts width={width} height={height} />
    </>
  );
};

export { StreamOverlays };
