/* @layer site-kit @kind logic */
import { CARD_FONT_TOKENS, CARD_TOKENS, FALLBACK_FONTS } from './card-picture.constants';
import type { CardPalette } from './card-picture.type';

const colourOf = (probe: HTMLElement, value: string): string => {
  probe.style.color = value;
  return getComputedStyle(probe).color;
};

const fontOf = (host: Element, face: keyof typeof CARD_FONT_TOKENS): string => {
  const family = getComputedStyle(host).getPropertyValue(CARD_FONT_TOKENS[face]).trim();
  return family === '' ? FALLBACK_FONTS[face] : family;
};

const readCardPalette = (host: HTMLElement): CardPalette => {
  const probe = host.ownerDocument.createElement('span');
  probe.hidden = true;
  host.append(probe);
  const palette: CardPalette = {
    ground: colourOf(probe, CARD_TOKENS.ground),
    border: colourOf(probe, CARD_TOKENS.border),
    text: colourOf(probe, CARD_TOKENS.text),
    dim: colourOf(probe, CARD_TOKENS.dim),
    accent: colourOf(probe, CARD_TOKENS.accent),
    sans: fontOf(host, 'sans'),
    mono: fontOf(host, 'mono'),
  };
  probe.remove();
  return palette;
};

export { readCardPalette };
