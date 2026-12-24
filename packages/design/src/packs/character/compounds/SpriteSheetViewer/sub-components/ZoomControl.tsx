/* @layer renderer-components @kind component */
import { Slider } from '@drizztdourden08/tessera/primitives';
import { MIN_SCALE, MAX_SCALE } from '../SpriteSheetViewer.constants';
import type { ZoomControlProps } from '../SpriteSheetViewer.type';

const ZoomControl = (props: ZoomControlProps) => {
  const { scale, onScale, labels } = props;

  return (
    <Slider
      className="sprite-viewer__slider"
      size="sm"
      aria-label={labels.zoomAria}
      min={MIN_SCALE}
      max={MAX_SCALE}
      value={scale}
      showValue
      formatValue={labels.zoom}
      onChange={onScale}
    />
  );
};

export { ZoomControl };
