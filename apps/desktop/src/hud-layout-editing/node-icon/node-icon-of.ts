/* @layer renderer-components @kind logic */
import boxIcon from '@iconify-icons/lucide/box';
import monitorIcon from '@iconify-icons/lucide/monitor';
import { nodeKind } from '../new-node';
import { NODE_ICONS } from './node-icon.constants';
import type { IconifyIcon } from '@iconify/types';
import type { HudNode } from '@rotp/hud';

const nodeIconOf = (node: HudNode, isScreen: boolean): IconifyIcon =>
  (isScreen ? monitorIcon : NODE_ICONS[nodeKind(node)] ?? boxIcon);

export { nodeIconOf };
