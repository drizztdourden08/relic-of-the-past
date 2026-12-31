/* @layer shared-asset-extraction @kind types */

interface MenuLanguage {
  readonly index: number;
  readonly sheets: readonly number[];
  readonly items: readonly number[];
  readonly actions: readonly number[];
}

export type { MenuLanguage };
