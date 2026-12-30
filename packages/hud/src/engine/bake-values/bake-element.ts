/* @layer shared-hud @kind logic */
import { isWords } from '../resolve-text/is-words';
import { bakeFields } from './bake-fields';
import { bakePart } from './bake-part';
import { PICTURES_VALUES } from './bake-part.constants';
import { bakeShapeOutline } from './bake-shape-outline';
import { bakeValue } from './bake-value';
import type { HudNode } from '../../types/hud-node';
import type { HudTextStroke } from '../../types/hud-text';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakeLine = (name: 'stroke' | 'underline', line: HudTextStroke | undefined, scope: Scope): Record<string, unknown> => (
  line ? { [name]: { ...line, width: bakeValue(line.width, scope) as Value } } : {}
);

const bakeElement = (node: HudNode, scope: Scope): Record<string, unknown> => {
  if (node.kind !== 'element') return {};
  const { element } = node;
  if (element.type === 'text') {
    return {
      element: {
        ...bakeFields(element, ['lines'], scope),
        ...(isWords(element.value) ? {} : { value: bakeValue(element.value, scope) }),
        ...bakeLine('stroke', element.stroke, scope),
        ...bakeLine('underline', element.underline, scope),
      },
    };
  }
  if (element.type === 'shape') {
    return {
      element: {
        ...element,
        fill: bakeValue(element.fill, scope),
        ...(element.armor !== undefined ? { armor: bakeValue(element.armor, scope) } : {}),
        ...(element.outline ? { outline: bakeShapeOutline(element.outline, scope) } : {}),
        ...(element.bands !== undefined ? { bands: bakeValue(element.bands, scope) } : {}),
        ...(element.pictures ? { pictures: bakeFields(element.pictures, PICTURES_VALUES, scope) } : {}),
      },
    };
  }
  return { element: bakePart(element, scope) };
};

export { bakeElement };
