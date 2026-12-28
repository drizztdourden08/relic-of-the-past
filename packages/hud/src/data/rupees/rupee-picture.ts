/* @layer shared-hud @kind logic */
import { resolveValue } from '../resolve-value';
import { RUPEE_RULES } from './rupees.constants';
import type { HudRupeeRule } from '../../types/hud-rupee';

const rupeePicture = (
  rules: readonly HudRupeeRule[] | undefined, scope: Readonly<Record<string, number>>,
): string => {
  const table = rules?.length ? rules : RUPEE_RULES;
  const wallet = scope.wallet_upgrades ? scope.rupee_max ?? 0 : 0;
  const rule = table.find(({ upTo }) => wallet <= resolveValue(upTo, scope)) ?? table.at(-1);
  return rule?.picture ?? '';
};

export { rupeePicture };
