/* @layer renderer-components @kind logic */
import { TINT_MODE_NAMES } from '../value-names';
import { summaryNumber } from './summary-number';
import type { HudTint } from '@rotp/hud';
import type { Translate } from '../translate.type';

const tintSummary = (tint: HudTint | undefined, t: Translate): string => (
  tint
    ? `${t(TINT_MODE_NAMES[tint.mode ?? 'multiply'])} ${summaryNumber(tint.amount, '1')}`
    : t('hud-editing:summary.off')
);

export { tintSummary };
