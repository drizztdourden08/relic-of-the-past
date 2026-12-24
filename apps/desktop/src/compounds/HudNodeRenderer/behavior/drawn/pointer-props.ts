/* @layer renderer-hud @kind logic */
import type { CSSProperties, MouseEvent } from 'react';
import { gateTruthy } from '@rotp/hud';
import type { PlacedNode } from '@rotp/hud';
import type { StyleScope } from '../hud-node-style.type';
import type { HudMenuDrawing } from '../../hud-menu-drawing.type';

interface PointerProps {
  onClick?: () => void;
  onMouseMove?: (event: MouseEvent) => void;
  style: CSSProperties;
}

const TOUCHED: CSSProperties = { pointerEvents: 'auto', cursor: 'pointer' };
const PASSED_THROUGH: CSSProperties = { pointerEvents: 'none' };

const hasMoved = ({ movementX, movementY }: MouseEvent): boolean => movementX !== 0 || movementY !== 0;

const canFocus = ({ node }: PlacedNode, scope: StyleScope): boolean => (
  node.focus !== undefined && (node.focus.when === undefined || gateTruthy(node.focus.when, scope))
);

const pointerProps = (
  placed: PlacedNode, menu: HudMenuDrawing | undefined, scope: StyleScope, slotPress?: () => void,
): PointerProps => {
  const { id } = placed;
  if (slotPress) return { onClick: slotPress, style: TOUCHED };
  if (!menu) return { style: {} };
  if (!canFocus(placed, scope)) return { style: PASSED_THROUGH };
  const { focus, onHover, onPress } = menu;
  return {
    onClick: () => onPress?.(id),
    onMouseMove: (event) => { if (id !== focus && hasMoved(event)) onHover?.(id); },
    style: TOUCHED,
  };
};

export { pointerProps };
