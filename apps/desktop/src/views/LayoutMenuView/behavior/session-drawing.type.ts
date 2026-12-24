/* @layer renderer-hud @kind types */
import type { MenuEngine, MenuSessionProps } from '../LayoutMenuView.type';

type DrawingInput = Pick<MenuSessionProps, 'menu' | 'hero' | 'snapshot' | 'open'> & Pick<MenuEngine, 'focus' | 'send'>;

export type { DrawingInput };
