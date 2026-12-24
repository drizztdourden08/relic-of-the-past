/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { drawOrigin } from '../behavior/draw-origin';
import { plateBox } from '../behavior/plate-box';
import { resolveNodeStyle } from '../behavior/resolve-node-style';
import type { HudDrawnNodeProps } from './HudDrawnNode';
import { HudNodeArt } from './HudNodeArt';

type HudClassicNodeProps = Omit<HudDrawnNodeProps, 'context'>;

const HudClassicNode = (props: HudClassicNodeProps) => {
  const { placed, surface, opacity, motionStyle, press } = props;
  const { scale, origin, content, spritesBase, dataScope, words } = surface;
  const at = drawOrigin(placed);
  const plate = plateBox(placed, scale);

  return (
    <HudBox
      onClick={press}
      style={{
        position: 'absolute',
        left: (at.x - origin.x) * scale,
        top: (at.y - origin.y) * scale,
        opacity,
        ...plate.css,
        ...resolveNodeStyle(placed.node.style, dataScope, plate.unit),
        ...motionStyle,
        ...(press ? { pointerEvents: 'auto' as const, cursor: 'pointer' } : {}),
      }}
    >
      <HudNodeArt
        placed={placed} scale={scale} content={content} spritesBase={spritesBase} dataScope={dataScope} words={words}
      />
    </HudBox>
  );
};

export { HudClassicNode };
