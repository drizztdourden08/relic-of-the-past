/* @layer renderer-hooks @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PondPlan } from '@rotp/randomizer';
import type { PondCharge } from './pond-preview.type';
import { gemsTextOf } from './gems-text-of';

const pondWalletNoteOf = (
  plan: PondPlan, charges: readonly PondCharge[], text: (text: Text) => string,
): string | undefined => {
  const prizeCount = plan.locations.length;
  if (prizeCount === 0) return undefined;
  const last = plan.throws.findIndex((entry) => entry.prize === prizeCount - 1);
  const reach = charges.slice(0, (last === -1 ? charges.length : last) + 1);
  const dearest = reach.reduce((top, charge) => Math.max(top, charge.rupees), 0);
  if (dearest === 0) return undefined;
  return text(msg('randomizer-rotp:pond-preview.wallet', { amount: dearest, gems: gemsTextOf(dearest, text) }));
};

export { pondWalletNoteOf };
