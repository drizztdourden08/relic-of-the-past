/* @layer shared-hud @kind logic */
import { idsWithin } from '../engine/menu-pass/ids-within';
import type { PlacedNode } from '../engine/engine.type';
import type { HudElementSpec } from '../types/hud-node';
import type { ButtonHolder } from './touch-pad.type';

const areaOf = ({ rect }: PlacedNode): number => rect.w * rect.h;

const isType = ({ node }: PlacedNode, type: HudElementSpec['type']): boolean =>
  node.kind === 'element' && node.element.type === type;

const showsSlot = (placed: PlacedNode, slot: number): boolean =>
  placed.node.kind === 'element' && placed.node.element.type === 'slot' && placed.node.element.index === slot;

const buttonHolder = (nodes: readonly PlacedNode[], slot: number): ButtonHolder | null => {
  const picture = nodes.find((placed) => showsSlot(placed, slot));
  if (!picture) return null;
  const glyphs = nodes.filter((placed) => isType(placed, 'glyph'));
  const letters = glyphs.map(({ id }) => id);
  const around = nodes
    .filter(({ node }) => node.kind === 'container' && idsWithin(node).has(picture.id))
    .sort((a, b) => areaOf(a) - areaOf(b));
  const holder = around.find(({ node }) => letters.some((id) => idsWithin(node).has(id))) ?? around[0] ?? picture;
  const own = idsWithin(holder.node);
  const button = glyphs.find(({ id, rect }) => own.has(id) && rect.w > picture.rect.w);
  return { slot: picture, holder, ...(button ? { button } : {}) };
};

export { buttonHolder };
