/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { itemKindsOf, PRIZE_LOCATIONS } from '@rotp/randomizer';
import type { ToldKind } from '@rotp/game-data';
import { checkOfLocation } from '@app/game/told';
import type { RunFacts } from '@app/game/told';
import { useToldStore } from '@app/stores/told-store';
import type { RunFactsInputs } from './use-tracker-data.type';
import { NO_CHECKS } from './use-tracker-data.constants';

const useRunFacts = ({ placement, opened, untold, isStreaming }: RunFactsInputs): RunFacts => {
  const named = useToldStore((state) => state.named);
  const told = useToldStore((state) => state.kinds);
  const looks = useToldStore((state) => state.looks);
  const kinds = useMemo(
    () => new Map<string, ToldKind>(placement === null ? [] : [...itemKindsOf(placement)].map(([location, kind]) => [checkOfLocation(location), kind])),
    [placement],
  );
  return useMemo(() => {
    const prizes = placement === null ? [] : [...PRIZE_LOCATIONS].map(checkOfLocation).filter((id) => !untold.has(id));
    return {
      opened,
      named: isStreaming ? NO_CHECKS : new Set([...named, ...prizes]),
      told: new Map(isStreaming ? [] : Object.entries(told)),
      looks: new Map(Object.entries(looks)),
      kinds,
    };
  }, [placement, opened, untold, isStreaming, named, told, looks, kinds]);
};

export { useRunFacts };
