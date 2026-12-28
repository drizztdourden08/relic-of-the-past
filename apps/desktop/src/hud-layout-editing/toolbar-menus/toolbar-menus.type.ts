/* @layer renderer-components @kind types */
import type { IconifyIcon } from '@iconify/types';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';

interface MenuDeps {
  insert: (node: HudNode) => void;
  t: Translate;
  parts: HudLayout['parts'];
  openPart: string | null;
  inMenu: boolean;
}

interface ToolbarGroup {
  key: string;
  icon: IconifyIcon;
  label: string;
  items: MenuNode[];
}

export type { MenuDeps, ToolbarGroup };
