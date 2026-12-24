/* @layer shared-hud @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { issueInEnglish } from '../layouts/issue-texts';
import { validateNode } from '../layouts/validate-node';
import type { Issues } from '../layouts/issue-texts';
import type { HudPreset } from './presets.type';

const readPreset = (id: string, name: Message, icon: string, json: unknown): HudPreset => {
  const issues: Issues = [];
  const node = validateNode(json, `presets/${id}.json`, { issues, seen: new Set(), context: {} });
  if (!node) {
    const lines = issues.map((issue) => `  - ${issueInEnglish(issue)}`);
    throw new Error([`presets/${id}.json is not a valid HUD subtree:`, ...lines].join('\n'));
  }
  return { id, name, icon, template: node };
};

export { readPreset };
