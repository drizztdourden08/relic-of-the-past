/* @layer shared-asset-extraction @kind types */
type PortTextFormat = 'us' | 'eu';

interface PortTextEncoding {
  glyphs: ReadonlyMap<string, number>;
  command: (name: string, param: number | null) => number[];
}

export type { PortTextEncoding, PortTextFormat };
