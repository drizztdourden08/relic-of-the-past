/* @layer renderer-hud @kind component */
import { HudLiveCanvas } from '../../primitives/HudLiveCanvas';
import { useClockPainter } from './behavior/useClockPainter';
import type { HudClockProps } from './HudClock.type';

const HudClock = (props: HudClockProps) => {
  const { width, height } = props;
  const paint = useClockPainter(props);

  return <HudLiveCanvas width={width} height={height} paint={paint} />;
};

export { HudClock };
