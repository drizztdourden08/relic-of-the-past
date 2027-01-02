/* @layer shared-types @kind types */
type PartShape = 'block' | 'roof' | 'round' | 'upright' | 'flat' | 'stepped';
type PartOutline = 'pixels' | 'box' | 'oval';
type PartMaterial = 'solid' | 'leaves' | 'water' | 'glow';

interface PartTier {
  x: number;
  y: number;
  width: number;
  height: number;
  cut: number;
  rise: number;
}

type EdgePoint = readonly [across: number, down: number];

interface ShadowPart {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shape: PartShape;
  outline: PartOutline;
  material: PartMaterial;
  front: number;
  rise: number;
  flatTop: number;
  lift: number;
  gap?: number;
  tiers?: PartTier[];
  above?: number;
  edge?: readonly EdgePoint[];
  isEven?: boolean;
  crest?: readonly EdgePoint[];
  crown?: { x: number; y: number; width: number; height: number };
}

interface ObjectLamp {
  id: string;
  x: number;
  y: number;
  height: number;
  radius: number;
  strength: number;
  color: string;
}

interface ShadowObject {
  litOvernight?: boolean;
  id: string;
  name: string;
  cols: number;
  rows: number;
  tiles: (string | null)[];
  outline: string[] | null;
  parts: ShadowPart[];
  lamps: ObjectLamp[];
}

export type { EdgePoint, ObjectLamp, PartMaterial, PartOutline, PartShape, PartTier, ShadowObject, ShadowPart };
