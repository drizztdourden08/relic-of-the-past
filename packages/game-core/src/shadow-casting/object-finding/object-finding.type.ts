/* @layer bridge-wasm @kind types */
import type { ShadowObject } from '../../shadow-casting-types';

interface FoundObject {
  key: string;
  object: ShadowObject;
  x: number;
  y: number;
  isMirrored: boolean;
  isCovered?: boolean;
}

type TileIndex = ReadonlyMap<string, readonly number[]>;

type TileCorner = readonly [col: number, row: number];

export type { FoundObject, TileCorner, TileIndex };
