/* @layer renderer-hud @kind logic */
import type { HudWords } from '@rotp/hud';
import type { HudMenuDrawing, HudMenuValues } from '../../hud-menu-drawing.type';

const spoken = (words: HudWords, menu: HudMenuDrawing | undefined): string => {
  if (typeof words === 'string') return words;
  if ('key' in words) return menu?.label?.(words.key) ?? words.key;
  return words.words[menu?.language ?? 'en'] ?? words.words.en;
};

const fillWords = (words: HudWords, values: HudMenuValues, menu: HudMenuDrawing | undefined): string =>
  spoken(words, menu).replace(/\{([\w.]+)\}/g, (_whole, name: string) => {
    const number = values.numbers[name];
    return values.texts[name] ?? (number === undefined ? '' : String(number));
  });

export { fillWords };
