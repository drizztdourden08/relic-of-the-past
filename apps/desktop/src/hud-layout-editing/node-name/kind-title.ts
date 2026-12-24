/* @layer renderer-components @kind logic */
import { labelOf, slotsOf } from '../new-node';
import { SHAPE_TITLES, SLOT_TITLES } from './kind-title.constants';
import { sentenceCase } from './sentence-case';
import type { ModernSlot } from '@rotp/game-data';
import type { HudElementSpec, HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';

const buttonTitle = (node: HudNode, t: Translate, slots: readonly ModernSlot[]): string | undefined => {
  const [index] = slotsOf(node);
  const name = slots.find((slot) => slot.index === index)?.label;
  if (!name || node.kind !== 'element') return undefined;
  const { type } = node.element;
  return type === 'button' || type === 'glyph' || type === 'slot' ? t(SLOT_TITLES[type], { name }) : undefined;
};

const shapeTitle = (spec: HudElementSpec, t: Translate): string | undefined => {
  const key = spec.type === 'shape' ? SHAPE_TITLES[spec.shape] : undefined;
  return key && t(key);
};

const kindTitle = (node: HudNode, t: Translate, slots: readonly ModernSlot[]): string =>
  buttonTitle(node, t, slots)
  ?? (node.kind === 'element' ? shapeTitle(node.element, t) : undefined)
  ?? sentenceCase(labelOf(node, t));

export { kindTitle };
