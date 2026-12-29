/* @layer renderer-hud @kind types */
import type { ReactNode } from 'react';
import type { PlacedNode } from '@rotp/hud';
import type { MenuDrag } from '../../behavior/touch/menu-touch.type';

interface DragPictureProps {
  drag: MenuDrag | null;
  placed: readonly PlacedNode[];
  children: (nodes: readonly PlacedNode[], origin: { x: number; y: number }) => ReactNode;
}

export type { DragPictureProps };
