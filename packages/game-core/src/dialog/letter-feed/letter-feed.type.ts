/* @layer bridge-wasm @kind types */
interface FedLetters {
  key: string;
  tiles: Uint8Array;
  widths: Uint8Array;
  palette: number[];
  alphabet: readonly string[];
  lang: string | undefined;
}

interface GlyphSource {
  key: string;
  palette: number[];
  tiles: () => Uint8Array;
  widths: () => Uint8Array;
}

export type { FedLetters, GlyphSource };
