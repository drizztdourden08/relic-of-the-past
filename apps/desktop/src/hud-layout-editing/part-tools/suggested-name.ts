/* @layer renderer-components @kind logic */
import { nodeById } from '../node-edits';
import { nodeTitle } from '../node-name';
import { PART_NAME_STEM, freeName, partNameFrom, partNamesOf } from '../part-edits';
import type { HudLayout } from '@rotp/hud';
import type { Translate } from '../translate.type';
import type { PartNamingRequest } from './part-tools.type';

const suggestedName = (doc: HudLayout, request: PartNamingRequest | null, t: Translate): string => {
  if (!request) return '';
  if (request.mode === 'rename') return request.name;
  const node = nodeById(doc, request.id);
  const stem = (node && partNameFrom(nodeTitle(node, t))) || partNameFrom(request.id) || PART_NAME_STEM;
  return freeName(stem, partNamesOf(doc.parts));
};

export { suggestedName };
