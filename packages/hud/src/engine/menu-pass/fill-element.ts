/* @layer shared-hud @kind logic */
import { fillWords, isWords } from '../resolve-text';
import type { HudElementSpec } from '../../types/hud-node';
import type { HudMenuPress } from '../../types/hud-interact';
import type { MenuPass, MenuState } from '../expand.type';
import type { GlyphSpec } from './fill-element.type';

const addressed = (id: string, { repeats }: MenuPass): string => (
  `${id}${repeats.find(({ ids }) => ids.has(id))?.suffix ?? ''}`
);

const fillGlyph = (glyph: GlyphSpec, { pass, scope }: MenuState): HudElementSpec => {
  if (glyph.position !== undefined || glyph.slot !== undefined || glyph.press !== undefined) return glyph;
  const press = pass.texts['item.press'];
  if (press) return { ...glyph, press: press as HudMenuPress };
  const slot = pass.repeats.length > 0 ? scope.slot : scope.focus_slot;
  return slot ? { ...glyph, slot } : { type: 'spacer' };
};

const fillElement = (element: HudElementSpec, state: MenuState): HudElementSpec => {
  const { pass, scope } = state;
  if (element.type === 'text' && isWords(element.value)) {
    return { ...element, value: fillWords(element.value, { numbers: scope, texts: pass.texts }, pass.words) };
  }
  if (element.type === 'sprite' && typeof element.file !== 'string') {
    const file = pass.texts[element.file.name];
    return file ? { ...element, file } : { type: 'spacer' };
  }
  if (element.type === 'link') {
    const { from, to, hero } = element;
    return { ...element, from: addressed(from, pass), to: addressed(to, pass), ...(hero ? { hero: addressed(hero, pass) } : {}) };
  }
  return element.type === 'glyph' ? fillGlyph(element, state) : element;
};

export { fillElement };
