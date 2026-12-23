/* @layer renderer-hud @kind logic */
import type { HudElementSpec, HudTextSpec, HudWords } from '@rotp/hud';
import type { HudMenuDrawing, HudMenuValues } from '../../hud-menu-drawing.type';
import { fillWords } from './fill-words';

const wordsOf = (value: HudTextSpec['value'], inMenu: boolean): HudWords | null => {
  if (typeof value === 'number') return null;
  if (typeof value === 'string') return inMenu ? value : null;
  return 'key' in value || 'words' in value ? value : null;
};

const fillElement = (
  element: HudElementSpec, values: HudMenuValues, menu: HudMenuDrawing | undefined,
): HudElementSpec => {
  if (element.type === 'text') {
    const words = wordsOf(element.value, menu !== undefined);
    return words === null ? element : { ...element, value: fillWords(words, values, menu) };
  }
  if (element.type === 'sprite' && typeof element.file !== 'string') {
    return { ...element, file: values.texts[element.file.name] ?? '' };
  }
  return element;
};

export { fillElement };
