/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { SeedCardFacts } from '@rotp/run-record';
import { seedFactsFor } from '@app/game/run';

const useSeedFacts = (profileId: string): SeedCardFacts | null => {
  const [facts, setFacts] = useState<SeedCardFacts | null>(null);
  useEffect(() => {
    let live = true;
    void seedFactsFor(profileId).then((found) => {
      if (live) setFacts(found);
    });
    return () => {
      live = false;
    };
  }, [profileId]);
  return facts;
};

export { useSeedFacts };
