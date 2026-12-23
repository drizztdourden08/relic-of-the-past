/* @layer renderer-hud @kind component */
import { HudBox } from '../../../../primitives/HudBox';
import { passedOrigin } from '../../behavior/drawn/passed-origin';
import { pointerProps } from '../../behavior/drawn/pointer-props';
import { filterCss } from '../../behavior/filter-css';
import type { HudDrawnNodeProps } from './HudDrawnNode.type';
import { ClipBox } from './sub-components/ClipBox';
import { DrawnArt } from './sub-components/DrawnArt';
import { NodePlate } from './sub-components/NodePlate';

const HudDrawnNode = (props: HudDrawnNodeProps) => {
  const { placed, context, surface, opacity, motionStyle, press } = props;
  const { scale, origin, dataScope, menu } = surface;
  const { node, rect } = placed;
  const { clip } = context;
  const from = clip?.rect ?? origin;
  const pointer = pointerProps(placed, menu, dataScope, press);

  const drawn = (
    <HudBox
      onClick={pointer.onClick}
      onMouseMove={pointer.onMouseMove}
      style={{
        position: 'absolute',
        left: (rect.x - from.x) * scale, top: (rect.y - from.y) * scale,
        width: rect.w * scale, height: rect.h * scale,
        opacity, filter: filterCss(node.style, dataScope),
        ...motionStyle, ...passedOrigin(placed, context, scale), ...pointer.style,
      }}
    >
      <NodePlate placed={placed} surface={surface} />
      <HudBox layout="overlay"><DrawnArt placed={placed} surface={surface} /></HudBox>
    </HudBox>
  );

  return clip ? <ClipBox clip={clip} surface={surface}>{drawn}</ClipBox> : drawn;
};

export { HudDrawnNode };
