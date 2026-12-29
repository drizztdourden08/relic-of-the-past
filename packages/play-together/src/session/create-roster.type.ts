/* @layer shared-together @kind types */
import type { Track } from '../motion/motion.type';

interface Member {
  slot: number;
  name: string;
  sheet: string | null;
  track: Track;
}

interface Roster {
  meet: (id: string) => Member | null;
  drop: (id: string) => void;
  members: () => readonly (readonly [string, Member])[];
}

export type { Member, Roster };
