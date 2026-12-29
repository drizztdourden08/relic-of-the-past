/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { RacePlace } from '@rotp/race-lobby';

interface RaceStandingsProps {
  places: readonly RacePlace[];
  label: string;
  actionOf?: (place: RacePlace) => ReactNode;
}

export type { RaceStandingsProps };
