/* @layer renderer-stores @kind types */
import type { ItemId, ToldKind } from '@rotp/game-data';
import type { TrackerTells } from '@rotp/randomizer';

interface ToldFacts {
  named: readonly string[];
  kinds: Readonly<Record<string, ToldKind>>;
  looks: Readonly<Record<string, ItemId>>;
  isFinished: boolean;
}

interface ToldState extends ToldFacts {
  round: string | null;
  own: TrackerTells;
  open: (round: string | null, facts: ToldFacts) => void;
  add: (told: Partial<ToldFacts>) => void;
}

export type { ToldFacts, ToldState };
