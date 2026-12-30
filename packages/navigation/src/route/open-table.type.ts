/* @layer bridge-wasm @kind types */
interface OpenTable {
  price: Int32Array;
  rabbitPrice: Int32Array;
  swims: boolean;
  sees: boolean;
  layout: string | null;
  covered: ReadonlySet<number>;
  isRabbitIn: (place: number) => boolean;
}

export type { OpenTable };
