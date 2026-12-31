/* @layer bridge-wasm @kind types */
type WorldSignName =
  | 'pendant-green' | 'pendant-red' | 'pendant-blue' | 'crystal' | 'sword' | 'tower' | 'mirror' | 'spot'
  | 'bird-sits' | 'bird-up' | 'bird-level' | 'bird-down'
  | 'number-1' | 'number-2' | 'number-3' | 'number-4' | 'number-5' | 'number-6' | 'number-7' | 'number-8'
  | 'number-9';

interface SignPicture {
  size: number;
  colours: Uint8ClampedArray<ArrayBuffer>;
}

type WorldSigns = Readonly<Record<WorldSignName, SignPicture>>;

interface SignPlace {
  sheet: 'map' | 'bird';
  tile: number;
  tiles: 1 | 2;
  row: number;
}

type TileReader = (tile: number) => Uint8Array;

interface SignSheets {
  map: TileReader;
  bird: TileReader;
  palette: Uint8Array;
}

export type { SignPicture, SignPlace, SignSheets, TileReader, WorldSignName, WorldSigns };
