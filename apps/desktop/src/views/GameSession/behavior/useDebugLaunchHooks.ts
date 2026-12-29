/* @layer renderer-appshell @kind hook */
import { useAutoTest } from './useAutoTest';
import { useDumpLayers } from './useDumpLayers';
import { useDumpNav } from './useDumpNav';
import { useSimRun } from './useSimRun';
import type { DebugLaunchDeps } from './useDebugLaunchHooks.type';

const useDebugLaunchHooks = ({ activeProfile, loadProfileForGame, openNavWidget }: DebugLaunchDeps) => {
  const openProfile = activeProfile?.race === undefined ? activeProfile : null;
  useAutoTest({ activeProfile, loadProfileForGame });
  useDumpLayers({ activeProfile: openProfile, loadProfileForGame, openNavWidget });
  useDumpNav({ activeProfile: openProfile, loadProfileForGame });
  useSimRun({ activeProfile: openProfile, loadProfileForGame });
};

export { useDebugLaunchHooks };
