/* @layer site-kit @kind constants */
import type { CardPalette } from './card-picture.type';

const CARD_WIDTH = 640;
const CARD_PADDING = 28;
const CARD_INNER = CARD_WIDTH - CARD_PADDING * 2;
const CARD_SCALE = 2;
const CARD_RADIUS = 12;
const LINE_GAP = 1.5;
const LABEL_SIZE = 14;
const BODY_SIZE = 16;
const TITLE_SIZE = 26;
const CLOCK_SIZE = 44;
const CODE_SIZE = 22;
const CHIP_LINE_UNITS = 66;

const WIDE_LETTERS = /[\u3000-\u9fff\uff00-\uffef]/g;

const PNG_TYPE = 'image/png';
const LABEL_SHARE = 0.38;
const VALUE_SHARE = 0.6;

const CARD_TOKENS: Readonly<Record<keyof Omit<CardPalette, 'sans' | 'mono'>, string>> = {
  ground: 'var(--c-surface)',
  border: 'var(--c-border)',
  text: 'var(--c-text)',
  dim: 'var(--c-text-faint)',
  accent: 'var(--c-primary-text)',
};

const CARD_FONT_TOKENS = { sans: '--font-sans', mono: '--font-mono' } as const;

const FALLBACK_FONTS = { sans: 'sans-serif', mono: 'monospace' } as const;

export {
  BODY_SIZE, CARD_FONT_TOKENS, CARD_INNER, CARD_PADDING, CARD_RADIUS, CARD_SCALE, CARD_TOKENS, CARD_WIDTH, CHIP_LINE_UNITS, CLOCK_SIZE, CODE_SIZE,
  FALLBACK_FONTS, LABEL_SHARE, LABEL_SIZE, LINE_GAP, PNG_TYPE, TITLE_SIZE, VALUE_SHARE, WIDE_LETTERS,
};
