/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';
import { colourElement } from './colour-element';
import type { NodeLook } from './node-drawing.type';
import { recolour } from './recolour';
import { recolourElement } from './recolour-element';

const lookNode = (node: HudNode, look: NodeLook, palette: Readonly<Record<string, string>> | undefined): HudNode => {
  const style = recolour(look.style, palette);
  if (node.kind === 'container') return { ...node, style };
  return { ...node, ...colourElement(recolourElement(node.element, palette), style, recolour(look.color, palette)) };
};

export { lookNode };
