/* @layer packages @kind types */
interface ColourNumbers {
  colours: readonly number[];
  numberAt: (x: number, y: number) => number;
}

export type { ColourNumbers };
