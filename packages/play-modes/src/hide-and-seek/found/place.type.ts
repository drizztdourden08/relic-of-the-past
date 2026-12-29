/* @layer package @kind types */
interface Place {
  world: 'light' | 'dark' | 'special' | 'indoors';
  screen: number;
  entrance: number | null;
  floor: 0 | 1;
  firm: boolean;
}

interface Spot {
  place: Place;
  x: number;
  y: number;
}

export type { Place, Spot };
