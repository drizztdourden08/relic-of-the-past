/* @layer renderer-components @kind logic */
import { TINT_MODE_NAMES, nameOf } from '../value-names';
import { summaryNumber } from './summary-number';
import type { HudTint } from '@rotp/hud';
import type { Translate } from '../translate.type';

const tintSummary = (tint: HudTint | undefined, t: Translate): string => (
  tint
    ? `${nameOf(tint.mode ?? 'multiply', TINT_MODE_NAMES, t)} ${summaryNumber(tint.amount, '1')}`
    : t('hud-editing:summary.off')
);

export { tintSummary };
