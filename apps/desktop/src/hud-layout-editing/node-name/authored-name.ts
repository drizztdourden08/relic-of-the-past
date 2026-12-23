/* @layer renderer-components @kind logic */
import { hasGeneratedId } from '../new-node';
import { builtInNodeName } from './built-in-node-name';
import { sentenceCase } from './sentence-case';
import type { HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';

const copiedName = (id: string, t: Translate): string | undefined => {
  const [, base, number] = /^(.+)-(\d+)$/.exec(id) ?? [];
  const name = base ? builtInNodeName(base, t) : undefined;
  return name && number ? `${name} ${number}` : undefined;
};

const authoredName = (node: HudNode, t: Translate): string | undefined => {
  if (hasGeneratedId(node)) return undefined;
  const words = node.id.replace(/[-_]+/g, ' ').trim();
  return copiedName(node.id, t) ?? (words ? sentenceCase(words) : undefined);
};

export { authoredName };
