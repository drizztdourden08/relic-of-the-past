/* @layer renderer-hud @kind component */
import { HudLiveCanvas } from '../../primitives/HudLiveCanvas';
import { useMapPainter } from './behavior/useMapPainter';
import type { HudMapProps } from './HudMap.type';

const HudMap = (props: HudMapProps) => {
  const { width, height } = props;
  const paint = useMapPainter(props);

  return <HudLiveCanvas width={width} height={height} paint={paint} />;
};

export { HudMap };
