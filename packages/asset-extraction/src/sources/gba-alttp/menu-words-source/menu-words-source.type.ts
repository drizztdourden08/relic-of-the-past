/* @layer shared-asset-extraction @kind types */

interface MenuLanguage {
  /** The place of its tables in the cartridge's own lists. */
  readonly index: number;
  /** The four sheets the menu loads, 0x80 tiles each. */
  readonly sheets: readonly number[];
  /** The words on the frames of the two left boxes, as tiles. */
  readonly items: readonly number[];
  readonly actions: readonly number[];
}

export type { MenuLanguage };
