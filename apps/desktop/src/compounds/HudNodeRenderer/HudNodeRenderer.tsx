/* @layer renderer-hud @kind component */
import type { PlacedNode } from '@rotp/hud';
import { EMPTY_SCOPE, ORIGIN } from './HudNodeRenderer.constants';
import type { HudNodeRendererProps } from './HudNodeRenderer.type';
import { useDrawnNodes } from './behavior/useDrawnNodes';
import { slotOf } from './behavior/slot-of';
import { useHudNodeMotion } from './behavior/useHudNodeMotion';
import { HudClassicNode } from './sub-components/HudClassicNode';
import { HudDrawnNode } from './sub-components/HudDrawnNode';
import { HudVeil } from './sub-components/HudVeil';

const HudNodeRenderer = (props: HudNodeRendererProps) => {
  const { nodes, scale, origin = ORIGIN, onSlotPress, dataScope = EMPTY_SCOPE, clockOverrideMs, menu } = props;
  const { drawn, contextOf, kindOf } = useDrawnNodes(nodes, menu !== undefined);
  const motion = useHudNodeMotion({
    nodes: drawn, dataScope, displayScale: scale, clockOverrideMs, contextOf,
    isDrawn: (placed) => kindOf(placed) === 'drawn',
  });
  const surface = { ...props, origin, dataScope };

  const pressOf = ({ node }: PlacedNode): (() => void) | undefined => {
    const slot = onSlotPress ? slotOf(node, dataScope) : null;
    return slot === null ? undefined : () => onSlotPress?.(slot);
  };

  return (
    <>
      {menu?.veil && <HudVeil veil={menu.veil} scope={dataScope} scale={scale} />}
      {motion.renderNodes.map((placed) => {
        const kind = kindOf(placed);
        if (kind === 'none') return null;
        const part = {
          placed, surface, opacity: motion.opacityFor(placed), motionStyle: motion.styleFor(placed),
          moveStyle: motion.moveFor(placed), press: pressOf(placed),
        };
        return kind === 'drawn'
          ? <HudDrawnNode key={placed.id} {...part} context={motion.contextFor(placed)} />
          : <HudClassicNode key={placed.id} {...part} />;
      })}
    </>
  );
};

export { HudNodeRenderer };
