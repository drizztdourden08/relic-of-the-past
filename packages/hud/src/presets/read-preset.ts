/* @layer shared-hud @kind logic */
import { hudMenuNamesFor } from '../data/variables';
import { issueInEnglish } from '../layouts/issue-texts';
import { validateNode } from '../layouts/validate-node';
import type { Issues } from '../layouts/issue-texts';
import type { HudPreset, HudPresetSource } from './presets.type';

const readPreset = ({ json, ...info }: HudPresetSource): HudPreset => {
  const { id, menu } = info;
  const issues: Issues = [];
  const context = menu ? hudMenuNamesFor({ entry: false }) : {};
  const node = validateNode(json, `presets/${id}.json`, { issues, seen: new Set(), menu, context });
  if (!node) {
    const lines = issues.map((issue) => `  - ${issueInEnglish(issue)}`);
    throw new Error([`presets/${id}.json is not a valid HUD subtree:`, ...lines].join('\n'));
  }
  return { ...info, template: node };
};

export { readPreset };
