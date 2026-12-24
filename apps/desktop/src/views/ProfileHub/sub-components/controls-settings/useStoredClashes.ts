/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { GameSettings } from '@rotp/features';
import { effectiveFunctionMappings } from './effective-function-mappings';
import { findSlotClashes } from './find-slot-clashes';
import { NO_CLASHES } from './slot-clashes.constants';
import type { SlotClash } from './slot-clashes.type';
import { useActiveInputProfile } from './useActiveInputProfile';
import { verbsFromCore } from './verbs-from-core';

const useStoredClashes = (settings: GameSettings, active: boolean): readonly SlotClash[] => {
  const modern = useActiveInputProfile(settings.activeInputProfileId)?.modern;
  const saved = settings.functionMappings;

  return useMemo(() => {
    if (!active || !modern) return NO_CLASHES;
    return findSlotClashes(modern.slots, verbsFromCore(modern.core), effectiveFunctionMappings(saved));
  }, [active, modern, saved]);
};

export { useStoredClashes };
