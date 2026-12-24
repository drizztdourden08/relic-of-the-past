/* @layer renderer-components @kind logic */
import { GRADIENT_NAMES } from '../value-names';
import type { Paint } from '@rotp/hud';
import type { Translate } from '../translate.type';

const paintText = (paint: Paint | undefined, t: Translate): string => {
  if (paint === undefined) return t('hud-editing:summary.none');
  if (typeof paint === 'string') return paint;
  return 'gradient' in paint ? t(GRADIENT_NAMES[paint.gradient]) : (paint.image || t('hud-editing:summary.image'));
};

export { paintText };
