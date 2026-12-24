/* @layer renderer-components @kind component */
import { Button, Slider } from '@drizztdourden08/tessera/primitives';
import type { PlaybackControlsProps } from '../SpriteSheetViewer.type';

const PlaybackControls = (props: PlaybackControlsProps) => {
  const { clock, labels } = props;

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => clock.setPlaying(!clock.playing)}>
        {clock.playing ? labels.pause : labels.play}
      </Button>
      <Button variant="ghost" size="sm" onClick={clock.stepOnce}>{labels.step}</Button>
      <Slider
        className="sprite-viewer__slider"
        size="sm"
        aria-label={labels.fpsAria}
        min={clock.MIN_FPS}
        max={clock.MAX_FPS}
        value={clock.fps}
        showValue
        formatValue={labels.fps}
        onChange={clock.setFps}
      />
    </>
  );
};

export { PlaybackControls };
