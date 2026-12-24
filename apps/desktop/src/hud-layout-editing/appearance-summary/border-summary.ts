/* @layer renderer-components @kind logic */
import { BORDER_STYLE_NAMES, SIDE_NAMES, nameOf } from '../value-names';
import { summaryNumber } from './summary-number';
import type { HudBorder } from '@rotp/hud';
import type { Translate } from '../translate.type';

const borderSummary = (border: HudBorder | undefined, t: Translate): string => {
  if (!border) return t('hud-editing:summary.off');
  const sides = border.sides;
  const off = sides ? (['top', 'right', 'bottom', 'left'] as const).filter((s) => sides[s] === false) : [];
  const names = off.map((side) => t(SIDE_NAMES[side])).join('/');
  const drawn = off.length > 0 ? `, ${t('hud-editing:summary.no-sides', { sides: names })}` : '';
  return `${summaryNumber(border.width)}px ${nameOf(border.style ?? 'solid', BORDER_STYLE_NAMES, t)}${drawn}`;
};

export { borderSummary };
