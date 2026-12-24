/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { cheatCategoryAllowed, getExtraArmorPct, isCoreReady } from '@app/game';
import { EXTRA_ARMOR_RECHECK_MS } from '../HudLayoutView.constants';

const extraArmorInForce = (): number =>
  (isCoreReady() && cheatCategoryAllowed('combat') ? getExtraArmorPct() : 0);

const useExtraArmorPct = (): number => {
  const [pct, setPct] = useState(extraArmorInForce);

  useEffect(() => {
    const timer = setInterval(() => setPct(extraArmorInForce()), EXTRA_ARMOR_RECHECK_MS);
    return () => clearInterval(timer);
  }, []);

  return pct;
};

export { useExtraArmorPct };
