/* @layer packages @kind types */
type FourNumbers = readonly [number, number, number, number];

interface ObjectShape {
  box: FourNumbers;
  grow: FourNumbers;
  size: 'one' | 'row' | 'long' | 'field';
  objects: string;
}

export type { FourNumbers, ObjectShape };
