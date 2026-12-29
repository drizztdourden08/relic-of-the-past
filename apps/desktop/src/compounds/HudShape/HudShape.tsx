/* @layer renderer-hud @kind component */
import { FLAT_MAGIC_SIZE, resolveValue } from '@rotp/hud';
import { HudFlatBar } from '../../primitives/HudFlatBar';
import { HudMeter } from '../../primitives/HudMeter';
import {
  BAR_FRAME, BAR_HEIGHT, BAR_RADIUS, BAR_WIDTH,
  MAGIC_FRAME_COLOR, MAGIC_GREEN, MAGIC_SHEEN, MAGIC_SHEEN_OPACITY,
} from '../HudMagicBar/HudMagicBar.constants';
import { MAGIC_TRACK, PLAIN_BAR_COLORS } from './HudShape.constants';
import { resolveOutline } from './behavior/resolve-outline';
import { HeartShape } from './sub-components/HeartShape';
import { PictureShape } from './sub-components/PictureShape';
import type { HudShapeProps } from './HudShape.type';

const HudShape = (props: HudShapeProps) => {
  const { spec, scope, scale } = props;
  if (spec.pictures) return <PictureShape {...props} pictures={spec.pictures} />;
  if (spec.shape === 'heart') return <HeartShape {...props} />;
  const fill = resolveValue(spec.fill, scope);

  if (spec.look === 'flat') {
    return (
      <HudFlatBar
        width={FLAT_MAGIC_SIZE.w} height={FLAT_MAGIC_SIZE.h} fraction={fill} scale={scale}
        colors={spec.colors ?? PLAIN_BAR_COLORS} outline={resolveOutline(spec.outline, scope)}
      />
    );
  }

  const bands = Math.max(1, Math.round(resolveValue(spec.bands ?? 1, scope)));
  return (
    <HudMeter
      width={BAR_WIDTH} height={BAR_HEIGHT} fraction={fill}
      frame={BAR_FRAME} radius={BAR_RADIUS}
      frameColor={MAGIC_FRAME_COLOR} fillColor={MAGIC_GREEN}
      sheenColor={MAGIC_SHEEN} sheenOpacity={MAGIC_SHEEN_OPACITY}
      bands={bands} trackColor={MAGIC_TRACK} scale={scale}
    />
  );
};

export { HudShape };
