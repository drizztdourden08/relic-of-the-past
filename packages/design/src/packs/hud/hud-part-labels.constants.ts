/* @layer renderer-components @kind constants */
import type { HudPackPart } from '@rotp/hub-contracts';

const HUD_PART_LABELS: Record<HudPackPart, string> = {
  play: 'Play HUD',
  notices: 'Notices',
  startMenu: 'Start menu',
  quickMenu: 'Quick menu',
};

export { HUD_PART_LABELS };
