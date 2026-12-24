/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudPackPart } from '@rotp/hub-contracts';

const HUD_PART_LABELS: Record<HudPackPart, Message> = {
  play: msg('hud-editor:packs.part.play'),
  notices: msg('hud-editor:packs.part.notices'),
  startMenu: msg('hud-editor:packs.part.start-menu'),
  quickMenu: msg('hud-editor:packs.part.quick-menu'),
};

export { HUD_PART_LABELS };
