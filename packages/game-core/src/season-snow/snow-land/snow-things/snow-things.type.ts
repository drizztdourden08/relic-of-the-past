/* @layer bridge-wasm @kind types */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import type { SnowDraft } from '../snow-land.type';

type ThingForm = 'cap' | 'plateau' | 'lying' | 'terrace';

interface Opening {
  x: number;
  y: number;
  width: number;
  height: number;
  isRound: boolean;
  darkest?: number;
}

interface FreePart {
  x: number;
  y: number;
  width: number;
  height: number;
  inks: ReadonlySet<number>;
}

interface ThingRules {
  lay: (cell: number, depth: number) => void;
  ground: (cell: number) => void;
  water: (cell: number) => void;
  open: (cell: number) => void;
  isGround: (cell: number) => boolean;
}

interface ThingWork {
  draft: SnowDraft;
  owners: Int16Array;
  rules: ThingRules;
}

interface ThingProfile {
  tops: Float32Array;
  evened: Float32Array;
  left: number;
  right: number;
  high: number;
  low: number;
  peak: number;
}

interface ThingColumn {
  work: ThingWork;
  number: number;
  found: FoundObject;
  profile: ThingProfile;
  x: number;
}

interface CapLine {
  round: number;
  bottom: number;
  thick: number;
  tall: number;
}

export type { CapLine, FreePart, Opening, ThingColumn, ThingForm, ThingProfile, ThingRules, ThingWork };
