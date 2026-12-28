/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { wrapText } from '@rotp/hud';
import type { HudTextSpec } from '@rotp/hud';
import { SNUG_RATIO } from '../HudText.constants';

const lineBreaks = (text: string, spec: HudTextSpec, room: number): CSSProperties => {
  const count = (part: string, width: number): number => wrapText(part, spec, width).length;
  const isSnug = count(text, room) === 1 && count(text, room * SNUG_RATIO) > 1;
  if (isSnug) return { whiteSpace: 'nowrap' };
  const words = text.split(/\s+/).filter(Boolean);
  return words.every((word) => count(word, room) === 1) ? { overflowWrap: 'normal' } : {};
};

export { lineBreaks };
