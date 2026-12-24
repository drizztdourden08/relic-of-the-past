/* @layer shared-storage @kind logic */
import type { HudLayout } from '@rotp/hud';
import type { HudPackPart } from '@rotp/hub-contracts';

const partsOfLayout = (layout: HudLayout): HudPackPart[] => [
  'play',
  ...(layout.notices ? ['notices' as const] : []),
  ...(layout.menu ? ['startMenu' as const] : []),
  ...(layout.quick ? ['quickMenu' as const] : []),
];

export { partsOfLayout };
