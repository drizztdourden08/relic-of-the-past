/* @layer shared-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudNode } from '../types/hud-node';

interface HudPresetInfo {
  id: string;
  name: Message;
  icon: string;
  menu?: boolean;
}

interface HudPresetSource extends HudPresetInfo { json: unknown }

interface HudPreset extends HudPresetInfo { template: HudNode }

export type { HudPreset, HudPresetSource };
