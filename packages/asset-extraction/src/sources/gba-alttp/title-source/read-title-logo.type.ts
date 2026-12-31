/* @layer shared-asset-extraction @kind types */

interface TitleLogo {
  /** Per cell the place of its tile in |tiles|, and bit 15 for the second colour row. */
  readonly cells: Buffer;
  readonly tiles: readonly Buffer[];
}

export type { TitleLogo };
