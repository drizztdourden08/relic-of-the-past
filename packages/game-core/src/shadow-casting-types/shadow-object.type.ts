/* @layer shared-types @kind types */
type PartShape = 'block' | 'roof' | 'round' | 'upright' | 'flat';
type PartOutline = 'pixels' | 'box' | 'oval';
type PartMaterial = 'solid' | 'leaves' | 'water' | 'glow';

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
  above?: number;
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
  id: string;
  name: string;
  cols: number;
  rows: number;
  tiles: (string | null)[];
  outline: string[] | null;
  parts: ShadowPart[];
  lamps: ObjectLamp[];
}

export type { ObjectLamp, PartMaterial, PartOutline, PartShape, ShadowObject, ShadowPart };
