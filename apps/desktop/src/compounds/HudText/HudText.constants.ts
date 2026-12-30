/* @layer renderer-hud @kind constants */
import type { CSSProperties } from 'react';
import type { HudFontFamily, HudTextAlign, HudTextStroke } from '@rotp/hud';

const FONT_VARS: Record<HudFontFamily, string> = {
  game: 'var(--font-game)', sans: 'var(--font-sans)', mono: 'var(--font-mono)', title: 'var(--font-title)',
};

const JUSTIFY_BY_ALIGN: Record<HudTextAlign, string> = {
  start: 'flex-start', center: 'center', end: 'flex-end',
};

const DEFAULT_GAME_STROKE: HudTextStroke = { width: 1, color: 'var(--game-stroke)' };

const EVEN_LETTER: CSSProperties = { display: 'inline-block', width: '0.5em', whiteSpace: 'pre' };

const LINE_CSS: CSSProperties = { whiteSpace: 'nowrap', lineHeight: 1 };

const WRAPPED_LINE_HEIGHT = 1.2;

const UNDERLINE_GAP = '0.4em';
const UNDERLINE_ROOM = '0.3em';

const SNUG_RATIO = 0.999;

const PLAIN_LETTERS = /^[ -~]*$/;

export { DEFAULT_GAME_STROKE, EVEN_LETTER, FONT_VARS, JUSTIFY_BY_ALIGN, LINE_CSS, PLAIN_LETTERS, SNUG_RATIO, UNDERLINE_GAP, UNDERLINE_ROOM, WRAPPED_LINE_HEIGHT };
