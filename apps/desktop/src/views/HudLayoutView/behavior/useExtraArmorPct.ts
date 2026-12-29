/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { cheatCategoryAllowed, getExtraArmorPct, isCoreReady } from '@app/game';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { EXTRA_ARMOR_RECHECK_MS } from '../HudLayoutView.constants';

const extraArmorInForce = (): number =>
  (isCoreReady() && cheatCategoryAllowed('combat') ? getExtraArmorPct() : 0);

const useExtraArmorPct = (): number => {
  const [pct, setPct] = useState(extraArmorInForce);
  const fed = useFedCoreStore((s) => s.fed?.extraArmorPct);

  useEffect(() => {
    const timer = setInterval(() => setPct(extraArmorInForce()), EXTRA_ARMOR_RECHECK_MS);
    return () => clearInterval(timer);
  }, []);

  return fed ?? pct;
};

export { useExtraArmorPct };
