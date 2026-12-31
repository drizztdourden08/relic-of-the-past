/* @layer packages @kind types */
interface Claimant {
  id: string;
  claims: readonly string[];
}

interface Clash {
  winner: string;
  loser: string;
  sprites: number;
  rooms: number;
  names: number;
  colours: number;
  music: boolean;
}

export type { Claimant, Clash };
