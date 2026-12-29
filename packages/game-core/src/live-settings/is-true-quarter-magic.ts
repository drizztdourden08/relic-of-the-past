/* @layer bridge-wasm @kind logic */
import { effectiveFeatureIds } from '../live-settings-gate';
import { sessionGateArmed } from '../session-gate-flags';
import { liveSettingsNow } from './live-settings-now';

const isTrueQuarterMagic = (): boolean => {
  const settings = liveSettingsNow();
  return settings !== null && effectiveFeatureIds(settings).has('quarterMagic') && !sessionGateArmed('receiptGrants');
};

export { isTrueQuarterMagic };
